import { NextResponse } from 'next/server';
export async function GET(req) {
  const cookie = req.cookies.get('user');
  const user = cookie ? JSON.parse(decodeURIComponent(cookie.value)) : null;
  return NextResponse.json({ user });
}
export async function POST(req) {
  const body = await req.json();
  const { action, name, email } = body;
  if (action === 'login' || action === 'register') {
    const user = {
      name: action === 'register' ? (name || email.split('@')[0]) : email.split('@')[0],
      email,
      avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=' + email
    };
    const res = NextResponse.json({ success: true, user });
    res.cookies.set('user', encodeURIComponent(JSON.stringify(user)), {
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
      httpOnly: false,
      sameSite: 'lax'
    });
    return res;
  } else if (action === 'logout') {
    const res = NextResponse.json({ success: true, user: null });
    res.cookies.delete('user');
    return res;
  }
  return NextResponse.json({ success: true });
}
