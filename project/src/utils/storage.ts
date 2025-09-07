const STORAGE_KEYS = {
  USER: 'inventory_user',
  PRODUCTS: 'inventory_products',
  SUPPLIERS: 'inventory_suppliers'
};

export const storage = {
  getUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },
  
  setUser: (user: any) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
  
  removeUser: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },
  
  getProducts: () => {
    const products = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return products ? JSON.parse(products) : [];
  },
  
  setProducts: (products: any[]) => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },
  
  getSuppliers: () => {
    const suppliers = localStorage.getItem(STORAGE_KEYS.SUPPLIERS);
    return suppliers ? JSON.parse(suppliers) : [];
  },
  
  setSuppliers: (suppliers: any[]) => {
    localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(suppliers));
  }
};