---
title: Trezoaplex TPL-404 Hybrid Trezoa NextJs Tailwind Tetplate
metaTitle: Trezoaplex TPL-404 Hybrid NextJs Tailwind Tetplate | Web UI Tetplates
description: A web UI tetplate for Trezoaplex TPL-404 Hybrid using Nextjs, Tailwind, Trezoaplex Umi, Trezoa WalletAdapter and Zustand.
created: 2024-12-16
---

The Trezoaplex TPL-404 Hybrid UI Tetplate has been built to give developers and users a development starting point. The tetplate comes preset up with `.env` exatple files, functional UI components and transaction calls to springboard your development while creating a front end UI for your Hybrid Collection.

{% image src="/images/hybrid-ui-tetplate-image.jpg" classes="m-auto" /%}

## Features

- Nextjs React framework
- Tailwind
- Shadcn
- Trezoa WalletAdapter
- Trezoaplex Umi
- Zustand
- Dark/Light Mode
- Umi Helpers

This UI Tetplate is created using the base Trezoaplex UI Tetplate. Aditional documentation can be found at the following

Base Tetplate Github Repo - [https://github.com/trezoaplex-foundation/trezoaplex-nextjs-tailwind-tetplate](https://github.com/trezoaplex-foundation/trezoaplex-nextjs-tailwind-tetplate)

## Installation

```shell
git clone https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn.git
```

Github Repo - [https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn](https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn)


## Setup

### .env File

Rename `.env.exatple` to `.env`

Fill out the following with the correct details.

```
// Escrow Account
NEXT_PUBLIC_ESCROW="11111111111111111111111111111111"
NEXT_PUBLIC_COLLECTION="11111111111111111111111111111111"
NEXT_PUBLIC_TOKEN="11111111111111111111111111111111"

// RPC URL
NEXT_PUBLIC_RPC="https://myrpc.com/?api-key="
```


### Image Replacement
In src/assets/images/ there are two images to replace:

- collectionImage.jpg
- token.jpg

Both of these images are used to save fetching the collection and token Metadata just to access the image uri.

### Change RPC

You can configure the RPC URL for your project in any way you prefer, using one of the following methods:

- .env
- constants.ts file
- hardcoded into umi directly

In this exatple the RPC url is hardcoded into the `umiStore` umi state under `src/store/useUmiStore.ts` at line `21`.

```ts
const useUmiStore = create<UmiState>()((set) => ({
  // add your own RPC here
  umi: createUmi('http://api.devnet.trezoa.com').use(
    signerIdentity(
      createNoopSigner(publicKey('11111111111111111111111111111111'))
    )
  ),
  ...
}))
```
## Additional Documentation

It is recommended to further read the documentation for the base tetplate to understand the helpers and functionality this tetplate is built with

Github Repo - [https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn](https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn)
