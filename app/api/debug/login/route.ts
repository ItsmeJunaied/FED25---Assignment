import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmailWithStorage } from '@/lib/serverUserStorage';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const user = findUserByEmailWithStorage(email);
    
    if (!user) {
      return NextResponse.json({
        success: false,
        error: 'User not found',
        email: email
      });
    }

    const isValidPassword = user.password === password;
    
    return NextResponse.json({
      success: isValidPassword,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        passwordType: user.password === 'google_oauth_user' ? 'Google OAuth' : 'Regular'
      },
      error: isValidPassword ? null : 'Invalid password'
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
