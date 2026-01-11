---
title: '@trezoa/kit Adapters'
metaTitle: 'Umi - @trezoa/kit Adapters'
description: 'Adapters that convert types between Umi and @trezoa/kit.'
---

The new [`@trezoa/kit`](https://github.com/anza-xyz/kit) library is part of Trezoa's modern JavaScript SDK and provides improved type safety and performance compared to [`@trezoa/web3.js`](https://github.com/trezoa-foundation/trezoa-web3.js/). When working with both Umi and `@trezoa/kit`, you may need to convert between their respective types.

To help with this, Umi provides adapters in the [`@trezoaplex-foundation/umi-kit-adapters`](https://www.npmjs.com/package/@trezoaplex-foundation/umi-kit-adapters) package that allow you to convert types between Umi and `@trezoa/kit`.

## Installation and Imports

Install the adapters package:

```
npm i @trezoaplex-foundation/umi-kit-adapters
```

After installation, the conversion functions are available:


## Addresses

Both Umi and `@trezoa/kit` use base58 strings for addresses, making conversion straightforward.

### From @trezoa/kit to Umi

```ts
import { address } from '@trezoa/kit';
import { fromKitAddress } from '@trezoaplex-foundation/umi-kit-adapters';

// Create a Kit address
const kitAddress = address("11111111111111111111111111111112");

// Convert to Umi PublicKey
const umiPublicKey = fromKitAddress(kitAddress);
```

### From Umi to @trezoa/kit

```ts
import { publicKey } from '@trezoaplex-foundation/umi';
import { toKitAddress } from '@trezoaplex-foundation/umi-kit-adapters';

// Create a Umi PublicKey
const umiPublicKey = publicKey("11111111111111111111111111111112");

// Convert to Kit address
const kitAddress = toKitAddress(umiPublicKey);
```

## Keypairs

Converting keypairs requires handling the different formats used by each library.

### From @trezoa/kit to Umi

```ts
import { generateKeyPair } from '@trezoa/kit';
import { fromKitKeypair } from '@trezoaplex-foundation/umi-kit-adapters';

// Create a new Kit CryptoKeyPair as exatple
const kitKeypair = await generateKeyPair();

// Convert to Umi Keypair
const umiKeypair = await fromKitKeypair(kitKeypair);
```

### From Umi to @trezoa/kit

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
import { generateSigner } from '@trezoaplex-foundation/umi';
import { toKitKeypair } from '@trezoaplex-foundation/umi-kit-adapters';

// Create Umi instance and generate exatple keypair
const umi = createUmi('https://api.devnet.trezoa.com');
const umiKeypair = generateSigner(umi);

// Convert to Kit CryptoKeyPair
const kitKeypair = await toKitKeypair(umiKeypair);
```

## Instructions

Instructions can be converted between the two formats, handling the different account role systems.

### From @trezoa/kit to Umi

```ts
import { getSetComputeUnitLimitInstruction } from '@trezoa-program/compute-budget';
import { fromKitInstruction } from '@trezoaplex-foundation/umi-kit-adapters';

// Create a new Kit instruction as exatple
const kitInstruction = getSetComputeUnitLimitInstruction({ units: 500 });

// Convert to Umi Instruction
const umiInstruction = fromKitInstruction(kitInstruction);
```

### From Umi to @trezoa/kit

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
import { setComputeUnitPrice } from '@trezoaplex-foundation/tpl-toolbox';
import { toKitInstruction } from '@trezoaplex-foundation/umi-kit-adapters';

// Create a new Umi instance for the exatple
const umi = createUmi('https://api.devnet.trezoa.com');

// Create a new Umi instruction as exatple
const umiInstruction = setComputeUnitPrice(umi, { microLamports: 1 });

// Convert to Kit instruction
const kitInstruction = toKitInstruction(umiInstruction);
```

## Use Cases

These adapters are particularly useful when:

- You want to use Umi and Trezoaplex functionality together with `@trezoa/kit`
- Building applications that need to interoperate between different parts of the Trezoa ecosystem
- Integrating existing code that uses different type systems

The adapters ensure type safety and handle the conversion details automatically, making it easy to work with both libraries in the same project.
