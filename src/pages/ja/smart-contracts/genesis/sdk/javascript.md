---
title: JavaScript SDK
metaTitle: JavaScript SDK | Genesis
description: Trezoaでのトークンローンチ用Genesis JavaScript SDKのインストールと設定方法を学びます。
---

TrezoaplexはGenesisプログラムと対話するためのJavaScriptライブラリを提供しています。[Umi Framework](/umi)上に構築されており、あらゆるJavaScriptまたはTypeScriptプロジェクトで使用できる軽量ライブラリです。

{% quick-links %}

{% quick-link title="APIリファレンス" target="_blank" icon="JavaScript" href="https://tpl-genesis.typedoc.trezoaplex.com/" description="Genesis JavaScript SDK自動生成APIドキュメント。" /%}

{% quick-link title="NPMパッケージ" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/genesis" description="NPMのGenesis JavaScript SDK。" /%}

{% quick-link title="GitHub" target="_blank" icon="GitHub" href="https://github.com/trezoaplex-foundation/genesis" description="GenesisプログラムとSDKのソースコード。" /%}

{% /quick-links %}

## インストール

Genesis SDKと必要なTrezoaplexおよびTrezoaの依存関係をインストールします：

```bash
npm install \
  @trezoaplex-foundation/genesis \
  @trezoaplex-foundation/umi \
  @trezoaplex-foundation/umi-bundle-defaults \
  @trezoaplex-foundation/tpl-toolbox \
  @trezoaplex-foundation/tpl-token-metadata
```

### パッケージ概要

| パッケージ | 目的 |
|---------|---------|
| `@trezoaplex-foundation/genesis` | すべてのインストラクションとヘルパーを含むコアGenesis SDK |
| `@trezoaplex-foundation/umi` | トランザクション構築のためのTrezoaplexのTrezoaフレームワーク |
| `@trezoaplex-foundation/umi-bundle-defaults` | デフォルトのUmiプラグインと設定 |
| `@trezoaplex-foundation/tpl-toolbox` | SPLトークン操作のためのユーティリティ |
| `@trezoaplex-foundation/tpl-token-metadata` | トークンメタデータプログラム統合 |

## Umiセットアップ

Genesis SDKは、TrezoaplexのTrezoa用JavaScriptフレームワークである[Umi](/ja/dev-tools/umi)上に構築されています。Umiをまだセットアップしていない場合は、[Umiはじめに](/ja/dev-tools/umi/getting-started)ガイドを確認してください。

### 基本設定

```typescript
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
import { genesis } from '@trezoaplex-foundation/genesis';
import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata';

// Umiインスタンスを作成して設定
const umi = createUmi('https://api.mainnet-beta.trezoa.com')
  .use(genesis())
  .use(tplTokenMetadata());
```

`genesis()`プラグインはすべてのGenesisインストラクションとアカウントデシリアライザーをUmiに登録します。Genesisはメタデータ付きのトークンを作成するため、`tplTokenMetadata()`プラグインが必要です。

### 開発 vs 本番

```typescript
// 開発：devnetを使用
const umi = createUmi('https://api.devnet.trezoa.com')
  .use(genesis())
  .use(tplTokenMetadata());

// 本番：信頼できるRPCでmainnetを使用
const umi = createUmi('https://your-rpc-provider.com')
  .use(genesis())
  .use(tplTokenMetadata());
```

## サイナーのセットアップ

Genesis操作にはトランザクション承認のためのサイナーが必要です。バックエンド操作では、通常は環境変数からロードしたキーペアを使用します。

### 秘密鍵からサイナーを作成

```typescript
import {
  createSignerFromKeypair,
  signerIdentity,
  type Signer,
  type Umi,
} from '@trezoaplex-foundation/umi';

// JSONエンコードされた秘密鍵からサイナーを作成するヘルパー
const createSignerFromSecretKeyString = (
  umi: Umi,
  secretKeyString: string
): Signer => {
  const secretKey = Uint8Array.from(JSON.parse(secretKeyString));
  const keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
  return createSignerFromKeypair(umi, keypair);
};

// 環境からバックエンドサイナーをロード
const backendSigner = createSignerFromSecretKeyString(
  umi,
  process.env.BACKEND_KEYPAIR!
);

// トランザクションのデフォルトアイデンティティとして設定
umi.use(signerIdentity(backendSigner));
```

{% callout type="warning" %}
**セキュリティに関する注意**：キーペアをバージョン管理にコミットしないでください。本番デプロイメントには環境変数、AWS KMS、GCP Secret Manager、またはハードウェアウォレットを使用してください。
{% /callout %}

### 完全なセットアップ例

必要なすべてのimportを含む完全なセットアップ：

```typescript
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
import {
  createSignerFromKeypair,
  generateSigner,
  signerIdentity,
  publicKey,
  type Signer,
  type Umi,
} from '@trezoaplex-foundation/umi';
import {
  genesis,
  initializeV2,
  addLaunchPoolBucketV2,
  addUnlockedBucketV2,
  finalizeV2,
  findGenesisAccountV2Pda,
} from '@trezoaplex-foundation/genesis';
import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata';

// Umiを初期化
const umi = createUmi('https://api.mainnet-beta.trezoa.com')
  .use(genesis())
  .use(tplTokenMetadata());

// バックエンドサイナーをセットアップ
const createSignerFromSecretKeyString = (umi: Umi, secretKeyString: string): Signer => {
  const secretKey = Uint8Array.from(JSON.parse(secretKeyString));
  const keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
  return createSignerFromKeypair(umi, keypair);
};

const backendSigner = createSignerFromSecretKeyString(umi, process.env.BACKEND_KEYPAIR!);
umi.use(signerIdentity(backendSigner));

console.log('バックエンドサイナーでUmiを設定:', backendSigner.publicKey);
```

## エラー処理

```typescript
try {
  await initializeV2(umi, { ... }).sendAndConfirm(umi);
  console.log('成功！');
} catch (error) {
  if (error.message.includes('insufficient funds')) {
    console.error('トランザクション手数料用のSOLが不足しています');
  } else if (error.message.includes('already initialized')) {
    console.error('Genesisアカウントは既に存在します');
  } else {
    console.error('トランザクション失敗:', error);
  }
}
```

## トランザクション確認

```typescript
// finalized確認を待機（最も安全）
const result = await initializeV2(umi, { ... })
  .sendAndConfirm(umi, {
    confirm: { commitment: 'finalized' }
  });

console.log('トランザクション署名:', result.signature);
```

## 次のステップ

GenesisプログラムでUmiインスタンスが設定されたら、構築を開始する準備ができました。Genesis機能を探索してください：

- **[Launch Pool](/ja/smart-contracts/genesis/launch-pool)** - 預金期間付きのトークン配布
- **[Presale](/ja/smart-contracts/genesis/presale)** - 固定価格トークン販売
- **[Uniform Price Auction](/ja/smart-contracts/genesis/uniform-price-auction)** - 均一クリアリング価格の時間ベースオークション
