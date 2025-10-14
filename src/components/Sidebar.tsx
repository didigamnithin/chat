import React from 'react';
import { PlusCircle, Search, MessageSquare, Settings, Moon, Sun, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export function Sidebar() {
  const [isDark, setIsDark] = React.useState(false);
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  return (
    <div className={cn(
      "flex flex-col h-screen bg-gray-900 text-gray-100 transition-all duration-300 relative",
      isCollapsed ? "w-0" : "w-[260px]",
      "md:relative absolute z-40"
    )}>
      <div className={cn("h-full", isCollapsed && "hidden")}>
        <div className="p-4">
          <button className="w-full flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg py-3 px-4 transition-colors">
            <PlusCircle size={16} />
            New chat
          </button>
        </div>

        <div className="px-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search chats..."
              className="w-full pl-10 pr-4 py-2 bg-gray-700 text-white rounded-lg border-none focus:ring-2 focus:ring-gray-500 placeholder-gray-400"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          {[1, 2, 3].map((chat) => (
            <button
              key={chat}
              className="w-full flex items-center gap-3 px-3 py-3 text-left text-gray-300 hover:bg-gray-700 rounded-lg mb-1 transition-colors"
            >
              <MessageSquare size={16} />
              <span className="truncate">Previous Chat {chat}</span>
            </button>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700 bg-gray-900">
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-2 text-gray-300 hover:text-white">
              <Settings size={16} />
              Settings
            </button>
          </div>
        </div>
      </div>
      
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={cn(
          "absolute top-2 -right-8 p-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors",
          isCollapsed && "-right-10"
        )}
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </div>
  );
}