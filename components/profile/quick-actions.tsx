"use client";

import { QrCode, Sparkles, Menu } from "lucide-react";

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  iconOnly?: boolean;
  onClick?: () => void;
}

const defaultActions: QuickAction[] = [
  {
    icon: <QrCode className="h-5 w-5" />,
    label: "Share Profile",
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    label: "Personality Insights",
  },
  {
    icon: <Menu className="h-5 w-5" />,
    label: "More",
    iconOnly: true,
  },
];

interface QuickActionsProps {
  actions?: QuickAction[];
}

export function QuickActions({ actions = defaultActions }: QuickActionsProps) {
  return (
    <div className="flex items-center gap-2 px-5 py-2">
      {actions.map((action, index) =>
        action.iconOnly ? (
          <button
            key={index}
            onClick={action.onClick}
            className="p-2 text-primary transition-all hover:text-primary/80 active:scale-95"
            aria-label={action.label}
          >
            {action.icon}
          </button>
        ) : (
          <button
            key={index}
            onClick={action.onClick}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-secondary px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-secondary/80 active:scale-95  whitespace-nowrap"
          >
            <span className="text-primary">{action.icon}</span>
            <span>{action.label}</span>
          </button>
        )
      )}
    </div>
  );
}
