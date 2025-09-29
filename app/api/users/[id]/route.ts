import { NextRequest, NextResponse } from 'next/server';
import { updateUserRoleWithStorage, findUserByEmailWithStorage } from '@/lib/serverUserStorage';

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { role } = await request.json();
    const { id } = await context.params;
    const userId = id;

    if (!role || !['admin', 'customer'].includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role. Must be admin or customer.' },
        { status: 400 }
      );
    }

    const user = findUserByEmailWithStorage('admin@example.com');
    if (user && user.id === userId) {
      return NextResponse.json(
        { error: 'Cannot change role of the protected admin account.' },
        { status: 403 }
      );
    }

    const updatedUser = updateUserRoleWithStorage(userId, role);

    if (!updatedUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: 'User role updated successfully',
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        role: updatedUser.role
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update user role' },
      { status: 500 }
    );
  }
}
