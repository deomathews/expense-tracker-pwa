
import React from 'react';

const WalletIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 4H6C3.79 4 2 5.79 2 8v8c0 2.21 1.79 4 4 4h12c2.21 0 4-1.79 4-4V8c0-2.21-1.79-4-4-4zm-1.86 9.77c-.24.2-.57.28-.88.2L4.5 13.55a.5.5 0 0 1-.45-.45L4.5 4.5c0-.28.22-.5.5-.5h13c.28 0 .5.22.5.5v8.5l-1.86.77zM20 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
  </svg>
);


const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-center space-x-3 text-center text-teal-300">
      <WalletIcon className="h-8 w-8" />
      <h1 className="text-3xl font-bold tracking-wider">
        Expense Tracker
      </h1>
    </header>
  );
};

export default Header;
