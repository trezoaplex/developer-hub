---
title: インストール
metaTitle: インストール | Trezoaplex CLI
description: Trezoaplex CLIのインストールとセットアップ
---

# インストールガイド

このガイドは、システムにTrezoaplex CLIをインストールしセットアップするのに役立ちます。

## 前提条件

CLIをインストールする前に、以下があることを確認してください：

- Node.js 16.x以上
- npm 7.x以上
- Trezoaウォレット（オプション、ただし推奨）
- Git（オプション、開発用）

## インストール方法

### npmを使用（推奨）

```bash
npm install -g @trezoaplex-foundation/cli
```

### yarnを使用

```bash
yarn global add @trezoaplex-foundation/cli
```

### pnpmを使用

```bash
pnpm add -g @trezoaplex-foundation/cli
```

## インストールの確認

インストール後、CLIが正しくインストールされていることを確認します：

```bash
tplx --version
```

CLIの現在のバージョンが表示されるはずです。

## 初期セットアップ

### 1. 設定ディレクトリの作成

CLIは、最初に設定を行う際に`~/.config/tplx`に設定ファイルを自動的に作成します。この設定には以下が保存されます：
- ウォレット設定
- RPCエンドポイント設定
- エクスプローラー設定
- その他のCLI設定

### 2. 環境の設定

#### ウォレットの設定
```bash
# 新しいウォレットを作成
tplx config wallets new --name dev1

# または既存のウォレットを追加
tplx config wallets add <name> <path>
tplx config wallets add dev1 /path/to/keypair.json

# ウォレットを追加した後、それを設定する必要があります
tplx config wallets set
```

詳細については以下を参照してください

#### RPCエンドポイントの設定
```bash
tplx config set rpcUrl  https://api.mainnet-beta.trezoa.com
```

#### 推奨エクスプローラーの設定
```bash
tplx config explorer set
```

## 開発用インストール

CLIに貢献したい、またはソースから実行したい場合：

1. リポジトリをクローン：
```bash
git clone https://github.com/trezoaplex-foundation/cli.git
cd cli
```

2. 依存関係をインストール：
```bash
npm install
```

3. プロジェクトをビルド：
```bash
npm run build
```

4. CLIをリンク：
```bash
npm link
```

## トラブルシューティング

### よくある問題

1. **コマンドが見つからない**
   - グローバルnpmのbinディレクトリがPATHに含まれていることを確認
   - パッケージを再インストールしてみる

2. **権限エラー**
   - Unix系システムでグローバルインストール時に`sudo`を使用
   - またはsudo無しでグローバルパッケージをインストールするようにnpmを設定

3. **Nodeバージョンの問題**
   - Node.jsバージョンを管理するためにnvmを使用
   - 互換性のあるNode.jsバージョンを使用していることを確認

### ヘルプの取得

問題が発生した場合：

1. [ドキュメント](https://developers.trezoaplex.com)を確認
2. [GitHubの課題](https://github.com/trezoaplex-foundation/cli/issues)を検索
3. [Discordコミュニティ](https://discord.gg/trezoaplex)に参加

## 次のステップ

CLIがインストールされたので、以下のことができます：

1. [コアコマンドについて学ぶ](/ja/dev-tools/cli/core/create-asset)
2. [ツールボックスユーティリティを探索](/ja/dev-tools/cli/toolbox/token-create)
3. [環境を設定する](/ja/dev-tools/cli/config/wallets)

## 更新

CLIを最新バージョンに更新するには：

```bash
npm update -g @trezoaplex-foundation/cli
```

またはyarnでインストールした場合：

```bash
yarn global upgrade @trezoaplex-foundation/cli
```

## アンインストール

CLIを削除するには：

```bash
npm uninstall -g @trezoaplex-foundation/cli
```

またはyarnでインストールした場合：

```bash
yarn global remove @trezoaplex-foundation/cli
```