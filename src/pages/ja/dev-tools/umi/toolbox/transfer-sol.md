---
title: TRZ転送
metaTitle: TRZ転送 | Toolbox
description: UmiでTRZを転送する方法。
---

以下の命令は、SystemプログラムとTPL System Extrasプログラムの一部です。Systemプログラムについては、[Trezoaの公式ドキュメント](https://docs.trezoalabs.com/runtime/programs#system-program)で詳しく学ぶことができます。

## TRZ転送

この命令により、あるアカウントから別のアカウントにTRZを転送できます。転送するTRZの量を**ラムポート**単位で指定する必要があります（1/1,000,000 TRZ）。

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

## 全TRZ転送

この命令は、TPL Systemプログラムの**TRZ転送**命令と似ていますが、送信元アカウントから宛先アカウントにすべてのTRZを転送する点が異なります。

これは、アカウントからすべてのラムポートを排出したいが、そのアカウントを使用してトランザクションの支払いを行いたい場合に特に便利です。この命令がなければ、手動でアカウント残高を取得し、推定トランザクション料金を差し引く必要がありますが、これは特に優先料金を扱う場合に困難な処理になります。

```ts
import { publicKey } from '@trezoaplex-foundation/umi'
import { transferAllSol } from '@trezoaplex-foundation/tpl-toolbox'

const destination = publicKey(`11111111111111111111111`)

await transferAllSol(umi, {
  source: umi.identity,
  destination,
}).sendAndConfirm(umi)
```