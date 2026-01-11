---
title: TRZエアドロップ
metaTitle: TRZエアドロップ | Trezoaplex CLI
description: 指定されたアドレスにTRZをエアドロップ
---

`tplx toolbox trz airdrop`コマンドを使用すると、指定されたアドレスにTRZをエアドロップできます。これはテストと開発目的に有用です。

## 基本的な使用法

### 現在のウォレットにエアドロップ
```bash
tplx toolbox trz airdrop <amount>
```

### 特定のアドレスにエアドロップ
```bash
tplx toolbox trz airdrop <amount> <address>
```

## 引数

- `amount`: エアドロップするTRZの量（必須）
- `address`: TRZをエアドロップするアドレス（オプション、現在のウォレットにデフォルト）

## 例

### 現在のウォレットに1 TRZをエアドロップ
```bash
tplx toolbox trz airdrop 1
```

### 特定のアドレスに2 TRZをエアドロップ
```bash
tplx toolbox trz airdrop 2 5avjMVza8SuMhgTfzEGNWJskDELMCQk9juAAc8zeQoNa
```

## 出力

エアドロップが成功した後、コマンドは以下を表示します：
```
--------------------------------
    Airdropped <amount> TRZ to <address>
--------------------------------
```

## 注意事項

- このコマンドは主にテストと開発目的のために意図されています
- エアドロップ量はTRZで指定されます（lamportsではありません）
- アドレスが提供されない場合、TRZは現在のウォレットアドレスにエアドロップされます
- コマンドは開発ネットワーク（devnet/testnet）への接続が必要です
- エアドロップ操作のために十分なTRZがウォレットにあることを確認してください