import { NextResponse } from 'next/server';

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
  }
];

let nextId = products.length + 1;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const sortBy = searchParams.get('sortBy') || 'id';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    let filteredProducts = [...products];

    if (search) {
      const searchLower = search.toLowerCase();
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower)
      );
    }

    if (category && category !== 'all') {
      filteredProducts = filteredProducts.filter(product =>
        product.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (minPrice) {
      filteredProducts = filteredProducts.filter(product =>
        product.price >= parseFloat(minPrice)
      );
    }
    if (maxPrice) {
      filteredProducts = filteredProducts.filter(product =>
        product.price <= parseFloat(maxPrice)
      );
    }

    filteredProducts.sort((a, b) => {
      let aValue = a[sortBy as keyof typeof a];
      let bValue = b[sortBy as keyof typeof b];

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = (bValue as string).toLowerCase();
      }

      if (sortOrder === 'desc') {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      } else {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      }
    });

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    const categories = [...new Set(products.map(p => p.category))];

    await new Promise(resolve => setTimeout(resolve, 300));
    
    return NextResponse.json({
      success: true,
      data: paginatedProducts,
      total: filteredProducts.length,
      page,
      limit,
      totalPages: Math.ceil(filteredProducts.length / limit),
      categories,
      filters: {
        search,
        category,
        minPrice,
        maxPrice,
        sortBy,
        sortOrder
      }
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
      const { name, price, stock, category, description, image, variants } = body;

    if (!name || !price || stock === undefined || !category) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newProduct = {
      id: nextId++,
      name,
      price: parseFloat(price),
      stock: parseInt(stock),
      category,
      description: description || '',
      image: image || '/image/order/default.png',
      variants: Number.isFinite(Number(variants)) ? parseInt(variants) : 1
    };

    products.push(newProduct);

    await new Promise(resolve => setTimeout(resolve, 300));

    return NextResponse.json({
      success: true,
      data: newProduct,
      message: 'Product created successfully'
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
