import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseDocument } from '../src/index.ts';

describe('Document Parser', () => {
  it('parses an empty or whitespace-only string into an empty DocumentNode', () => {
    const emptyDoc = parseDocument('');
    assert.equal(emptyDoc.type, 'document');
    assert.deepEqual(emptyDoc.children, []);

    const blankDoc = parseDocument('   \n\n  \t  ');
    assert.equal(blankDoc.type, 'document');
    assert.deepEqual(blankDoc.children, []);
  });

  it('parses headings levels 1 through 6', () => {
    const input = [
      '# Heading 1',
      '## Heading 2',
      '### Heading 3',
      '#### Heading 4',
      '##### Heading 5',
      '###### Heading 6',
    ].join('\n');

    const doc = parseDocument(input);
    assert.equal(doc.children.length, 6);

    doc.children.forEach((node, index) => {
      assert.equal(node.type, 'heading');
      assert.equal(node.level, index + 1);
      assert.equal(node.children.length, 1);
      assert.equal(node.children[0].type, 'text');
      assert.equal(node.children[0].value, `Heading ${index + 1}`);
    });
  });

  it('treats lines with more than 6 hashes or missing space after # as paragraphs', () => {
    const doc = parseDocument('####### Not a heading\n\n#NoSpace');
    assert.equal(doc.children.length, 2);
    assert.equal(doc.children[0].type, 'paragraph');
    assert.equal(doc.children[0].children[0].value, '####### Not a heading');
    assert.equal(doc.children[1].type, 'paragraph');
    assert.equal(doc.children[1].children[0].value, '#NoSpace');
  });

  it('parses single-line and multi-line paragraphs separated by blank lines', () => {
    const input = [
      'First line of paragraph one',
      'second line of paragraph one.',
      '',
      'Second paragraph.',
    ].join('\n');

    const doc = parseDocument(input);
    assert.equal(doc.children.length, 2);

    assert.equal(doc.children[0].type, 'paragraph');
    assert.equal(
      doc.children[0].children[0].value,
      'First line of paragraph one second line of paragraph one.',
    );

    assert.equal(doc.children[1].type, 'paragraph');
    assert.equal(doc.children[1].children[0].value, 'Second paragraph.');
  });

  it('flushes an open paragraph when encountering a heading without a blank line', () => {
    const input = 'Intro text.\n## Section Title\nSection body.';
    const doc = parseDocument(input);

    assert.equal(doc.children.length, 3);
    assert.equal(doc.children[0].type, 'paragraph');
    assert.equal(doc.children[0].children[0].value, 'Intro text.');

    assert.equal(doc.children[1].type, 'heading');
    if (doc.children[1].type === 'heading') {
      assert.equal(doc.children[1].level, 2);
      assert.equal(doc.children[1].children[0].value, 'Section Title');
    }

    assert.equal(doc.children[2].type, 'paragraph');
    assert.equal(doc.children[2].children[0].value, 'Section body.');
  });

  it('normalizes Windows CRLF line endings', () => {
    const doc = parseDocument('# Title\r\n\r\nBody text.\r\n');
    assert.equal(doc.children.length, 2);
    assert.equal(doc.children[0].type, 'heading');
    assert.equal(doc.children[1].type, 'paragraph');
    assert.equal(doc.children[1].children[0].value, 'Body text.');
  });

  it('throws TypeError for non-string input', () => {
    assert.throws(
      () => parseDocument(null as unknown as string),
      TypeError,
    );
  });
});
