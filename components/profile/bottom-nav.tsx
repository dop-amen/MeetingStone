"use client";

import { Compass, Heart, MessageCircle, User } from "lucide-react";

type NavItem = "discover" | "favorites" | "messages" | "profile";

interface BottomNavProps {
  activeItem: NavItem;
  onNavigate: (item: NavItem) => void;
  unreadMessages?: number;
}

export function BottomNav({
  activeItem,
  onNavigate,
  unreadMessages = 0,
}: BottomNavProps) {
  const navItems: { id: NavItem; icon: React.ReactNode; label: string }[] = [
    { id: "discover", icon: <Compass className="h-6 w-6" />, label: "Discover" },
    { id: "favorites", icon: <Heart className="h-6 w-6" />, label: "Favorites" },
    {
      id: "messages",
      icon: <MessageCircle className="h-6 w-6" />,
      label: "Messages",
    },
    { id: "profile", icon: <User className="h-6 w-6" />, label: "Profile" },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-md items-center justify-around py-2 pb-safe">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`relative flex flex-col items-center gap-1 px-4 py-2 transition-colors ${
              activeItem === item.id
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label={item.label}
            aria-current={activeItem === item.id ? "page" : undefined}
          >
            <span className="relative">
              {item.icon}
              {item.id === "messages" && unreadMessages > 0 && (
                <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                  {unreadMessages > 9 ? "9+" : unreadMessages}
                </span>
              )}
            </span>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
