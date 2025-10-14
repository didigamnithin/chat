import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../lib/utils';

const MODELS = [
  { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI' },
  { id: 'claude-3', name: 'Claude 3', provider: 'Anthropic' },
  { id: 'gemini-pro', name: 'Gemini Pro', provider: 'Google' },
  { id: 'mistral-large', name: 'Mistral Large', provider: 'Mistral AI' },
  { id: 'grok-1', name: 'Grok', provider: 'xAI' },
];

export function ModelSelector() {
  const [selectedModels, setSelectedModels] = React.useState<string[]>(['gpt-4']);

  const toggleModel = (modelId: string) => {
    setSelectedModels(prev =>
      prev.includes(modelId)
        ? prev.filter(id => id !== modelId)
        : [...prev, modelId]
    );
  };

  return (
    <div className="flex flex-wrap gap-2 p-4 border-b border-gray-200 dark:border-gray-800">
      {MODELS.map((model) => (
        <button
          key={model.id}
          onClick={() => toggleModel(model.id)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors",
            selectedModels.includes(model.id)
              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
              : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
          )}
        >
          <div className={cn(
            "w-4 h-4 rounded-full border-2 flex items-center justify-center",
            selectedModels.includes(model.id)
              ? "border-blue-500"
              : "border-gray-400"
          )}>
            {selectedModels.includes(model.id) && (
              <Check size={12} className="text-blue-500" />
            )}
          </div>
          <span>{model.name}</span>
        </button>
      ))}
    </div>
  );
}