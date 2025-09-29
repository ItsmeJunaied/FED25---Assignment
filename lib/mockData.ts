export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  product: string;
  category?: string;
  variants?: string;
  imageSrc?: string;
  quantity: number;
  price: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  paymentMethod: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  status: 'active' | 'inactive';
  joinDate: string;
  lastLogin: string;
  totalOrders: number;
  totalSpent: number;
}

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'John Smith',
    customerEmail: 'john.smith@email.com',
    product: 'Macbook pro 13"',
    category: 'Laptop',
    variants: '2 Variants',
    imageSrc: '/image/order/Macbook_pro.jpg',
    quantity: 1,
    price: 2399.0,
    status: 'delivered',
    orderDate: '2024-01-15',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-002',
    customerName: 'Sarah Johnson',
    customerEmail: 'sarah.j@email.com',
    product: 'Apple Watch Ultra',
    category: 'Watch',
    variants: '1 Variant',
    imageSrc: '/image/order/Apple_Watch_Ultra.jpg',
    quantity: 1,
    price: 879.0,
    status: 'pending',
    orderDate: '2024-01-14',
    paymentMethod: 'PayPal'
  },
  {
    id: 'ORD-003',
    customerName: 'Mike Davis',
    customerEmail: 'mike.davis@email.com',
    product: 'iPhone 15 Pro Max',
    category: 'Smart Phone',
    variants: '2 Variants',
    imageSrc: '/image/order/iPhone_15_Pro_Max.jpg',
    quantity: 1,
    price: 1869.0,
    status: 'delivered',
    orderDate: '2024-01-13',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-004',
    customerName: 'Emily Wilson',
    customerEmail: 'emily.w@email.com',
    product: 'iPad Pro 3rd Gen',
    category: 'Electronics',
    variants: '2 Variants',
    imageSrc: '/image/order/iPad_Pro_3rd_Gen.jpg',
    quantity: 1,
    price: 1699.0,
    status: 'cancelled',
    orderDate: '2024-01-12',
    paymentMethod: 'Debit Card'
  },
  {
    id: 'ORD-005',
    customerName: 'David Brown',
    customerEmail: 'david.brown@email.com',
    product: 'Airpods Pro 2nd Gen',
    category: 'Accessories',
    variants: '1 Variant',
    imageSrc: '/image/order/Airpods_Pro_2nd_Gen.jpg',
    quantity: 1,
    price: 240.0,
    status: 'delivered',
    orderDate: '2024-01-11',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-006',
    customerName: 'Lisa Anderson',
    customerEmail: 'lisa.a@email.com',
    product: 'Wireless Charger',
    category: 'Accessories',
    variants: '1 Variant',
    imageSrc: '/image/order/default.png',
    quantity: 1,
    price: 49.99,
    status: 'pending',
    orderDate: '2024-01-10',
    paymentMethod: 'PayPal'
  },
  {
    id: 'ORD-007',
    customerName: 'Tom Wilson',
    customerEmail: 'tom.wilson@email.com',
    product: 'Phone Case',
    category: 'Accessories',
    variants: '1 Variant',
    imageSrc: '/image/order/default.png',
    quantity: 2,
    price: 39.98,
    status: 'processing',
    orderDate: '2024-01-09',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'ORD-008',
    customerName: 'Anna Garcia',
    customerEmail: 'anna.g@email.com',
    product: 'Laptop Stand',
    category: 'Laptop',
    variants: '1 Variant',
    imageSrc: '/image/order/default.png',
    quantity: 1,
    price: 59.99,
    status: 'shipped',
    orderDate: '2024-01-08',
    paymentMethod: 'PayPal'
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin',
    status: 'active',
    joinDate: '2023-01-01',
    lastLogin: '2024-01-15',
    totalOrders: 0,
    totalSpent: 0
  },
  {
    id: '2',
    name: 'John Smith',
    email: 'john.smith@email.com',
    role: 'customer',
    status: 'active',
    joinDate: '2023-06-15',
    lastLogin: '2024-01-15',
    totalOrders: 5,
    totalSpent: 1249.85
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    role: 'customer',
    status: 'active',
    joinDate: '2023-08-20',
    lastLogin: '2024-01-14',
    totalOrders: 3,
    totalSpent: 489.97
  },
  {
    id: '4',
    name: 'Mike Davis',
    email: 'mike.davis@email.com',
    role: 'customer',
    status: 'active',
    joinDate: '2023-09-10',
    lastLogin: '2024-01-13',
    totalOrders: 2,
    totalSpent: 179.98
  },
  {
    id: '5',
    name: 'Emily Wilson',
    email: 'emily.w@email.com',
    role: 'customer',
    status: 'active',
    joinDate: '2023-11-05',
    lastLogin: '2024-01-12',
    totalOrders: 1,
    totalSpent: 79.99
  },
  {
    id: '6',
    name: 'David Brown',
    email: 'david.brown@email.com',
    role: 'customer',
    status: 'inactive',
    joinDate: '2023-07-22',
    lastLogin: '2023-12-20',
    totalOrders: 4,
    totalSpent: 299.88
  },
  {
    id: '7',
    name: 'Lisa Anderson',
    email: 'lisa.a@email.com',
    role: 'customer',
    status: 'active',
    joinDate: '2023-10-15',
    lastLogin: '2024-01-10',
    totalOrders: 2,
    totalSpent: 99.98
  },
  {
    id: '8',
    name: 'Tom Wilson',
    email: 'tom.wilson@email.com',
    role: 'customer',
    status: 'active',
    joinDate: '2023-12-01',
    lastLogin: '2024-01-09',
    totalOrders: 1,
    totalSpent: 39.98
  },
  {
    id: '9',
    name: 'Anna Garcia',
    email: 'anna.g@email.com',
    role: 'customer',
    status: 'active',
    joinDate: '2023-09-28',
    lastLogin: '2024-01-08',
    totalOrders: 3,
    totalSpent: 189.97
  },
  {
    id: '10',
    name: 'Robert Taylor',
    email: 'robert.t@email.com',
    role: 'customer',
    status: 'inactive',
    joinDate: '2023-05-10',
    lastLogin: '2023-11-15',
    totalOrders: 7,
    totalSpent: 699.93
  }
];
