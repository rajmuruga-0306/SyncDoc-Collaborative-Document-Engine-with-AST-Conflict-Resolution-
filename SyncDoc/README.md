# SyncDoc – Collaborative Document Engine with AST Conflict Resolution

SyncDoc is an AST-based collaborative document engine designed to represent, parse, and serialize structured documents cleanly so future conflict-resolution and synchronization layers can operate on semantic document nodes rather than raw text lines.

## Current Milestone: Document AST Model, Parser, and Serializer

This initial setup provides the foundational AST core:

- **AST Node Model** (`src/ast/nodes.ts`): Strongly typed node definitions (`Document`, `Heading`, `Paragraph`, `Text`), factory constructors with validation, and type guards.
- **Document Parser** (`src/parser/documentParser.ts`): Parses Markdown-style plain text into a validated `DocumentNode` AST.
- **AST Serializer** (`src/serializer/astSerializer.ts`): Serializes `DocumentNode` trees back into canonical Markdown-style text or JSON.
- **Unit Tests** (`tests/`): Automated test suite covering node creation, parsing, and serialization.

## Technology Stack

- **TypeScript + Node.js (>= 24.0.0)** using native ESM, Node.js built-in TypeScript type stripping, and the built-in `node:test` runner.
- **Why this stack:**
  - Discriminated union types make AST node traversal and exhaustive checks safe and predictable as conflict-resolution features are added later.
  - Zero external runtime dependencies keep the foundation lightweight, fast, and directly runnable without third-party build steps.

## Project Structure

```text
SyncDoc/
├── .gitignore
├── package.json
├── tsconfig.json
├── README.md
├── src/
│   ├── index.ts                # Public library exports
│   ├── demo.ts                 # Runnable CLI demonstration
│   ├── ast/
│   │   ├── index.ts
│   │   └── nodes.ts            # AST node types, factories, and type guards
│   ├── parser/
│   │   ├── index.ts
│   │   └── documentParser.ts   # Plain text -> Document AST parser
│   └── serializer/
│       ├── index.ts
│       └── astSerializer.ts    # Document AST -> text & JSON serializers
└── tests/
    ├── nodes.test.ts           # AST node unit tests
    ├── parser.test.ts          # Parser unit tests
    └── serializer.test.ts      # Serializer & round-trip unit tests
```

## Prerequisites

- **Node.js v24.0.0 or higher** (includes native TypeScript execution and `node:test`)

Verify your Node.js version:

```bash
node --version
```

## Setup & Usage

No third-party dependencies need to be installed for this milestone.

### Run the Demo

```bash
npm start
```

### Run Unit Tests

```bash
npm test
```

## Programmatic Example

```ts
import { parseDocument, serializeDocument } from './src/index.ts';

const ast = parseDocument('# Hello SyncDoc\n\nStructured AST editing.');
const output = serializeDocument(ast);
console.log(output);
```
