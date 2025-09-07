
import React from 'react';

interface TotalExpensesProps {
  total: number;
}

const TotalExpenses: React.FC<TotalExpensesProps> = ({ total }) => {
  const formattedTotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(total);

  return (
    <section className="bg-gray-800 rounded-2xl p-6 shadow-lg text-center">
      <h2 className="text-lg font-semibold text-gray-400 uppercase tracking-widest">
        Total Expenses
      </h2>
      <p className="mt-2 text-5xl font-bold text-white tracking-tighter">
        {formattedTotal}
      </p>
    </section>
  );
};

export default TotalExpenses;
