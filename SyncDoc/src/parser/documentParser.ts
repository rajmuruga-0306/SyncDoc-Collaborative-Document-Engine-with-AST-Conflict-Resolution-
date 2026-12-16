import {
  createDocumentNode,
  createHeadingNode,
  createParagraphNode,
  createTextNode,
} from '../ast/nodes.ts';
import type { BlockNode, DocumentNode, HeadingLevel } from '../ast/nodes.ts';

const HEADING_PATTERN = /^(#{1,6})\s+(.+)$/;

/**
 * Parses a plain-text / Markdown-style document string into a SyncDoc DocumentNode AST.
 *
 * Supported block syntax:
 * - ATX headings (`#` through `######` followed by whitespace and heading text)
 * - Paragraphs (consecutive non-empty, non-heading lines separated by blank lines)
 */
export function parseDocument(input: string): DocumentNode {
  if (typeof input !== 'string') {
    throw new TypeError('Document input must be a string.');
  }

  const normalized = input.replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n');
  const blocks: BlockNode[] = [];
  let paragraphLines: string[] = [];

  const flushParagraph = (): void => {
    if (paragraphLines.length === 0) {
      return;
    }
    const content = paragraphLines.join(' ').trim();
    if (content.length > 0) {
      blocks.push(createParagraphNode([createTextNode(content)]));
    }
    paragraphLines = [];
  };

  for (const rawLine of lines) {
    const trimmedLine = rawLine.trim();

    if (trimmedLine.length === 0) {
      flushParagraph();
      continue;
    }

    const headingMatch = HEADING_PATTERN.exec(trimmedLine);
    if (headingMatch !== null) {
      flushParagraph();
      const level = headingMatch[1].length as HeadingLevel;
      const text = headingMatch[2].trim();
      blocks.push(createHeadingNode(level, [createTextNode(text)]));
      continue;
    }

    paragraphLines.push(trimmedLine);
  }

  flushParagraph();

  return createDocumentNode(blocks);
}
