---
title: TPL-Bubblegum JavaScript SDK
metaTitle: JavaScript SDK | TPL-Bubblegum
description: TPL-Bubblegum JavaScript SDK를 실행하도록 프로젝트를 설정하는 방법을 알아보세요.
---

Trezoaplex는 TPL-Bubblegum 프로그램과 상호 작용하는 데 사용할 수 있는 JavaScript 라이브러리를 제공합니다. [Umi 프레임워크](/ko/dev-tools/umi) 덕분에 많은 의견이 있는 종속성 없이 제공되므로 모든 JavaScript 프로젝트에서 사용할 수 있는 경량 라이브러리를 제공합니다.

시작하려면 [Umi 프레임워크를 설치](/ko/dev-tools/umi/getting-started)하고 TPL-Bubblegum JavaScript 라이브러리를 설치해야 합니다.

## 설치

JavaScript 패키지 매니저(npm, yarn, bun 등)로 설치할 수 있습니다.
```sh
npm install @trezoaplex-foundation/tpl-bubblegum
```

{% quick-links %}

{% quick-link title="typedoc" target="_blank" icon="JavaScript" href="https://tpl-bubblegum.typedoc.trezoaplex.com/" description="TPL-Bubblegum JavaScript SDK 생성된 패키지 API 문서." /%}

{% quick-link title="npmjs.com" target="_blank" icon="JavaScript" href="https://www.npmjs.com/package/@trezoaplex-foundation/tpl-bubblegum" description="NPM의 TPL-Bubblegum Javascript SDK." /%}

{% /quick-links %}

## Umi 설정

아직 `umi` 인스턴스를 설정하고 구성하지 않았다면 [Umi 시작하기](/ko/dev-tools/umi/getting-started) 페이지를 확인할 수 있습니다.

`umi` 인스턴스를 초기화하는 동안 다음을 사용하여 TPL-Bubblegum 패키지를 `umi`에 추가할 수 있습니다

```js
.use(tplBubblegum())
```

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'
import { tplBubblegum } from '@trezoaplex-foundation/tpl-bubblegum'

// 원하는 RPC 엔드포인트를 사용하세요.
const umi = createUmi('http://api.devnet.trezoa.com')
... // 추가 umi 설정, 패키지 및 서명자
.use(tplBubblegum())
```

여기서부터 `umi` 인스턴스가 TPL-Bubblegum 패키지에 액세스할 수 있어 그 기능을 탐색할 수 있습니다.