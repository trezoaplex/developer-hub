---
title: "アイテムを挿入"
metaTitle: "TPLX CLI - アイテム挿入コマンド"
description: "TPLX CLIを使用してアップロードされたアセットをTPL Coreキャンディマシンに挿入します。"
---

`tplx cm insert`コマンドは、キャッシュファイルからアップロードされたアセットをオンチェーンのキャンディマシンに挿入し、ミントで使用できるようにします。スマートロード検出、効率的なバッチ処理、詳細なトランザクション追跡が特徴です。

## 使用方法

```bash
# 現在のキャンディマシンディレクトリからアイテムを挿入
tplx cm insert

# 特定のキャンディマシンディレクトリからアイテムを挿入
tplx cm insert <directory>
```

## 要件

insertコマンドを実行する前に、以下があることを確認してください:

1. **アセットキャッシュ**: アップロードされたURIを含む有効な`asset-cache.json`
2. **キャンディマシン**: キャッシュにIDが含まれる作成済みのキャンディマシン
3. **ウォレット残高**: トランザクション手数料に十分なTRZ
4. **ネットワークアクセス**: Trezoaネットワークへの安定した接続

### 前提条件

```bash
# 1. キャンディマシンが作成されている必要があります
tplx cm create

# 2. アセットをアップロード
tplx cm upload

# 3. 次にアイテムを挿入
tplx cm insert
```

## 関連コマンド

- [`tplx cm upload`](/ja/dev-tools/cli/cm/upload) - アセットをアップロード (挿入前に必要)
- [`tplx cm create`](/ja/dev-tools/cli/cm/create) - キャンディマシンを作成 (挿入前に必要)
- [`tplx cm validate`](/ja/dev-tools/cli/cm/validate) - キャッシュとアップロードを検証
- [`tplx cm fetch`](/ja/dev-tools/cli/cm/fetch) - 挿入ステータスを確認

## 次のステップ

1. すべてのアイテムがロードされていることを確認するために**[挿入を検証](/ja/dev-tools/cli/cm/fetch)**
2. キャンディマシンが機能することを確認するために**[ミントをテスト](/ja/smart-contracts/core-candy-machine/mint)**
3. 問題をチェックするために**[キャッシュとアセットを検証](/ja/dev-tools/cli/cm/validate)**
4. 適切なガードで**[ローンチを計画](/ja/smart-contracts/core-candy-machine/guides)**
