import { MessageSquare, MoreVertical } from "lucide-react";

interface Chat {
  id: number;
  title: string;
  preview: string;
  time: string;
  active?: boolean;
}

interface ChatListProps {
  chats: Chat[];
  onChatClick?: (chatId: number) => void;
}

export function ChatList({ chats, onChatClick }: ChatListProps) {
  if (chats.length === 0) {
    return (
      <div className="px-3 py-6 text-center">
        <MessageSquare className="w-8 h-8 mx-auto mb-2 text-gray-300" />
        <p className="text-xs text-gray-400">Nenhum chat arquivado</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {chats.map((chat) => (
        <button
          key={chat.id}
          onClick={() => onChatClick?.(chat.id)}
          className={`
            w-full p-3 rounded-lg text-left group
            transition-colors duration-150
            ${
              chat.active
                ? "bg-gray-100"
                : "hover:bg-gray-50"
            }
          `}
        >
          <div className="flex items-start gap-2">
            <MessageSquare className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="text-sm font-medium text-gray-900 truncate">
                  {chat.title}
                </h4>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {chat.time}
                </span>
              </div>
              <p className="text-xs text-gray-500 line-clamp-1">
                {chat.preview}
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                // Handle more options
              }}
              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-200 rounded transition-opacity flex-shrink-0"
            >
              <MoreVertical className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>
        </button>
      ))}
    </div>
  );
}

interface ChatListSectionProps {
  title?: string;
  chats: Chat[];
  onChatClick?: (chatId: number) => void;
}

export function ChatListSection({ title, chats, onChatClick }: ChatListSectionProps) {
  return (
    <div className="mb-4">
      {title && (
        <div className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
          {title}
        </div>
      )}
      <ChatList chats={chats} onChatClick={onChatClick} />
    </div>
  );
}
