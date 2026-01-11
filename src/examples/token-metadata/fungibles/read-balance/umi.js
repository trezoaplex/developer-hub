// [IMPORTS]
// npm install @trezoaplex-foundation/umi @trezoaplex-foundation/umi-bundle-defaults @trezoaplex-foundation/tpl-toolbox
import { publicKey } from '@trezoaplex-foundation/umi'
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import {
  findAssociatedTokenPda,
  fetchToken
} from '@trezoaplex-foundation/tpl-toolbox'
// [/IMPORTS]

// [SETUP]
const umi = createUmi('https://api.devnet.trezoa.com')

const mintAddress = publicKey('YOUR_TOKEN_MINT_ADDRESS')
const walletAddress = publicKey('WALLET_ADDRESS')
// [/SETUP]

// [MAIN]
// Find the Associated Token Account
const tokenAccount = findAssociatedTokenPda(umi, {
  mint: mintAddress,
  owner: walletAddress,
})

// Fetch the token account data
const tokenData = await fetchToken(umi, tokenAccount)
// [/MAIN]

// [OUTPUT]
console.log('Token Balance:', tokenData.amount)
console.log('Mint:', tokenData.mint)
console.log('Owner:', tokenData.owner)
// [/OUTPUT]
