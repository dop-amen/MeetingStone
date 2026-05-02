"use client";

import { MessageCircle, Pencil } from "lucide-react";

interface ConversationStartersProps {
  prompts: { question: string; answer: string }[];
  editable?: boolean;
  onEdit?: () => void;
}

export function ConversationStarters({
  prompts,
  editable = false,
  onEdit,
}: ConversationStartersProps) {
  return (
    <section className="px-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-medium text-foreground">
            Conversation Starters
          </h2>
        </div>
        {editable && (
          <button
            onClick={onEdit}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Edit conversation starters"
          >
            <Pencil className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-3 space-y-3">
        {prompts.map((prompt, index) => (
          <div
            key={index}
            className="rounded-xl bg-secondary p-4 transition-colors hover:bg-secondary/80"
          >
            <p className="text-lg font-semibold text-primary">{prompt.question}</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {prompt.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
