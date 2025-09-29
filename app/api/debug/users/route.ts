import { NextRequest, NextResponse } from 'next/server';
import { getAllUsers } from '@/lib/serverUserStorage';

export async function GET(request: NextRequest) {
  try {
    const users = getAllUsers();
    

    const safeUsers = users.map(user => ({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      passwordLength: user.password.length 
    }));

    return NextResponse.json({
      totalUsers: users.length,
      users: safeUsers
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}
