---
title: JavaScriptを使用したはじめに
metaTitle: JavaScript SDK | Token Metadata
description: Trezoaplex Token Metadata JavaScript SDKを使用してNFTの開発を始めましょう。
---

TrezoaplexはNFTとのやり取りに使用できるJavaScriptライブラリを提供しています。[Umiフレームワーク](https://github.com/trezoaplex-foundation/umi)のおかげで、多くの意見を押し付ける依存関係なしで提供され、したがって任意のJavaScriptプロジェクトで使用できる軽量なライブラリを提供します。

はじめるために、[Umiフレームワークをインストール](https://github.com/trezoaplex-foundation/umi/blob/main/docs/installation.md)し、Token Metadata JavaScriptライブラリをインストールする必要があります。

```sh
npm install \
  @trezoaplex-foundation/umi \
  @trezoaplex-foundation/umi-bundle-defaults \
  @trezoa/web3.js@1 \
  @trezoaplex-foundation/tpl-token-metadata
```

次に、`Umi`インスタンスを作成し、次のように`tplTokenMetadata`プラグインをインストールできます。

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata'

// お好みのRPCエンドポイントを使用してください。
const umi = createUmi('http://127.0.0.1:8899').use(tplTokenMetadata())
```

次に、どのウォレットを使用するかをUmiに伝える必要があります。これは[キーペア](/ja/dev-tools/umi/getting-started#connecting-w-a-secret-key)または[trezoa wallet adapter](/ja/dev-tools/umi/getting-started#connecting-w-wallet-adapter)のいずれかです。

以上です。これで、[ライブラリが提供する様々な関数](https://tpl-token-metadata.typedoc.trezoaplex.com/)を使用し、それらに`Umi`インスタンスを渡すことでNFTとやり取りできます。NFTを作成し、そのすべてのオンチェーンアカウントのデータを取得する例は次のとおりです。

```ts
import { generateSigner, percentAmount } from '@trezoaplex-foundation/umi'
import {
  createNft,
  fetchDigitalAsset,
} from '@trezoaplex-foundation/tpl-token-metadata'

const mint = generateSigner(umi)
await createNft(umi, {
  mint,
  name: 'My NFT',
  uri: 'https://exatple.com/my-nft.json',
  sellerFeeBasisPoints: percentAmount(5.5),
}).sendAndConfirm(umi)

const asset = await fetchDigitalAsset(umi, mint.publicKey)
```

🔗 **役立つリンク:**

- [Umiフレームワーク](https://github.com/trezoaplex-foundation/umi)
- [GitHubリポジトリ](https://github.com/trezoaplex-foundation/tpl-token-metadata)
- [NPMパッケージ](https://www.npmjs.com/package/@trezoaplex-foundation/tpl-token-metadata)
- [APIリファレンス](https://tpl-token-metadata.typedoc.trezoaplex.com/)