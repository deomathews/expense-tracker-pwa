
import React, { useState, useMemo } from 'react';
import { type Expense } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import TotalExpenses from './components/TotalExpenses';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Instructions from './components/Instructions';
import DeploymentGuide from './components/DeploymentGuide';

const App: React.FC = () => {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('expenses', []);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showDeploymentGuide, setShowDeploymentGuide] = useState(false);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
    };
    setExpenses(prevExpenses => [newExpense, ...prevExpenses]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prevExpenses => prevExpenses.filter(expense => expense.id !== id));
  };

  const total = useMemo(() => {
    return expenses.reduce((acc, expense) => acc + expense.amount, 0);
  }, [expenses]);

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <div className="container mx-auto max-w-lg p-4">
        <Header />
        <main className="mt-6 space-y-8">
          {showInstructions && <Instructions onClose={() => setShowInstructions(false)} onDeployClick={() => setShowDeploymentGuide(true)} />}
          {showDeploymentGuide && <DeploymentGuide onClose={() => setShowDeploymentGuide(false)} />}

          <TotalExpenses total={total} />
          <ExpenseForm addExpense={addExpense} />
          <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
        </main>
      </div>
    </div>
  );
};

export default App;
