import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  createDocumentNode,
  createHeadingNode,
  createParagraphNode,
  createTextNode,
  parseDocument,
  serializeDocument,
  serializeToJSON,
} from '../src/index.ts';

describe('AST Serializer', () => {
  it('serializes an empty DocumentNode to an empty string', () => {
    const doc = createDocumentNode([]);
    assert.equal(serializeDocument(doc), '');
  });

  it('serializes headings, paragraphs, and multiple inline text nodes', () => {
    const doc = createDocumentNode([
      createHeadingNode(1, [createTextNode('SyncDoc')]),
      createParagraphNode([
        createTextNode('Hello, '),
        createTextNode('world!'),
      ]),
      createHeadingNode(3, [createTextNode('Details')]),
    ]);

    assert.equal(
      serializeDocument(doc),
      '# SyncDoc\n\nHello, world!\n\n### Details',
    );
  });

  it('supports clean parse -> serialize round-trip', () => {
    const source = [
      '# Document Title',
      '',
      'First paragraph with sample content.',
      '',
      '## Subsection',
      '',
      'Second paragraph.',
    ].join('\n');

    const ast = parseDocument(source);
    const serialized = serializeDocument(ast);

    assert.equal(serialized, source);
  });

  it('serializes DocumentNode AST to valid JSON', () => {
    const doc = createDocumentNode(
      [
        createHeadingNode(2, [createTextNode('Overview', 't-1')], 'h-1'),
        createParagraphNode([createTextNode('Content', 't-2')], 'p-1'),
      ],
      'doc-1',
    );

    const json = serializeToJSON(doc, false);
    const parsed = JSON.parse(json) as {
      id: string;
      type: string;
      children: Array<{ id: string; type: string }>;
    };

    assert.equal(parsed.id, 'doc-1');
    assert.equal(parsed.type, 'document');
    assert.equal(parsed.children.length, 2);
    assert.equal(parsed.children[0].id, 'h-1');
    assert.equal(parsed.children[1].id, 'p-1');
  });
});
