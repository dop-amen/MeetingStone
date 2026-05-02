"use client";
import { Gem } from "lucide-react";

import { useState } from "react";
import { Settings, ChevronLeft, ChevronRight } from "lucide-react";

interface ProfileHeaderProps {
  name: string;
  age: number;
  personality: string;
  bio: string;
  images: string[];
}

export function ProfileHeader({
  name,
  age,
  personality,
  bio,
  images,
}: ProfileHeaderProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      {/* Hero Image Carousel */}
      <div className="relative h-80 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div
              key={index}
              className="h-full w-full flex-shrink-0"
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          ))}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/30 p-2 backdrop-blur-sm transition-colors hover:bg-background/50"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/30 p-2 backdrop-blur-sm transition-colors hover:bg-background/50"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </>
        )}

        {/* Image Indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-20 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`h-1 rounded-full transition-all ${
                  index === currentImageIndex
                    ? "w-6 bg-foreground"
                    : "w-1 bg-foreground/40"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Settings Button */}
        {/* Top bar */}
<div className="absolute left-0 right-0 top-4 flex items-center justify-between px-4">
  <div className="flex items-center gap-2 rounded-full bg-background/30 px-3 py-2 backdrop-blur-sm">
    <Gem className="h-5 w-5 text-foreground" />
    <span className="text-sm font-semibold text-foreground">Meeting Stone</span>
  </div>
  <button
    className="rounded-full bg-background/30 p-2.5 backdrop-blur-sm transition-colors hover:bg-background/50"
    aria-label="Settings"
  >
    <Settings className="h-5 w-5 text-foreground" />
  </button>
</div>
      </div>

      {/* Profile Info */}
      <div className="relative -mt-12 px-5">
        <div className="flex items-end gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {name}
          </h1>
          <span className="mb-1 text-xl text-muted-foreground">{age}</span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-sm text-foreground/80">
            {personality}
          </span>
        </div>

        {bio && (
          <p className="mt-4 leading-relaxed text-muted-foreground">{bio}</p>
        )}
      </div>
    </div>
  );
}
