'use client';

import { useState, useEffect } from 'react';
import { Expense } from '@/types';
import { storageUtils } from '@/lib/storage';
import Navigation from '@/components/Navigation';
import Dashboard from '@/components/Dashboard';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList from '@/components/ExpenseList';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'expenses' | 'add'>('dashboard');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadExpenses = () => {
      try {
        const loadedExpenses = storageUtils.getExpenses();
        setExpenses(loadedExpenses);
      } catch (error) {
        console.error('Error loading expenses:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadExpenses();
  }, []);

  const handleAddExpense = (expense: Expense) => {
    try {
      storageUtils.addExpense(expense);
      setExpenses(prev => [...prev, expense]);
      setActiveTab('dashboard');
    } catch (error) {
      console.error('Error adding expense:', error);
    }
  };

  const handleUpdateExpense = (updatedExpense: Expense) => {
    try {
      storageUtils.updateExpense(updatedExpense);
      setExpenses(prev => 
        prev.map(exp => exp.id === updatedExpense.id ? updatedExpense : exp)
      );
      setEditingExpense(null);
      setActiveTab('expenses');
    } catch (error) {
      console.error('Error updating expense:', error);
    }
  };

  const handleDeleteExpense = (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        storageUtils.deleteExpense(id);
        setExpenses(prev => prev.filter(exp => exp.id !== id));
      } catch (error) {
        console.error('Error deleting expense:', error);
      }
    }
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setActiveTab('add');
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
    setActiveTab('expenses');
  };

  const handleTabChange = (tab: 'dashboard' | 'expenses' | 'add') => {
    if (tab !== 'add') {
      setEditingExpense(null);
    }
    setActiveTab(tab);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your expenses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation activeTab={activeTab} onTabChange={handleTabChange} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard expenses={expenses} />
        )}
        
        {activeTab === 'expenses' && (
          <ExpenseList
            expenses={expenses}
            onEdit={handleEditExpense}
            onDelete={handleDeleteExpense}
          />
        )}
        
        {activeTab === 'add' && (
          <div>
            {editingExpense && (
              <div className="mb-4 flex justify-end">
                <button
                  onClick={handleCancelEdit}
                  className="btn-secondary"
                >
                  Cancel Edit
                </button>
              </div>
            )}
            <ExpenseForm
              onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
              initialData={editingExpense || undefined}
              isEditing={!!editingExpense}
            />
          </div>
        )}
      </main>

      {expenses.length === 0 && activeTab === 'dashboard' && (
        <div className="fixed bottom-6 right-6">
          <button
            onClick={() => setActiveTab('add')}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-colors"
            title="Add your first expense"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}