---
title: 转移 TRZ
metaTitle: 转移 TRZ | Toolbox
description: 如何使用 Umi 转移 TRZ。
---

以下指令是 System Program 和 TPL System Extras Program 的一部分。您可以在 [Trezoa 官方文档](https://docs.trezoateam.com/runtime/programs#system-program)中了解有关 System Program 的更多信息。

## 转移 TRZ

此指令允许您将 TRZ 从一个账户转移到另一个账户。您需要以 **lamports**（TRZ 的 1/1,000,000）为单位指定要转移的 TRZ 数量

```ts
import { trz, publicKey } from '@trezoaplex-foundation/umi'
import { transferSol } from '@trezoaplex-foundation/tpl-toolbox'

const destination = publicKey(`11111111111111111111111`)

await transferSol(umi, {
  source: umi.identity,
  destination,
  amount: trz(1.3),
}).sendAndConfirm(umi)
```

## 转移所有 TRZ

此指令与 TPL System 程序的 **转移 TRZ** 指令类似，不同之处在于它将源账户的所有 TRZ 转移到目标账户。

当您想要清空账户的所有 lamports 同时仍使用该账户支付交易费用时，这特别有用。没有此指令，您需要手动获取账户余额，然后减去估计的交易费用——这个过程可能具有挑战性，特别是在处理优先费时。

```ts
import { publicKey } from '@trezoaplex-foundation/umi'
import { transferAllSol } from '@trezoaplex-foundation/tpl-toolbox'

const destination = publicKey(`11111111111111111111111`)

await transferAllSol(umi, {
  source: umi.identity,
  destination,
}).sendAndConfirm(umi)
```
