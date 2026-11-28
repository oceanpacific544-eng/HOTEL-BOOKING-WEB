import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, MapPin, Phone, Mail, Check, MessageCircle } from 'lucide-react';
import { REVIEWS_DATA } from '../data/hotelData';
import { PageId, SITE_PAGES_MANIFEST } from '../data/customerData';

interface TestimonialsAndFooterProps {
  onNotify: (message: string) => void;
  onOpenReserve: () => void;
  onNavigatePage: (page: PageId) => void;
  showTestimonials?: boolean;
}

export const TestimonialsAndFooter: React.FC<TestimonialsAndFooterProps> = ({
  onNotify,
  onOpenReserve,
  onNavigatePage,
  showTestimonials = true,
}) => {
  const [startIndex, setStartIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  const visibleReviews = [0, 1, 2].map(
    (offset) => REVIEWS_DATA[(startIndex + offset) % REVIEWS_DATA.length]
  );

  const handlePrevReviews = () => {
    setStartIndex((prev) => (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length);
  };

  const handleNextReviews = () => {
    setStartIndex((prev) => (prev + 1) % REVIEWS_DATA.length);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(newsletterEmail.trim())) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubscribed(true);
    onNotify('Subscribed to The Aurelia seasonal dispatches.');
  };

  return (
    <>
      {/* Verified Guest Testimonials */}
      {showTestimonials && (
        <section id="reviews" className="border-t border-[#E6E0D4] bg-[#F3EFE6]/55 py-20 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <div className="flex flex-col gap-6 border-b border-[#E6E0D4] pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
                  Verified Guest Ledger
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-[#0B132B] text-balance">
                  Reflections From Recent Stays
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-medium tabular-nums text-[#0B132B]/70">
                  4.96 / 5.0 Average Rating
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevReviews}
                    aria-label="Previous guest reviews"
                    className="flex h-10 w-10 items-center justify-center border border-[#E6E0D4] bg-white text-[#0B132B] transition-colors hover:border-[#0B132B] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextReviews}
                    aria-label="Next guest reviews"
                    className="flex h-10 w-10 items-center justify-center border border-[#E6E0D4] bg-white text-[#0B132B] transition-colors hover:border-[#0B132B] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between border border-[#E6E0D4] bg-white p-7"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E6E0D4] pb-4">
                      <div
                        className="flex items-center gap-1 text-[#C6A45C]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs tabular-nums text-[#0B132B]/60">
                        {review.stayCategory} · {review.nights} Nights
                      </span>
                    </div>

                    <blockquote className="mt-5 font-display text-xl leading-relaxed text-[#0B132B]">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-6 border-t border-[#E6E0D4] pt-4">
                    <p className="text-sm font-semibold text-[#0B132B]">{review.guestName}</p>
                    <p className="mt-0.5 text-xs text-[#0B132B]/60">
                      {review.origin} · Verified Stay, {review.dateLabel}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Structured Multi-Column Footer & 8-Page Directory */}
      <footer id="location" className="border-t border-[#E6E0D4] bg-[#0B132B] text-[#FAF8F4]">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Column 1: Brand & Address */}
            <div className="lg:col-span-4">
              <p className="font-display text-2xl font-semibold tracking-[0.14em] text-[#FAF8F4]">
                THE AURELIA
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF8F4]/75">
                An independent lakefront palace residence crafted from local sandstone and quiet courtyards along the western shore of Lake Pichola.
              </p>

              <div className="mt-6 space-y-3 text-sm text-[#FAF8F4]/80">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45C]" />
                  <span>
                    No. 14 Jagdish Ghat Road, Lake Pichola,
                    <br />
                    Udaipur, Rajasthan 313001, India
                  </span>
                </p>
                <a
                  href="tel:+912942428800"
                  className="flex items-center gap-2.5 tabular-nums transition-colors hover:text-[#C6A45C]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C6A45C]" />
                  <span>+91 294 242 8800 (24-Hour Concierge)</span>
                </a>
                <a
                  href="https://wa.me/912942428800?text=Hello%20The%20Aurelia%20Concierge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-[#C6A45C]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C6A45C]" />
                  <span>WhatsApp Concierge Support</span>
                </a>
                <a
                  href="mailto:concierge@theaureliaudaipur.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-[#C6A45C]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C6A45C]" />
                  <span>concierge@theaureliaudaipur.com</span>
                </a>
              </div>
            </div>

            {/* Column 2: All 8 Pages Directory */}
            <div className="lg:col-span-4">
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C6A45C]">
                8-Page Site Directory
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[#FAF8F4]/75 sm:grid-cols-2">
                {SITE_PAGES_MANIFEST.map((page) => (
                  <li key={page.id}>
                    <button
                      type="button"
                      onClick={() => onNavigatePage(page.id)}
                      className="text-left transition-colors hover:text-[#C6A45C] cursor-pointer"
                    >
                      <span className="mr-1.5 tabular-nums text-xs text-[#C6A45C]/80">
                        {page.numberLabel}.
                      </span>
                      {page.title}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={onOpenReserve}
                className="mt-5 inline-flex border border-[#C6A45C]/60 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#C6A45C] transition-colors hover:bg-[#C6A45C] hover:text-[#0B132B] cursor-pointer"
              >
                Direct Reservation
              </button>
            </div>

            {/* Column 3: Newsletter Signup */}
            <div className="lg:col-span-4">
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C6A45C]">
                Seasonal Dispatches
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F4]/75">
                Receive quarterly notes on winter courtyard concerts, chef residencies, and private villa releases.
              </p>

              {newsletterSubscribed ? (
                <div className="mt-5 flex items-center gap-3 border border-[#C6A45C]/60 bg-[#FAF8F4]/5 px-4 py-3.5 text-sm text-[#FAF8F4]">
                  <Check className="h-4 w-4 shrink-0 text-[#C6A45C]" />
                  <span>
                    Thank you. Dispatches will arrive at{' '}
                    <strong className="font-medium text-[#C6A45C]">{newsletterEmail}</strong>.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate className="mt-5">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address for seasonal dispatches
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                      placeholder="Enter your email"
                      className="h-11 flex-1 border border-[#FAF8F4]/25 bg-[#FAF8F4]/5 px-3.5 text-sm text-[#FAF8F4] placeholder:text-[#FAF8F4]/45 focus:border-[#C6A45C] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-11 bg-[#C6A45C] px-5 text-xs font-semibold tracking-wider uppercase text-[#0B132B] transition-colors hover:bg-[#d5b571] whitespace-nowrap cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="mt-2 text-xs text-[#E8A0A0]">{newsletterError}</p>
                  )}
                </form>
              )}
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FAF8F4]/15 pt-8 text-xs text-[#FAF8F4]/55 sm:flex-row sm:items-center">
            <p>© 2026 The Aurelia Udaipur · Cooltech Rise Hospitality Group.</p>
            <p className="tabular-nums">8 / 8 Pages Active · 24.5764° N, 73.6808° E</p>
          </div>
        </div>
      </footer>
    </>
  );
};
