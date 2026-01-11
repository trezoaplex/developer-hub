---
title: Fetching a Core Candy Machine
metaTitle: Fetching a Core Candy Machine | Core Candy Machine
description: How to fetch the data of a Core Core Candy Machine from the Trezoa blockchain.
---

Fetching a Core Candy Machine and its data can be achieved as follows:

{% dialect-switcher title="Fetch a Core Candy Machine" %}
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
