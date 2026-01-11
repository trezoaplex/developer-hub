---
title: TPL-Bubblegum JavaScript SDK
metaTitle: JavaScript SDK | TPL-Bubblegum
description: Learn how to set up your project to run the TPL-Bubblegum V2 JavaScript SDK.
---

Trezoaplex provides a JavaScript library that can be used to interact with the TPL-Bubblegum program. Thanks to the [Umi framework](/dev-tools/umi), it ships without many opinionated dependencies, thus providing a lightweight library that can be used in any JavaScript project.

To get started, you'll need to [install the Umi framework](/dev-tools/umi/getting-started) and the TPL-Bubblegum JavaScript library.

## Installation

Installation can be executed with any JavaScript package manager (npm, yarn, bun, etc.).
```sh
npm install @trezoaplex-foundation/tpl-bubblegum
```

{% quick-links %}

{% quick-link title="typedoc" target="_blank" icon="JavaScript" href="https://tpl-bubblegum.typedoc.trezoaplex.com/" description="TPL-Bubblegum JavaScript SDK generated package API documentation." /%}

{% quick-link title="npmjs.com" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/tpl-bubblegum" description="TPL-Bubblegum Javascript SDK on NPM." /%}

{% /quick-links %}

## Umi Setup

If you haven't set up and configured an `umi` instance yet, then you can check out the [Umi Getting Started](/dev-tools/umi/getting-started) page.

During the initialization of the `umi` instance, you can add the TPL-Bubblegum package to `umi` using

```js
.use(tplBubblegum())
```

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplBubblegum } from '@trezoaplex-foundation/tpl-bubblegum'

// Use the RPC endpoint of your choice.
const umi = createUmi('http://api.devnet.trezoa.com')
... // additional umi settings, packages, and signers
.use(tplBubblegum())
```

From here, your `umi` instance will have access to the TPL-Bubblegum package, allowing you to explore its features.
