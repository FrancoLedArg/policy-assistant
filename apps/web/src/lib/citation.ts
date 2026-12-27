export type Citation = { docId: string; heading: string; number: number };

export type AnswerPiece = { text: string } | { citation: Citation };
