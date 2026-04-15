import { ReactNode, useState } from "react";
import { Send, Mic } from "lucide-react";

interface MainPromptInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  actions?: ReactNode;
}

export function MainPromptInput({
  placeholder = "Como posso ajudar você hoje?",
  value: controlledValue,
  onChange,
  onSubmit,
  actions,
}: MainPromptInputProps) {
  const [internalValue, setInternalValue] = useState("");
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleChange = (newValue: string) => {
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const handleSubmit = () => {
    if (value.trim()) {
      onSubmit?.(value);
      if (controlledValue === undefined) {
        setInternalValue("");
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-3">
      <div className="relative bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="flex items-end gap-2 p-3">
          {/* Input Area */}
          <textarea
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={1}
            className="flex-1 resize-none bg-transparent px-2 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none max-h-[200px] overflow-y-auto"
            style={{ minHeight: "40px" }}
          />

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pb-2">
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-50"
            >
              <Mic className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!value.trim()}
              className={`
                p-2 rounded-lg transition-all
                ${
                  value.trim()
                    ? "bg-teal-500 hover:bg-teal-600 text-white"
                    : "bg-gray-100 text-gray-400"
                }
              `}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      {actions && <div className="flex items-center justify-center gap-2">{actions}</div>}
    </div>
  );
}

interface QuickActionProps {
  icon?: ReactNode;
  label: string;
  onClick?: () => void;
}

export function QuickAction({ icon, label, onClick }: QuickActionProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-colors text-sm text-gray-700"
    >
      {icon && <span className="w-4 h-4 text-gray-500">{icon}</span>}
      <span>{label}</span>
    </button>
  );
}
