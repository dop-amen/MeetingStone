"use client";

import { Pencil } from "lucide-react";

interface Interest {
  label: string;
  icon: string;
}

interface InterestsSectionProps {
  interests: Interest[];
  editable?: boolean;
  onEdit?: () => void;
}

export function InterestsSection({
  interests,
  editable = false,
  onEdit,
}: InterestsSectionProps) {
  return (
    <section className="px-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-foreground">Interests</h2>
        {editable && (
          <button
            onClick={onEdit}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Edit interests"
          >
            <Pencil className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {interests.map((interest, index) => (
          <span
            key={index}
            className="flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-2 text-sm text-foreground transition-colors hover:bg-secondary/80"
          >
            <span>{interest.icon}</span>
            <span>{interest.label}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
