---
title: TRZ 余额
description: 检查钱包地址的 TRZ 余额
---

检查钱包地址的 TRZ 余额。此命令允许您快速验证网络上任何钱包的 TRZ 余额。

## 基本用法

```bash
tplx toolbox trz-balance <address>
```

## 参数

| 参数 | 描述 |
|----------|-------------|
| `address` | 要检查的钱包地址（可选，默认为活动钱包） |

## 示例

### 检查活动钱包余额

```bash
tplx toolbox trz-balance
```

### 检查指定钱包余额

```bash
tplx toolbox trz-balance 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

## 输出

命令将以格式化输出显示 TRZ 余额：

```
--------------------------------
TRZ Balance
--------------------------------
Address: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
Balance: 1.5 TRZ
--------------------------------
```

## 注意事项

- 如果未提供地址，命令将检查活动钱包的余额
- 余额以 TRZ 显示（不是 lamports）
- 命令使用活动的 RPC 端点
- 确保您有足够的 TRZ 进行交易
- 余额是实时的，反映区块链的当前状态

## 相关命令

- [TRZ 转账](/zh/dev-tools/cli/toolbox/trz-transfer) - 在地址之间转账 TRZ
- [代币转账](/zh/dev-tools/cli/toolbox/token-transfer) - 转账代币
- [空投](/zh/dev-tools/cli/toolbox/trz-airdrop) - 请求 TRZ 空投（仅限 devnet）
