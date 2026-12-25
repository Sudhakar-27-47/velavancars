import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/ui/container-x";
import { SplitLink } from "@/components/ui/action-button";
import { Eyebrow } from "@/components/ui/decor";
import { BookingBar } from "./BookingBar";
import { BUSINESS } from "@/lib/constants";
import { cars, formatPrice, STARTING_PRICE_LABEL } from "@/data/cars";
import { carEnquiryMessage, createWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import heroCar from "@/assets/hero-car.webp";
import heroCarMobile from "@/assets/hero-car-mobile.webp";

interface Slide {
  eyebrow: string;
  title: string;
  pricePrefix?: string;
  price: string;
  image: string;
  mobileImage?: string;
  cta: { label: string; href: string; external: boolean };
}

/** Welcome slide, then one slide for every car that has a photo. */
const slides: Slide[] = [
  {
    eyebrow: `Self Drive in ${BUSINESS.location.label}`,
    title: "Your Journey, Your\u00a0Car, Your\u00a0Way.",
    pricePrefix: "From",
    price: STARTING_PRICE_LABEL,
    image: heroCar,
    mobileImage: heroCarMobile,
    cta: { label: "Explore Cars", href: "#fleet", external: false },
  },
  ...cars.flatMap((car): Slide[] =>
    car.image
      ? [
          {
            eyebrow: car.category,
            title: car.name,
            price: formatPrice(car.price),
            image: car.image,
            cta: {
              label: "Book on WhatsApp",
              href: createWhatsAppUrl(carEnquiryMessage(car.name)),
              external: true,
            },
          },
        ]
      : [],
  ),
];

const AUTO_ADVANCE_MS = 6000;
const SWIPE_THRESHOLD_PX = 50;

const arrowClass =
  "flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/30 text-white transition-colors duration-300 hover:border-primary hover:bg-primary";

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Later slides load after the page does, so they never compete with the first image.
  const [loadRest, setLoadRest] = useState(false);
  const reduceMotion = useReducedMotion();

  const step = useCallback((delta: number) => {
    setActiveIndex((index) => (index + delta + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const show = () => setLoadRest(true);
    if (document.readyState === "complete") {
      show();
      return;
    }
    window.addEventListener("load", show, { once: true });
    return () => window.removeEventListener("load", show);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => step(1), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [step, paused, reduceMotion, activeIndex]);

  return (
    <section id="top" className="pt-20 lg:pt-24">
      <h1 className="sr-only">
        {BUSINESS.name} — {BUSINESS.tagline} in {BUSINESS.location.label}
      </h1>

      <motion.div
        role="region"
        aria-roledescription="carousel"
        aria-label="Velavan rental cars"
        className="theme-dark relative isolate mx-3 flex h-[calc(100svh-6.5rem)] max-h-[46rem] min-h-[34rem] touch-pan-y flex-col justify-end overflow-hidden rounded-[1.875rem] bg-black text-foreground sm:mx-5 lg:mx-auto lg:max-h-[52rem] lg:w-[calc(100%-6.25rem)] lg:max-w-[100rem] lg:rounded-[2.875rem] xl:h-[calc(100svh-14.5rem)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
        }}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) < Math.abs(info.offset.y)) return;
          if (info.offset.x < -SWIPE_THRESHOLD_PX) step(1);
          if (info.offset.x > SWIPE_THRESHOLD_PX) step(-1);
        }}
      >
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          {slides.map((slide, index) => {
            const isWelcome = index === 0;
            if (!isWelcome && !loadRest) return null;
            return (
              <picture
                key={slide.title}
                className={cn(
                  "absolute transition-[opacity,scale,translate] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  // Car photos sit clear of the copy: above it on phones, to its right on desktop.
                  isWelcome
                    ? "inset-x-0 top-0 h-[66%] mask-b-from-70% md:h-full md:mask-b-from-100%"
                    : "inset-x-0 top-0 h-[57%] mask-b-from-80% sm:h-[68%] sm:mask-b-from-70% lg:inset-y-0 lg:left-[24%] lg:h-full lg:mask-b-from-100% lg:mask-l-from-65%",
                  index === activeIndex
                    ? "opacity-100"
                    : "translate-x-10 scale-105 opacity-0 motion-reduce:translate-x-0 motion-reduce:scale-100",
                )}
              >
                {slide.mobileImage ? (
                  <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
                ) : null}
                <img
                  src={slide.image}
                  alt=""
                  draggable={false}
                  fetchPriority={isWelcome ? "high" : "low"}
                  decoding="async"
                  className={cn(
                    "h-full w-full object-cover",
                    isWelcome && "animate-hero-drift origin-[70%_60%]",
                  )}
                />
              </picture>
            );
          })}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent lg:bg-gradient-to-r lg:from-black/70 lg:via-black/10" />
        </div>

        <div className="flex flex-col gap-7 p-6 sm:p-10 lg:h-full lg:justify-between lg:p-14">
          {/* All copies share one grid cell, so the layout never shifts between slides. */}
          <div className="grid items-end lg:flex-1 lg:items-center">
            {slides.map((slide, index) => (
              <div
                key={slide.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`}
                inert={index !== activeIndex}
                className={cn(
                  "col-start-1 row-start-1 flex max-w-xl flex-col items-start lg:max-w-sm xl:max-w-xl gap-4 transition-[opacity,translate] duration-700 lg:gap-5",
                  index === activeIndex ? "opacity-100" : "translate-y-6 opacity-0",
                )}
              >
                <Eyebrow>{slide.eyebrow}</Eyebrow>
                <h2 className="display-xl">{slide.title}</h2>
                <p className="text-lg font-medium">
                  {slide.pricePrefix ? `${slide.pricePrefix} ` : null}
                  <span className="text-3xl font-bold">{slide.price}</span> / 24 Hours
                </p>
                <SplitLink href={slide.cta.href} external={slide.cta.external} className="mt-1">
                  {slide.cta.label}
                </SplitLink>
              </div>
            ))}
          </div>

          {/* On phones the controls sit left, clear of the floating WhatsApp button. */}
          <div className="flex items-center justify-between gap-4 max-sm:flex-row-reverse max-sm:justify-end">
            <div className="flex gap-1 sm:gap-3" role="group" aria-label="Choose a slide">
              {slides.map((slide, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={slide.title}
                    type="button"
                    aria-current={active}
                    aria-label={`Show slide ${index + 1}: ${slide.title}`}
                    onClick={() => setActiveIndex(index)}
                    className="flex h-11 cursor-pointer items-center justify-center max-sm:px-1.5 sm:h-auto"
                  >
                    <span
                      className={cn(
                        "h-2 rounded-full transition-all duration-300 sm:hidden",
                        active ? "w-7 bg-accent-ink" : "w-2 bg-white/60",
                      )}
                    />
                    <span
                      className={cn(
                        "hidden h-16 w-24 overflow-hidden rounded-2xl border-2 bg-surface-2 transition-[border-color,opacity] duration-300 sm:block lg:h-20 lg:w-32",
                        active
                          ? "border-accent-ink"
                          : "border-white/30 opacity-70 hover:opacity-100",
                      )}
                    >
                      {loadRest ? (
                        <img
                          src={slide.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className={cn(
                            "h-full w-full object-cover",
                            index === 0 && "object-[78%_50%]",
                          )}
                        />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous slide"
                className={arrowClass}
              >
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next slide"
                className={arrowClass}
              >
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <Container className="mt-5">
        <BookingBar />
      </Container>
    </section>
  );
}
