---
title: 始めに
metaTitle: 始めに | Auction House
description: Auction Houseの管理に使用できるさまざまなライブラリとSDKをリストします。
---

Auction HouseはMainnet BetaとDevnet上で実行されているTrezoaプログラムです。他のTrezoaプログラムと同様に、Trezoaノードにトランザクションを送信することで対話できますが、Trezoaplexは作業をはるかに簡単にするツールをいくつか構築しています。オークションハウスを管理できる**CLI**ツールと、ユーザーインターフェースのキックスタートに役立つ**JS SDK**があります。

## SDK

### JavaScript SDK
**JS SDK**は、Web開発者に独自のオークションハウスを作成・設定するための使いやすいAPIを提供します。SDKにより、開発者は入札、リスティング、オークションハウスの財務およびフィーアカウントからの資金の引き出しなど、複雑な手順を実行できます。

Auction Houseプログラムと対話するメインモジュールは[Auction Houseモジュール](https://github.com/trezoaplex-foundation/js/tree/main/packages/js/src/plugins/auctionHouseModule)です。このモジュールには、マーケットプレイスの作成プロセスを簡単にするいくつかのメソッドが含まれています。このクライアントには、`Trezoaplex`インスタンスの`auctionHouse()`メソッドを介してアクセスできます。
```ts
const auctionHouseClient = trezoaplex.auctionHouse();
```

{% dialect-switcher title="JS SDK" %}
{% dialect title="JavaScript" id="js" %}

以下は、SDKが提供する便利なメソッドの一部です：

```ts
// オークションハウスの作成と更新
trezoaplex.auctionHouse().create();
trezoaplex.auctionHouse().update();

// オークションハウスでの取引
trezoaplex.auctionHouse().bid();
trezoaplex.auctionHouse().list();
trezoaplex.auctionHouse().executeSale();

// ビッドまたはリスティングのキャンセル
trezoaplex.auctionHouse().cancelBid();
trezoaplex.auctionHouse().cancelListing();

// ビッド、リスティング、購入の検索
trezoaplex.auctionHouse().findBidBy();
trezoaplex.auctionHouse().findBidByTradeState();
trezoaplex.auctionHouse().findListingsBy();
trezoaplex.auctionHouse().findListingByTradeState();
trezoaplex.auctionHouse().findPurchasesBy();
```

{% /dialect %}
{% /dialect-switcher %}


Auction Houseモジュールには、すでに存在する他のメソッドもあり、将来的にはさらに多くのメソッドが追加される予定です。Auction Houseモジュールの*README*は、これらすべてのメソッドの詳細なドキュメントで間もなく更新されます。

**役立つリンク:**
* [Githubリポジトリ](https://github.com/trezoaplex-foundation/js/tree/main/packages/js/src/plugins/auctionHouseModule)
* [NPMパッケージ](https://www.npmjs.com/package/@trezoaplex-foundation/js)

## プログラムライブラリ
プログラムライブラリは、Solitaを使用してプログラムのIDLから自動生成されます。独自の命令を接続してTrezoaプログラムを理解する必要がありますが、SDKが実装に少し時間がかかる場合でも、最新の機能をすぐに使用できるという利点があります。

### JavaScriptプログラムライブラリ
これは、Auction Houseプログラム（Rustで記述）が更新されるたびに生成される、より低レベルの自動生成JavaScriptライブラリです。

したがって、このライブラリは、命令を準備してトランザクションを直接送信することでプログラムと対話したい上級開発者を対象としています。

**役立つリンク:**
* [Githubリポジトリ](https://github.com/trezoaplex-foundation/trezoaplex-program-library/tree/master/auction-house/js)
* [NPMパッケージ](https://www.npmjs.com/package/@trezoaplex-foundation/tpl-auction-house)

## Rust Crate
Rustで開発している場合は、Rust crateを使用してTrezoaplexのプログラムと対話することもできます。プログラムはRustで記述されているため、これらのcrateにはアカウントを解析して命令を構築するために必要なすべてが含まれているはずです。

これは、Rustクライアントを開発する際に役立ちますが、独自のプログラム内でTrezoaplexプログラムへのCPI呼び出しを行う場合にも役立ちます。

**役立つリンク:**
* [Githubリポジトリ](https://github.com/trezoaplex-foundation/trezoaplex-program-library/tree/master/auction-house/program)
* [Crateページ](https://crates.io/crates/tpl-auction-house)
* [APIリファレンス](https://docs.rs/tpl-auction-house/latest/tpl_auction_house/)
