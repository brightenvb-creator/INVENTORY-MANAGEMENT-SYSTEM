import React, { useState } from 'react';
import { AlertTriangle, Package, RefreshCw, CheckCircle } from 'lucide-react';
import { useInventory } from '../../hooks/useInventory';

const StockAlerts: React.FC = () => {
  const { products, suppliers, getStockAlerts, updateProduct } = useInventory();
  const [filter, setFilter] = useState('all');
  const stockAlerts = getStockAlerts();

  const filteredAlerts = stockAlerts.filter(alert => {
    if (filter === 'all') return true;
    return alert.priority === filter;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    const className = "w-5 h-5";
    switch (priority) {
      case 'critical': return <AlertTriangle className={`${className} text-red-600`} />;
      case 'high': return <AlertTriangle className={`${className} text-orange-600`} />;
      case 'medium': return <RefreshCw className={`${className} text-yellow-600`} />;
      default: return <Package className={`${className} text-blue-600`} />;
    }
  };

  const handleReorder = (alert: any) => {
    const product = products.find(p => p.id === alert.productId);
    if (product) {
      const newQuantity = product.quantity + alert.suggestedReorder;
      updateProduct(product.id, { quantity: newQuantity });
    }
  };

  const priorityStats = {
    critical: stockAlerts.filter(a => a.priority === 'critical').length,
    high: stockAlerts.filter(a => a.priority === 'high').length,
    medium: stockAlerts.filter(a => a.priority === 'medium').length,
    low: stockAlerts.filter(a => a.priority === 'low').length
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Stock Alerts</h1>
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <span className="text-lg font-medium text-gray-700">{stockAlerts.length} Alerts</span>
        </div>
      </div>

      {/* Priority Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-red-600">{priorityStats.critical}</p>
              <p className="text-sm text-gray-600">Critical</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-orange-600">{priorityStats.high}</p>
              <p className="text-sm text-gray-600">High</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-orange-500" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-yellow-600">{priorityStats.medium}</p>
              <p className="text-sm text-gray-600">Medium</p>
            </div>
            <RefreshCw className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-blue-600">{priorityStats.low}</p>
              <p className="text-sm text-gray-600">Low</p>
            </div>
            <Package className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex space-x-4">
          {['all', 'critical', 'high', 'medium', 'low'].map(priority => (
            <button
              key={priority}
              onClick={() => setFilter(priority)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === priority
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {priority === 'all' ? 'All Alerts' : `${priority.charAt(0).toUpperCase() + priority.slice(1)} Priority`}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <p className="text-gray-500">No stock alerts for the selected filter</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div key={alert.id} className={`bg-white rounded-lg shadow border-l-4 ${
              alert.priority === 'critical' ? 'border-red-500' :
              alert.priority === 'high' ? 'border-orange-500' :
              alert.priority === 'medium' ? 'border-yellow-500' : 'border-blue-500'
            }`}>
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    {getPriorityIcon(alert.priority)}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{alert.productName}</h3>
                      <p className="text-gray-600">Supplier: {alert.supplierName}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(alert.priority)}`}>
                    {alert.priority.toUpperCase()}
                  </span>
                </div>
                
                <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Current Stock</p>
                    <p className="text-xl font-bold text-gray-900">{alert.currentStock}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Minimum Stock</p>
                    <p className="text-xl font-bold text-gray-900">{alert.minStock}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Suggested Reorder</p>
                    <p className="text-xl font-bold text-blue-600">{alert.suggestedReorder}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg flex items-center">
                    <button
                      onClick={() => handleReorder(alert)}
                      className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Reorder</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StockAlerts;