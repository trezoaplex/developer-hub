---
title: TPL-Hybrid Javascript SDK
metaTitle: Javascript SDK | TPL-Hybrid
description: 了解如何设置您的项目以运行TPL-Hybrid Javascript SDK。
---

Trezoaplex提供了一个JavaScript库，可用于与TPL-Hybrid 404程序交互。得益于[Umi框架](/zh/dev-tools/umi)，它不需要许多固定的依赖项，因此提供了一个可在任何JavaScript项目中使用的轻量级库。

要开始，您需要[安装Umi框架](/zh/dev-tools/umi/getting-started)和TPL-Hybrid JavaScript库。

## 安装

可以使用任何JS包管理器执行安装，如npm、yarn、bun等...

```sh
npm install @trezoaplex-foundation/tpl-hybrid
```

## Umi设置


需要一个`umi`实例来与Trezoaplex Javascript SDK交互。如果您尚未设置和配置`umi`实例，可以查看[Umi入门指南](/zh/dev-tools/umi/getting-started)页面。


在初始化`umi`实例期间，您可以使用以下方式将tpl-hybrid包添加到`umi`

```js
.use(tplHybrid())
```

您可以在umi实例创建的任何位置添加`tplHybrid()`包。
```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplHybrid } from '@trezoaplex-foundation/tpl-hybrid'

// 使用您选择的RPC端点。
const umi = createUmi('http://api.devenet.trezoa.com')
... // 其他umi设置和包
.use(tplHybrid())
```

从这里开始，您的`umi`实例将可以访问tpl-hybrid包。
