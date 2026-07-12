import { ExternalLink } from "lucide-react";

type Review = {
  date: string;
  project: string;
  testimonialUrl: string;
  quote: string;
};

type TestimonialCardProps = {
  testimonial: {
    company: string;
    websiteUrl: string;
    reviewer: string;
    reviewerRole: string;
    averageRating: number;
    reviews: Review[];
  };
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const hasWebsite = Boolean(testimonial.websiteUrl);

  return (
    <article className="flex h-full flex-col rounded-[2rem] border border-zinc-200 bg-white p-7 shadow-sm transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-zinc-950/40 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-white/40">
      <div className="flex items-start justify-between gap-5">
        <div>
          <div
            className="flex text-lg text-yellow-500"
            role="img"
            aria-label={`${testimonial.averageRating} star rating`}
          >
            {Array.from({ length: testimonial.averageRating }).map(
              (_, index) => (
                <span key={index} aria-hidden="true">
                  ★
                </span>
              )
            )}
          </div>

          <h3 className="mt-4 text-2xl font-black tracking-tight text-zinc-950 dark:text-white">
            {testimonial.company}
          </h3>

          <p className="mt-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {testimonial.reviewer} • {testimonial.reviewerRole}
          </p>
        </div>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-black text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
          {testimonial.reviews.length} review
          {testimonial.reviews.length > 1 ? "s" : ""}
        </span>
      </div>

      <div className="mt-7 space-y-5">
        {testimonial.reviews.map((review, index) => (
          <div
            key={`${review.date}-${review.project}-${index}`}
            className="rounded-2xl border border-zinc-100 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950/60"
          >
            <p className="text-base leading-7 text-zinc-700 dark:text-zinc-300">
              “{review.quote}”
            </p>

            <div className="mt-4 flex flex-col gap-3 border-t border-zinc-200 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
              <div>
                <p className="text-sm font-bold text-zinc-950 dark:text-white">
                  {review.project}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  {review.date}
                </p>
              </div>

              <a
                href={review.testimonialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-bold text-zinc-900 transition hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-white"
              >
                View testimonial
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-1 items-end">
        {hasWebsite ? (
          <a
            href={testimonial.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Visit company website
            <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <p className="w-full rounded-full bg-zinc-100 px-5 py-3 text-center text-sm font-bold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            Company website not added yet
          </p>
        )}
      </div>
    </article>
  );
}
