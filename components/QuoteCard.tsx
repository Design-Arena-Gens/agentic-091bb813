import type { Quote } from "@/data/quotes";
import { cn } from "@/lib/cn";

interface QuoteCardProps {
  quote: Quote;
  className?: string;
}

export function QuoteCard({ quote, className }: QuoteCardProps) {
  return (
    <article
      className={cn(
        "rounded-3xl border border-sand-200 bg-white/80 p-6 shadow-sm backdrop-blur",
        "transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg",
        className
      )}
    >
      <header className="mb-4 flex items-center justify-between gap-4">
        <span className="text-xs uppercase tracking-[0.35em] text-sand-500">
          {quote.category}
        </span>
        <span className="text-xs text-sand-400">{quote.source.reference}</span>
      </header>
      <blockquote className="space-y-4">
        <p className="font-display text-xl leading-relaxed text-sand-800">
          {quote.arabic}
        </p>
        {quote.transliteration ? (
          <p className="text-sm italic text-sand-500">
            {quote.transliteration}
          </p>
        ) : null}
        <p className="text-base leading-relaxed text-sand-900">
          {quote.albanian}
        </p>
      </blockquote>
      <footer className="mt-6 border-t border-sand-100 pt-4 text-sm text-sand-600">
        <p>{quote.context}</p>
        <p className="mt-2 text-xs text-sand-500">
          Burim: <a href={quote.source.url}>{quote.source.label}</a>
        </p>
      </footer>
    </article>
  );
}
