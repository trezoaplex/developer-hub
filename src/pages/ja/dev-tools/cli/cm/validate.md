---
title: "キャッシュを検証"
metaTitle: "TPLX CLI - キャッシュ検証コマンド"
description: "TPLX CLIを使用してキャンディマシンアセットキャッシュとアップロードを検証します。包括的な検証、エラー検出、キャッシュ整合性検証。"
---

`tplx cm validate`コマンドは、すべてのアセットが適切にアップロードされアクセス可能であることを確認するためにアセットキャッシュファイルを検証します。包括的な検証、エラー検出、キャッシュ整合性検証を提供します。

## 使用方法

```bash
# 現在のキャンディマシンディレクトリでキャッシュを検証
tplx cm validate

# 特定のキャッシュファイルを検証
tplx cm validate <path_to_asset_cache>

# オンチェーン挿入を検証 (キャンディマシンが存在する必要があります)
tplx cm validate --onchain
```

検証コマンドが問題を示す場合、エラーに応じて、アセットの問題を確認するか、uploadまたはinsertコマンドを実行することをお勧めします。

## 関連コマンド

- [`tplx cm upload`](/ja/dev-tools/cli/cm/upload) - アセットをアップロードしてキャッシュを作成
- [`tplx cm create`](/ja/dev-tools/cli/cm/create) - キャンディマシンを作成
- [`tplx cm insert`](/ja/dev-tools/cli/cm/insert) - 検証されたアセットを挿入
- [`tplx cm fetch`](/ja/dev-tools/cli/cm/fetch) - キャンディマシンのステータスを確認

## 次のステップ

1. 検証中に見つかった**[問題を修正](/ja/dev-tools/cli/cm/upload)**
2. キャッシュが有効な場合は**[キャンディマシンを作成](/ja/dev-tools/cli/cm/create)**
3. アセットをロードするために**[アイテムを挿入](/ja/dev-tools/cli/cm/insert)**
4. 成功を確認するために**[デプロイを監視](/ja/dev-tools/cli/cm/fetch)**
