"use client";

import { reviewSummary, reviews } from "@/data/portfolio";
import { ArrowUpRight, ChevronUp, MessagesSquare, Repeat2, ShieldCheck, Star } from "lucide-react";
import { useState } from "react";

const initiallyVisible = 6;
const preferredProjectOrder = [
  "Front End Coding in React.js",
  "Website Development: Image Selection and Manipulation",
  "NBA Cap Tracker Website Enhancement",
  "Website Development Project",
  "Online Learning Platform Development",
  "Webshop Creation and Integration",
];

const reviewPriority = new Map(preferredProjectOrder.map((project, index) => [project, index]));
const orderedReviews = [...reviews].sort(
  (first, second) =>
    (reviewPriority.get(first.project) ?? preferredProjectOrder.length) -
    (reviewPriority.get(second.project) ?? preferredProjectOrder.length),
);

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ReviewWall() {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll ? orderedReviews : orderedReviews.slice(0, initiallyVisible);

  return (
    <div>
      <div className="review-overview" data-reveal>
        <div className="review-score-block">
          <strong>{reviewSummary.averageRating.toFixed(1)}</strong>
          <div>
            <div className="review-overview-stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <span>Average client rating</span>
          </div>
        </div>

        <div className="review-overview-metrics" aria-label="Client review summary">
          <span><ShieldCheck className="h-5 w-5" aria-hidden="true" /><strong>{reviewSummary.total}</strong> verified reviews</span>
          <span><MessagesSquare className="h-5 w-5" aria-hidden="true" /><strong>{reviewSummary.organizations}</strong> organizations</span>
          <span><Repeat2 className="h-5 w-5" aria-hidden="true" /><strong>{reviewSummary.repeatClients}</strong> repeat clients</span>
        </div>
      </div>

      <div id="review-wall-grid" className="review-grid">
        {visibleReviews.map((review, index) => (
          <article
            key={`${review.company}-${review.date}-${review.project}`}
            className={`review-card ${index === 0 ? "review-card--spotlight" : ""} ${index >= initiallyVisible ? "review-card--new" : ""}`}
            data-reveal={index < initiallyVisible ? "" : undefined}
            data-reveal-delay={index < initiallyVisible ? (index % 3) * 70 : undefined}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1 text-amber-400" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span className="verified-pill"><ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Verified</span>
            </div>

            <blockquote className="mt-6 text-[15px] leading-7 text-slate-700">
              “{review.quote}”
            </blockquote>

            <div className="mt-7 border-t border-slate-200 pt-5">
              <div className="review-author-row">
                <span className="review-initials" aria-hidden="true">{getInitials(review.reviewer)}</span>
                <div>
                  <p className="font-bold text-slate-950">{review.reviewer}</p>
                  <p className="mt-1 text-sm text-slate-500">{review.reviewerRole} · {review.company}</p>
                </div>
              </div>
              <div className="review-proof-row">
                <p>{review.project} · {review.date}</p>
                <a
                  href={review.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="review-link"
                  aria-label={`Verify review from ${review.reviewer} at ${review.company} on Riipen`}
                >
                  Verify on Riipen <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visibleReviews.length} of {reviews.length} verified reviews.
      </p>

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => setShowAll((visible) => !visible)}
          className="button button--outline-dark"
          aria-expanded={showAll}
          aria-controls="review-wall-grid"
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
