import { NextRequest, NextResponse } from 'next/server';

const products = [
  {
    id: 1,
    name: "Macbook Pro 13\u201d",
    price: 1699,
    stock: 18,
    category: "Laptops",
    image: "/image/order/Macbook_pro.jpg",
    description: "Apple M2 powered Macbook Pro",
    variants: 3
  },
  {
    id: 2,
    name: "Apple Watch Ultra",
    price: 799,
    stock: 42,
    category: "Wearables",
    image: "/image/order/Apple_Watch_Ultra.jpg",
    description: "Rugged smartwatch with advanced health features",
    variants: 2
  },
  {
    id: 3,
    name: "iPhone 15 Pro Max",
    price: 1199,
    stock: 30,
    category: "Smartphones",
    image: "/image/order/iPhone_15_Pro_Max.jpg",
    description: "A17 Pro chip with titanium body",
    variants: 4
  },
  {
    id: 4,
    name: "iPad Pro 3rd Gen",
    price: 999,
    stock: 26,
    category: "Tablets",
    image: "/image/order/iPad_Pro_3rd_Gen.jpg",
    description: "Powerful iPad Pro with Liquid Retina",
    variants: 3
  },
  {
    id: 5,
    name: "Airpods Pro 2nd Gen",
    price: 249,
    stock: 75,
    category: "Audio",
    image: "/image/order/Airpods_Pro_2nd_Gen.jpg",
    description: "Active noise cancellation earbuds",
    variants: 1
  },
  {
    id: 6,
    name: "Macbook Pro 14-inch",
    price: 1999,
    stock: 14,
    category: "Laptops",
    image: "/image/order/Macbook_pro.jpg",
    description: "M3 Pro performance laptop",
    variants: 2
  },
  {
    id: 7,
    name: "Apple Watch Series 9",
    price: 399,
    stock: 67,
    category: "Wearables",
    image: "/image/order/Apple_Watch_Ultra.jpg",
    description: "Advanced smartwatch",
    variants: 2
  },
  {
    id: 8,
    name: "iPad Pro 12.9-inch",
    price: 1099,
    stock: 34,
    category: "Tablets",
    image: "/image/order/iPad_Pro_3rd_Gen.jpg",
    description: "M2 chip and XDR display",
    variants: 3
  },
];

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = parseInt(id);
    const product = products.find(p => p.id === productId);

    if (!product) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    await new Promise(resolve => setTimeout(resolve, 200));

    return NextResponse.json({
      success: true,
      data: product
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = parseInt(id);
    const body = await request.json();
    const { name, price, stock, category, description, image, variants } = body;

    if (!name || !price || stock === undefined || !category) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    products[productIndex] = {
      ...products[productIndex],
      name,
      price: parseFloat(price),
      stock: parseInt(stock),
      category,
      description: description || products[productIndex].description,
      image: image || products[productIndex].image,
      variants: Number.isFinite(Number(variants)) ? parseInt(variants) : products[productIndex].variants || 1
    };

    await new Promise(resolve => setTimeout(resolve, 300));

    return NextResponse.json({
      success: true,
      data: products[productIndex],
      message: 'Product updated successfully'
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update product' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = parseInt(id);
    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    const deletedProduct = products[productIndex];
    products.splice(productIndex, 1);

    await new Promise(resolve => setTimeout(resolve, 300));

    return NextResponse.json({
      success: true,
      data: deletedProduct,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}
