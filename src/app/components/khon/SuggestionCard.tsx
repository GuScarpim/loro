import { ReactNode } from "react";

interface SuggestionCardProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  onClick?: () => void;
}

export function SuggestionCard({ icon, title, description, onClick }: SuggestionCardProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-start gap-2 p-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 text-left group"
    >
      {icon && (
        <div className="w-8 h-8 flex items-center justify-center text-gray-600 group-hover:text-teal-600 transition-colors">
          {icon}
        </div>
      )}
      <div>
        <div className="text-sm font-medium text-gray-900 mb-1">{title}</div>
        {description && <div className="text-xs text-gray-500 line-clamp-2">{description}</div>}
      </div>
    </button>
  );
}

interface SuggestionGridProps {
  children: ReactNode;
}

export function SuggestionGrid({ children }: SuggestionGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 w-full max-w-4xl mx-auto">
      {children}
    </div>
  );
}
