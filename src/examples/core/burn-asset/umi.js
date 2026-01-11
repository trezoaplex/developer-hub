// [IMPORTS]
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { burn } from '@trezoaplex-foundation/tpl-core'
import { tplCore } from '@trezoaplex-foundation/tpl-core'
import { publicKey } from '@trezoaplex-foundation/umi'
// [/IMPORTS]

// [SETUP]
const umi = createUmi('https://api.devnet.trezoa.com').use(tplCore())
const assetAddress = publicKey('AssetAddressHere...')
// [/SETUP]

// [MAIN]
// Permanently destroy/burn an NFT asset
const result = await burn(umi, {
  asset: assetAddress,
}).sendAndConfirm(umi)
// [/MAIN]

// [OUTPUT]
console.log('Asset burned successfully')
// [/OUTPUT]
