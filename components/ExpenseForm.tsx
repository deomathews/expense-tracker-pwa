
import React, { useState } from 'react';
import { type Expense, ExpenseCategories, type ExpenseCategory } from '../types';

interface ExpenseFormProps {
  addExpense: (expense: Omit<Expense, 'id'>) => void;
}

const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 9a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25V15a.75.75 0 001.5 0v-2.25H15a.75.75 0 000-1.5h-2.25V9z" clipRule="evenodd" />
  </svg>
);


const ExpenseForm: React.FC<ExpenseFormProps> = ({ addExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>(ExpenseCategories[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!description.trim() || !amount || isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid description and a positive amount.');
      return;
    }
    setError('');
    addExpense({
      description,
      amount: numericAmount,
      category,
      date,
    });
    setDescription('');
    setAmount('');
    setCategory(ExpenseCategories[0]);
    setDate(new Date().toISOString().split('T')[0]);
  };

  const inputClasses = "w-full bg-gray-700 border-2 border-gray-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition";
  const labelClasses = "block text-sm font-medium text-gray-300 mb-1";

  return (
    <section>
      <form onSubmit={handleSubmit} className="bg-gray-800 rounded-2xl p-6 shadow-lg space-y-4">
        <h2 className="text-xl font-bold text-white mb-4">Add New Expense</h2>
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
        <div>
          <label htmlFor="description" className={labelClasses}>Description</label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., Coffee"
            className={inputClasses}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="amount" className={labelClasses}>Amount ($)</label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="category" className={labelClasses}>Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
              className={inputClasses}
            >
              {ExpenseCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="date" className={labelClasses}>Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`${inputClasses} [color-scheme:dark]`}
          />
        </div>
        <button
          type="submit"
          className="w-full flex items-center justify-center bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-400 transition-colors duration-300"
        >
          <PlusIcon className="h-6 w-6 mr-2" />
          Add Expense
        </button>
      </form>
    </section>
  );
};

export default ExpenseForm;
