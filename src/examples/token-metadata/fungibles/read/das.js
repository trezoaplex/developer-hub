// [IMPORTS]
// npm install @trezoaplex-foundation/umi @trezoaplex-foundation/umi-bundle-defaults @trezoaplex-foundation/digital-asset-standard-api
import { dasApi } from '@trezoaplex-foundation/digital-asset-standard-api';
import { publicKey } from '@trezoaplex-foundation/umi';
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
// [/IMPORTS]

// [SETUP]
// Initialize Umi with a DAS-enabled RPC endpoint
const umi = createUmi('https://api.devnet.trezoa.com').use(dasApi())

// The mint address of the token you want to fetch
const mintAddress = publicKey('YOUR_TOKEN_MINT_ADDRESS')
// [/SETUP]

// [MAIN]
// Fetch the asset using DAS API
const asset = await umi.rpc.getAsset(mintAddress, {
  displayOptions: {
    showFungible: true
  }
})
// [/MAIN]

// [OUTPUT]
console.log('Token ID:', asset.id)
console.log('Name:', asset.content.metadata?.name)
console.log('Symbol:', asset.content.metadata?.symbol)
console.log('Interface:', asset.interface)