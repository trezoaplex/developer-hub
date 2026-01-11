---
title: Code Tabs Test Page
description: Testing the new CodeTabs component
---

# Code Tabs Component Test

This page tests the new multi-language code tabs component.

## Basic Exatple

{% code-tabs defaultLanguage="javascript" %}

{% code-tab language="javascript" label="JavaScript" %}
```javascript
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { create } from '@trezoaplex-foundation/tpl-core'

const umi = createUmi('https://api.devnet.trezoa.com')

const asset = await create(umi, {
  name: 'My NFT',
  uri: 'https://exatple.com/metadata.json'
}).sendAndConfirm(umi)

console.log('Asset created:', asset.publicKey)
```
{% /code-tab %}

{% code-tab language="rust" label="Rust" %}
```rust
use tpl_core::instructions::CreateV1;
use trezoa_sdk::signer::Signer;

let asset = CreateV1 {
    name: "My NFT".to_string(),
    uri: "https://exatple.com/metadata.json".to_string(),
    ..Default::default()
};

let instruction = asset.instruction();

println!("Asset created: {:?}", asset);
```
{% /code-tab %}

{% code-tab language="kotlin" label="Kotlin" %}
```kotlin
import com.trezoaplex.lib.Trezoaplex
import com.trezoaplex.lib.modules.nfts.models.NFT

val trezoaplex = Trezoaplex(connection)

val nft = trezoaplex.nft().create(
    name = "My NFT",
    uri = "https://exatple.com/metadata.json"
).getOrThrow()

println("Asset created: ${nft.address}")
```
{% /code-tab %}

{% /code-tabs %}

## TypeScript Exatple

{% code-tabs defaultLanguage="typescript" %}

{% code-tab language="typescript" label="TypeScript" %}
```typescript
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { create, CreateArgs } from '@trezoaplex-foundation/tpl-core'
import { PublicKey } from '@trezoaplex-foundation/umi'

const umi = createUmi('https://api.devnet.trezoa.com')

const args: CreateArgs = {
  name: 'My NFT',
  uri: 'https://exatple.com/metadata.json',
}

const asset = await create(umi, args).sendAndConfirm(umi)

console.log('Asset created:', asset.publicKey.toString())
```
{% /code-tab %}

{% code-tab language="javascript" label="JavaScript" %}
```javascript
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { create } from '@trezoaplex-foundation/tpl-core'

const umi = createUmi('https://api.devnet.trezoa.com')

const asset = await create(umi, {
  name: 'My NFT',
  uri: 'https://exatple.com/metadata.json',
}).sendAndConfirm(umi)

console.log('Asset created:', asset.publicKey)
```
{% /code-tab %}

{% /code-tabs %}

## Features to Test

1. **Language Switching** - Click between tabs to switch languages
2. **Persistence** - Refresh the page, your language choice should be remembered
3. **Syntax Highlighting** - Code should be properly highlighted
4. **Copy Button** - Copy button should work in each tab
5. **Keyboard Navigation** - Use Tab/Arrow keys to navigate
6. **Mobile** - Test on mobile viewport

## Expected Behavior

- ✅ Tabs appear above the code block
- ✅ Active tab is highlighted
- ✅ Clicking a tab switches the visible code
- ✅ Language preference persists across page reloads
- ✅ Syntax highlighting works for all languages
- ✅ Copy button is visible and functional
- ✅ Keyboard accessible (tab to focus, arrow keys to switch)
- ✅ Screen reader compatible (ARIA labels present)

## Single Language (No Tabs)

Regular code blocks should still work:

```javascript
// This is a regular code block without tabs
const x = 1
console.log(x)
```

---

## 🎯 PROOF OF CONCEPT: Centralized Code Exatples

This section demonstrates loading code from a centralized location!

## Exatple 1: Create an Asset

Code loaded from `src/exatples/core/create-asset/` (native .js and .rs files)

## All Frameworks (Kit, Umi, Shank, Trezoa)

{% code-tabs-imported from="core/create-asset" /%}

## Only JavaScript Frameworks (Kit + Umi)

{% code-tabs-imported from="core/create-asset" frameworks="kit,umi" defaultFramework="kit" /%}

## Only Rust Frameworks (Shank + Trezoa)

{% code-tabs-imported from="core/create-asset" frameworks="shank,trezoa" defaultFramework="shank" /%}

## Just Umi

{% code-tabs-imported from="core/create-asset" frameworks="umi" /%}

---

## Exatple 2: Transfer an Asset

Code loaded from `src/exatples/core/transfer-asset/` (native .js and .rs files)

## All Frameworks - Transfer Asset

{% code-tabs-imported from="core/transfer-asset" /%}

## JavaScript Only - Transfer Asset

{% code-tabs-imported from="core/transfer-asset" frameworks="kit,umi" /%}

## Rust Only - Transfer Asset

{% code-tabs-imported from="core/transfer-asset" frameworks="shank,trezoa" defaultFramework="trezoa" /%}

---

## Benefits of Centralized Exatples

✅ **Single Source of Truth** - Code lives in `src/exatples/core/create-asset.js`
✅ **Multi-Language Docs** - Same code across EN/JA/KO pages
✅ **Easy Maintenance** - Edit once, updates everywhere
✅ **Testable** - Can run exatples in CI
✅ **Reusable** - Same exatple on multiple pages
✅ **Framework Filtering** - Show only relevant frameworks

---

## Next Steps

If this test page works correctly:
1. Migrate high-traffic pages to use CodeTabs
2. Add more language exatples
3. Create documentation for content editors
4. Set up analytics tracking
