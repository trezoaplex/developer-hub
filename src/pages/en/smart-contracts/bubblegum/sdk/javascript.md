---
title: TPL-Bubblegum Javascript SDK
metaTitle: Javascript SDK | TPL-Bubblegum
description: Learn how to set up your project to run the TPL-Bubblegum Javascript SDK.
---

Trezoaplex provides a JavaScript library that can be used to interact with the TPL-Bubblegum program. Thanks to the [Umi Framework](/dev-tools/umi), it ships without many opinionated dependencies thus providing a lightweight library that can be used in any JavaScript project.

To get started, you'll need to [install the Umi framework](/dev-tools/umi/getting-started) and the TPL-Bubblegum JavaScript library.

## Installation

Installation can be executed with any of the JS package managers, npm, yarn, bun etc...

```sh
npm install @trezoaplex-foundation/tpl-bubblegum
```

{% quick-links %}

{% quick-link title="typedoc" target="_blank" icon="JavaScript" href="https://tpl-bubblegum.typedoc.trezoaplex.com/" description="TPL-Bubblegum Javascript SDK generated package API documentation." /%}

{% quick-link title="npmjs.com" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/TPL-Bubblegum" description="TPL-Bubblegum Javascript SDK on NPM." /%}

{% /quick-links %}

## Umi Setup

An `umi` instance is required to interact with the Trezoaplex Javascript SDKs. If you haven't set up and configured an `umi` instance yet then you can checkout the [Umi Getting Started](/dev-tools/umi/getting-started) page and configure your RPC endpoint and your `umi` identity/signer.

During the initialization of the `umi` instance you can add the TPL-Bubblegum package to `umi` using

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

From here your `umi` instance will have access to the TPL-Bubblegum package and you start to explore the TPL-Bubblegum feature set.
