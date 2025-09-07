import React from 'react';
import { Package, Users, AlertTriangle, TrendingUp, DollarSign, ShoppingCart } from 'lucide-react';
import { useInventory } from '../../hooks/useInventory';
import StatsCard from './StatsCard';
import RecentActivity from './RecentActivity';
import StockAlertsWidget from './StockAlertsWidget';

const Dashboard: React.FC = () => {
  const { products, suppliers, getStockAlerts, getInventoryReport } = useInventory();
  const stockAlerts = getStockAlerts();
  const report = getInventoryReport();

  const stats = [
    {
      title: 'Total Products',
      value: products.length.toString(),
      icon: Package,
      color: 'blue',
      change: '+12%',
      trend: 'up'
    },
    {
      title: 'Total Suppliers',
      value: suppliers.length.toString(),
      icon: Users,
      color: 'green',
      change: '+5%',
      trend: 'up'
    },
    {
      title: 'Low Stock Items',
      value: stockAlerts.length.toString(),
      icon: AlertTriangle,
      color: 'red',
      change: '-8%',
      trend: 'down'
    },
    {
      title: 'Inventory Value',
      value: `$${report.totalValue.toLocaleString()}`,
      icon: DollarSign,
      color: 'purple',
      change: '+15%',
      trend: 'up'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your inventory.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stock Alerts */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Critical Stock Alerts</h2>
            <AlertTriangle className="w-5 h-5 text-red-500" />
          </div>
          <StockAlertsWidget alerts={stockAlerts.slice(0, 5)} />
        </div>

        {/* Top Categories */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Top Categories</h2>
            <TrendingUp className="w-5 h-5 text-blue-500" />
          </div>
          <div className="space-y-4">
            {report.topCategories.slice(0, 5).map((category, index) => (
              <div key={category.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full bg-${['blue', 'green', 'purple', 'yellow', 'red'][index]}-500`}></div>
                  <span className="text-gray-900 font-medium">{category.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{category.count} items</div>
                  <div className="text-xs text-gray-500">${category.value.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <ShoppingCart className="w-5 h-5 text-green-500" />
          </div>
          <RecentActivity products={products.slice(-10)} suppliers={suppliers} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;