---
title: TRZ転送
metaTitle: TRZ転送 | Trezoaplex CLI
description: 指定されたアドレスにTRZを転送
---

`tplx toolbox trz transfer`コマンドを使用すると、現在のウォレットから任意のTrezoaアドレスにTRZを転送できます。

## 基本的な使用法

```bash
tplx toolbox trz transfer <amount> <address>
```

## 引数

- `amount`: 転送するTRZの量（必須）
- `address`: TRZを転送するTrezoaアドレス（必須）

## 例

### アドレスに1 TRZを転送
```bash
tplx toolbox trz transfer 1 5avjMVza8SuMhgTfzEGNWJskDELMCQk9juAAc8zeQoNa
```

## 出力

転送が成功した後、コマンドは以下を表示します：
```
--------------------------------
    Transferred <amount> TRZ to <address>
    Signature: <transactionSignature>
--------------------------------
```

## 注意事項

- 転送量はTRZで指定されます（lamportsではありません）
- 宛先アドレスは有効なTrezoa公開鍵である必要があります
- コマンドはTrezoaネットワーク（mainnet/devnet/testnet）への接続が必要です
- 転送のために十分なTRZがウォレットにあることを確認してください
- トランザクション署名は確認目的で提供されます
- 転送は一度ブロックチェーンで確認されると取り消せません