import { NextRequest, NextResponse } from 'next/server';
import { mockOrders } from '@/lib/mockData';

export async function GET(_request: NextRequest) {
  try {
    const shaped = [...mockOrders]
      .sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime())
      .map(o => ({
        id: o.id,
        product: o.product,
        variants: o.variants ?? `${o.quantity} Variant${o.quantity > 1 ? 's' : ''}`,
        category: o.category,
        price: o.price,
        status: o.status,
        imageSrc: o.imageSrc,
        quantity: o.quantity,
        orderDate: o.orderDate,
      }));

    return NextResponse.json(shaped);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}