type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className="flex items-start gap-2 max-w-[75%]">
        {!isUser && (
          <div className="w-8 h-8 rounded-full bg-orange-500 flex-shrink-0 flex items-center justify-center text-white text-sm">
            📚
          </div>
        )}
        <div
          className={`px-4 py-2 rounded-2xl ${
            isUser
              ? "bg-orange-500 text-white rounded-br-sm"
              : "bg-gray-200 text-gray-800 rounded-bl-sm"
          }`}
        >
          {message.content}
        </div>
        {isUser && (
          <div className="w-8 h-8 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center text-white text-sm">
            😎
          </div>
        )}
      </div>
    </div>
  );
}
