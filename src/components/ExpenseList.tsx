'use client';

import { useState, useMemo } from 'react';
import { Expense, ExpenseCategory, ExpenseFilters } from '@/types';
import { formatCurrency, formatDate, filterExpenses, exportToCSV, downloadCSV } from '@/lib/utils';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const categories: ExpenseCategory[] = ['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Other'];

export default function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  const [filters, setFilters] = useState<ExpenseFilters>({});
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'category'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredExpenses = useMemo(() => {
    let filtered = filterExpenses(expenses, filters);
    
    return filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'amount':
          comparison = a.amount - b.amount;
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [expenses, filters, sortBy, sortOrder]);

  const handleExport = () => {
    const csvContent = exportToCSV(filteredExpenses);
    downloadCSV(csvContent, `expenses-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const handleSort = (field: 'date' | 'amount' | 'category') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const clearFilters = () => {
    setFilters({});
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Expenses</h2>
        <button
          onClick={handleExport}
          className="btn-outline"
          disabled={filteredExpenses.length === 0}
        >
          📊 Export CSV
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-gray-900">Filters & Search</h3>
        </div>
        <div className="card-content">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search
              </label>
              <input
                type="text"
                value={filters.searchTerm || ''}
                onChange={(e) => setFilters({ ...filters, searchTerm: e.target.value })}
                placeholder="Search descriptions..."
                className="input"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={filters.category || ''}
                onChange={(e) => setFilters({ 
                  ...filters, 
                  category: e.target.value as ExpenseCategory || undefined 
                })}
                className="input"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={filters.dateRange?.start || ''}
                onChange={(e) => setFilters({ 
                  ...filters, 
                  dateRange: { 
                    start: e.target.value, 
                    end: filters.dateRange?.end || '' 
                  } 
                })}
                className="input"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={filters.dateRange?.end || ''}
                onChange={(e) => setFilters({ 
                  ...filters, 
                  dateRange: { 
                    start: filters.dateRange?.start || '', 
                    end: e.target.value 
                  } 
                })}
                className="input"
              />
            </div>
          </div>
          
          {(filters.searchTerm || filters.category || filters.dateRange?.start || filters.dateRange?.end) && (
            <div className="mt-4">
              <button
                onClick={clearFilters}
                className="btn-secondary text-sm"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              {filteredExpenses.length} Expense{filteredExpenses.length !== 1 ? 's' : ''}
            </h3>
            <div className="flex gap-2 text-sm">
              <span className="text-gray-500">Sort by:</span>
              <button
                onClick={() => handleSort('date')}
                className={`${sortBy === 'date' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
              </button>
              <button
                onClick={() => handleSort('amount')}
                className={`${sortBy === 'amount' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Amount {sortBy === 'amount' && (sortOrder === 'asc' ? '↑' : '↓')}
              </button>
              <button
                onClick={() => handleSort('category')}
                className={`${sortBy === 'category' ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Category {sortBy === 'category' && (sortOrder === 'asc' ? '↑' : '↓')}
              </button>
            </div>
          </div>
        </div>
        <div className="card-content">
          {filteredExpenses.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">💸</div>
              <p className="text-gray-500 text-lg mb-2">No expenses found</p>
              <p className="text-gray-400">
                {expenses.length === 0 
                  ? "Start by adding your first expense!" 
                  : "Try adjusting your filters or search terms."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredExpenses.map((expense) => (
                <div
                  key={expense.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl">
                      {getCategoryIcon(expense.category)}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{expense.description}</h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{expense.category}</span>
                        <span>•</span>
                        <span>{formatDate(expense.date)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        {formatCurrency(expense.amount)}
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => onEdit(expense)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(expense.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}