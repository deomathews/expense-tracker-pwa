
import React from 'react';

interface InstructionsProps {
  onClose: () => void;
  onDeployClick: () => void;
}

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const RocketIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a6 6 0 01-7.38 5.84m2.56-5.84a6 6 0 016.38-5.84m-8.96 5.84a6 6 0 01-5.84-7.38m5.84 2.56a6 6 0 015.84 1.38m-5.84-1.38a6 6 0 01-1.38-5.84m-2.56 5.84a6 6 0 01-7.38-5.84m5.84 7.38a6 6 0 01-5.84-1.38" />
    </svg>
);


const Instructions: React.FC<InstructionsProps> = ({ onClose, onDeployClick }) => {
  return (
    <div className="bg-blue-900/50 border border-blue-700 text-blue-200 px-4 py-3 rounded-xl relative shadow-lg" role="alert">
      <div className="flex">
        <div className="py-1">
          <svg className="fill-current h-6 w-6 text-blue-400 mr-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M2.93 17.07A10 10 0 1 1 17.07 2.93 10 10 0 0 1 2.93 17.07zM9 11v4h2v-4H9zm2-6H9v2h2V5z"/>
          </svg>
        </div>
        <div>
          <p className="font-bold">Welcome to the Expense Tracker PWA!</p>
          <p className="text-sm mt-2">This is a fully functional Progressive Web App. You can add it to your phone's home screen for an app-like experience and offline access.</p>

          <p className="font-bold text-sm mt-3">Ready to go live?</p>
          <p className="text-sm mt-1">Click the button below for a step-by-step guide on how to deploy this application to the web for free.</p>

          <button
            onClick={onDeployClick}
            className="w-full flex items-center justify-center bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-900/50 focus:ring-teal-400 transition-colors duration-300 my-3"
          >
            <RocketIcon className="h-5 w-5 mr-2" />
            Deploy this App
          </button>
        </div>
      </div>
      <button
        onClick={onClose}
        className="absolute top-2 right-2 p-1 text-blue-300 hover:text-white"
        aria-label="Close instructions"
      >
        <CloseIcon className="h-5 w-5" />
      </button>
    </div>
  );
};

export default Instructions;
