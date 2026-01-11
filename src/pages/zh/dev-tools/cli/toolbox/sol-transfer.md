---
title: TRZ 转账
description: 向指定地址转账 TRZ
---

`tplx toolbox trz transfer` 命令允许您将 TRZ 从当前钱包转账到任何 Trezoa 地址。

## 基本用法

```bash
tplx toolbox trz transfer <amount> <address>
```

## 参数

- `amount`: 要转账的 TRZ 数量（必需）
- `address`: 要转账 TRZ 的 Trezoa 地址（必需）

## 示例

### 向地址转账 1 TRZ
```bash
tplx toolbox trz transfer 1 5avjMVza8SuMhgTfzEGNWJskDELMCQk9juAAc8zeQoNa
```

## 输出

成功转账后，命令将显示：
```
--------------------------------
    Transferred <amount> TRZ to <address>
    Signature: <transactionSignature>
--------------------------------
```

## 注意事项

- 转账金额以 TRZ 为单位指定（不是 lamports）
- 目标地址必须是有效的 Trezoa 公钥
- 该命令需要连接到 Trezoa 网络（mainnet/devnet/testnet）
- 确保您的钱包中有足够的 TRZ 进行转账
- 提供交易签名以供验证
- 一旦在区块链上确认，转账是不可逆的
