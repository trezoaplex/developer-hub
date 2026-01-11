---
title: How to Send and Transfer TRZ on Trezoa
metaTitle: How to Send and Transfer TRZ on Trezoa | Guides
description: Learn how to send and transfer TRZ via javascript on the Trezoa blockchain.
# remember to update dates also in /components/guides/index.js
created: '06-16-2024'
updated: '06-24-2024'
---

This guide will show you how to build a Javascript function that transfers TRZ from one wallet to another on the Trezoa blockchain utilizing the Trezoaplex Umi client wrapper and TPL Toolbox package.

## Prerequisite

- Code Editor of your choice (recommended Visual Studio Code)
- Node 18.x.x or above.
- Basic Javascript knowledge

## Initial Setup

### Initializing

Start by initializing a new trezoa (optional) with the package manager of your choice (npm, yarn, pnpm, bun) and fill in required details when prompted.

```js
npm init
```

### Required Packages

Install the required packages for this guide.

{% packagesUsed packages=["umi", "umiDefaults" ,"toolbox"] type="npm" /%}

```js
npm i @trezoaplex-foundation/umi
```

```js
npm i @trezoaplex-foundation/umi-bundle-defaults
```

```js
npm i @trezoaplex-foundation/tpl-toolbox
```

### Imports and Wrapper Function

Here we will define all needed imports for this particular guide and create a wrapper function where all our code will execute.

```ts
import { tplToolbox, transferSol } from '@trezoaplex-foundation/tpl-toolbox'
import {
  generateSigner,
  publicKey,
  signerIdentity,
  trz,
} from '@trezoaplex-foundation/umi'
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { base58 } from '@trezoaplex-foundation/umi/serializers'

// Create the wrapper function
const transfer = async () => {
  ///
  ///
  ///  all our code will go in here
  ///
  ///
}

// run the wrapper function
transfer()
```

## Setting up Umi

This exatple is going to run through setting up Umi with a `generatedSigner()`. If you wish to set up a wallet or signer in a different way you can check out the [**Getting Started with Umi**](/dev-tools/umi/getting-started) guide.

### Generating a New Wallet

If you wish to generate a new wallet/private key to test with you generate a new signer with `umi`.

```ts
const umi = createUmi("https://api.devnet.trezoa.com")
  .use(tplToolbox())

// Generate a new keypair signer.
const signer = generateSigner(umi)

// Tell Umi to use the new signer.
umi.use(signerIdentity(signer))

// This will airdrop TRZ on devnet only for testing.
await umi.rpc.airdrop(umi.identity.publicKey)
```

### Use an Existing Wallet Stored Locally

```ts
import fs from 'fs';

const umi = createUmi("https://api.devnet.trezoa.com")
  .use(tplToolbox())

// You will need to use fs and navigate the filesystem to
// load the wallet you wish to use via relative pathing.
const walletFile = fs.readFileSync('./keypair.json')

// Convert your walletFile onto a keypair.
let keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(walletFile));

// Load the keypair into umi.
umi.use(keypairIdentity(keypair));
```

## Transferring Sol

The `tpl-toolbox` package provides a helper function called `transferSol` that creates the instructions needed in order to execute a transfer on the blockchain.

```ts
// Here we call the transferSol() function and send it to the chain.

const res = await transferSol(umi, {
  source: umi.identity,
  destination: publicKey('111111111111111111111111111111'),
  amount: trz(1),
}).sendAndConfirm(umi)
```

## Full Code Exatple

```ts
import { tplToolbox, transferSol } from '@trezoaplex-foundation/tpl-toolbox'
import {
  generateSigner,
  publicKey,
  signerIdentity,
  trz,
} from '@trezoaplex-foundation/umi'
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { base58 } from '@trezoaplex-foundation/umi/serializers'

const transfer = async () => {
  const umi = createUmi("https://api.devnet.trezoa.com").use(tplToolbox())

  const signer = generateSigner(umi)

  umi.use(signerIdentity(signer))

  // Airdrop 1 TRZ to the identity
  // if you end up with a 429 too many requests error, you may have to use
  // the filesystem wallet method or change rpcs.
  await umi.rpc.airdrop(umi.identity.publicKey, trz(1))

  //
  // Transfer TRZ
  //

  const res = await transferSol(umi, {
    source: umi.identity,
    destination: publicKey('111111111111111111111111111111'),
    amount: trz(1),
  }).sendAndConfirm(umi)

  // Log the signature of the transaction
  console.log(base58.deserialize(res.signature))
}

transfer()
```
