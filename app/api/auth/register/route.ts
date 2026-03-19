import { NextRequest, NextResponse } from 'next/server';
import { hashPassword, generateTokens } from '@/utils/auth';
import { createUser, findUserByEmail, UserCreateInput } from '@/lib/services/userService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body?.fullName || '').trim();
    const email = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');
    const phone = body?.phone ? String(body.phone) : undefined;

    if (!fullName || !email || !password) {
      return NextResponse.json({ error: 'Full name, email and password are required' }, { status: 400 });
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);

    const userInput: UserCreateInput = {
      fullName,
      email,
      phone,
      passwordHash,
    };

    const user = await createUser(userInput);

    const tokens = generateTokens({ userId: user.id!, email: user.email });

    const { passwordHash: _ph, ...safeUser } = user;

    return NextResponse.json(
      {
        user: safeUser,
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Error in /api/auth/register:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

