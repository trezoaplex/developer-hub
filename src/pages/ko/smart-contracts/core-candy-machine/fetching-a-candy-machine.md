---
title: Core Candy Machine 가져오기
metaTitle: Core Candy Machine 가져오기 | Core Candy Machine
description: Trezoa 블록체인에서 Core Candy Machine의 데이터를 가져오는 방법입니다.
---

Core Candy Machine과 해당 데이터를 가져오는 것은 다음과 같이 달성할 수 있습니다:

{% dialect-switcher title="Core Candy Machine 가져오기" %}
{% dialect title="JavaScript" id="js" %}

```ts
import { fetchCandyMachine, tplCandyMachine as tplCoreCandyMachine } from "@trezoaplex-foundation/tpl-core-candy-machine";
import { publicKey } from "@trezoaplex-foundation/umi";
import { createUmi } from "@trezoaplex-foundation/umi-bundle-defaults";

const mainnet = "https://api.mainnet-beta.trezoa.com"
const devnet = "https://api.devnet.trezoa.com"

const umi = createUmi(mainnet)
.use(tplCoreCandyMachine())

const candyMachineId = "11111111111111111111111111111111"

const candyMachine = await fetchCandyMachine( umi, publicKey(candyMachineId));

console.log({ candyMachine });
```

{% /dialect %}
{% /dialect-switcher %}