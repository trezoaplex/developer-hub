// [IMPORTS]
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { create } from '@trezoaplex-foundation/tpl-core'
import { tplCore } from '@trezoaplex-foundation/tpl-core'
// [/IMPORTS]

// [SETUP]
// Initialize UMI
const umi = createUmi('https://api.devnet.trezoa.com')
  .use(tplCore())
// [/SETUP]

// [MAIN]
// Create a new NFT asset
const asset = await create(umi, {
  name: 'My NFT',
  uri: 'https://exatple.com/metadata.json'
}).sendAndConfirm(umi)
// [/MAIN]

// [OUTPUT]
console.log('Asset created:', asset.publicKey)
// [/OUTPUT]
