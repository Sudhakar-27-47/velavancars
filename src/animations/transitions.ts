export const EASE = [0.22, 1, 0.36, 1] as const;

export const reveal = { duration: 0.8, ease: EASE };
export const revealFast = { duration: 0.55, ease: EASE };
export const micro = { duration: 0.28, ease: EASE };

export const viewportOnce = { once: true, amount: 0.25 } as const;
