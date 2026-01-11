---
title: TPL-Bubblegum JavaScript SDK
metaTitle: JavaScript SDK | TPL-Bubblegum
description: TPL-Bubblegum JavaScript SDKを実行するためのプロジェクト設定方法を学びます。
---

TrezoaplexはTPL-BubblegumプログラムとやりとりするためのJavaScriptライブラリを提供しています。[Umiフレームワーク](/ja/dev-tools/umi)のおかげで、多くの独断的な依存関係なしに配布されるため、任意のJavaScriptプロジェクトで使用できる軽量なライブラリを提供します。

開始するには、[Umiフレームワークをインストール](/ja/dev-tools/umi/getting-started)し、TPL-Bubblegum JavaScriptライブラリをインストールする必要があります。

## インストール

インストールは、npm、yarn、bunなどの任意のJSパッケージマネージャーで実行できます。

```sh
npm install @trezoaplex-foundation/tpl-bubblegum
```

{% quick-links %}

{% quick-link title="typedoc" target="_blank" icon="JavaScript" href="https://tpl-bubblegum.typedoc.trezoaplex.com/" description="TPL-Bubblegum JavaScript SDK生成パッケージAPIドキュメント。" /%}

{% quick-link title="npmjs.com" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/TPL-Bubblegum" description="NPM上のTPL-Bubblegum JavaScript SDK。" /%}

{% /quick-links %}

## Umiセットアップ

Trezoaplex JavaScript SDKとやりとりするには`umi`インスタンスが必要です。まだ`umi`インスタンスをセットアップおよび設定していない場合は、[Umi入門](/ja/dev-tools/umi/getting-started)ページをチェックし、RPCエンドポイントと`umi`のidentity/signerを設定してください。

`umi`インスタンスの初期化中に、以下を使用してTPL-Bubblegumパッケージを`umi`に追加できます：

```js
.use(tplBubblegum())
```

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplBubblegum } from '@trezoaplex-foundation/tpl-bubblegum'

// 選択したRPCエンドポイントを使用します。
const umi = createUmi('http://api.devnet.trezoa.com')
... // 追加のumi設定、パッケージ、signers
.use(tplBubblegum())
```

ここから、あなたの`umi`インスタンスはTPL-Bubblegumパッケージにアクセスでき、TPL-Bubblegum機能セットの探索を開始できます。