"use client";

import { useState } from "react";
import { ProfileHeader } from "@/components/profile/profile-header";
import { QuickActions } from "@/components/profile/quick-actions";
import { InterestsSection } from "@/components/profile/interests-section";
import { PhotoGallery } from "@/components/profile/photo-gallery";
import { ConversationStarters } from "@/components/profile/conversation-starters";
import { BottomNav } from "@/components/profile/bottom-nav";

// Sample data - in a real app this would come from an API
const profileData = {
  name: "Vincent",
  age: 23,
  personality: "ISFJ, The Defender",
  bio: "Software developer by day, amateur photographer by weekend. I love exploring hidden corners of cities and finding the best local coffee spots.",
  heroImages: [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&crop=faces",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=1000&fit=crop&crop=faces",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=1000&fit=crop&crop=faces",
  ],
  interests: [
    { label: "Politics", icon: "🗳️" },
    { label: "Technology", icon: "💻" },
    { label: "Coding", icon: "👨‍💻" },
    { label: "Photography", icon: "📷" },
    { label: "Coffee", icon: "☕" },
  ],
  photos: [
    {
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=600&fit=crop",
      caption: "Weekend hike in the mountains",
    },
    {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=faces",
      caption: "Coffee shop vibes",
    },
    {
      url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=600&fit=crop",
      caption: "Working on my latest project",
    },
    {
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=600&fit=crop",
      caption: "Travel memories from Portugal",
    },
    {
      url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
      caption: "Live music night",
    },
  ],
  conversationStarters: [
    {
      question: "What I'm reading/watching/learning right now...",
      answer:
        "Currently diving deep into the founding of Apple. The early days of tech companies are fascinating - all that chaos and creativity.",
    },
    {
      question: "A perfect Sunday for me looks like...",
      answer:
        "Waking up without an alarm, a good pour-over coffee, and spending the afternoon exploring a new neighborhood with my camera.",
    },
  ],
};

export default function ProfilePage() {
  const [activeNav, setActiveNav] = useState<
    "discover" | "favorites" | "messages" | "profile"
  >("profile");

  return (
    <div className="min-h-screen bg-background pb-24">

      <ProfileHeader
        name={profileData.name}
        age={profileData.age}
        personality={profileData.personality}
        bio={profileData.bio}
        images={profileData.heroImages}
      />

      <div className="mt-6 space-y-6">
        <QuickActions />

        <InterestsSection interests={profileData.interests} editable />

        <PhotoGallery photos={profileData.photos} editable maxPhotos={4} />

        <ConversationStarters
          prompts={profileData.conversationStarters}
          editable
        />
      </div>

      <BottomNav
        activeItem={activeNav}
        onNavigate={setActiveNav}
        unreadMessages={3}
      />
    </div>
  );
}
