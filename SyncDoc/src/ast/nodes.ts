import { randomUUID } from 'node:crypto';

/**
 * Supported node types in the SyncDoc AST.
 */
export type NodeType = 'document' | 'heading' | 'paragraph' | 'text';

/**
 * Valid heading levels (H1 through H6).
 */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Common fields shared by every AST node.
 */
export interface BaseNode {
  id: string;
  type: NodeType;
}

/**
 * Leaf node containing plain text content.
 */
export interface TextNode extends BaseNode {
  type: 'text';
  value: string;
}

/**
 * Inline nodes permitted inside block-level nodes.
 */
export type InlineNode = TextNode;

/**
 * Paragraph block node containing inline nodes.
 */
export interface ParagraphNode extends BaseNode {
  type: 'paragraph';
  children: InlineNode[];
}

/**
 * Heading block node with a level (1-6) and inline children.
 */
export interface HeadingNode extends BaseNode {
  type: 'heading';
  level: HeadingLevel;
  children: InlineNode[];
}

/**
 * Block-level nodes permitted at the top level of a document.
 */
export type BlockNode = HeadingNode | ParagraphNode;

/**
 * Root AST node representing an entire SyncDoc document.
 */
export interface DocumentNode extends BaseNode {
  type: 'document';
  children: BlockNode[];
}

/**
 * Union of all SyncDoc AST node types.
 */
export type ASTNode = DocumentNode | BlockNode | InlineNode;

function resolveNodeId(id?: string): string {
  if (id !== undefined) {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new TypeError('Node id must be a non-empty string when provided.');
    }
    return id;
  }
  return randomUUID();
}

/**
 * Creates a validated TextNode.
 */
export function createTextNode(value: string, id?: string): TextNode {
  if (typeof value !== 'string') {
    throw new TypeError('TextNode value must be a string.');
  }
  return {
    id: resolveNodeId(id),
    type: 'text',
    value,
  };
}

/**
 * Creates a validated ParagraphNode.
 */
export function createParagraphNode(
  children: InlineNode[] = [],
  id?: string,
): ParagraphNode {
  if (!Array.isArray(children)) {
    throw new TypeError('ParagraphNode children must be an array.');
  }
  return {
    id: resolveNodeId(id),
    type: 'paragraph',
    children: [...children],
  };
}

/**
 * Creates a validated HeadingNode (level 1-6).
 */
export function createHeadingNode(
  level: HeadingLevel,
  children: InlineNode[] = [],
  id?: string,
): HeadingNode {
  if (!Number.isInteger(level) || level < 1 || level > 6) {
    throw new RangeError(
      `Invalid heading level: ${String(level)}. Expected an integer from 1 to 6.`,
    );
  }
  if (!Array.isArray(children)) {
    throw new TypeError('HeadingNode children must be an array.');
  }
  return {
    id: resolveNodeId(id),
    type: 'heading',
    level,
    children: [...children],
  };
}

/**
 * Creates a validated root DocumentNode.
 */
export function createDocumentNode(
  children: BlockNode[] = [],
  id?: string,
): DocumentNode {
  if (!Array.isArray(children)) {
    throw new TypeError('DocumentNode children must be an array.');
  }
  return {
    id: resolveNodeId(id),
    type: 'document',
    children: [...children],
  };
}

export function isDocumentNode(node: ASTNode): node is DocumentNode {
  return node.type === 'document';
}

export function isHeadingNode(node: ASTNode): node is HeadingNode {
  return node.type === 'heading';
}

export function isParagraphNode(node: ASTNode): node is ParagraphNode {
  return node.type === 'paragraph';
}

export function isTextNode(node: ASTNode): node is TextNode {
  return node.type === 'text';
}
