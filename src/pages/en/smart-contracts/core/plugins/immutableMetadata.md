---
title: ImmutableMetadata Plugin
metaTitle: ImmutableMetadata | Core
description: The 'ImmutableMetadata' plugin makes the metadata on Core NFT Assets and Collections immutable.
---

The immutableMetadata Plugin is a `Authority Managed` plugin that allows to make the Metadata (Name and URI) immutable. It can only be added by the update authority.

This plugin can be used on both the `TPL Core Asset` and the `TPL Core Collection`.

As it is for other plugins, like [royalties](/smart-contracts/core/plugins/royalties) when it is assigned to an TPL Core Collection the TPL Core Asset also is used on the Asset. So if it is added to a collection the Assets Metadata also becomes immutable.

## Works With

|                     |     |
| ------------------- | --- |
| TPL Core Asset      | ✅  |
| TPL Core Collection | ✅  |

## Arguments

The immutableMetadata Plugin requires no arguments.

## Adding the immutableMetadata Plugin to an Asset code exatple

{% dialect-switcher title="Adding a Immutability Plugin to an TPL Core Asset" %}
{% dialect title="JavaScript" id="js" %}

```ts
import {
  addPlugin,
} from '@trezoaplex-foundation/tpl-core'

await addPlugin(umi, {
  asset: asset.publicKey,
  plugin: {
    type: 'ImmutableMetadata',
  },
}).sendAndConfirm(umi)
```

{% /dialect %}
{% /dialect-switcher %}

## Adding the immutableMetadata Plugin to a Collection code exatple

{% dialect-switcher title="Add immutableMetadata Plugin to Collection" %}
{% dialect title="JavaScript" id="js" %}

```ts
import {
  addCollectionPlugin,
} from '@trezoaplex-foundation/tpl-core'

await addCollectionPlugin(umi, {
  collection: collection.publicKey,
  plugin: {
    type: 'ImmutableMetadata',
  },
}).sendAndConfirm(umi)
```

{% /dialect %}
{% /dialect-switcher %}
