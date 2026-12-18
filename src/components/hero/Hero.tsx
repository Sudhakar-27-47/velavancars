import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/ui/container-x";
import { Button, ButtonLink } from "@/components/ui/action-button";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { EASE } from "@/animations/transitions";
import { BUSINESS, DAILY_PRICE_LABEL } from "@/lib/constants";
import { cars } from "@/data/cars";
import heroCar from "@/assets/hero-red-car.webp";

const firstCar = cars[0];
const secondCar = cars[1];

const slides = [
  {
    eyebrow: `Self Drive · ${BUSINESS.location.area}, ${BUSINESS.location.city}`,
    title: "Your Journey, Your Car, Your Way.",
    description: "Clean, well-kept self-drive cars with simple pricing and clear rental terms.",
    stat: DAILY_PRICE_LABEL,
    statLabel: "per 24 hours",
    image: heroCar,
    imageAlt: "Red self-drive car",
    chips: ["Tata Punch", "Maruti WagonR", "300 KM / Day"],
  },
  {
    eyebrow: firstCar?.category ?? "Compact SUV",
    title: firstCar?.name ?? "Tata Punch",
    description: "A compact SUV for your self-drive journey from Tirumangalam, Madurai.",
    stat: `₹${(firstCar?.price ?? BUSINESS.dailyPrice).toLocaleString("en-IN")}`,
    statLabel: `per ${firstCar?.duration ?? "24 Hours"}`,
    image: firstCar?.image ?? heroCar,
    imageAlt: firstCar?.alt ?? "Tata Punch self-drive car",
    chips: [`${firstCar?.includedKm ?? 300} KM Included`, `₹${firstCar?.extraKmPrice ?? 10} / Extra KM`],
  },
  {
    eyebrow: secondCar?.category ?? "Hatchback",
    title: secondCar?.name ?? "Maruti WagonR",
    description: "A practical hatchback with the same simple daily price and included distance.",
    stat: `₹${(secondCar?.price ?? BUSINESS.dailyPrice).toLocaleString("en-IN")}`,
    statLabel: `per ${secondCar?.duration ?? "24 Hours"}`,
    image: secondCar?.image ?? heroCar,
    imageAlt: secondCar?.alt ?? "Maruti WagonR self-drive car",
    chips: [`${secondCar?.includedKm ?? 300} KM Included`, "Check on WhatsApp"],
  },
] as const;

const AUTO_ADVANCE_MS = 6500;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const selectSlide = useCallback((nextIndex: number) => {
    setActiveIndex((currentIndex) => {
      setDirection(nextIndex > currentIndex || (currentIndex === slides.length - 1 && nextIndex === 0) ? 1 : -1);
      return (nextIndex + slides.length) % slides.length;
    });
  }, []);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length);
  }, []);

  const previousSlide = useCallback(() => {
    setDirection(-1);
    setActiveIndex((currentIndex) => (currentIndex - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(nextSlide, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [nextSlide, paused, reduceMotion]);

  const slide = slides[activeIndex] ?? slides[0];

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Velavan rental highlights"
      className="relative min-h-[min(900px,100svh)] overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <h1 className="sr-only">
        {BUSINESS.name} — {BUSINESS.tagline} in {BUSINESS.location.label}
      </h1>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[image:var(--gradient-hero)]" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 -z-10 select-none font-display text-[22vw] leading-none font-extrabold text-foreground/[0.04]"
      >
        {BUSINESS.shortName}
      </span>

      <Container className="flex min-h-[calc(min(900px,100svh)-8rem)] flex-col justify-between gap-7">
        <div className="relative grid flex-1 items-center gap-6 lg:grid-cols-[0.92fr_1.25fr] lg:gap-10">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={`copy-${activeIndex}`}
              custom={direction}
              initial={{ opacity: 0, x: reduceMotion ? 0 : direction * 44 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : direction * -30 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASE }}
              className="z-10 flex flex-col items-start gap-3.5 sm:gap-5"
            >
              <span className="eyebrow">{slide.eyebrow}</span>
              <h2 className="display-xl max-w-2xl text-balance">{slide.title}</h2>
              <p className="max-w-md text-base text-muted-foreground sm:text-lg">{slide.description}</p>
              <div className="grid w-full grid-cols-2 gap-2.5 pt-1 sm:flex sm:w-auto sm:gap-3">
                <ButtonLink href="#fleet" size="md" className="px-4 sm:h-14 sm:px-9 sm:text-base">
                  Explore Cars
                  <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                </ButtonLink>
                <WhatsAppButton label="WhatsApp" size="md" className="px-4 sm:h-14 sm:px-9 sm:text-base" />
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="relative flex min-h-[220px] touch-pan-y items-center justify-center sm:min-h-[350px] lg:min-h-[510px]"
            drag={reduceMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) nextSlide();
              if (info.offset.x > 70) previousSlide();
            }}
          >
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.img
                key={slide.image}
                src={slide.image}
                alt={slide.imageAlt}
                width={1600}
                height={1008}
                fetchPriority={activeIndex === 0 ? "high" : "auto"}
                initial={{ opacity: 0, x: reduceMotion ? 0 : direction * 110, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: reduceMotion ? 0 : direction * -90, scale: 0.98 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
                className="pointer-events-none absolute max-h-[235px] w-full select-none object-contain drop-shadow-[0_38px_38px_oklch(0.4_0.1_25/0.24)] sm:max-h-[400px] lg:max-h-[560px]"
              />
            </AnimatePresence>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`price-${activeIndex}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE, delay: reduceMotion ? 0 : 0.2 }}
                className="absolute top-0 left-0 z-20 rounded-xl border border-border bg-card/90 px-3 py-2.5 shadow-[var(--shadow-elevate)] backdrop-blur sm:top-5 sm:px-5 sm:py-4"
              >
                <p className="font-display text-2xl font-bold sm:text-3xl">{slide.stat}</p>
                <p className="text-xs text-muted-foreground">{slide.statLabel}</p>
              </motion.div>
            </AnimatePresence>

            <ul className="absolute right-0 bottom-0 z-20 flex max-w-full flex-wrap justify-end gap-2">
              {slide.chips.map((chip) => (
                <li key={chip} className="rounded-full border border-primary/40 bg-background/80 px-3 py-1.5 text-xs font-medium text-primary backdrop-blur sm:px-4 sm:text-sm">
                  {chip}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a slide">
            {slides.map((item, index) => (
              <Button
                key={item.title}
                type="button"
                variant="ghost"
                size="sm"
                role="tab"
                aria-selected={activeIndex === index}
                aria-label={`Show slide ${index + 1}: ${item.title}`}
                onClick={() => selectSlide(index)}
                className={`h-9 min-w-9 px-3 ${activeIndex === index ? "bg-primary text-primary-foreground" : "border border-border"}`}
              >
                {String(index + 1).padStart(2, "0")}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button type="button" variant="outline" size="sm" onClick={previousSlide} aria-label="Previous slide" className="h-11 w-11 px-0">
              <ArrowLeft size={18} aria-hidden="true" />
            </Button>
            <Button type="button" variant="primary" size="sm" onClick={nextSlide} aria-label="Next slide" className="h-11 w-11 px-0">
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">Slide {activeIndex + 1} of {slides.length}: {slide.title}</p>
      </Container>
    </section>
  );
}