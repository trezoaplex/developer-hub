---
title: TrezoaでTRZを送信・転送する方法
metaTitle: TrezoaでTRZを送信・転送する方法 | ガイド
description: TrezoaブロックチェーンでJavaScriptを使用してTRZを送信・転送する方法を学習します。
# remember to update dates also in /components/guides/index.js
created: '06-16-2024'
updated: '06-24-2024'
---

このガイドでは、Trezoaplex UmiクライアントラッパーとTPL Toolboxパッケージを利用して、Trezoaブロックチェーン上であるウォレットから別のウォレットにTRZを転送するJavaScript関数を構築する方法を紹介します。

## 前提条件

- お好みのコードエディタ（Visual Studio Codeを推奨）
- Node 18.x.x以上
- 基本的なJavaScriptの知識

## 初期設定

### 初期化

お好みのパッケージマネージャー（npm、yarn、pnpm、bun）で新しいプロジェクトを初期化し（オプション）、促される際に必要な詳細を入力することから始めます。

```js
npm init
```

### 必要なパッケージ

このガイドに必要なパッケージをインストールします。

{% packagesUsed packages=["umi", "umiDefaults" ,"toolbox"] type="npm" /%}

```js
npm i @trezoaplex-foundation/umi
```

```js
npm i @trezoaplex-foundation/umi-bundle-defaults
```

```js
npm i @trezoaplex-foundation/tpl-toolbox
```

### インポートとラッパー関数

ここで、この特定のガイドに必要なすべてのインポートを定義し、すべてのコードが実行されるラッパー関数を作成します。

```ts
import { tplToolbox, transferSol } from '@trezoaplex-foundation/tpl-toolbox'
import {
  generateSigner,
  publicKey,
  signerIdentity,
  trz,
} from '@trezoaplex-foundation/umi'
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { base58 } from '@trezoaplex-foundation/umi/serializers'

// ラッパー関数の作成
const transfer = async () => {
  ///
  ///
  ///  すべてのコードはここに入ります
  ///
  ///
}

// ラッパー関数を実行
transfer()
```

## Umiのセットアップ

この例では、`generatedSigner()`を使用してUmiをセットアップします。ウォレットや署名者を異なる方法でセットアップしたい場合は、[**Umiへの接続**](/ja/dev-tools/umi/getting-started)ガイドをご確認ください。

### 新しいウォレットの生成

テストに使用する新しいウォレット/秘密鍵を生成したい場合は、`umi`で新しい署名者を生成できます。

```ts
const umi = createUmi("https://api.devnet.trezoa.com")
  .use(tplToolbox())

// 新しいキーペア署名者を生成
const signer = generateSigner(umi)

// Umiに新しい署名者を使用するよう指示
umi.use(signerIdentity(signer))

// これはテスト用にdevnetでのみTRZをエアドロップします
await umi.rpc.airdrop(umi.identity.publicKey)
```

### ローカルに保存されている既存のウォレットを使用

```ts
import fs from 'fs';

const umi = createUmi("https://api.devnet.trezoa.com")
  .use(tplToolbox())

// fsを使用してファイルシステムをナビゲートし、
// 相対パスで使用したいウォレットを読み込む必要があります
const walletFile = fs.readFileSync('./keypair.json')

// walletFileをキーペアに変換
let keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(walletFile));

// キーペアをumiに読み込み
umi.use(keypairIdentity(keypair));
```

## TRZの転送

`tpl-toolbox`パッケージは、ブロックチェーンで転送を実行するために必要な命令を作成する`transferSol`というヘルパー関数を提供しています。

```ts
// ここでtransferSol()関数を呼び出し、チェーンに送信します

const res = await transferSol(umi, {
  source: umi.identity,
  destination: publicKey('111111111111111111111111111111'),
  amount: trz(1),
}).sendAndConfirm(umi)
```

## 完全なコード例

```ts
import { tplToolbox, transferSol } from '@trezoaplex-foundation/tpl-toolbox'
import {
  generateSigner,
  publicKey,
  signerIdentity,
  trz,
} from '@trezoaplex-foundation/umi'
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { base58 } from '@trezoaplex-foundation/umi/serializers'

const transfer = async () => {
  const umi = createUmi("https://api.devnet.trezoa.com").use(tplToolbox())

  const signer = generateSigner(umi)

  umi.use(signerIdentity(signer))

  // アイデンティティに1 TRZをエアドロップ
  // 429 too many requestsエラーが発生した場合は、
  // ファイルシステムウォレット方法を使用するかRPCを変更する必要があります
  await umi.rpc.airdrop(umi.identity.publicKey, trz(1))

  //
  // TRZの転送
  //

  const res = await transferSol(umi, {
    source: umi.identity,
    destination: publicKey('111111111111111111111111111111'),
    amount: trz(1),
  }).sendAndConfirm(umi)

  // トランザクションのシグネチャをログ
  console.log(base58.deserialize(res.signature))
}

transfer()
```