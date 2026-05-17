interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

export default function SuggestedPrompts({ onSelect }: SuggestedPromptsProps) {
  const prompts = [
    "Roast me – why am I still here?",
    "I have an exam tomorrow, help!",
    "Give me a 5-minute study plan",
    "I just wasted 3 hours on TikTok",
    "What should I study first?",
  ];

  return (
    <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          onClick={() => onSelect(prompt)}
          className="px-3 py-1.5 text-sm bg-gray-200 hover:bg-gray-300 rounded-full whitespace-nowrap text-gray-700 transition-colors"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
