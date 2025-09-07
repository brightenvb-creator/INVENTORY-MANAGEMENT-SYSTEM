import React from 'react';
import { Clock } from 'lucide-react';
import { Product, Supplier } from '../../types';

interface RecentActivityProps {
  products: Product[];
  suppliers: Supplier[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ products, suppliers }) => {
  const getSupplierName = (supplierId: string) => {
    const supplier = suppliers.find(s => s.id === supplierId);
    return supplier?.name || 'Unknown';
  };

  return (
    <div className="space-y-4">
      {products.map((product, index) => (
        <div key={product.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <Clock className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">
              Updated product: {product.name}
            </p>
            <p className="text-xs text-gray-500">
              Supplier: {getSupplierName(product.supplierId)} • {product.lastUpdated}
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-gray-900">{product.quantity} units</div>
            <div className="text-xs text-gray-500">${product.unitPrice}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentActivity;