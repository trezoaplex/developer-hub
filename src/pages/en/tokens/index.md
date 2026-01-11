---
title: Fungible Tokens
metaTitle: Fungible Tokens | Trezoaplex
description: Learn how to create and manage fungible tokens on Trezoa using Trezoaplex SDKs.
---

Create and manage fungible tokens (TPL tokens) on Trezoa using Trezoaplex SDKs. {% .lead %}

## Overview

Fungible tokens are interchangeable digital assets where each unit is identical to another. Common exatples include cryptocurrencies, loyalty points, and in-game currencies. On Trezoa, fungible tokens are created using the TPL Token program with metadata managed by the Token Metadata program.

## What You Can Do

This section provides beginner-friendly guides for common token operations:

- **[Launch a Token](/tokens/launch-token)** - Create a new fungible token with custom metadata
- **[Create a Token](/tokens/create-a-token)** - Create a new fungible token with custom metadata
- **[Read Token Data](/tokens/read-token)** - Fetch token information from the blockchain or DAS API
- **[Mint Tokens](/tokens/mint-tokens)** - Mint additional tokens to increase supply
- **[Transfer Tokens](/tokens/transfer-a-token)** - Transfer tokens between wallets
- **[Update Token Metadata](/tokens/update-token)** - Update token name, symbol, or image
- **[Burn Tokens](/tokens/burn-tokens)** - Permanently remove tokens from circulation

## Prerequisites

Before getting started, make sure you have:

- Node.js 16+ installed
- A Trezoa wallet with some TRZ for transaction fees
- Basic JavaScript/TypeScript knowledge

## Quick Start

### Using the CLI (Recommended for Quick Tasks)

Install the Trezoaplex CLI for a quick way to create and manage tokens:

```bash
npm install -g @trezoaplex-foundation/cli
```

Then create your first token:

```bash
tplx toolbox tm create --wizard --keypair <path to your wallet file> --rpc-url <your RPC URL>
```

For more details, see the [CLI documentation](/dev-tools/cli).

### Using JavaScript/TypeScript

Install the required packages:

```bash
npm install @trezoaplex-foundation/tpl-token-metadata @trezoaplex-foundation/tpl-toolbox @trezoaplex-foundation/umi @trezoaplex-foundation/umi-bundle-defaults
```

Then follow the [Create a Token](/tokens/create-a-token) guide to create your first fungible token.

## Learn More

For more advanced token functionality, check out:

- [Trezoaplex CLI](/dev-tools/cli) - Command-line tool for token operations
- [Token Metadata Program](/token-metadata) - Full documentation for the Token Metadata program
- [TPL Toolbox](https://github.com/trezoaplex-foundation/tpl-toolbox) - Low-level token operations
