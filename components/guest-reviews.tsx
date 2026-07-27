import Image from "next/image";

type Reviews = ReturnType<typeof import("@/lib/i18n").getDictionary>["reviews"];

export function GuestReviews({ reviews }: { reviews: Reviews }) {
  return (
    <section className="section reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="shell">
        <header className="reviews-header">
          <h2 id="reviews-title">{reviews.heading}</h2>
          <h3>{reviews.subheading}</h3>
          <p>{reviews.intro}</p>
        </header>

        <div className="reviews-grid" aria-label={reviews.listLabel}>
          {reviews.items.map((review) => (
            <ReviewCard review={review} key={review.name} />
          ))}
        </div>

      </div>
    </section>
  );
}

function ReviewCard({
  review,
}: {
  review: Reviews["items"][number];
}) {
  return (
    <article className="review-card">
      <blockquote>
        <span className="review-mark" aria-hidden="true">“</span>
        <p>{review.text}</p>
      </blockquote>
      <footer>
        <strong>{review.name}</strong>
        <span className="review-country">
          <Image src={review.flag} alt="" width={20} height={14} aria-hidden="true" />
          {review.country}
        </span>
        <small>Booking.com</small>
      </footer>
    </article>
  );
}
