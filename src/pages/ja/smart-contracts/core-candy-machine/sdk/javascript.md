---
title: TPL Core Candy Machine Javascript SDK
metaTitle: Javascript SDK | TPL Core Candy Machine
description: TPL Core Candy Machine Javascript SDKを実行するためのプロジェクト設定方法を学びます。
---

Trezoaplexは、TPL Core Candy Machineプログラムと対話するために使用できるJavaScriptライブラリを提供しています。[Umi Framework](/ja/dev-tools/umi)のおかげで、多くの独自の依存関係なしで出荷されるため、あらゆるJavaScriptプロジェクトで使用できる軽量なライブラリとなっています。

始めるには、[Umiフレームワークのインストール](/ja/dev-tools/umi/getting-started)とTPL-Core JavaScriptライブラリが必要です。

## インストール

インストールは、npm、yarn、bunなど、どのJSパッケージマネージャーでも実行できます。

```sh
npm install @trezoaplex-foundation/tpl-core-candy-machine
```

{% quick-links %}

{% quick-link title="typedoc" target="_blank" icon="JavaScript" href="https://tpl-core-candy-machine.typedoc.trezoaplex.com/" description="TPL Core Candy Machine Javascript SDKの生成されたパッケージAPIドキュメント。" /%}

{% quick-link title="npmjs.com" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/tpl-core-candy-machine" description="NPM上のTPL Core Candy Machine Javascript SDK。" /%}

{% /quick-links %}

## Umi セットアップ

Trezoaplex Javascript SDKと対話するには、`umi`インスタンスが必要です。まだ`umi`インスタンスをセットアップおよび設定していない場合は、[Umi入門](/ja/dev-tools/umi/getting-started)ページを確認して、RPCエンドポイントと`umi`のアイデンティティ/署名者を設定してください。

`umi`インスタンスの初期化中に、以下を使用してtpl-coreパッケージを`umi`に追加できます。

```js
.use(tplCandyMachine())
```

`mpCandyMachine()`パッケージは、`.use()`を使用してumiインスタンス作成のどこにでも追加できます。

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplCandyMachine } from '@trezoaplex-foundation/tpl-core-candy-machine'

// お好みのRPCエンドポイントを使用してください。
const umi = createUmi('http://api.devnet.trezoa.com')
... // 追加のumi設定、パッケージ、署名者
.use(tplCandyMachine())
```

ここから、あなたの`umi`インスタンスはtpl-coreパッケージにアクセスできるようになり、tpl-coreの機能セットを探索し始めることができます。
