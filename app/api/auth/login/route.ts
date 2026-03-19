import { NextRequest, NextResponse } from 'next/server';
import { verifyPassword, generateTokens } from '@/utils/auth';
import { findUserByEmail } from '@/lib/services/userService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = await findUserByEmail(email);
    if (!user || !user.passwordHash) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const tokens = generateTokens({ userId: user.id!, email: user.email });
    const { passwordHash: _ph, ...safeUser } = user;

    return NextResponse.json(
      {
        user: safeUser,
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Error in /api/auth/login:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

