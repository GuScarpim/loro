import { ReactNode } from "react";
import { ChevronDown, Sparkles } from "lucide-react";

interface TopbarProps {
  modelSelector?: ReactNode;
  actions?: ReactNode;
  userProfile?: ReactNode;
}

export function Topbar({ modelSelector, actions, userProfile }: TopbarProps) {
  return (
    <div className="flex items-center justify-between w-full">
      {/* Left: Model Selector */}
      <div className="flex items-center gap-4">
        {modelSelector}
      </div>

      {/* Center: Actions (optional) */}
      <div className="flex-1 flex items-center justify-center px-4">
        {actions}
      </div>

      {/* Right: User Profile */}
      <div className="flex items-center gap-3">
        {userProfile}
      </div>
    </div>
  );
}

interface ModelSelectorProps {
  modelName: string;
  icon?: ReactNode;
  onClick?: () => void;
}

export function ModelSelector({ modelName, icon, onClick }: ModelSelectorProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
    >
      {icon || <Sparkles className="w-4 h-4 text-blue-500" />}
      <span className="text-sm font-medium text-gray-900">{modelName}</span>
      <ChevronDown className="w-4 h-4 text-gray-400" />
    </button>
  );
}

interface UserProfileProps {
  name: string;
  role?: string;
  avatar?: string;
  onClick?: () => void;
}

export function UserProfile({ name, role, avatar, onClick }: UserProfileProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
    >
      {avatar ? (
        <img
          src={avatar}
          alt={name}
          className="w-8 h-8 rounded-full object-cover"
        />
      ) : (
        <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-medium">
          {name.charAt(0).toUpperCase()}
        </div>
      )}
      <div className="text-left hidden sm:block">
        <div className="text-sm font-medium text-gray-900">{name}</div>
        {role && <div className="text-xs text-gray-500">{role}</div>}
      </div>
      <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:block" />
    </button>
  );
}
