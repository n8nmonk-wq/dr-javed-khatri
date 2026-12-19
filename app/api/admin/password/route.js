import { isAdmin } from '@/lib/auth';
import { changePassword } from '@/lib/auth';
import { ok, bad } from '@/lib/api';

export async function POST(req) {
  if (!(await isAdmin())) return bad('Not signed in', 401);
  const { current, next } = await req.json().catch(() => ({}));
  const err = await changePassword(current, next);
  return err ? bad(err) : ok();
}
