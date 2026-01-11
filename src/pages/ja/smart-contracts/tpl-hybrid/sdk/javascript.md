---
title: TPL-Hybrid Javascript SDK
metaTitle: Javascript SDK | TPL-Hybrid
description: TPL-Hybrid Javascript SDKを実行するためのプロジェクト設定方法を学びましょう。
---

TrezoaplexはTPL-Hybrid 404プログラムとやり取りするために使用できるJavaScriptライブラリを提供しています。[Umiフレームワーク](/ja/dev-tools/umi)のおかげで、多くの意見的な依存関係なしで出荷されるため、任意のJavaScriptプロジェクトで使用できる軽量なライブラリを提供します。

開始するには、[Umiフレームワークをインストール](/ja/dev-tools/umi/getting-started)し、TPL-Hybrid JavaScriptライブラリをインストールする必要があります。

## インストール

インストールは任意のJSパッケージマネージャー（npm、yarn、bunなど）で実行できます...

```sh
npm install @trezoaplex-foundation/tpl-hybrid
```

## Umiセットアップ


Trezoaplex Javascript SDKとやり取りするには`umi`インスタンスが必要です。まだ`umi`インスタンスを設定・構成していない場合は、[Umiスタートガイド](/ja/dev-tools/umi/getting-started)ページをご覧ください。


`umi`インスタンスの初期化中に、以下を使用してtpl-hybridパッケージを`umi`に追加できます

```js
.use(tplHybrid())
```

`tplHybrid()`パッケージはumiインスタンス作成のどこにでも追加できます。
```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplHybrid } from '@trezoaplex-foundation/tpl-hybrid'

// 任意のRPCエンドポイントを使用してください。
const umi = createUmi('http://api.devenet.trezoa.com')
... // 追加のumi設定とパッケージ
.use(tplHybrid())
```

ここから`umi`インスタンスはtpl-hybridパッケージにアクセスできます。