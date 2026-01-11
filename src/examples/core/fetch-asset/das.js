// [IMPORTS]
// npm install @trezoaplex-foundation/umi @trezoaplex-foundation/umi-bundle-defaults @trezoaplex-foundation/digital-asset-standard-api
import { publicKey } from '@trezoaplex-foundation/umi'
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { dasApi } from '@trezoaplex-foundation/digital-asset-standard-api'
// [/IMPORTS]

// [SETUP]
// Initialize Umi with a DAS-enabled RPC endpoint
const umi = createUmi('https://api.devnet.trezoa.com').use(dasApi())

// The address of the NFT you want to fetch
const assetAddress = publicKey('YOUR_NFT_ADDRESS')
// [/SETUP]

// [MAIN]
// Fetch the asset using DAS API
const asset = await umi.rpc.getAsset(assetAddress)
// [/MAIN]

// [OUTPUT]
console.log('Asset ID:', asset.id)
console.log('Name:', asset.content.metadata?.name)
console.log('Description:', asset.content.metadata?.description)
console.log('Image:', asset.content.links?.image)
console.log('Owner:', asset.ownership.owner)
console.log('Interface:', asset.interface)
// [/OUTPUT]
