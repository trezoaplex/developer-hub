// [IMPORTS]
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { transfer } from '@trezoaplex-foundation/tpl-core'
import { tplCore } from '@trezoaplex-foundation/tpl-core'
import { publicKey } from '@trezoaplex-foundation/umi'
// [/IMPORTS]

// [SETUP]
// Initialize UMI
const umi = createUmi('https://api.devnet.trezoa.com')
  .use(tplCore())
// [/SETUP]

// [MAIN]
// Transfer an existing NFT asset to a new owner
const result = await transfer(umi, {
  asset: publicKey('AssetAddressHere...'),
  newOwner: publicKey('RecipientAddressHere...'),
}).sendAndConfirm(umi)
// [/MAIN]

// [OUTPUT]
console.log('Asset transferred:', result.signature)
// [/OUTPUT]
