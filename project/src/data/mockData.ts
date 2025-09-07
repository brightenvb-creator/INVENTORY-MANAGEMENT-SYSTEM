import { Product, Supplier, User } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@inventory.com',
    name: 'Admin User',
    role: 'admin'
  },
  {
    id: '2',
    email: 'manager@inventory.com',
    name: 'John Manager',
    role: 'manager'
  }
];

export const mockSuppliers: Supplier[] = [
  {
    id: '1',
    name: 'TechSupply Corp',
    contactPerson: 'Sarah Johnson',
    email: 'sarah@techsupply.com',
    phone: '+1-555-0101',
    address: '123 Business Ave',
    city: 'New York',
    country: 'USA',
    status: 'active',
    paymentTerms: 'Net 30',
    lastOrder: '2024-12-15'
  },
  {
    id: '2',
    name: 'Office Solutions Ltd',
    contactPerson: 'Mike Chen',
    email: 'mike@officesolutions.com',
    phone: '+1-555-0102',
    address: '456 Commerce St',
    city: 'Los Angeles',
    country: 'USA',
    status: 'active',
    paymentTerms: 'Net 15',
    lastOrder: '2024-12-10'
  },
  {
    id: '3',
    name: 'Industrial Parts Inc',
    contactPerson: 'Lisa Rodriguez',
    email: 'lisa@industrialparts.com',
    phone: '+1-555-0103',
    address: '789 Factory Rd',
    city: 'Chicago',
    country: 'USA',
    status: 'active',
    paymentTerms: 'Net 45',
    lastOrder: '2024-12-08'
  }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    sku: 'WBH-001',
    description: 'Premium noise-canceling wireless headphones',
    category: 'Electronics',
    quantity: 45,
    minStock: 20,
    maxStock: 100,
    unitPrice: 129.99,
    supplierId: '1',
    lastUpdated: '2024-12-20',
    status: 'active'
  },
  {
    id: '2',
    name: 'Ergonomic Office Chair',
    sku: 'EOC-002',
    description: 'High-back ergonomic chair with lumbar support',
    category: 'Furniture',
    quantity: 8,
    minStock: 15,
    maxStock: 50,
    unitPrice: 299.99,
    supplierId: '2',
    lastUpdated: '2024-12-19',
    status: 'active'
  },
  {
    id: '3',
    name: 'Industrial Safety Helmet',
    sku: 'ISH-003',
    description: 'OSHA compliant hard hat with chin strap',
    category: 'Safety',
    quantity: 150,
    minStock: 50,
    maxStock: 300,
    unitPrice: 24.99,
    supplierId: '3',
    lastUpdated: '2024-12-18',
    status: 'active'
  },
  {
    id: '4',
    name: 'Laptop Stand Adjustable',
    sku: 'LSA-004',
    description: 'Aluminum adjustable laptop stand',
    category: 'Electronics',
    quantity: 3,
    minStock: 25,
    maxStock: 75,
    unitPrice: 49.99,
    supplierId: '1',
    lastUpdated: '2024-12-17',
    status: 'active'
  },
  {
    id: '5',
    name: 'Office Desk Lamp LED',
    sku: 'ODL-005',
    description: 'Touch control LED desk lamp with USB port',
    category: 'Electronics',
    quantity: 22,
    minStock: 30,
    maxStock: 80,
    unitPrice: 34.99,
    supplierId: '2',
    lastUpdated: '2024-12-16',
    status: 'active'
  },
  {
    id: '6',
    name: 'Steel Workbench',
    sku: 'SWB-006',
    description: 'Heavy-duty steel workbench with storage',
    category: 'Furniture',
    quantity: 5,
    minStock: 10,
    maxStock: 25,
    unitPrice: 899.99,
    supplierId: '3',
    lastUpdated: '2024-12-15',
    status: 'active'
  }
];