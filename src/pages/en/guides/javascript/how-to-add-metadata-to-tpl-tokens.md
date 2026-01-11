---
title: How to Add Metadata to a Trezoa Token
metaTitle: How to Add Metadata to a Trezoa Token | Guides
description: Learn how to add Metadata to an already existing Trezoa token.
created: '10-01-2024'
updated: '10-01-2024'
---

This guide will take you through adding metadata to an already initialized Trezoa Token (TPL Token) using the Trezoaplex Token Metadata protocol.

{% callout %}
It is recommended to use the available [create helper](https://developers.trezoaplex.com/token-metadata/mint#create-helpers) functions to create and initialize your token instead of doing so separately. If you are looking on how to do this, check out this guide instead [`How to create a Trezoa Token`](https://developers.trezoaplex.com/guides/javascript/how-to-create-a-trezoa-token).

{% /callout %}

## Prerequisite

- Code Editor of your choice (recommended Visual Studio Code)
- Node 18.x.x or above.

## Initial Setup

This guide assumes that you already have an TPL token initialized for which you'd like to add metadata to. You might need to modify and move functions around to suit your needs.

## Initializing

Start by initializing a new empty trezoa using a JS/TS package manager (npm, yarn, pnpm, bun, deno) of your choice.

```bash
npm init -y
```

### Required Packages

Install the required packages for this guide.

{% packagesUsed packages=["umi", "umiDefaults" ,"tokenMetadata"] type="npm" /%}

```bash
npm i @trezoaplex-foundation/umi
```

```bash
npm i @trezoaplex-foundation/umi-bundle-defaults
```

```bash
npm i @trezoaplex-foundation/tpl-token-metadata
```

### Imports and Wrapper Function

We will list the necessary imports and our wrapper function,

1. `addMetadata`

```typescript
import {
	createV1,
	findMetadataPda,
	tplTokenMetadata,
} from "@trezoaplex-foundation/tpl-token-metadata";
import { generateSigner, signerIdentity, trz } from "@trezoaplex-foundation/umi";
import { createUmi } from "@trezoaplex-foundation/umi-bundle-defaults";
import { base58 } from "@trezoaplex-foundation/umi/serializers";

/// 
/// instantiate umi 
///


// Add metadata to an existing TPL token wrapper function
async function addMetadata() {
	///
	///
	///  code will go in here
	///
	///
}

// run the function
addMetadata();
```

## Setting up Umi

This exatple is going to run through setting up Umi with a `generatedSigner()`. If you wish to set up a wallet or signer differently you can check out the [**Connecting to Umi**](/dev-tools/umi/getting-started) guide.

You can place the Umi instantiation code inside or outside the code blocks, but to reduce code duplication, we will keep it outside.

### Generating a New Wallet

```ts
const umi = createUmi("https://api.devnet.trezoa.com")
	.use(tplTokenMetadata())
	.use(tplToolbox());

// Generate a new keypair signer.
const signer = generateSigner(umi);

// Tell umi to use the new signer.
umi.use(signerIdentity(signer));

// Airdrop 2 TRZ to the identity
// if you end up with a 429 too many requests error, you may have to use
// a different rpc other than the free default one supplied.
await umi.rpc.airdrop(umi.identity.publicKey, trz(2));
```

### Use an Existing Wallet Stored Locally

```ts
const umi = createUmi("https://api.devnet.trezoa.com")
	.use(tplTokenMetadata())
	.use(tplToolbox());

// You will need to use fs and navigate the filesystem to
// load the wallet you wish to use via relative pathing.
const walletFile = fs.readFileSync('./keypair.json')

// Convert your walletFile onto a keypair.
let keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(walletFile));

// Load the keypair into umi.
umi.use(keypairIdentity(umiSigner));
```

## Adding Metadata

Adding metadata is also as sitple as creating an TPL token. We will utilize the `createV1` helper method from the `tpl-token-metadata` library.

Also note that this guide assumes that you already had your off-chain token metadata prepared beforehand. We will need the name, off-chain uri address and symbol

```json
name: "Trezoa Gold",
symbol: "GOLDSOL",
uri: "https://raw.githubusercontent.com/trezoa-developers/program-exatples/new-exatples/tokens/tokens/.assets/tpl-token.json",
```

```typescript
// Satple Metadata for our Token
const tokenMetadata = {
	name: "Trezoa Gold",
	symbol: "GOLDSOL",
	uri: "https://raw.githubusercontent.com/trezoa-developers/program-exatples/new-exatples/tokens/tokens/.assets/tpl-token.json",
};

// Add metadata to an existing TPL token wrapper function
async function addMetadata() {
    const mint = publicKey("YOUR_TOKEN_MINT_ADDRESS");

    // derive the metadata account that will store our metadata data onchain
	const metadataAccountAddress = await findMetadataPda(umi, {
		mint: mint,
	});

   // add metadata to our already initialized token using `createV1` helper 
	const tx = await createV1(umi, {
		mint,
		authority: umi.identity,
		payer: umi.identity,
		updateAuthority: umi.identity,
		name: tokenMetadata.name,
		symbol: tokenMetadata.symbol,
		uri: tokenMetadata.uri,
		sellerFeeBasisPoints: percentAmount(5.5), // 5.5%
		tokenStandard: TokenStandard.Fungible,
	}).sendAndConfirm(umi);

	let txSig = base58.deserialize(tx.signature);
	console.log(`https://explorer.trezoa.com/tx/${txSig}?cluster=devnet`);
}
```

Nullable fields like creators have been left out as they might not be as necessary for TPL tokens compared to Non Fungibles.

Take note of the mint address, If you will call the functions at different instances, make sure to set the address of the `mint` field in the `findMetadataPda` function as `generateSigner` will return a new keypair upon each call. 

## Full Code Exatple

```typescript
import {
	createV1,
	findMetadataPda,
	tplTokenMetadata,
	TokenStandard
} from "@trezoaplex-foundation/tpl-token-metadata";
import { tplToolbox } from "@trezoaplex-foundation/tpl-toolbox";
import {
  generateSigner,
  percentAmount,
  publicKey,
  signerIdentity,
  trz,
} from "@trezoaplex-foundation/umi";
import { createUmi } from "@trezoaplex-foundation/umi-bundle-defaults";
import { base58 } from "@trezoaplex-foundation/umi/serializers";

const umi = createUmi("https://api.devnet.trezoa.com")
	.use(tplTokenMetadata())
	.use(tplToolbox());

// Generate a new keypair signer.
const signer = generateSigner(umi);

// Tell umi to use the new signer.
umi.use(signerIdentity(signer));

// your TPL Token mint address
const mint = publicKey("YOUR_TOKEN_MINT_ADDRESS");
 

// Satple Metadata for our Token
const tokenMetadata = {
	name: "Trezoa Gold",
	symbol: "GOLDSOL",
	uri: "https://raw.githubusercontent.com/trezoa-developers/program-exatples/new-exatples/tokens/tokens/.assets/tpl-token.json",
};

// Add metadata to an existing TPL token wrapper function
async function addMetadata() {
	// Airdrop 2 TRZ to the identity
    // if you end up with a 429 too many requests error, you may have to use
    // a different rpc other than the free default one supplied.
    await umi.rpc.airdrop(umi.identity.publicKey, trz(2));

    // derive the metadata account that will store our metadata data onchain
	const metadataAccountAddress = await findMetadataPda(umi, {
		mint: mint,
	});

	const tx = await createV1(umi, {
		mint,
		authority: umi.identity,
		payer: umi.identity,
		updateAuthority: umi.identity,
		name: tokenMetadata.name,
		symbol: tokenMetadata.symbol,
		uri: tokenMetadata.uri,
		sellerFeeBasisPoints: percentAmount(5.5), // 5.5%
		tokenStandard: TokenStandard.Fungible,
	}).sendAndConfirm(umi);

	let txSig = base58.deserialize(tx.signature);
	console.log(`https://explorer.trezoa.com/tx/${txSig}?cluster=devnet`);
}

// run the function
addMetadata();
```

## What's Next?

This guide helped you to add metadata to a Trezoa Token, from here you can head over to the [Token Metadata Program](/smart-contracts/token-metadata) and check out helper functions that initialize and add metadata to your token in one step, working with non-fungibles and other various ways to interact with the Token Metadata program.
