
import React from 'react';
import { MicIcon } from './icons/MicIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 p-6 border-b border-gray-700/50">
      <div className="flex items-center justify-center space-x-4">
        <div className="p-2 bg-indigo-500/20 rounded-full">
            <MicIcon className="w-8 h-8 text-indigo-400" />
        </div>
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Hindi MP3 to Text</h1>
            <p className="text-indigo-400 text-sm">Convert Hindi Speech to English Script</p>
        </div>
      </div>
    </header>
  );
};
