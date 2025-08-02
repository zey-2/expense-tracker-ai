'use client';

import { useMemo } from 'react';
import { Expense, ExpenseCategory } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface ExpenseChartProps {
  expenses: Expense[];
}

export default function ExpenseChart({ expenses }: ExpenseChartProps) {
  const chartData = useMemo(() => {
    const categoryTotals: Record<ExpenseCategory, number> = {
      Food: 0,
      Transportation: 0,
      Entertainment: 0,
      Shopping: 0,
      Bills: 0,
      Other: 0,
    };

    expenses.forEach(expense => {
      categoryTotals[expense.category] += expense.amount;
    });

    const total = Object.values(categoryTotals).reduce((sum, amount) => sum + amount, 0);
    
    return Object.entries(categoryTotals)
      .filter(([, amount]) => amount > 0)
      .map(([category, amount]) => ({
        category: category as ExpenseCategory,
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses]);

  const getCategoryColor = (category: ExpenseCategory) => {
    const colors = {
      Food: '#ef4444',
      Transportation: '#3b82f6',
      Entertainment: '#8b5cf6',
      Shopping: '#10b981',
      Bills: '#f59e0b',
      Other: '#6b7280',
    };
    return colors[category];
  };

  const getCategoryIcon = (category: ExpenseCategory) => {
    const icons = {
      Food: '🍽️',
      Transportation: '🚗',
      Entertainment: '🎬',
      Shopping: '🛍️',
      Bills: '📄',
      Other: '📦',
    };
    return icons[category];
  };

  if (chartData.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-gray-900">Spending by Category</h3>
        </div>
        <div className="card-content">
          <div className="text-center py-8">
            <div className="text-gray-400 text-4xl mb-2">📊</div>
            <p className="text-gray-500">No spending data to display</p>
          </div>
        </div>
      </div>
    );
  }

  const maxAmount = Math.max(...chartData.map(item => item.amount));

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-gray-900">Spending by Category</h3>
      </div>
      <div className="card-content">
        <div className="space-y-4">
          {chartData.map((item) => (
            <div key={item.category} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getCategoryIcon(item.category)}</span>
                  <span className="font-medium text-gray-900">{item.category}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">
                    {formatCurrency(item.amount)}
                  </div>
                  <div className="text-sm text-gray-500">
                    {item.percentage.toFixed(1)}%
                  </div>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${(item.amount / maxAmount) * 100}%`,
                    backgroundColor: getCategoryColor(item.category),
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-900">Total Spending</span>
            <span className="text-xl font-bold text-gray-900">
              {formatCurrency(chartData.reduce((sum, item) => sum + item.amount, 0))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}