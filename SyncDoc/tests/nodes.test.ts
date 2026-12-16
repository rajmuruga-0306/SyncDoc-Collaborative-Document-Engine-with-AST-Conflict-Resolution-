import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  createDocumentNode,
  createHeadingNode,
  createParagraphNode,
  createTextNode,
  isDocumentNode,
  isHeadingNode,
  isParagraphNode,
  isTextNode,
} from '../src/index.ts';
import type { HeadingLevel } from '../src/index.ts';

describe('AST Node Model', () => {
  it('creates a TextNode with generated or custom id', () => {
    const autoNode = createTextNode('Hello SyncDoc');
    assert.equal(autoNode.type, 'text');
    assert.equal(autoNode.value, 'Hello SyncDoc');
    assert.ok(autoNode.id.length > 0);

    const customNode = createTextNode('Custom', 'node-1');
    assert.equal(customNode.id, 'node-1');
    assert.equal(customNode.value, 'Custom');
  });

  it('creates a ParagraphNode with inline children', () => {
    const text = createTextNode('Paragraph body');
    const paragraph = createParagraphNode([text], 'p-1');

    assert.equal(paragraph.id, 'p-1');
    assert.equal(paragraph.type, 'paragraph');
    assert.equal(paragraph.children.length, 1);
    assert.equal(paragraph.children[0].value, 'Paragraph body');
  });

  it('creates a HeadingNode for valid levels 1-6', () => {
    for (const level of [1, 2, 3, 4, 5, 6] as HeadingLevel[]) {
      const heading = createHeadingNode(level, [createTextNode(`H${level}`)]);
      assert.equal(heading.type, 'heading');
      assert.equal(heading.level, level);
      assert.equal(heading.children[0].value, `H${level}`);
    }
  });

  it('throws RangeError for invalid heading levels', () => {
    assert.throws(
      () => createHeadingNode(0 as HeadingLevel, []),
      RangeError,
    );
    assert.throws(
      () => createHeadingNode(7 as HeadingLevel, []),
      RangeError,
    );
    assert.throws(
      () => createHeadingNode(2.5 as HeadingLevel, []),
      RangeError,
    );
  });

  it('creates a DocumentNode and identifies node types via type guards', () => {
    const text = createTextNode('Title');
    const heading = createHeadingNode(1, [text]);
    const paragraph = createParagraphNode([createTextNode('Body')]);
    const doc = createDocumentNode([heading, paragraph]);

    assert.equal(isDocumentNode(doc), true);
    assert.equal(isHeadingNode(doc), false);

    assert.equal(isHeadingNode(heading), true);
    assert.equal(isParagraphNode(heading), false);

    assert.equal(isParagraphNode(paragraph), true);
    assert.equal(isTextNode(paragraph), false);

    assert.equal(isTextNode(text), true);
    assert.equal(isDocumentNode(text), false);
  });
});
