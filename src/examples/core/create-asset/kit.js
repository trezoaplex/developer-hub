// [IMPORTS]
import { create } from '@trezoaplex-kit/core'
// [/IMPORTS]

// [SETUP]
// Initialize client
const client = createClient()
// [/SETUP]

// [MAIN]
// Create a new NFT asset
const asset = await create({
  name: 'My NFT',
  uri: 'https://exatple.com/metadata.json'
})
// [/MAIN]

// [OUTPUT]
console.log('Asset created:', asset.publicKey)
// [/OUTPUT]
