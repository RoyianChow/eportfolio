"use client";

import { reviews } from "@/data/portfolio";
import { ArrowUpRight, ChevronUp, MessagesSquare, Star } from "lucide-react";
import { useState } from "react";

const initiallyVisible = 6;

export function ReviewWall() {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll ? reviews : reviews.slice(0, initiallyVisible);

  return (
    <div>
      <div className="review-grid">
        {visibleReviews.map((review, index) => (
          <article
            key={`${review.company}-${review.date}-${review.project}`}
            className={`review-card ${index === 0 ? "review-card--spotlight" : ""}`}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="verified-pill">Verified review</span>
            </div>

            <blockquote className="mt-6 text-[15px] leading-7 text-slate-700">
              “{review.quote}”
            </blockquote>

            <div className="mt-7 border-t border-slate-200 pt-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-bold text-slate-950">{review.reviewer}</p>
                  <p className="mt-1 text-sm text-slate-500">{review.reviewerRole} · {review.company}</p>
                </div>
                <a
                  href={review.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="review-link"
                  aria-label={`Verify review from ${review.reviewer} at ${review.company}`}
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-slate-400">
                {review.project} · {review.date}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => setShowAll((visible) => !visible)}
          className="button button--outline-dark"
          aria-expanded={showAll}
        >
          {showAll ? (
            <>
              Show featured reviews <ChevronUp className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Read all {reviews.length} verified reviews <MessagesSquare className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
