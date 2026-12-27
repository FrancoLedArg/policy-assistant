import { FileTextIcon } from "lucide-react";
import { stagger } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/button";
import { MessageFooter } from "@/components/ui/message";
import { useOpenPolicy } from "@/hooks/use-open-policy";
import type { Citation } from "@/lib/citation";

const listVariants = {
  hidden: {},
  visible: { transition: { delayChildren: stagger(0.06) } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0 },
};

/** The citations of a verified answer. They appear one after the other. */
export function CitationList({ citations }: { citations: Citation[] }) {
  const openPolicy = useOpenPolicy();

  return (
    <MessageFooter>
      <m.ul
        aria-label="Fuentes"
        className="flex min-w-0 flex-wrap gap-1.5"
        variants={listVariants}
        initial="hidden"
        animate="visible"
      >
        {citations.map((citation) => (
          <m.li
            key={citation.number}
            className="max-w-full"
            variants={itemVariants}
          >
            <Button
              variant="outline"
              size="xs"
              className="h-auto max-w-full py-1 text-left whitespace-normal"
              onClick={() => openPolicy(citation)}
            >
              <FileTextIcon data-icon="inline-start" />
              {citation.number}. {citation.docId} § {citation.heading}
            </Button>
          </m.li>
        ))}
      </m.ul>
    </MessageFooter>
  );
}
