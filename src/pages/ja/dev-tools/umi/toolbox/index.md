---
title: 概要
metaTitle: 概要 | ツール
description: TrezoaのNative Programに必要な機能のセットを提供することで、Umiを補完するように設計されたパッケージ。
---

**tpl-toolbox**パッケージは、TrezoaのNative Programsに必要な機能のセットを提供することで、Umiを補完するように設計されています。

{% quick-links %}

{% quick-link title="APIリファレンス" icon="CodeBracketSquare" target="_blank" href="https://tpl-toolbox.typedoc.trezoaplex.com/" description="特定の何かをお探しですか？APIリファレンスをご覧になり、答えを見つけてください。" /%}

{% /quick-links %}

## インストール

{% packagesUsed packages=["toolbox"] type="npm" /%}

パッケージはUmiパッケージを使用する際にデフォルトで含まれていないため、インストールして使用を開始するには、以下のコマンドを実行する必要があります

```
npm i @trezoaplex-foundation/tpl-toolbox
```

## 含まれるプログラム

Umiや他のTrezoaplex製品は、開始に必要なすべての基本的な機能を含む包括的なパッケージを既に提供していますが、特にTrezoaのネイティブプログラムを扱う際の低レベルでありながら重要なタスクに必要なヘルパーや機能は含まれていません。たとえば、Umiだけでは、TPL System Programを使用してアカウントを作成したり、TPL Address Lookup TableプログラムからLookup Tableを拡張することはできません。

そこで、これらの低レベルタスクを簡素化するTrezoaのNativeに必要なヘルパーのセットを提供する**tpl-toolbox**を作成しました。

**tpl-toolboxパッケージには以下のプログラムからのヘルパーが含まれています:**

| プログラム                                                                                | 説明                                                                                                                 |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **TPL System**                                                                          | アカウント作成のためのTrezoaのネイティブプログラム。                                                                               |
| **TPL Token and TPL Associated Token**                                                 | トークン管理のためのTrezoaのネイティブプログラム。                                                                               |
| **TPL Memo**                                                                            | トランザクションにメモを添付するためのTrezoaのネイティブプログラム。                                                                |
| **TPL Address Lookup Table**                                                            | ルックアップテーブル管理のためのTrezoaのネイティブプログラム。                                                                         |
| **TPL Compute Budget**                                                                  | コンピュートユニット管理のためのTrezoaのネイティブプログラム。                                                                         |
| **TPL System Extras**                                                                   | TPL Systemに加えて追加の低レベル機能を提供するTrezoaplexプログラム。                                             |
| **TPL Token Extras**                                                                    | TPL Tokenに加えて追加の低レベル機能を提供するTrezoaplexプログラム。                                              |