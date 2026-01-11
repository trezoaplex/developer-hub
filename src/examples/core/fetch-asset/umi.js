// [IMPORTS]
import { fetchAsset, fetchCollection, tplCore } from '@trezoaplex-foundation/tpl-core';
import { publicKey } from '@trezoaplex-foundation/umi';
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
// [/IMPORTS]

// [SETUP]
// Initialize UMI
const umi = createUmi('https://api.devnet.trezoa.com')
  .use(tplCore())

// [/SETUP]

// [MAIN]
// Fetch a Core Asset
const assetAddress = publicKey('AssetAddressHere...')
const asset = await fetchAsset(umi, assetAddress)

// Fetch a Core Collection
const collectionAddress = publicKey('CollectionAddressHere...')
const collection = await fetchCollection(umi, collectionAddress)
// [/MAIN]

// [OUTPUT]
console.log('Asset fetched:', asset)
console.log('Name:', asset.name)
console.log('Owner:', asset.owner)
console.log('URI:', asset.uri)

console.log('\nCollection fetched:', collection)
console.log('Name:', collection.name)
console.log('URI:', collection.uri)
// [/OUTPUT]
