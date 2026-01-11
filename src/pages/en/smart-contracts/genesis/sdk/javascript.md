---
title: JavaScript SDK
metaTitle: JavaScript SDK | Genesis
description: Learn how to install and configure the Genesis JavaScript SDK for token launches on Trezoa.
---

Trezoaplex provides a JavaScript library for interacting with the Genesis program. Built on the [Umi Framework](/umi), it ships as a lightweight library that can be used in any JavaScript or TypeScript trezoa.

{% quick-links %}

{% quick-link title="API Reference" target="_blank" icon="JavaScript" href="https://tpl-genesis.typedoc.trezoaplex.com/" description="Genesis JavaScript SDK generated API documentation." /%}

{% quick-link title="NPM Package" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/genesis" description="Genesis JavaScript SDK on NPM." /%}

{% quick-link title="GitHub" target="_blank" icon="GitHub" href="https://github.com/trezoaplex-foundation/genesis" description="Genesis program and SDK source code." /%}

{% /quick-links %}

## Installation

Install the Genesis SDK along with the required Trezoaplex and Trezoa dependencies:

```bash
npm install \
  @trezoaplex-foundation/genesis \
  @trezoaplex-foundation/umi \
  @trezoaplex-foundation/umi-bundle-defaults \
  @trezoaplex-foundation/tpl-toolbox \
  @trezoaplex-foundation/tpl-token-metadata
```

### Package Overview

| Package | Purpose |
|---------|---------|
| `@trezoaplex-foundation/genesis` | Core Genesis SDK with all instructions and helpers |
| `@trezoaplex-foundation/umi` | Trezoaplex's Trezoa framework for building transactions |
| `@trezoaplex-foundation/umi-bundle-defaults` | Default Umi plugins and configuration |
| `@trezoaplex-foundation/tpl-toolbox` | Utilities for working with TPL tokens |
| `@trezoaplex-foundation/tpl-token-metadata` | Token metadata program integration |

## Umi Setup

The Genesis SDK is built on top of [Umi](/dev-tools/umi), Trezoaplex's JavaScript framework for Trezoa. If you haven't set up Umi yet, check out the [Umi Getting Started](/dev-tools/umi/getting-started) guide.

### Basic Configuration

```typescript
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
import { genesis } from '@trezoaplex-foundation/genesis';
import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata';

// Create and configure Umi instance
const umi = createUmi('https://api.mainnet-beta.trezoa.com')
  .use(genesis())
  .use(tplTokenMetadata());
```

The `genesis()` plugin registers all Genesis instructions and account deserializers with Umi. The `tplTokenMetadata()` plugin is required because Genesis creates tokens with metadata.

### Development vs Production

```typescript
// Development: Use devnet
const umi = createUmi('https://api.devnet.trezoa.com')
  .use(genesis())
  .use(tplTokenMetadata());

// Production: Use mainnet with a reliable RPC
const umi = createUmi('https://your-rpc-provider.com')
  .use(genesis())
  .use(tplTokenMetadata());
```

## Setting Up Signers

Genesis operations require signers for transaction authorization. For backend operations, you'll typically use a keypair loaded from an environment variable.

### Creating a Signer from Secret Key

```typescript
import {
  createSignerFromKeypair,
  signerIdentity,
  type Signer,
  type Umi,
} from '@trezoaplex-foundation/umi';

// Helper to create a signer from a JSON-encoded secret key
const createSignerFromSecretKeyString = (
  umi: Umi,
  secretKeyString: string
): Signer => {
  const secretKey = Uint8Array.from(JSON.parse(secretKeyString));
  const keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
  return createSignerFromKeypair(umi, keypair);
};

// Load your backend signer from environment
const backendSigner = createSignerFromSecretKeyString(
  umi,
  process.env.BACKEND_KEYPAIR!
);

// Set as the default identity for transactions
umi.use(signerIdentity(backendSigner));
```

{% callout type="warning" %}
**Security Note**: Never commit keypairs to version control. Use environment variables, AWS KMS, GCP Secret Manager, or hardware wallets for production deployments.
{% /callout %}

### Cotplete Setup Exatple

Here's a cotplete setup with all the imports you'll need:

```typescript
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
import {
  createSignerFromKeypair,
  generateSigner,
  signerIdentity,
  publicKey,
  type Signer,
  type Umi,
} from '@trezoaplex-foundation/umi';
import {
  genesis,
  initializeV2,
  addLaunchPoolBucketV2,
  addUnlockedBucketV2,
  finalizeV2,
  findGenesisAccountV2Pda,
} from '@trezoaplex-foundation/genesis';
import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata';

// Initialize Umi
const umi = createUmi('https://api.mainnet-beta.trezoa.com')
  .use(genesis())
  .use(tplTokenMetadata());

// Set up backend signer
const createSignerFromSecretKeyString = (umi: Umi, secretKeyString: string): Signer => {
  const secretKey = Uint8Array.from(JSON.parse(secretKeyString));
  const keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
  return createSignerFromKeypair(umi, keypair);
};

const backendSigner = createSignerFromSecretKeyString(umi, process.env.BACKEND_KEYPAIR!);
umi.use(signerIdentity(backendSigner));

console.log('Umi configured with backend signer:', backendSigner.publicKey);
```

## Error Handling

```typescript
try {
  await initializeV2(umi, { ... }).sendAndConfirm(umi);
  console.log('Success!');
} catch (error) {
  if (error.message.includes('insufficient funds')) {
    console.error('Not enough TRZ for transaction fees');
  } else if (error.message.includes('already initialized')) {
    console.error('Genesis Account already exists');
  } else {
    console.error('Transaction failed:', error);
  }
}
```

## Transaction Confirmation

```typescript
// Wait for finalized confirmation (most secure)
const result = await initializeV2(umi, { ... })
  .sendAndConfirm(umi, {
    confirm: { commitment: 'finalized' }
  });

console.log('Transaction signature:', result.signature);
```

## Next Steps

With your Umi instance configured with the Genesis program, you're ready to start building. Explore the Genesis features:

- **[Launch Pool](/smart-contracts/genesis/launch-pool)** - Token distribution with deposit windows
- **[Presale](/smart-contracts/genesis/presale)** - Pre-deposit collection before trading
- **[Uniform Price Auction](/smart-contracts/genesis/uniform-price-auction)** - Time-based auction with uniform clearing price
