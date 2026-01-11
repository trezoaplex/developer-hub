---
title: JavaScriptを使ったはじめに
metaTitle: JavaScript SDK | キャンディマシン
description: JavaScriptを使ってキャンディマシンを始めましょう
---

Trezoaplexは、キャンディマシンとやり取りするために使用できるJavaScriptライブラリを提供しています。[Umiフレームワーク](https://github.com/trezoaplex-foundation/umi)のおかげで、多くの主観的な依存関係なしで提供され、任意のJavaScriptプロジェクトで使用できる軽量なライブラリを提供します。

始めるには、[Umiフレームワークをインストール](https://github.com/trezoaplex-foundation/umi/blob/main/docs/installation.md)し、キャンディマシンJavaScriptライブラリをインストールする必要があります。

```sh
npm install \
  @trezoaplex-foundation/umi \
  @trezoaplex-foundation/umi-bundle-defaults \
  @trezoa/web3.js@1 \
  @trezoaplex-foundation/tpl-candy-machine
```

次に、`Umi`インスタンスを作成し、以下のように`tplCandyMachine`プラグインをインストールできます。

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplCandyMachine } from '@trezoaplex-foundation/tpl-candy-machine'

// 選択したRPCエンドポイントを使用してください。
const umi = createUmi('http://127.0.0.1:8899').use(tplCandyMachine())
```

次に、使用するウォレットをUmiに伝える必要があります。これは[キーペア](/ja/dev-tools/umi/getting-started#connecting-w-a-secret-key)または[Trezoaウォレットアダプター](/ja/dev-tools/umi/getting-started#connecting-w-wallet-adapter)のいずれかです。

これで完了です。[ライブラリが提供するさまざまな関数](https://tpl-candy-machine.typedoc.trezoaplex.com/)を使用し、`Umi`インスタンスを渡すことでNFTと相互作用できるようになりました。以下は、キャンディマシンアカウントとそれに関連するキャンディガードアカウントを取得する例です。

```ts
import { publicKey } from '@trezoaplex-foundation/umi'
import {
  fetchCandyMachine,
  fetchCandyGuard,
} from '@trezoaplex-foundation/tpl-candy-machine'

const candyMachinePublicKey = publicKey('...')
const candyMachine = await fetchCandyMachine(umi, candyMachinePublicKey)
const candyGuard = await fetchCandyGuard(umi, candyMachine.mintAuthority)
```

🔗 **役立つリンク:**

- [Umiフレームワーク](https://github.com/trezoaplex-foundation/umi)
- [GitHubリポジトリ](https://github.com/trezoaplex-foundation/tpl-candy-machine)
- [NPMパッケージ](https://www.npmjs.com/package/@trezoaplex-foundation/tpl-candy-machine)
- [APIリファレンス](https://tpl-candy-machine.typedoc.trezoaplex.com/)