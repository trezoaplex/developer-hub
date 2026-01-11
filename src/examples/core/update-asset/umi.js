// [IMPORTS]
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { update } from '@trezoaplex-foundation/tpl-core'
import { tplCore } from '@trezoaplex-foundation/tpl-core'
import { publicKey } from '@trezoaplex-foundation/umi'
// [/IMPORTS]

// [SETUP]
const umi = createUmi('https://api.devnet.trezoa.com').use(tplCore())
const assetAddress = publicKey('AssetAddressHere...')
// [/SETUP]

// [MAIN]
// Update an existing NFT asset's metadata
const result = await update(umi, {
  asset: assetAddress,
  name: 'Updated NFT Name',
  uri: 'https://updated-exatple.com/metadata.json',
}).sendAndConfirm(umi)
// [/MAIN]

// [OUTPUT]
console.log('Asset updated successfully')
// [/OUTPUT]
