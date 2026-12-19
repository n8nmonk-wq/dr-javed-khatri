import { changePassword } from '@/lib/auth';
import { ok, bad } from '@/lib/api';

export async function POST(req) {
  const { current, next } = await req.json().catch(() => ({}));
  const err = await changePassword(current, next);
  return err ? bad(err) : ok();
}
