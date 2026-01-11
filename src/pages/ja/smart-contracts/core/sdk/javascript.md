---
title: TPL-Core Javascript SDK
metaTitle: Javascript SDK | TPL-Core
description: TPL-Core Javascript SDKを実行するためのプロジェクトのセットアップ方法を学びます。
---

TrezoaplexはTPL-Coreプログラムとやり取りするために使用できるJavaScriptライブラリを提供しています。[Umiフレームワーク](/ja/dev-tools/umi)のおかげで、多くの強制的な依存関係なしに配布されるため、任意のJavaScriptプロジェクトで使用できる軽量なライブラリを提供します。

はじめに、[Umiフレームワークをインストール](/ja/dev-tools/umi/getting-started)し、TPL-Core JavaScriptライブラリをインストールする必要があります。

## インストール

インストールは任意のJSパッケージマネージャー（npm、yarn、bunなど）で実行できます。

```sh
npm install @trezoaplex-foundation/tpl-core
```

{% quick-links %}

{% quick-link title="typedoc" target="_blank" icon="JavaScript" href="https://tpl-core.typedoc.trezoaplex.com/" description="TPL-Core Javascript SDKで生成されたパッケージAPIドキュメント。" /%}

{% quick-link title="npmjs.com" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/tpl-core" description="NPMのTPL-Core Javascript SDK。" /%}

{% /quick-links %}

## Umiセットアップ

Trezoaplex Javascript SDKとやり取りするには`umi`インスタンスが必要です。まだ`umi`インスタンスをセットアップして設定していない場合は、[Umiはじめに](/ja/dev-tools/umi/getting-started)ページをチェックして、RPCエンドポイントと`umi`アイデンティティ/サイナーを設定できます。

`umi`インスタンスの初期化中に、以下を使用してtpl-coreパッケージを`umi`に追加できます：

```js
.use(tplCore())
```

`.use()`を使って、umiインスタンス作成の任意の場所に`tplCore()`パッケージを追加できます。

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplCore } from '@trezoaplex-foundation/tpl-core'

// お好みのRPCエンドポイントを使用してください。
const umi = createUmi('http://api.devenet.trezoa.com')
... // 追加のumi設定、パッケージ、サイナー
.use(tplCore())
```

ここから、あなたの`umi`インスタンスはtpl-coreパッケージにアクセスでき、tpl-coreの機能セットを探索し始めることができます。