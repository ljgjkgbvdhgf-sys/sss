
import React, { useState, useCallback } from 'react';
import { transcribeAudio } from './services/geminiService';
import { AppStatus } from './types';
import { Header } from './components/Header';
import { FileDropzone } from './components/FileDropzone';
import { ResultDisplay } from './components/ResultDisplay';
import { TranscribeButton } from './components/TranscribeButton';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [transcription, setTranscription] = useState<string>('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (selectedFile: File | null) => {
    setFile(selectedFile);
    setStatus(AppStatus.IDLE);
    setTranscription('');
    setError(null);
  };

  const handleTranscribe = useCallback(async () => {
    if (!file) {
      setError('Please select a file first.');
      setStatus(AppStatus.ERROR);
      return;
    }

    setStatus(AppStatus.LOADING);
    setError(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        try {
          const base64Audio = (reader.result as string).split(',')[1];
          const resultText = await transcribeAudio(base64Audio, file.type);
          setTranscription(resultText);
          setStatus(AppStatus.SUCCESS);
        } catch (err) {
            console.error(err);
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during transcription.';
            setError(`Failed to process audio. ${errorMessage}`);
            setStatus(AppStatus.ERROR);
        }
      };
      reader.onerror = () => {
        setError('Failed to read the selected file.');
        setStatus(AppStatus.ERROR);
      };
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      setStatus(AppStatus.ERROR);
    }
  }, [file]);
  
  const resetState = () => {
    setFile(null);
    setTranscription('');
    setStatus(AppStatus.IDLE);
    setError(null);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-2xl mx-auto bg-gray-800 rounded-2xl shadow-2xl shadow-indigo-900/20 overflow-hidden">
        <Header />
        <main className="p-6 sm:p-8 space-y-6">
          <FileDropzone onFileSelect={handleFileSelect} file={file} status={status} />
          
          <div className="flex justify-center">
            <TranscribeButton 
              onClick={handleTranscribe} 
              disabled={!file || status === AppStatus.LOADING}
              isLoading={status === AppStatus.LOADING}
            />
          </div>

          <ResultDisplay 
            status={status} 
            transcription={transcription}
            error={error} 
            onClear={resetState}
            />
        </main>
      </div>
      <footer className="mt-8 text-center text-gray-500 text-sm">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
