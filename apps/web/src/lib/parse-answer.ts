import type { AnswerPiece, Citation } from "@/lib/citation";

/** Splits an answer into text and citations, and numbers each citation once. */
export function parseAnswer(answer: string) {
  // A citation can arrive split in two chunks: hide it until its bracket closes.
  const visible = answer.replace(/\s*\[[^\]]*$/, "");
  const citations: Citation[] = [];
  const pieces: AnswerPiece[] = [];
  let position = 0;

  for (const match of visible.matchAll(/\s*\[([A-Z]+-\d+) § ([^\]]+)\]/g)) {
    const [whole, docId, heading] = match;
    let citation = citations.find(
      (known) => known.docId === docId && known.heading === heading,
    );
    if (!citation) {
      citation = { docId, heading, number: citations.length + 1 };
      citations.push(citation);
    }
    pieces.push({ text: visible.slice(position, match.index) }, { citation });
    position = match.index + whole.length;
  }
  pieces.push({ text: visible.slice(position) });

  return { pieces, citations };
}
