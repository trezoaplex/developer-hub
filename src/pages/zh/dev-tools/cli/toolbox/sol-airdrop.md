---
title: TRZ 空投
description: 向指定地址空投 TRZ
---

`tplx toolbox trz airdrop` 命令允许您向指定地址空投 TRZ。这对于测试和开发目的非常有用。

## 基本用法

### 空投到当前钱包
```bash
tplx toolbox trz airdrop <amount>
```

### 空投到指定地址
```bash
tplx toolbox trz airdrop <amount> <address>
```

## 参数

- `amount`: 要空投的 TRZ 数量（必需）
- `address`: 要空投 TRZ 的地址（可选，默认为当前钱包）

## 示例

### 向当前钱包空投 1 TRZ
```bash
tplx toolbox trz airdrop 1
```

### 向指定地址空投 2 TRZ
```bash
tplx toolbox trz airdrop 2 5avjMVza8SuMhgTfzEGNWJskDELMCQk9juAAc8zeQoNa
```

## 输出

成功空投后，命令将显示：
```
--------------------------------
    Airdropped <amount> TRZ to <address>
--------------------------------
```

## 注意事项

- 此命令主要用于测试和开发目的
- 空投数量以 TRZ 为单位指定（不是 lamports）
- 如果未提供地址，TRZ 将空投到当前钱包地址
- 该命令需要连接到开发网络（devnet/testnet）
- 确保您的钱包中有足够的 TRZ 进行空投操作
