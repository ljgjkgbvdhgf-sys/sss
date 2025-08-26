
import React from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface TranscribeButtonProps {
    onClick: () => void;
    disabled: boolean;
    isLoading: boolean;
}

export const TranscribeButton: React.FC<TranscribeButtonProps> = ({ onClick, disabled, isLoading }) => {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className="flex items-center justify-center px-8 py-3 w-full sm:w-auto font-semibold text-white bg-indigo-600 rounded-lg shadow-lg hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed disabled:text-gray-400 transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
        >
            {isLoading ? (
                <>
                    <SpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                    Transcribing...
                </>
            ) : (
                'Transcribe Audio'
            )}
        </button>
    );
};
