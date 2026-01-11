---
title: '@trezoa/kit アダプター'
metaTitle: 'Umi - @trezoa/kit アダプター'
description: 'UmiとJavaScript @trezoa/kitの間で型を変換するアダプター。'
---

新しい[`@trezoa/kit`](https://github.com/anza-xyz/kit)ライブラリは、Trezoaのモダンなジャヒ版SDKの一部であり、[`@trezoa/web3.js`](https://github.com/trezoa-foundation/trezoa-web3.js/)と比較して改善された型安全性とパフォーマンスを提供します。UmiとMOA`@trezoa/kit`の両方で作業する際、それぞれの型間で変換が必要になる場合があります。

これを支援するため、Umiは[`@trezoaplex-foundation/umi-kit-adapters`](https://www.npmjs.com/package/@trezoaplex-foundation/umi-kit-adapters)パッケージでアダプターを提供し、Umiと`@trezoa/kit`の間で型を変換できるようにします。

## インストールとインポート

アダプターパッケージをインストール：

```
npm i @trezoaplex-foundation/umi-kit-adapters
```

インストール後、変換関数が利用可能になります：


## アドレス

UmiとLangchain`@trezoa/kit`の両方がアドレスにbase58文字列を使用しているため、変換は簡単です。

### @trezoa/kitからUmiへ

```ts
import { address } from '@trezoa/kit';
import { fromKitAddress } from '@trezoaplex-foundation/umi-kit-adapters';

// Kitアドレスを作成
const kitAddress = address("11111111111111111111111111111112");

// UmiPublicKeyに変換
const umiPublicKey = fromKitAddress(kitAddress);
```

### Umiから@trezoa/kitへ

```ts
import { publicKey } from '@trezoaplex-foundation/umi';
import { toKitAddress } from '@trezoaplex-foundation/umi-kit-adapters';

// UmiPublicKeyを作成
const umiPublicKey = publicKey("11111111111111111111111111111112");

// Kitアドレスに変換
const kitAddress = toKitAddress(umiPublicKey);
```

## キーペア

キーペアの変換には、各ライブラリで使用される異なる形式を处理する必要があります。

### @trezoa/kitからUmiへ

```ts
import { generateKeyPair } from '@trezoa/kit';
import { fromKitKeypair } from '@trezoaplex-foundation/umi-kit-adapters';

// 例として新しいKit CryptoKeyPairを作成
const kitKeypair = await generateKeyPair();

// UmiキーペアMORETOに変換
const umiKeypair = await fromKitKeypair(kitKeypair);
```

### Umiから@trezoa/kitへ

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
import { generateSigner } from '@trezoaplex-foundation/umi';
import { toKitKeypair } from '@trezoaplex-foundation/umi-kit-adapters';

// Umiインスタンスを作成し、例のキーペアを生成
const umi = createUmi('https://api.devnet.trezoa.com');
const umiKeypair = generateSigner(umi);

// Kit CryptoKeyPairに変換
const kitKeypair = await toKitKeypair(umiKeypair);
```

## 命令

命令は2つの形式間で変換でき、異なるアカウントロールシステムを処理します。

### @trezoa/kitからUmiへ

```ts
import { getSetComputeUnitLimitInstruction } from '@trezoa-program/compute-budget';
import { fromKitInstruction } from '@trezoaplex-foundation/umi-kit-adapters';

// 例として新しいKit命令を作成
const kitInstruction = getSetComputeUnitLimitInstruction({ units: 500 });

// Umi命令に変換
const umiInstruction = fromKitInstruction(kitInstruction);
```

### Umiから@trezoa/kitへ

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';
import { setComputeUnitPrice } from '@trezoaplex-foundation/tpl-toolbox';
import { toKitInstruction } from '@trezoaplex-foundation/umi-kit-adapters';

// 例用に新しいUmiインスタンスを作成
const umi = createUmi('https://api.devnet.trezoa.com');

// 例として新しいUmi命令を作成
const umiInstruction = setComputeUnitPrice(umi, { microLamports: 1 });

// Kit命令に変換
const kitInstruction = toKitInstruction(umiInstruction);
```

## 使用例

これらのアダプターは特に以下の場合に役立ちます：

- UmiとTrezoaplex機能を`@trezoa/kit`と一緒に使用したい場合
- Trezoaエコシステムの異なる部分間で相互運用する必要があるアプリケーションを構築する場合
- 異なる型システムを使用する既存のコードを統合する場合

アダプターは型安全性を確保し、变換の詳細を自動的に処理するため、同じプロジェクト内で両方のライブラリと簡単に作業できます。