---
title: TPL-Bubblegum JavaScript SDK
metaTitle: JavaScript SDK | TPL-Bubblegum
description: 了解如何设置您的项目以运行TPL-Bubblegum JavaScript SDK。
---

Trezoaplex提供了一个JavaScript库，可用于与TPL-Bubblegum程序交互。得益于[Umi框架](/zh/dev-tools/umi)，它不需要许多固定的依赖项，因此提供了一个可在任何JavaScript项目中使用的轻量级库。

要开始，您需要[安装Umi框架](/zh/dev-tools/umi/getting-started)和TPL-Bubblegum JavaScript库。

## 安装

可以使用任何JavaScript包管理器（npm、yarn、bun等）执行安装。
```sh
npm install @trezoaplex-foundation/tpl-bubblegum
```

{% quick-links %}

{% quick-link title="typedoc" target="_blank" icon="JavaScript" href="https://tpl-bubblegum.typedoc.trezoaplex.com/" description="TPL-Bubblegum JavaScript SDK生成的包API文档。" /%}

{% quick-link title="npmjs.com" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/tpl-bubblegum" description="NPM上的TPL-Bubblegum Javascript SDK。" /%}

{% /quick-links %}

## Umi设置

如果您尚未设置和配置`umi`实例，可以查看[Umi入门](/zh/dev-tools/umi/getting-started)页面。

在初始化`umi`实例期间，您可以使用以下方式将TPL-Bubblegum包添加到`umi`

```js
.use(tplBubblegum())
```

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplBubblegum } from '@trezoaplex-foundation/tpl-bubblegum'

// 使用您选择的RPC端点。
const umi = createUmi('http://api.devnet.trezoa.com')
... // 其他umi设置、包和签名者
.use(tplBubblegum())
```

从这里开始，您的`umi`实例将可以访问TPL-Bubblegum包，允许您探索其功能。
