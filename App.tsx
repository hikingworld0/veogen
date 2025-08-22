
import React, { useState, useCallback } from 'react';
import { PromptInput } from './components/PromptInput';
import { ImageUploader } from './components/ImageUploader';
import { OptionsPanel } from './components/OptionsPanel';
import { LoadingIndicator } from './components/LoadingIndicator';
import { VideoPlayer } from './components/VideoPlayer';
import { SparklesIcon } from './components/icons';
import { generateVideo } from './services/geminiService';
import { AspectRatio, Resolution } from './types';
import type { VideoOptions, ImageFile } from './types';

function App() {
  const [prompt, setPrompt] = useState<string>('');
  const [image, setImage] = useState<ImageFile | null>(null);
  const [options, setOptions] = useState<VideoOptions>({
    aspectRatio: AspectRatio.SixteenNine,
    enableSound: true,
    resolution: Resolution.FullHD,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt to generate a video.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setGeneratedVideoUrl(null);

    try {
      const videoUrl = await generateVideo(prompt, options, image, setLoadingMessage);
      setGeneratedVideoUrl(videoUrl);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during video generation.");
    } finally {
      setIsLoading(false);
    }
  }, [prompt, options, image]);

  const handleReset = () => {
      setPrompt('');
      setImage(null);
      setError(null);
      setGeneratedVideoUrl(null);
  }

  const renderContent = () => {
    if (isLoading) {
      return <LoadingIndicator message={loadingMessage} />;
    }
    if (generatedVideoUrl) {
      return <VideoPlayer videoUrl={generatedVideoUrl} onReset={handleReset} />;
    }
    return null; // The form is always visible, this just handles the right panel content
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-purple">
            VEO Video Generator
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Bring your creative ideas to life with state-of-the-art video generation.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel: Controls */}
          <div className="flex flex-col gap-6 p-6 bg-gray-800 rounded-lg shadow-lg">
            <PromptInput prompt={prompt} setPrompt={setPrompt} disabled={isLoading} />
            <ImageUploader image={image} setImage={setImage} disabled={isLoading} />
            <OptionsPanel options={options} setOptions={setOptions} disabled={isLoading} />
            {error && <div className="p-3 text-sm text-red-200 bg-red-800 bg-opacity-50 border border-red-700 rounded-lg">{error}</div>}
            <button
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 text-lg font-semibold text-white bg-gradient-to-r from-brand-blue to-brand-purple rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <SparklesIcon className="w-6 h-6" />
              {isLoading ? 'Generating...' : 'Generate Video'}
            </button>
          </div>

          {/* Right Panel: Output */}
          <div className="flex items-center justify-center bg-gray-800 rounded-lg shadow-lg min-h-[400px] lg:min-h-0">
            {renderContent() ? (
                renderContent()
            ) : (
                <div className="text-center text-gray-500 p-8">
                    <h3 className="text-xl font-semibold">Your video will appear here</h3>
                    <p className="mt-2">Fill out the form and click "Generate Video" to start.</p>
                </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
