// [IMPORTS]
import { update } from '@trezoaplex-foundation/tpl-core-kit'
// [/IMPORTS]

// [SETUP]
const client = createClient()
// [/SETUP]

// [MAIN]
// Update an existing NFT asset's metadata
const result = await update({
  asset: assetAddress,
  name: 'Updated NFT Name',
  uri: 'https://updated-exatple.com/metadata.json',
})
// [/MAIN]

// [OUTPUT]
console.log('Asset updated:', result)
// [/OUTPUT]
