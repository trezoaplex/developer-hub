---
title: TPL-Bubblegum JavaScript SDK
metaTitle: JavaScript SDK | TPL-Bubblegum
description: TPL-Bubblegum V2 JavaScript SDKを実行するためのプロジェクト設定方法を学びます。
---

TrezoaplexはTPL-Bubblegumプログラムとの相互作用に使用できるJavaScriptライブラリを提供しています。[Umiフレームワーク](/ja/dev-tools/umi)のおかげで、多くの固有の依存関係なしに配布され、任意のJavaScriptプロジェクトで使用できる軽量なライブラリを提供します。

開始するには、[Umiフレームワークをインストール](/ja/dev-tools/umi/getting-started)し、TPL-Bubblegum JavaScriptライブラリをインストールする必要があります。

## インストール

インストールは任意のJavaScriptパッケージマネージャー（npm、yarn、bunなど）で実行できます。
```sh
npm install @trezoaplex-foundation/tpl-bubblegum
```

{% quick-links %}

{% quick-link title="typedoc" target="_blank" icon="JavaScript" href="https://tpl-bubblegum.typedoc.trezoaplex.com/" description="TPL-Bubblegum JavaScript SDK生成パッケージAPIドキュメント。" /%}

{% quick-link title="npmjs.com" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/tpl-bubblegum" description="NPM上のTPL-Bubblegum Javascript SDK。" /%}

{% /quick-links %}

## Umiのセットアップ

まだ`umi`インスタンスをセットアップして設定していない場合は、[Umiはじめに](/ja/dev-tools/umi/getting-started)ページをご確認ください。

`umi`インスタンスの初期化中に、以下を使用してTPL-Bubblegumパッケージを`umi`に追加できます

```js
.use(tplBubblegum())
```

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplBubblegum } from '@trezoaplex-foundation/tpl-bubblegum'

// お好みのRPCエンドポイントを使用してください。
const umi = createUmi('http://api.devnet.trezoa.com')
... // 追加のumi設定、パッケージ、署名者
.use(tplBubblegum())
```

ここから、`umi`インスタンスはTPL-Bubblegumパッケージにアクセスでき、その機能を探索できます。