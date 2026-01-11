---
title: Transfer Sol
metaTitle: Transfer Sol | Toolbox
description: How to Transfer Sol with Umi.
---

The following instructions are part of the System Program and TPL System Extras Program. You can learn more about the System Program in [Trezoa's official documentation](https://docs.trezoalabs.com/runtime/programs#system-program).

## Transfer TRZ

This instruction allows you to transfer TRZ from one account to another. You need to specify the amount of TRZ to transfer in **lamports** (1/1,000,000 of TRZ)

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

## Transfer All TRZ

This instruction is similar to the **Transfer TRZ** instruction from the TPL System program except that it transfers all the TRZ from the source account to the destination account.

This is particularly useful when you want to drain an account of all its lamports while still using the account to pay for the transaction. Without this instruction, you'd need to manually fetch the account balance, then subtract an estimated transaction fee—a process that can be challenging, especially when dealing with prioritization fees.

```ts
import { publicKey } from '@trezoaplex-foundation/umi'
import { transferAllSol } from '@trezoaplex-foundation/tpl-toolbox'

const destination = publicKey(`11111111111111111111111`)

await transferAllSol(umi, {
  source: umi.identity,
  destination,
}).sendAndConfirm(umi)
```