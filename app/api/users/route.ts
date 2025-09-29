import { NextRequest, NextResponse } from 'next/server';
import { getAllUsers } from '@/lib/serverUserStorage';
import { mockOrders } from '@/lib/mockData';

export async function GET(request: NextRequest) {
  try {
    const users = getAllUsers();
    
    const userStats = new Map();
    mockOrders.forEach(order => {
      const email = order.customerEmail;
      if (!userStats.has(email)) {
        userStats.set(email, { totalOrders: 0, totalSpent: 0 });
      }
      const stats = userStats.get(email);
      stats.totalOrders += 1;
      stats.totalSpent += order.price;
    });
    
    const usersWithRoles = users.map(user => {
      const stats = userStats.get(user.email) || { totalOrders: 0, totalSpent: 0 };
      
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role, 
        status: 'active', 
        joinDate: user.createdAt.toISOString().split('T')[0],
        lastLogin: new Date().toISOString().split('T')[0], 
        totalOrders: stats.totalOrders,
        totalSpent: stats.totalSpent
      };
    });

    return NextResponse.json(usersWithRoles);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}
