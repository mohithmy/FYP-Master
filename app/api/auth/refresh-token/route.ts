import { NextRequest, NextResponse } from 'next/server';
import { generateTokens, verifyToken } from '@/utils/auth';
import { findUserById } from '@/lib/services/userService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const refreshToken = String(body?.refreshToken || '');

    if (!refreshToken) {
      return NextResponse.json({ error: 'Missing refresh token' }, { status: 400 });
    }

    let payload;
    try {
      payload = verifyToken(refreshToken, true);
    } catch (err) {
      return NextResponse.json({ error: 'Invalid or expired refresh token' }, { status: 401 });
    }

    const user = await findUserById(payload.userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const tokens = generateTokens({ userId: user.id!, email: user.email });

    return NextResponse.json(
      {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Error in /api/auth/refresh-token:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

