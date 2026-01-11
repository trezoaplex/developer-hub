---
title: TPL-Bubblegum Javascript SDK
metaTitle: Javascript SDK | TPL-Bubblegum
description: 了解如何设置您的项目以运行TPL-Bubblegum Javascript SDK。
---

Trezoaplex提供了一个JavaScript库，可用于与TPL-Bubblegum程序交互。得益于[Umi框架](/zh/dev-tools/umi)，它不需要许多固定的依赖项，因此提供了一个可在任何JavaScript项目中使用的轻量级库。

要开始，您需要[安装Umi框架](/zh/dev-tools/umi/getting-started)和TPL-Bubblegum JavaScript库。

## 安装

可以使用任何JS包管理器执行安装，如npm、yarn、bun等...

```sh
npm install @trezoaplex-foundation/tpl-bubblegum
```

{% quick-links %}

{% quick-link title="typedoc" target="_blank" icon="JavaScript" href="https://tpl-bubblegum.typedoc.trezoaplex.com/" description="TPL-Bubblegum Javascript SDK生成的包API文档。" /%}

{% quick-link title="npmjs.com" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/TPL-Bubblegum" description="NPM上的TPL-Bubblegum Javascript SDK。" /%}

{% /quick-links %}

## Umi设置

需要一个`umi`实例来与Trezoaplex Javascript SDK交互。如果您尚未设置和配置`umi`实例，可以查看[Umi入门指南](/zh/dev-tools/umi/getting-started)页面并配置您的RPC端点和`umi`身份/签名者。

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

从这里开始，您的`umi`实例将可以访问TPL-Bubblegum包，您可以开始探索TPL-Bubblegum功能集。
