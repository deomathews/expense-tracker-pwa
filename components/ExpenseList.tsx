
import React from 'react';
import { type Expense } from '../types';
import ExpenseItem from './ExpenseItem';

interface ExpenseListProps {
  expenses: Expense[];
  deleteExpense: (id: string) => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, deleteExpense }) => {
  return (
    <section>
      <h2 className="text-xl font-bold text-white mb-4">History</h2>
      <div className="space-y-3">
        {expenses.length === 0 ? (
          <p className="text-center text-gray-500 bg-gray-800 rounded-lg p-6">
            No expenses added yet.
          </p>
        ) : (
          expenses.map(expense => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              deleteExpense={deleteExpense}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default ExpenseList;
