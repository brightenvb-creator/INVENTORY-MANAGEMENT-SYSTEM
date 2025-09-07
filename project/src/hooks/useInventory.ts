import { useState, useEffect } from 'react';
import { Product, Supplier, StockAlert, InventoryReport } from '../types';
import { mockProducts, mockSuppliers } from '../data/mockData';
import { storage } from '../utils/storage';

export const useInventory = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize with mock data if no data exists
    const storedProducts = storage.getProducts();
    const storedSuppliers = storage.getSuppliers();
    
    if (storedProducts.length === 0) {
      storage.setProducts(mockProducts);
      setProducts(mockProducts);
    } else {
      setProducts(storedProducts);
    }
    
    if (storedSuppliers.length === 0) {
      storage.setSuppliers(mockSuppliers);
      setSuppliers(mockSuppliers);
    } else {
      setSuppliers(storedSuppliers);
    }
    
    setLoading(false);
  }, []);

  const updateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    storage.setProducts(newProducts);
  };

  const updateSuppliers = (newSuppliers: Supplier[]) => {
    setSuppliers(newSuppliers);
    storage.setSuppliers(newSuppliers);
  };

  const addProduct = (product: Omit<Product, 'id' | 'lastUpdated'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    updateProducts([...products, newProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const updatedProducts = products.map(product =>
      product.id === id 
        ? { ...product, ...updates, lastUpdated: new Date().toISOString().split('T')[0] }
        : product
    );
    updateProducts(updatedProducts);
  };

  const deleteProduct = (id: string) => {
    updateProducts(products.filter(product => product.id !== id));
  };

  const addSupplier = (supplier: Omit<Supplier, 'id'>) => {
    const newSupplier: Supplier = {
      ...supplier,
      id: Date.now().toString()
    };
    updateSuppliers([...suppliers, newSupplier]);
  };

  const updateSupplier = (id: string, updates: Partial<Supplier>) => {
    const updatedSuppliers = suppliers.map(supplier =>
      supplier.id === id ? { ...supplier, ...updates } : supplier
    );
    updateSuppliers(updatedSuppliers);
  };

  const deleteSupplier = (id: string) => {
    updateSuppliers(suppliers.filter(supplier => supplier.id !== id));
  };

  const getStockAlerts = (): StockAlert[] => {
    return products
      .filter(product => product.quantity <= product.minStock)
      .map(product => {
        const supplier = suppliers.find(s => s.id === product.supplierId);
        const shortage = product.minStock - product.quantity;
        const suggestedReorder = Math.max(shortage, product.maxStock - product.quantity);
        
        let priority: StockAlert['priority'] = 'low';
        if (product.quantity === 0) priority = 'critical';
        else if (product.quantity <= product.minStock * 0.3) priority = 'high';
        else if (product.quantity <= product.minStock * 0.7) priority = 'medium';

        return {
          id: product.id,
          productId: product.id,
          productName: product.name,
          currentStock: product.quantity,
          minStock: product.minStock,
          suggestedReorder,
          priority,
          supplierId: product.supplierId,
          supplierName: supplier?.name || 'Unknown'
        };
      });
  };

  const getInventoryReport = (): InventoryReport => {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, product) => sum + (product.quantity * product.unitPrice), 0);
    const lowStockItems = products.filter(product => product.quantity <= product.minStock).length;
    
    const categoryStats = products.reduce((acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = { count: 0, value: 0 };
      }
      acc[product.category].count += 1;
      acc[product.category].value += product.quantity * product.unitPrice;
      return acc;
    }, {} as Record<string, { count: number; value: number }>);

    const topCategories = Object.entries(categoryStats)
      .map(([name, stats]) => ({ name, ...stats }))
      .sort((a, b) => b.value - a.value);

    return {
      totalProducts,
      totalValue,
      lowStockItems,
      topCategories,
      reorderSuggestions: getStockAlerts(),
      lastUpdated: new Date().toISOString().split('T')[0]
    };
  };

  return {
    products,
    suppliers,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    addSupplier,
    updateSupplier,
    deleteSupplier,
    getStockAlerts,
    getInventoryReport
  };
};