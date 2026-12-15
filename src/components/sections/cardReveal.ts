import { useReducedMotion, type Variants } from 'framer-motion';

export const cardRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 95,
      damping: 18,
      mass: 0.72,
    },
  },
};

export const cardRevealViewport = { once: true, amount: 0.22 };

export function useCardReveal() {
  const reduceMotion = useReducedMotion();

  return {
    variants: cardRevealVariants,
    initial: reduceMotion ? false : 'hidden',
    whileInView: 'visible',
    viewport: cardRevealViewport,
  } as const;
}
