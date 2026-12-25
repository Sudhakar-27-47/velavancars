import { motion } from "motion/react";
import { useState } from "react";
import { Container } from "@/components/ui/container-x";
import { Panel } from "@/components/ui/decor";
import { Parallax } from "@/components/ui/parallax";
import { SectionHeading } from "@/components/ui/section-heading";
import { FAQItem } from "./FAQItem";
import punch from "@/assets/tata-punch.webp";
import wagonr from "@/assets/wagonr.webp";
import redCar from "@/assets/hero-red-car.webp";
import { faqs } from "@/data/faq";
import { fadeUp } from "@/animations/variants";
import { viewportOnce } from "@/animations/transitions";

const strips = [
  { src: punch, position: "object-[35%_50%]" },
  { src: wagonr, position: "object-[55%_50%]" },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq">
      <Panel tone="blush">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            aria-hidden="true"
            className="relative order-last mx-auto w-full max-w-[36rem] self-start lg:sticky lg:top-32 lg:order-first"
          >
            <div className="flex aspect-[6/5] justify-center gap-[8%] px-[12%]">
              {strips.map((strip) => (
                <div
                  key={strip.src}
                  className="h-full flex-1 skew-x-[14deg] overflow-hidden rounded-2xl"
                >
                  <img
                    src={strip.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full scale-150 -skew-x-[14deg] object-cover ${strip.position}`}
                  />
                </div>
              ))}
            </div>
            <Parallax distance={40} className="absolute inset-x-0 top-[24%]">
              <img
                src={redCar}
                alt=""
                width={1600}
                height={1008}
                loading="lazy"
                decoding="async"
                className="h-auto w-full drop-shadow-2xl"
              />
            </Parallax>
          </motion.div>

          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions, Answered"
              subtitle="Everything about pricing, limits and documents."
            />
            <div>
              {faqs.map((faq, index) => (
                <FAQItem
                  key={faq.question}
                  id={`faq-${index}`}
                  question={faq.question}
                  answer={faq.answer}
                  open={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                />
              ))}
            </div>
          </div>
        </Container>
      </Panel>
    </section>
  );
}
