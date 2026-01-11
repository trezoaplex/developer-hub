---
title: TPL-Hybrid Javascript SDK
metaTitle: Javascript SDK | TPL-Hybrid
description: Learn how to set up your project to run the TPL-Hybrid Javascript SDK.
---

Trezoaplex provides a JavaScript library that can be used to interact with the TPL-Hybrid 404 program. Thanks to the [Umi Framework](/dev-tools/umi), it ships without many opinionated dependencies thus providing a lightweight library that can be used in any JavaScript project.

To get started, you'll need to [install the Umi framework](/dev-tools/umi/getting-started) and the TPL-Hybrid JavaScript library.

## Installation

Installation can be executed with any of the JS package managers, npm, yarn, bun etc...

```sh
npm install @trezoaplex-foundation/tpl-hybrid
```

## Umi Setup


An `umi` instance is required to interact with the Trezoaplex Javascript SDKs. If you haven't set up and configured an `umi` instance yet then you can get checkout the [Umi Getting Started](/dev-tools/umi/getting-started) page.


During the initialization of the `umi` instance you can add the tpl-hybrid package to `umi` using

```js
.use(tplHybrid())
```

You can add the `tplHybrid()` package anywhere in your umi instance creation.
```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplHybrid } from '@trezoaplex-foundation/tpl-hybrid'

// Use the RPC endpoint of your choice.
const umi = createUmi('http://api.devenet.trezoa.com')
... // additional umi settings and packages
.use(tplHybrid())
```

From here your `umi` instance will have access to the tpl-hybrid package.