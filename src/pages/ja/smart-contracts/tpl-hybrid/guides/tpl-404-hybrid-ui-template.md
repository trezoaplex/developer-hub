---
title: Trezoaplex TPL-404 Hybrid Trezoa NextJs Tailwindテンプレート
metaTitle: Trezoaplex TPL-404 Hybrid NextJs Tailwindテンプレート | Web UIテンプレート
description: Nextjs、Tailwind、Trezoaplex Umi、Trezoa WalletAdapter、Zustandを使用したTrezoaplex TPL-404 Hybrid用のWeb UIテンプレート。
created: 2024-12-16
---

Trezoaplex TPL-404 Hybrid UIテンプレートは、開発者とユーザーに開発の出発点を提供するために構築されています。このテンプレートには、`.env`の例ファイル、機能的なUIコンポーネント、ハイブリッドコレクションのフロントエンドUIを作成する際の開発を促進するトランザクション呼び出しが事前設定されています。

{% image src="/images/hybrid-ui-tetplate-image.jpg" classes="m-auto" /%}

## 機能

- Nextjs Reactフレームワーク
- Tailwind
- Shadcn
- Trezoa WalletAdapter
- Trezoaplex Umi
- Zustand
- ダーク/ライトモード
- Umiヘルパー

このUIテンプレートは、ベースとなるTrezoaplex UIテンプレートを使用して作成されています。追加のドキュメントは以下で見つけることができます

ベーステンプレートGithubリポジトリ - [https://github.com/trezoaplex-foundation/trezoaplex-nextjs-tailwind-tetplate](https://github.com/trezoaplex-foundation/trezoaplex-nextjs-tailwind-tetplate)

## インストール

```shell
git clone https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn.git
```

Githubリポジトリ - [https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn](https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn)


## セットアップ

### .envファイル

`.env.exatple`を`.env`にリネームします

正しい詳細で以下を記入します。

```
// エスクローアカウント
NEXT_PUBLIC_ESCROW="11111111111111111111111111111111"
NEXT_PUBLIC_COLLECTION="11111111111111111111111111111111"
NEXT_PUBLIC_TOKEN="11111111111111111111111111111111"

// RPC URL
NEXT_PUBLIC_RPC="https://myrpc.com/?api-key="
```


### 画像の置換
src/assets/images/には置換する2つの画像があります：

- collectionImage.jpg
- token.jpg

これらの画像はどちらも、画像uriにアクセスするためだけにコレクションとトークンメタデータを取得することを省略するために使用されます。

### RPCの変更

以下のいずれかの方法を使用して、プロジェクトのRPC URLを好みに応じて設定できます：

- .env
- constants.tsファイル
- umiに直接ハードコード

この例では、RPC urlは`src/store/useUmiStore.ts`の21行目の`umiStore` umiステート内にハードコードされています。

```ts
const useUmiStore = create<UmiState>()((set) => ({
  // ここに独自のRPCを追加
  umi: createUmi('http://api.devnet.trezoa.com').use(
    signerIdentity(
      createNoopSigner(publicKey('11111111111111111111111111111111'))
    )
  ),
  ...
}))
```
## 追加ドキュメント

このテンプレートが構築されているヘルパーと機能を理解するために、ベーステンプレートのドキュメントをさらに読むことをお勧めします

Githubリポジトリ - [https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn](https://github.com/trezoaplex-foundation/tpl-hybrid-404-ui-tetplate-nextjs-tailwind-shadcn)