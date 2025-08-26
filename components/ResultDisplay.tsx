
import React from 'react';
import { AppStatus } from '../types';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface ResultDisplayProps {
  status: AppStatus;
  transcription: string;
  error: string | null;
  onClear: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ status, transcription, error, onClear }) => {
  const [isCopied, copy] = useCopyToClipboard();

  if (status === AppStatus.IDLE) {
    return null;
  }
  
  if (status === AppStatus.ERROR && error) {
    return (
      <div className="w-full p-4 bg-red-900/30 border border-red-500/50 rounded-lg">
        <div className="flex items-center">
            <AlertTriangleIcon className="h-6 w-6 text-red-400 mr-3" />
            <div>
                <h3 className="font-semibold text-red-300">Transcription Error</h3>
                <p className="text-red-400 text-sm">{error}</p>
            </div>
        </div>
      </div>
    );
  }

  if (status === AppStatus.SUCCESS) {
    return (
      <div className="w-full space-y-4">
        <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-100">Transcription Result</h2>
            <button
                onClick={onClear}
                className="text-gray-400 hover:text-white transition-colors p-1 rounded-full"
                aria-label="Clear result"
                >
                <XCircleIcon className="w-5 h-5" />
            </button>
        </div>
        <div className="relative w-full p-4 bg-gray-900 border border-gray-700 rounded-lg">
          <p className="text-gray-300 whitespace-pre-wrap font-mono">{transcription}</p>
          <button
            onClick={() => copy(transcription)}
            className="absolute top-2 right-2 p-2 text-gray-400 bg-gray-800 rounded-lg hover:bg-gray-700 hover:text-white transition-all duration-200"
            aria-label="Copy to clipboard"
          >
            {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    );
  }

  return null;
};
