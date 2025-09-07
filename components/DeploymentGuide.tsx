import React from 'react';

interface DeploymentGuideProps {
  onClose: () => void;
}

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const DeploymentGuide: React.FC<DeploymentGuideProps> = ({ onClose }) => {
  const codeBlockClass = "bg-gray-900 text-gray-300 p-3 rounded-md text-sm my-2 font-mono whitespace-pre-wrap overflow-x-auto";

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 text-gray-200 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700" role="dialog" aria-modal="true" aria-labelledby="deploy-title">
        <header className="flex items-center justify-between p-4 border-b border-gray-700 sticky top-0 bg-gray-800">
          <h2 id="deploy-title" className="text-xl font-bold text-white">Deploy Your App with Vercel</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-white rounded-full focus:outline-none focus:ring-2 focus:ring-teal-400"
            aria-label="Close deployment guide"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </header>
        <main className="p-6 space-y-6">
          <p>Follow these steps to deploy your Expense Tracker PWA to a live, public URL for free using Vercel. This guide uses a GitHub-based workflow for easy, automatic deployments.</p>

          <div className="space-y-2">
            <h3 className="font-bold text-teal-300">Step 1: Download Your Code</h3>
            <p className="text-sm">Click the "Download ZIP" button in the AI Studio file menu to get all the project files.</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-teal-300">Step 2: Set Up Your Project Locally</h3>
            <ol className="list-decimal list-inside text-sm space-y-2">
              <li><strong>Unzip the file</strong> you just downloaded.</li>
              <li><strong>Install Node.js & Git:</strong> If you don't have them, install Node.js from <a href="https://nodejs.org/" target="_blank" rel="noopener noreferrer" className="text-teal-400 underline">nodejs.org</a> and Git from <a href="https://git-scm.com/" target="_blank" rel="noopener noreferrer" className="text-teal-400 underline">git-scm.com</a>.</li>
              <li><strong>Open your terminal</strong> (like Command Prompt, PowerShell, or Terminal on Mac) and navigate into the unzipped project folder.</li>
              <li><strong>Install dependencies</strong> by running this command:
                <div className={codeBlockClass}>npm install</div>
              </li>
            </ol>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-teal-300">Step 3: Push to GitHub</h3>
             <ol className="list-decimal list-inside text-sm space-y-2">
                <li><strong>Sign up for a free account</strong> at <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="text-teal-400 underline">GitHub</a> and create a new, empty repository.</li>
                <li><strong>In your terminal, initialize Git and push your code.</strong> Replace `YOUR_GITHUB_REPO_URL` with the URL of the repository you just created.</li>
             </ol>
            <div className={codeBlockClass}>
                {`git init -b main\ngit add .\ngit commit -m "Initial commit"\ngit remote add origin YOUR_GITHUB_REPO_URL\ngit push -u origin main`}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-bold text-teal-300">Step 4: Deploy to Vercel</h3>
            <ol className="list-decimal list-inside text-sm space-y-2">
              <li><strong>Sign up for a free account</strong> at <a href="https://vercel.com/" target="_blank" rel="noopener noreferrer" className="text-teal-400 underline">Vercel</a>, choosing to continue with GitHub.</li>
              <li><strong>Import your project:</strong> After signing up, you'll be prompted to import a Git repository. Select the GitHub repository you just created.</li>
              <li><strong>Configure and Deploy:</strong> Vercel will automatically detect that this is a Vite project. The build settings should be pre-filled correctly. You don't need to change anything.</li>
              <li>Just click the **Deploy** button.</li>
              <li>That's it! Vercel will build and deploy your site, giving you a live URL to share.</li>
            </ol>
          </div>

        </main>
        <footer className="p-4 border-t border-gray-700 text-right sticky bottom-0 bg-gray-800">
             <button onClick={onClose} className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-400 transition-colors duration-300">
                Got it, thanks!
            </button>
        </footer>
      </div>
    </div>
  );
};

export default DeploymentGuide;
