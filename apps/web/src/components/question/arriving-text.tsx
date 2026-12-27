import * as m from "motion/react-m";

/** Fades in each word as it arrives. */
export function ArrivingText({ text }: { text: string }) {
  return text.match(/\s*\S+|\s+$/g)?.map((word, index) => (
    <m.span
      key={index}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {word}
    </m.span>
  ));
}
