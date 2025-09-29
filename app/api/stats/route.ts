import { NextResponse } from 'next/server';

export async function GET() {
  try {

    await new Promise(resolve => setTimeout(resolve, 400));
    
    const stats = {
      totalOrders: 1247,
      totalRevenue: 1567890,
      totalCustomers: 892,
      totalProducts: 10,
      recentOrders: 23,
      pendingOrders: 12,
      deliveredOrders: 1189,
      processingOrders: 46,
      revenueGrowth: 12.5,
      orderGrowth: 8.3,
      customerGrowth: 15.2,
      productGrowth: 0
    };

    return NextResponse.json({
      success: true,
      data: stats
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
