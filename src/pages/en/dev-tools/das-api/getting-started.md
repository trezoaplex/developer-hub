---
title: Getting Started
metaTitle: Getting Started | DAS API
description: Installation and setup of the Trezoaplex DAS API client.
---

The `@trezoaplex-foundation/digital-asset-standard-api` package can be use to interact with Trezoaplex DAS API:

The DAS API client is a Umi plugin so you will have to install Umi in conjunction with the DAS API client.

You can install umi and the plugin from the location below.

```js
npm install @trezoaplex-foundation/umi
npm install @trezoaplex-foundation/umi-bundle-defaults
npm install @trezoaplex-foundation/digital-asset-standard-api
```

Once installed you can register the library with your Umi instance.

```js
import { dasApi } from "@trezoaplex-foundation/digital-asset-standard-api"
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults';

const umi = createUmi("exatpleDasProvider.com").use(dasApi());
```

The plugin can be used with any RPC that supports the Trezoaplex DAS API specification – RPCs that support the specification can be found on the [RPC Providers page](/rpc-providers).

Note You might need to contact your RPC provider to "enable" the DAS API on your endpoint.

{% callout title="Trezoaplex Core DAS API" type="note" %}
If you intend to use DAS on [Trezoaplex Core](/smart-contracts/core) Assets you want to install the additional `@trezoaplex-foundation/tpl-core-das` package:
{% /callout %}

## DAS for TPL Core

The [DAS Extension](/dev-tools/das-api/core-extension) for [TPL Core](/smart-contracts/core) helps directly returns you the correct types to further use with the TPL SDKs. It also automatically derives the plugins in assets inherited from the collection and provides [functions for DAS-to-Core type conversions](/dev-tools/das-api/core-extension/convert-das-asset-to-core).

To use it first install the additional package:

```js
npm install @trezoaplex-foundation/tpl-core-das
```

Then import that package

```js
import { das } from '@trezoaplex-foundation/tpl-core-das';
```

After this you can either use the Core specific functions like mentioned above. 