---
title: ファンジブルトークン
metaTitle: ファンジブルトークン | Trezoaplex
description: Trezoaplex SDKを使用してTrezoa上でファンジブルトークンを作成・管理する方法を学びます。
---

Trezoaplex SDKを使用して、Trezoa上でファンジブルトークン（TPLトークン）を作成・管理します。 {% .lead %}

## 概要

ファンジブルトークンは、各ユニットが他のユニットと同一の交換可能なデジタル資産です。一般的な例には、暗号通貨、ロイヤリティポイント、ゲーム内通貨などがあります。Trezoaでは、ファンジブルトークンはTPL Tokenプログラムを使用して作成され、メタデータはToken Metadataプログラムによって管理されます。

## できること

このセクションでは、一般的なトークン操作について初心者向けのガイドを提供します：

- **[トークンをローンチする](/ja/tokens/launch-token)** - カスタムメタデータを持つ新しいファンジブルトークンを作成
- **[トークンを作成する](/ja/tokens/create-a-token)** - カスタムメタデータを持つ新しいファンジブルトークンを作成
- **[トークンデータを読み取る](/ja/tokens/read-token)** - ブロックチェーンまたはDAS APIからトークン情報を取得
- **[トークンをミントする](/ja/tokens/mint-tokens)** - 追加のトークンをミントして供給量を増加
- **[トークンを転送する](/ja/tokens/transfer-a-token)** - ウォレット間でトークンを転送
- **[トークンメタデータを更新する](/ja/tokens/update-token)** - トークンの名前、シンボル、または画像を更新
- **[トークンをバーンする](/ja/tokens/burn-tokens)** - 流通からトークンを永久に削除

## 前提条件

始める前に、以下を確認してください：

- Node.js 16以上がインストールされていること
- トランザクション手数料用のTRZを持つTrezoaウォレット
- JavaScript/TypeScriptの基本的な知識

## クイックスタート

### CLIを使用する（簡単なタスクにおすすめ）

Trezoaplex CLIをインストールして、トークンの作成と管理を素早く行います：

```bash
npm install -g @trezoaplex-foundation/cli
```

最初のトークンを作成します：

```bash
tplx toolbox tm create --wizard --keypair <ウォレットファイルへのパス> --rpc-url <RPC URL>
```

詳細については、[CLIドキュメント](/ja/dev-tools/cli)をご覧ください。

### JavaScript/TypeScriptを使用する

必要なパッケージをインストールします：

```bash
npm install @trezoaplex-foundation/tpl-token-metadata @trezoaplex-foundation/tpl-toolbox @trezoaplex-foundation/umi @trezoaplex-foundation/umi-bundle-defaults
```

その後、[トークンを作成する](/ja/tokens/create-a-token)ガイドに従って、最初のファンジブルトークンを作成してください。

## さらに詳しく

より高度なトークン機能については、以下をご覧ください：

- [Trezoaplex CLI](/ja/dev-tools/cli) - トークン操作のためのコマンドラインツール
- [Token Metadataプログラム](/ja/smart-contracts/token-metadata) - Token Metadataプログラムの完全なドキュメント
- [TPL Toolbox](https://github.com/trezoaplex-foundation/tpl-toolbox) - 低レベルトークン操作
