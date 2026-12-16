import { isDocumentNode } from '../ast/nodes.ts';
import type { BlockNode, DocumentNode, InlineNode } from '../ast/nodes.ts';

function assertNever(value: never): never {
  throw new Error(`Unhandled AST node: ${JSON.stringify(value)}`);
}

function serializeInline(node: InlineNode): string {
  switch (node.type) {
    case 'text':
      return node.value;
    default:
      return assertNever(node);
  }
}

function serializeInlineList(nodes: InlineNode[]): string {
  return nodes.map(serializeInline).join('');
}

function serializeBlock(node: BlockNode): string {
  switch (node.type) {
    case 'heading': {
      const prefix = '#'.repeat(node.level);
      const text = serializeInlineList(node.children);
      return text.length > 0 ? `${prefix} ${text}` : prefix;
    }
    case 'paragraph':
      return serializeInlineList(node.children);
    default:
      return assertNever(node);
  }
}

/**
 * Serializes a SyncDoc DocumentNode AST back into canonical Markdown-style text.
 */
export function serializeDocument(document: DocumentNode): string {
  if (!document || !isDocumentNode(document)) {
    throw new TypeError('Expected a valid DocumentNode.');
  }

  return document.children.map(serializeBlock).join('\n\n');
}

/**
 * Serializes a SyncDoc DocumentNode AST into a JSON string.
 */
export function serializeToJSON(
  document: DocumentNode,
  pretty = true,
): string {
  if (!document || !isDocumentNode(document)) {
    throw new TypeError('Expected a valid DocumentNode.');
  }

  return pretty ? JSON.stringify(document, null, 2) : JSON.stringify(document);
}
