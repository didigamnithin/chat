import React from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { Header } from './components/Header';

function App() {
  return (
    <div className="flex h-screen bg-gray-800 text-gray-100 overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col relative max-w-full">
        <Header />
        <div className="flex-1 flex flex-col pt-16">
          <ChatArea />
        </div>
      </main>
    </div>
  );
}

export default App;