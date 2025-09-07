export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'staff';
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  description: string;
  category: string;
  quantity: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  supplierId: string;
  lastUpdated: string;
  status: 'active' | 'discontinued' | 'pending';
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  status: 'active' | 'inactive';
  paymentTerms: string;
  lastOrder: string;
}

export interface StockAlert {
  id: string;
  productId: string;
  productName: string;
  currentStock: number;
  minStock: number;
  suggestedReorder: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  supplierId: string;
  supplierName: string;
}

export interface InventoryReport {
  totalProducts: number;
  totalValue: number;
  lowStockItems: number;
  topCategories: Array<{ name: string; count: number; value: number }>;
  reorderSuggestions: StockAlert[];
  lastUpdated: string;
}