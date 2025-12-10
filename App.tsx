
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="flex flex-col h-screen bg-slate-100 text-slate-800">
      <Header />
      <main className="flex-grow flex items-center justify-center p-4 overflow-hidden">
        <ChatInterface />
      </main>
      <Footer />
    </div>
  );
};

export default App;
