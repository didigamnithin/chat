import React from 'react';
import { Send, Mic, Image } from 'lucide-react';
import { cn } from '../lib/utils';

interface ModelResponse {
  model: string;
  provider: string;
  content: string;
}

export function ChatArea() {
  const [responses, setResponses] = React.useState<ModelResponse[]>([]);
  const [inputValue, setInputValue] = React.useState('');
  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isProcessing) return;

    setIsProcessing(true);
    // Simulate responses from different models
    const mockResponses: ModelResponse[] = [
      {
        model: 'GPT-4',
        provider: 'OpenAI',
        content: 'This is a simulated response from GPT-4...'
      },
      {
        model: 'Claude 3',
        provider: 'Anthropic',
        content: 'Here is Claude 3\'s perspective on the matter...'
      },
      {
        model: 'Grok',
        provider: 'xAI',
        content: 'Grok\'s witty response would go here...'
      }
    ];

    setTimeout(() => {
      setResponses(mockResponses);
      setIsProcessing(false);
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-gray-800">
      <div className="flex-1 overflow-y-auto">
        {responses.length === 0 ? (
          <div className="h-full flex items-center justify-center p-4">
            <h1 className="text-2xl md:text-4xl font-bold text-gray-300 text-center mb-6">How can I help you today?</h1>
            <div className="flex flex-col items-center gap-4">
              <div className="flex justify-center gap-4">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Ask about AI models
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  Learn about features
                </button>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                  Explore Pro plans
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 md:p-6 auto-rows-fr">
            {responses.map((response, index) => (
              <div
                key={index}
                className="bg-gray-700 rounded-lg p-4 overflow-y-auto h-[calc(100vh-300px)] md:h-[calc(100vh-250px)]"
              >
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-600">
                  <span className="font-semibold text-white">{response.model}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-400">{response.provider}</span>
                </div>
                <div className="text-gray-100 whitespace-pre-wrap">
                  {response.content}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-gray-700 p-4">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto w-full">
          <div className="relative flex items-center">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Message EchoChat..."
              rows={1}
              className="w-full pr-24 pl-4 py-3 bg-gray-700 text-white rounded-lg resize-none focus:ring-2 focus:ring-gray-500 border-none placeholder-gray-400"
              style={{ minHeight: '44px' }}
            />
            <div className="absolute right-2 flex items-center gap-2">
              <button
                type="button"
                className="p-1 text-gray-400 hover:text-gray-300 hidden md:block"
                title="Voice input"
              >
                <Mic size={20} />
              </button>
              <button
                type="button"
                className="p-1 text-gray-400 hover:text-gray-300 hidden md:block"
                title="Upload image"
              >
                <Image size={20} />
              </button>
              <button
                type="submit"
                disabled={!inputValue.trim() || isProcessing}
                className={cn(
                  "p-1 text-white rounded transition-colors",
                  inputValue.trim() && !isProcessing
                    ? "hover:text-gray-300"
                    : "opacity-50 cursor-not-allowed"
                )}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}