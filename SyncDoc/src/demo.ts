import { parseDocument, serializeDocument, serializeToJSON } from './index.ts';

const sampleSource = `# SyncDoc Architecture

SyncDoc represents collaborative documents as structured Abstract Syntax Trees.

## Core Node Types

Documents are composed of headings, paragraphs, and text leaf nodes.`;

const ast = parseDocument(sampleSource);
const serializedText = serializeDocument(ast);

console.log('=== Parsed Document AST (JSON) ===');
console.log(serializeToJSON(ast));
console.log('\n=== Serialized Document Text ===');
console.log(serializedText);
console.log('\n=== Round-Trip Check ===');
console.log(`Matches normalized source: ${String(serializedText === sampleSource)}`);
