
import React from 'react';
import { type Expense } from '../types';

interface ExpenseItemProps {
  expense: Expense;
  deleteExpense: (id:string) => void;
}

const TrashIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 10.23 1.482l.149-.046A12.708 12.708 0 0110 8a12.708 12.708 0 015.986-2.098l.149.046a.75.75 0 10.23-1.482A13.455 13.455 0 0014 4.193v-.443A2.75 2.75 0 0011.25 1h-2.5zM10 12.5a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0v-2.25a.75.75 0 01.75-.75zM8.25 10.5a.75.75 0 00-1.5 0v5.25a.75.75 0 001.5 0v-5.25zm3.5 0a.75.75 0 00-1.5 0v5.25a.75.75 0 001.5 0v-5.25z" clipRule="evenodd" />
        <path d="M3 9.055A7.502 7.502 0 0010 17.5c1.612 0 3.1-.504 4.34-1.355a.75.75 0 00-.59-1.32c-1.09.62-2.352.975-3.75.975a6.002 6.002 0 01-5.416-8.945.75.75 0 00-.83-1.055z" />
    </svg>
);

const CategoryToColorMap: { [key: string]: string } = {
  'Food': 'bg-red-500',
  'Transport': 'bg-blue-500',
  'Housing': 'bg-yellow-500',
  'Utilities': 'bg-green-500',
  'Entertainment': 'bg-purple-500',
  'Health': 'bg-pink-500',
  'Shopping': 'bg-indigo-500',
  'Other': 'bg-gray-500',
};

const ExpenseItem: React.FC<ExpenseItemProps> = ({ expense, deleteExpense }) => {
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(expense.amount);
  
  const categoryColor = CategoryToColorMap[expense.category] || 'bg-gray-500';

  return (
    <div className="flex items-center bg-gray-800 rounded-lg p-4 shadow-sm hover:bg-gray-700 transition-colors duration-200">
      <div className={`w-2 h-10 rounded-full ${categoryColor} mr-4`}></div>
      <div className="flex-grow">
        <p className="font-semibold text-white">{expense.description}</p>
        <div className="flex items-center text-sm text-gray-400 space-x-2">
            <span>{expense.date}</span>
            <span>&bull;</span>
            <span>{expense.category}</span>
        </div>
      </div>
      <div className="text-right flex items-center space-x-3">
        <p className="font-bold text-lg text-teal-300">{formattedAmount}</p>
        <button
            onClick={() => deleteExpense(expense.id)}
            className="text-gray-500 hover:text-red-400 focus:text-red-400 focus:outline-none transition-colors"
            aria-label={`Delete ${expense.description}`}
        >
            <TrashIcon className="h-5 w-5"/>
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
