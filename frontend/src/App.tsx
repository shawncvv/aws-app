import React, { useState } from 'react';
import GitHubProfile from './components/GitHubProfile';
import FormManager from './components/FormManager';

function App() {
  const [currentView, setCurrentView] = useState<'github' | 'form'>('github');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">AWS App</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentView('github')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'github'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                GitHub 信息
              </button>
              <button
                onClick={() => setCurrentView('form')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'form'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                表单管理
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 内容区域 */}
      <main>
        {currentView === 'github' ? <GitHubProfile /> : <FormManager />}
      </main>
    </div>
  );
}

export default App
