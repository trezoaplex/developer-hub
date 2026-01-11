---
title: TRZ残高
metaTitle: TRZ残高 | Trezoaplex CLI
description: ウォレットアドレスのTRZ残高を確認
---

ウォレットアドレスのTRZ残高を確認します。このコマンドを使用すると、ネットワーク上の任意のウォレットのTRZ残高を迅速に確認できます。

## 基本的な使用法

```bash
tplx toolbox trz-balance <address>
```

## 引数

| 引数 | 説明 |
|----------|-------------|
| `address` | 確認するウォレットアドレス（オプション、アクティブなウォレットにデフォルト） |

## 例

### アクティブなウォレット残高を確認

```bash
tplx toolbox trz-balance
```

### 特定のウォレット残高を確認

```bash
tplx toolbox trz-balance 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

## 出力

コマンドは整形された出力でTRZ残高を表示します：

```
--------------------------------
TRZ Balance
--------------------------------
Address: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
Balance: 1.5 TRZ
--------------------------------
```

## 注意事項

- アドレスが提供されない場合、コマンドはアクティブなウォレットの残高を確認します
- 残高はTRZで表示されます（lamportsではありません）
- コマンドはアクティブなRPCエンドポイントを使用します
- トランザクションのために十分なTRZがあることを確認してください
- 残高はリアルタイムでブロックチェーンの現在の状態を反映します

## 関連コマンド

- [TRZ転送](/ja/dev-tools/cli/toolbox/trz-transfer) - アドレス間でTRZを転送
- [トークン転送](/ja/dev-tools/cli/toolbox/token-transfer) - トークンを転送
- [エアドロップ](/ja/dev-tools/cli/toolbox/trz-airdrop) - TRZエアドロップをリクエスト（devnetのみ）