"use client";

import { useState } from "react";
import { Pencil, X } from "lucide-react";

interface Photo {
  url: string;
  caption?: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
  editable?: boolean;
  onEdit?: () => void;
  maxPhotos?: number;
}

export function PhotoGallery({
  photos,
  editable = false,
  onEdit,
  maxPhotos = 5,
}: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const topRow = photos.slice(0, 3);
  const bottomRow = photos.slice(3, 5);
  const hasMore = photos.length > maxPhotos;

  const PhotoCell = ({
    photo,
    index,
    showSeeAll = false,
    className = "",
  }: {
    photo: Photo;
    index: number;
    showSeeAll?: boolean;
    className?: string;
  }) => (
    <button
      key={index}
      onClick={() => setSelectedPhoto(photo)}
      className={`group relative overflow-hidden rounded-xl bg-secondary ${className}`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-[1.03]"
        style={{ backgroundImage: `url(${photo.url})` }}
      />
      {/* gradient overlay always present for caption readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* caption bottom-left */}
      {photo.caption && !showSeeAll && (
        <span className="absolute bottom-2 left-3 right-3 text-left text-xs font-medium text-white leading-snug line-clamp-2">
          {photo.caption}
        </span>
      )}

      {/* see all overlay */}
      {showSeeAll && (
  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
    <span className="text-base font-semibold text-white">See all</span>
  </div>
)}
    </button>
  );

  return (
    <section className="px-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-medium text-foreground">Photos</h2>
        {editable && (
          <button
            onClick={onEdit}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Edit photos"
          >
            <Pencil className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-2">
        {/* Top row: 3 equal columns */}
        {topRow.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {topRow.map((photo, i) => (
              <PhotoCell
                key={i}
                photo={photo}
                index={i}
                className="aspect-[3/4]"
              />
            ))}
          </div>
        )}

        {/* Bottom row: 2 columns, wider aspect */}
        {bottomRow.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {bottomRow.map((photo, i) => {
              const isLast = i === bottomRow.length - 1;
              return (
                <PhotoCell
                  key={i + 3}
                  photo={photo}
                  index={i + 3}
                  showSeeAll={isLast && hasMore}
                  className="aspect-video"
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="absolute right-4 top-4 rounded-full bg-secondary p-2 transition-colors hover:bg-secondary/80"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close"
          >
            <X className="h-5 w-5 text-foreground" />
          </button>
          <div className="max-h-[80vh] max-w-md overflow-hidden rounded-2xl">
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.caption || "Photo"}
              className="h-full w-full object-contain"
            />
            {selectedPhoto.caption && (
              <div className="bg-secondary p-4">
                <p className="text-sm text-foreground">{selectedPhoto.caption}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}