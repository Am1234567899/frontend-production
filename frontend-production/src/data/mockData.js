export const orders = [
  {
    id: 'ORD-001',
    date: '2024-01-15',
    customer: 'Acme Corporation',
    status: 'completed',
    amount: 1299.99,
    items: 3,
  },
  {
    id: 'ORD-002',
    date: '2024-01-14',
    customer: 'TechStart Inc',
    status: 'processing',
    amount: 899.50,
    items: 2,
  },
  {
    id: 'ORD-003',
    date: '2024-01-13',
    customer: 'Global Solutions',
    status: 'pending',
    amount: 2499.00,
    items: 5,
  },
  {
    id: 'ORD-004',
    date: '2024-01-12',
    customer: 'Innovation Labs',
    status: 'completed',
    amount: 599.99,
    items: 1,
  },
  {
    id: 'ORD-005',
    date: '2024-01-11',
    customer: 'Digital Ventures',
    status: 'cancelled',
    amount: 1599.00,
    items: 4,
  },
];

export const invoices = [
  {
    id: 'INV-2024-001',
    date: '2024-01-15',
    dueDate: '2024-02-15',
    amount: 1299.99,
    status: 'paid',
    customer: 'Acme Corporation',
  },
  {
    id: 'INV-2024-002',
    date: '2024-01-14',
    dueDate: '2024-02-14',
    amount: 899.50,
    status: 'pending',
    customer: 'TechStart Inc',
  },
  {
    id: 'INV-2024-003',
    date: '2024-01-13',
    dueDate: '2024-02-13',
    amount: 2499.00,
    status: 'overdue',
    customer: 'Global Solutions',
  },
  {
    id: 'INV-2024-004',
    date: '2024-01-12',
    dueDate: '2024-02-12',
    amount: 599.99,
    status: 'paid',
    customer: 'Innovation Labs',
  },
];

export const licenses = [
  {
    id: 'LIC-001',
    product: 'Professional Plan',
    purchaseDate: '2023-06-15',
    expiryDate: '2025-06-15',
    status: 'active',
    type: 'subscription',
    seats: 10,
  },
  {
    id: 'LIC-002',
    product: 'Enterprise Bundle',
    purchaseDate: '2023-08-20',
    expiryDate: '2024-08-20',
    status: 'expiring',
    type: 'subscription',
    seats: 25,
  },
  {
    id: 'LIC-003',
    product: 'Basic Plan',
    purchaseDate: '2023-12-01',
    expiryDate: '2024-12-01',
    status: 'active',
    type: 'subscription',
    seats: 5,
  },
];

export const downloads = [
  {
    id: 'DL-001',
    name: 'Product Documentation v2.0',
    type: 'PDF',
    size: '12.5 MB',
    date: '2024-01-15',
    category: 'Documentation',
  },
  {
    id: 'DL-002',
    name: 'Software Installer',
    type: 'EXE',
    size: '245 MB',
    date: '2024-01-10',
    category: 'Software',
  },
  {
    id: 'DL-003',
    name: 'API Reference Guide',
    type: 'PDF',
    size: '5.2 MB',
    date: '2024-01-08',
    category: 'Documentation',
  },
  {
    id: 'DL-004',
    name: 'Source Code Package',
    type: 'ZIP',
    size: '89 MB',
    date: '2024-01-05',
    category: 'Source Code',
  },
];

export const dashboardStats = {
  totalOrders: 1247,
  totalRevenue: 89432.50,
  activeUsers: 342,
  pendingInvoices: 23,
  ordersChange: 12.5,
  revenueChange: 8.3,
  usersChange: -2.4,
  invoicesChange: 15.2,
};

export const chartData = {
  revenue: [
    { month: 'Jan', value: 4200 },
    { month: 'Feb', value: 5100 },
    { month: 'Mar', value: 4800 },
    { month: 'Apr', value: 6200 },
    { month: 'May', value: 7100 },
    { month: 'Jun', value: 6800 },
    { month: 'Jul', value: 7500 },
    { month: 'Aug', value: 8200 },
    { month: 'Sep', value: 7800 },
    { month: 'Oct', value: 8900 },
    { month: 'Nov', value: 9200 },
    { month: 'Dec', value: 10100 },
  ],
  ordersByStatus: [
    { name: 'Completed', value: 65, color: '#10b981' },
    { name: 'Processing', value: 20, color: '#0066ff' },
    { name: 'Pending', value: 10, color: '#f59e0b' },
    { name: 'Cancelled', value: 5, color: '#ef4444' },
  ],
};
