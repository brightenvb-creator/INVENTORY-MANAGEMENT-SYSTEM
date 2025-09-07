import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { StockAlert } from '../../types';

interface StockAlertsWidgetProps {
  alerts: StockAlert[];
}

const StockAlertsWidget: React.FC<StockAlertsWidgetProps> = ({ alerts }) => {
  const getPriorityColor = (priority: StockAlert['priority']) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  if (alerts.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-gray-500">No critical stock alerts</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div key={alert.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-4 h-4 text-orange-500" />
            <div>
              <p className="text-sm font-medium text-gray-900">{alert.productName}</p>
              <p className="text-xs text-gray-500">Current: {alert.currentStock} | Min: {alert.minStock}</p>
            </div>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(alert.priority)}`}>
            {alert.priority}
          </span>
        </div>
      ))}
    </div>
  );
};

export default StockAlertsWidget;