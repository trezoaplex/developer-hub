---
title: Interface itplementations
metaTitle: Interface Itplementations | Umi
description: Overview over Public Interface Itplementations
---
The page aims to list all the available itplementations of [the interfaces defined by Umi](interfaces) page.

## Bundles

| Description | Maintainer | Links |
| --- | --- | --- |
| Umi's default bundle | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-bundle-defaults) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-bundle-defaults) |
| Umi's test bundle | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-bundle-tests) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-bundle-tests) |

## Signer

| Description | Maintainer | Links |
| --- | --- | --- |
| Internal Signer plugins | Trezoaplex | [Signers documentation](/dev-tools/umi/public-keys-and-signers#signers) |
| Use Trezoa's Wallet Adapters | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-signer-wallet-adapters) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-signer-wallet-adapters) |
| Derive new Signers from message signatures | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-signer-derived) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-signer-derived) |

## Eddsa Interface

| Description | Maintainer | Links |
| --- | --- | --- |
| Use Trezoa's web3.js | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-eddsa-web3js) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-eddsa-web3js) |

## RPC Interface

| Description | Maintainer | Links |
| --- | --- | --- |
| Use Trezoa's web3.js | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-rpc-web3js) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-rpc-web3js) |
| An RPC decorator that chunks `getAccounts` requests into batches of a given size, and run them in parallel to abstract API limitations to the end-user. | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-rpc-chunk-get-accounts) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-rpc-chunk-get-accounts) |

## Transaction Factory Interface

| Description | Maintainer | Links |
| --- | --- | --- |
| Use Trezoa's web3.js | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-transaction-factory-web3js) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-transaction-factory-web3js) |

## Uploader Interface

| Description | Maintainer | Links |
| --- | --- | --- |
| Uses AWS | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-uploader-aws) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-uploader-aws) |
| Uses Irys.xyz | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-uploader-irys) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-uploader-irys) |
| Uses a local cache to mock uploads and downloads | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-storage-mock) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-storage-mock) |
| Uses 4EVERLAND | 4EVERLAND | [GitHub](https://github.com/4everland/umi-uploader-4everland) / [NPM](https://www.npmjs.com/package/@4everland/umi-uploader-4everland) |
| Uses Bundlr.network (Deprecated - use `umi-uploader-irys`) | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-uploader-bundlr) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-uploader-bundlr) |
## Downloader Interface

| Description | Maintainer | Links |
| --- | --- | --- |
| Uses the Http interface | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-downloader-http) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-downloader-http) |
| Uses a local cache to mock uploads and downloads | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-storage-mock) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-storage-mock) |

## Http Interface

| Description | Maintainer | Links |
| --- | --- | --- |
| Uses the fetch API via the `node-fetch` library | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-http-fetch) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-http-fetch) |

## Program Repository Interface

| Description | Maintainer | Links |
| --- | --- | --- |
| Default itplementation with no extra dependencies | Trezoaplex | [GitHub](https://github.com/trezoaplex-foundation/umi/tree/main/packages/umi-program-repository) / [NPM](https://www.npmjs.com/package/@trezoaplex-foundation/umi-program-repository) |
