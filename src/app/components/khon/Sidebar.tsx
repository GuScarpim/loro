import { ReactNode } from "react";
import { Search, ChevronRight } from "lucide-react";

interface SidebarProps {
  logo?: ReactNode;
  primaryAction?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

export function Sidebar({ logo, primaryAction, children, footer }: SidebarProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Logo & Primary Action */}
      <div className="p-4 space-y-3 flex-shrink-0">
        {logo}
        {primaryAction}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {children}
      </div>

      {/* Footer */}
      {footer && (
        <div className="p-4 border-t border-gray-100 flex-shrink-0">
          {footer}
        </div>
      )}
    </div>
  );
}

interface SidebarSearchProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function SidebarSearch({ placeholder = "Pesquisar", value, onChange }: SidebarSearchProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
      />
    </div>
  );
}

interface SidebarSectionProps {
  label?: string;
  children: ReactNode;
  collapsible?: boolean;
  defaultOpen?: boolean;
}

export function SidebarSection({ label, children, collapsible = true, defaultOpen = false }: SidebarSectionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  return (
    <div className="mb-2">
      {label && (
        <button
          onClick={() => collapsible && setIsOpen(!isOpen)}
          className={`
            flex items-center justify-between w-full px-3 py-2 mb-1
            text-xs font-semibold text-gray-600 uppercase tracking-wide
            ${collapsible ? "hover:text-gray-800 cursor-pointer" : "cursor-default"}
          `}
        >
          <span>{label}</span>
          {collapsible && (
            <ChevronRight
              className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
            />
          )}
        </button>
      )}
      {(!collapsible || isOpen) && <div className="space-y-0.5">{children}</div>}
    </div>
  );
}

interface SidebarItemProps {
  icon?: ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function SidebarItem({ icon, label, active = false, onClick }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm
        transition-colors duration-150
        ${
          active
            ? "bg-gray-100 text-gray-900 font-medium"
            : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
        }
      `}
    >
      {icon && (
        <span className={`w-5 h-5 flex items-center justify-center flex-shrink-0 ${active ? "text-gray-900" : "text-gray-500"}`}>
          {icon}
        </span>
      )}
      <span className="truncate">{label}</span>
    </button>
  );
}

import * as React from "react";