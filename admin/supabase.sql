-- Thời Áo Trắng · số liệu người chơi cho trang admin
-- Chạy một lần trong Supabase: SQL Editor → New query → dán toàn bộ file này → Run.
-- Sau đó thêm email admin ở cuối file (dòng insert into admins) và tạo đúng user đó trong Authentication → Users.

-- Mỗi dòng là một lượt chơi (một lần mở game), cập nhật mỗi phút.
create table if not exists public.sessions (
  id          uuid primary key,
  player      text not null,                    -- mã người chơi ngẫu nhiên (localStorage), không phải tên
  is_new      boolean not null default false,   -- lượt đầu tiên của người chơi này trên trình duyệt đó
  started_at  timestamptz not null default now(),
  last_at     timestamptz not null default now(),
  secs        int not null default 0,           -- số giây thật sự chơi
  day         int,                              -- ngày trong game
  grade       int,                              -- khối 10 / 11 / 12
  season      int,                              -- 0 Thu · 1 Đông · 2 Xuân · 3 Hè
  graduated   boolean not null default false,
  device      text,                             -- desktop / mobile
  fps         int,
  load_ms     int,
  errors      int not null default 0,
  err         text                              -- lỗi gần nhất
);
create index if not exists sessions_started_idx on public.sessions (started_at);
create index if not exists sessions_player_idx on public.sessions (player);

-- Danh sách email được xem trang admin.
create table if not exists public.admins (email text primary key);

alter table public.sessions enable row level security;
alter table public.admins enable row level security;
revoke all on public.sessions from anon;
revoke all on public.admins from anon, authenticated;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where email = auth.jwt() ->> 'email');
$$;

drop policy if exists "admin read" on public.sessions;
create policy "admin read" on public.sessions for select to authenticated using (public.is_admin());

-- kẹp số trong [lo, hi], giữ nguyên null (greatest/least của Postgres bỏ qua null nên không dùng thẳng được)
create or replace function public.clamp_int(v int, lo int, hi int) returns int
language sql immutable strict as $$ select least(greatest(v, lo), hi) $$;

-- Người chơi (anon key) chỉ gọi được hàm này; mọi giá trị đều bị kẹp lại cho khỏi bị ghi bậy.
create or replace function public.track(
  p_id uuid, p_player text, p_new boolean, p_secs int,
  p_day int, p_grade int, p_season int, p_grad boolean,
  p_device text, p_fps int, p_load int, p_errors int, p_err text
) returns void
language sql security definer set search_path = public as $$
  insert into sessions as s (id, player, is_new, secs, day, grade, season, graduated, device, fps, load_ms, errors, err)
  values (
    p_id, left(p_player, 40), coalesce(p_new, false), least(greatest(coalesce(p_secs, 0), 0), 900),
    clamp_int(p_day, 0, 100000), clamp_int(p_grade, 10, 12), clamp_int(p_season, 0, 3), coalesce(p_grad, false),
    left(p_device, 10), clamp_int(p_fps, 0, 240), clamp_int(p_load, 0, 600000),
    least(greatest(coalesce(p_errors, 0), 0), 10000), left(p_err, 300))
  on conflict (id) do update set
    last_at   = now(),
    -- số giây không được vượt quá thời gian từ lúc bắt đầu lượt chơi (+15 phút dư cho lần gửi đầu bị lỡ)
    secs      = greatest(s.secs, least(greatest(coalesce(p_secs, 0), 0), extract(epoch from now() - s.started_at)::int + 900)),
    day       = excluded.day,
    grade     = excluded.grade,
    season    = excluded.season,
    graduated = s.graduated or excluded.graduated,
    device    = excluded.device,
    fps       = coalesce(excluded.fps, s.fps),
    load_ms   = coalesce(s.load_ms, excluded.load_ms),
    errors    = greatest(s.errors, excluded.errors),
    err       = coalesce(excluded.err, s.err)
  where s.player = excluded.player;              -- không ai sửa được lượt chơi của người khác
$$;
revoke all on function public.track from public;
grant execute on function public.track to anon, authenticated;

-- ĐỔI THÀNH EMAIL CỦA BẠN (đúng email user đã tạo trong Authentication → Users):
insert into public.admins (email) values ('ban@vidu.com') on conflict do nothing;
