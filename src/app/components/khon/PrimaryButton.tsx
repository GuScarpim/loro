import { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
}

export function PrimaryButton({
  children,
  icon,
  onClick,
  fullWidth = false,
  size = "md",
}: PrimaryButtonProps) {
  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      onClick={onClick}
      className={`
        flex items-center justify-center gap-2
        bg-teal-500 hover:bg-teal-600 active:bg-teal-700
        text-white font-medium rounded-lg
        transition-colors duration-150
        focus:outline-none focus:ring-2 focus:ring-teal-500/50
        ${sizeClasses[size]}
        ${fullWidth ? "w-full" : ""}
      `}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}
