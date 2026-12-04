import { NextResponse } from 'next/server';
import { createSession, verifyPassword } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const formData = await request.formData();
  const password = String(formData.get('password') ?? '');

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.redirect(new URL('/admin/login?error=request', request.url), 303);
      }
    } catch {
      return NextResponse.redirect(new URL('/admin/login?error=request', request.url), 303);
    }
  }

  if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET) {
    return NextResponse.redirect(new URL('/admin/login?error=config', request.url), 303);
  }

  if (!verifyPassword(password)) {
    return NextResponse.redirect(new URL('/admin/login?error=invalid', request.url), 303);
  }

  await createSession();
  return NextResponse.redirect(new URL('/admin/writing', request.url), 303);
}
