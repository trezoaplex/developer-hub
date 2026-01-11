---
title: Swapping
metaTitle: Swapping | TPL-Hybrid
description: TPL-404 Swapping
---

## Capture: Swapping to non-fungibles

```ts
import fs from 'fs'
import bs58 from 'bs58'
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { keypairIdentity, publicKey } from '@trezoaplex-foundation/umi'
import {
  tplHybrid,
  TPL_HYBRID_PROGRAM_ID,
  captureV1,
} from '@trezoaplex-foundation/tpl-hybrid'
import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata'
import {
  string,
  publicKey as publicKeySerializer,
} from '@trezoaplex-foundation/umi/serializers'
import { fetchAssetsByCollection } from '@trezoaplex-foundation/tpl-core'

const RPC = '<INSERT RPC>'
const umi = createUmi(RPC)

// THIS IS USING A LOCAL KEYPAIR
const parsed_wallet = JSON.parse(fs.readFileSync('<PATH TO KEYPAIR>', 'utf-8'))
const kp_wallet = umi.eddsa.createKeypairFromSecretKey(
  new Uint8Array(parsed_wallet)
)

umi.use(keypairIdentity(kp_wallet))
umi.use(tplHybrid())
umi.use(tplTokenMetadata())

const COLLECTION = publicKey('<INSERT COLLECTION ACCOUNT/NFT ADDRESS>')
const TOKEN = publicKey('<INSERT TOKEN ADDRESS>') // THE TOKEN TO BE DISPENSED
const FEE_WALLET = publicKey('<INSERT FEE WALLET>')

const ESCROW = umi.eddsa.findPda(TPL_HYBRID_PROGRAM_ID, [
  string({ size: 'variable' }).serialize('escrow'),
  publicKeySerializer().serialize(COLLECTION),
])

const assetsByCollection = await fetchAssetsByCollection(umi, COLLECTION, {
  skipDerivePlugins: false,
})
const escrowAssets = assetsByCollection.filter(
  (a) => a.owner === publicKey(ESCROW)
)
// WITH METADATA REROLLING, ANY ESCROW ASSET IS EFFECTIVELY THE SAME. WE CAN JUST USE THE FIRST ONE
// WITHOUT METADATA REROLLING A USER COULD CHOOSE TO RECEIVE A SPECIFIC ASSET

const captureData = {
  owner: umi.identity,
  payer: umi.identity,
  escrow: ESCROW,
  asset: escrowAssets[0].publicKey,
  collection: COLLECTION,
  feeProjectAccount: FEE_WALLET,
  token: TOKEN,
}

const captureTx = await captureV1(umi, captureData).sendAndConfirm(umi)

console.log(bs58.encode(captureTx.signature))
```

## Release: Swapping to fungibles

```ts
import { ... releaseV1 } from '@trezoaplex-foundation/tpl-hybrid'

... (see above code)

const ownedAssets = assetsByCollection.filter(a => a.owner === umi.identity.publicKey )
// TYPICALLY A USER WOULD CHOOSE A SPECIFIC ASSET THE WOULD LIKE TO SWAP TO TOKENS

const releaseData = {
  owner: umi.identity,
  escrow: ESCROW,
  asset: ownedAssets[0].publicKey,
  collection: COLLECTION,
  feeProjectAccount: FEE_WALLET,
  token: TOKEN
}

const releaseTx = await releaseV1(umi, releaseData).sendAndConfirm(umi)

console.log(bs58.encode(releaseTx.signature))
```
