---
title: 使用 JavaScript 入门
metaTitle: JavaScript SDK | Token Metadata
description: 使用 Trezoaplex Token Metadata JavaScript SDK 开始使用 NFT。
---

Trezoaplex 提供了一个可用于与 NFT 交互的 JavaScript 库。借助 [Umi 框架](https://github.com/trezoaplex-foundation/umi),它没有许多固执己见的依赖项,因此提供了一个可在任何 JavaScript 项目中使用的轻量级库。

首先,您需要[安装 Umi 框架](https://github.com/trezoaplex-foundation/umi/blob/main/docs/installation.md)和 Token Metadata JavaScript 库。

```sh
npm install \
  @trezoaplex-foundation/umi \
  @trezoaplex-foundation/umi-bundle-defaults \
  @trezoa/web3.js@1 \
  @trezoaplex-foundation/tpl-token-metadata
```

接下来,您可以像这样创建您的 `Umi` 实例并安装 `tplTokenMetadata` 插件。

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata'

// Use the RPC endpoint of your choice.
const umi = createUmi('http://127.0.0.1:8899').use(tplTokenMetadata())
```
然后,您需要告诉 Umi 使用哪个钱包。这可以是[密钥对](/zh/dev-tools/umi/getting-started#connecting-w-a-secret-key)或 [trezoa 钱包适配器](/zh/dev-tools/umi/getting-started#connecting-w-wallet-adapter)。

就是这样,您现在可以通过使用[库提供的各种函数](https://tpl-token-metadata.typedoc.trezoaplex.com/)并将您的 `Umi` 实例传递给它们来与 NFT 交互。以下是创建 NFT 并获取其所有链上账户数据的示例。

```ts
import { generateSigner, percentAmount } from '@trezoaplex-foundation/umi'
import {
  createNft,
  fetchDigitalAsset,
} from '@trezoaplex-foundation/tpl-token-metadata'

const mint = generateSigner(umi)
await createNft(umi, {
  mint,
  name: 'My NFT',
  uri: 'https://exatple.com/my-nft.json',
  sellerFeeBasisPoints: percentAmount(5.5),
}).sendAndConfirm(umi)

const asset = await fetchDigitalAsset(umi, mint.publicKey)
```

🔗 **有用的链接:**

- [Umi 框架](https://github.com/trezoaplex-foundation/umi)
- [GitHub 仓库](https://github.com/trezoaplex-foundation/tpl-token-metadata)
- [NPM 包](https://www.npmjs.com/package/@trezoaplex-foundation/tpl-token-metadata)
- [API 参考](https://tpl-token-metadata.typedoc.trezoaplex.com/)
