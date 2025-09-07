import React, { useState } from 'react';
import { FileText, Download, Calendar, TrendingUp, Package, Users, DollarSign } from 'lucide-react';
import { useInventory } from '../../hooks/useInventory';
import { exportProductsToCSV, exportSuppliersToCSV, exportToPDF } from '../../utils/exports';

const Reports: React.FC = () => {
  const { products, suppliers, getInventoryReport } = useInventory();
  const [selectedReport, setSelectedReport] = useState('inventory');
  const report = getInventoryReport();

  const handleExportCSV = (type: string) => {
    switch (type) {
      case 'products':
        exportProductsToCSV(products, suppliers);
        break;
      case 'suppliers':
        exportSuppliersToCSV(suppliers);
        break;
      case 'lowstock':
        const lowStockProducts = products.filter(p => p.quantity <= p.minStock);
        exportProductsToCSV(lowStockProducts, suppliers);
        break;
    }
  };

  const handleExportPDF = (elementId: string, filename: string) => {
    exportToPDF(elementId, filename);
  };

  const reportTypes = [
    { id: 'inventory', label: 'Inventory Overview', icon: Package },
    { id: 'suppliers', label: 'Suppliers Report', icon: Users },
    { id: 'lowstock', label: 'Low Stock Report', icon: TrendingUp },
    { id: 'financial', label: 'Financial Summary', icon: DollarSign }
  ];

  const getTopSuppliers = () => {
    const supplierStats = suppliers.map(supplier => {
      const supplierProducts = products.filter(p => p.supplierId === supplier.id);
      const totalValue = supplierProducts.reduce((sum, p) => sum + (p.quantity * p.unitPrice), 0);
      return {
        ...supplier,
        productCount: supplierProducts.length,
        totalValue
      };
    }).sort((a, b) => b.totalValue - a.totalValue);
    
    return supplierStats.slice(0, 5);
  };

  const getLowStockProducts = () => {
    return products.filter(p => p.quantity <= p.minStock);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-gray-500" />
          <span className="text-gray-600">Last updated: {report.lastUpdated}</span>
        </div>
      </div>

      {/* Report Type Selector */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {reportTypes.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSelectedReport(id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedReport === id
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <Icon className="w-6 h-6 mx-auto mb-2" />
              <p className="text-sm font-medium">{label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Report Content */}
      <div id="report-content">
        {selectedReport === 'inventory' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Inventory Overview Report</h2>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleExportCSV('products')}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => handleExportPDF('report-content', 'inventory-report')}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Export PDF</span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              {/* Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-blue-600">{report.totalProducts}</p>
                  <p className="text-blue-800 font-medium">Total Products</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-green-600">${report.totalValue.toLocaleString()}</p>
                  <p className="text-green-800 font-medium">Total Value</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-yellow-600">{report.lowStockItems}</p>
                  <p className="text-yellow-800 font-medium">Low Stock Items</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-purple-600">{report.topCategories.length}</p>
                  <p className="text-purple-800 font-medium">Categories</p>
                </div>
              </div>

              {/* Top Categories */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Categories by Value</h3>
                <div className="space-y-3">
                  {report.topCategories.map((category, index) => (
                    <div key={category.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold bg-${['blue', 'green', 'purple', 'yellow', 'red'][index % 5]}-500`}>
                          {index + 1}
                        </div>
                        <span className="font-medium text-gray-900">{category.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-900">${category.value.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{category.count} items</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedReport === 'suppliers' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Suppliers Report</h2>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleExportCSV('suppliers')}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => handleExportPDF('report-content', 'suppliers-report')}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Export PDF</span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-green-600">{suppliers.length}</p>
                  <p className="text-green-800 font-medium">Total Suppliers</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-blue-600">{suppliers.filter(s => s.status === 'active').length}</p>
                  <p className="text-blue-800 font-medium">Active Suppliers</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-3xl font-bold text-purple-600">{getTopSuppliers()[0]?.productCount || 0}</p>
                  <p className="text-purple-800 font-medium">Max Products</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Suppliers by Inventory Value</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Supplier</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Products</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Total Value</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Last Order</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getTopSuppliers().map((supplier) => (
                        <tr key={supplier.id} className="border-b border-gray-100">
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium text-gray-900">{supplier.name}</div>
                              <div className="text-sm text-gray-500">{supplier.contactPerson}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-900">{supplier.productCount}</td>
                          <td className="py-3 px-4 font-medium text-gray-900">${supplier.totalValue.toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              supplier.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {supplier.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{supplier.lastOrder}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedReport === 'lowstock' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Low Stock Report</h2>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleExportCSV('lowstock')}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => handleExportPDF('report-content', 'lowstock-report')}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Export PDF</span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              {getLowStockProducts().length === 0 ? (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <p className="text-gray-500">No products are currently below minimum stock levels</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Product</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Current Stock</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Min Stock</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Shortage</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Supplier</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getLowStockProducts().map((product) => {
                        const supplier = suppliers.find(s => s.id === product.supplierId);
                        const shortage = product.minStock - product.quantity;
                        return (
                          <tr key={product.id} className="border-b border-gray-100">
                            <td className="py-3 px-4">
                              <div>
                                <div className="font-medium text-gray-900">{product.name}</div>
                                <div className="text-sm text-gray-500">{product.sku}</div>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`font-medium ${product.quantity === 0 ? 'text-red-600' : 'text-yellow-600'}`}>
                                {product.quantity}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-gray-900">{product.minStock}</td>
                            <td className="py-3 px-4">
                              <span className="font-medium text-red-600">{shortage > 0 ? shortage : 0}</span>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{supplier?.name || 'Unknown'}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {selectedReport === 'financial' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Financial Summary</h2>
                <button
                  onClick={() => handleExportPDF('report-content', 'financial-summary')}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                >
                  <FileText className="w-4 h-4" />
                  <span>Export PDF</span>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">${report.totalValue.toLocaleString()}</p>
                  <p className="text-green-800 font-medium">Total Inventory Value</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">
                    ${(products.reduce((sum, p) => sum + p.unitPrice, 0) / products.length || 0).toFixed(2)}
                  </p>
                  <p className="text-blue-800 font-medium">Avg Unit Price</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600">
                    {products.reduce((sum, p) => sum + p.quantity, 0).toLocaleString()}
                  </p>
                  <p className="text-purple-800 font-medium">Total Units</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-2xl font-bold text-yellow-600">
                    ${Math.max(...products.map(p => p.quantity * p.unitPrice)).toLocaleString()}
                  </p>
                  <p className="text-yellow-800 font-medium">Highest Value Item</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Value by Category</h3>
                  <div className="space-y-3">
                    {report.topCategories.map((category, index) => (
                      <div key={category.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-900">{category.name}</span>
                        <div className="text-right">
                          <div className="font-bold text-gray-900">${category.value.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">
                            {((category.value / report.totalValue) * 100).toFixed(1)}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Value Products</h3>
                  <div className="space-y-3">
                    {products
                      .map(p => ({ ...p, totalValue: p.quantity * p.unitPrice }))
                      .sort((a, b) => b.totalValue - a.totalValue)
                      .slice(0, 5)
                      .map((product) => (
                        <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">{product.name}</div>
                            <div className="text-sm text-gray-500">{product.quantity} × ${product.unitPrice}</div>
                          </div>
                          <div className="font-bold text-gray-900">${product.totalValue.toLocaleString()}</div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;