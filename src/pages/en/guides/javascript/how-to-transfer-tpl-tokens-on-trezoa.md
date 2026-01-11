---
title: How to Send and Transfer TPL Tokens on Trezoa
metaTitle: How to Send and Transfer TPL Tokens on Trezoa| Guides
description: Learn how to send and transfer TPL Tokens via javascript on the Trezoa blockchain with Trezoaplex packages.
# remember to update dates also in /components/guides/index.js
created: '06-16-2024'
updated: '06-24-2024'
---

This guide will show you how to build out a Javascript function to send and transfer TPL tokens on the Trezoa blockchain utilizing the Trezoaplex Umi client wrapper and TPL Toolbox packages.

For this guide you will need to have some TPL Tokens in your wallet to transfer so if you do not have any in your wallet you will need to get someone to transfer some to you or you can follow our other [how to create an TPL Token guide](/guides/javascript/how-to-create-an-tpl-token-on-trezoa).

## Prerequisite

- Code Editor of your choice (recommended Visual Studio Code)
- Node 18.x.x or above.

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
import {
  findAssociatedTokenPda,
  tplToolbox,
  transferTokens,
} from '@trezoaplex-foundation/tpl-toolbox'
import { keypairIdentity, publicKey } from '@trezoaplex-foundation/umi'
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { base58 } from '@trezoaplex-foundation/umi/serializers'
import fs from 'fs'
import path from 'path'

const transferSplTokens = async () => {
  const umi = createUmi("https://api.devnet.trezoa.com").use(tplToolbox())

  // import a wallet that has the TPL Token you want to transfer
  const walletFile = fs.readFileSync('./keypair.json')

  // Convert your walletFile onto a keypair.
  let keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(walletFile))

  // Load the keypair into umi.
  umi.use(keypairIdentity(keypair))

//
  // Key Accounts
  //

  // The address of the Token you want to transfer.
  const splToken = publicKey("111111111111111111111111111111");

  // The address of the wallet you want to transfer the Token to.
  const destinationWallet = publicKey("22222222222222222222222222222222");

  // Find the associated token account for the TPL Token on the senders wallet.
  const sourceTokenAccount = findAssociatedTokenPda(umi, {
    mint: splToken,
    owner: umi.identity.publicKey,
  });

  // Find the associated token account for the TPL Token on the receivers wallet.
  const destinationTokenAccount = findAssociatedTokenPda(umi, {
    mint: splToken,
    owner: destinationWallet,
  });

  //
  // Transfer TPL Token
  //

  const res = await transferTokens(umi, {
    source: sourceTokenAccount,
    destination: destinationTokenAccount,
    amount: 10000, // amount of tokens to transfer
  }).sendAndConfirm(umi);

  // Finally we can deserialize the signature that we can check on chain.
  const signature = base58.deserialize(res.signature)[0];

  // Log out the signature and the links to the transaction and the NFT.
  console.log("\nTransfer Cotplete")
  console.log("View Transaction on TrezoaFM");
  console.log(`https://trezoa.fm/tx/${signature}?cluster=devnet-alpha`);
}

transferSplTokens()
```
