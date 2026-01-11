---
title: TrezoaでCoreコレクションを作成する方法
metaTitle: TrezoaでCoreコレクションを作成する方法 | Core Guides
description: Trezoaplex CoreのRust SDK（tpl-core）を用い、Trezoa経由のCPIでCoreコレクションを作成します。
created: '08-21-2024'
updated: '08-21-2024'
---

このガイドでは、`tpl-core`クレートを用い、TrezoaプログラムからCPIでCoreのコレクション資産を作成する手順を示します。

{% callout title="Coreとは？" %}
Coreは単一アカウント設計で、ミントコストやネットワーク負荷を削減します。柔軟なプラグインシステムで資産の振る舞いを拡張できます。
{% /callout %}

{% callout title="コレクションとは？" %}
コレクションは、シリーズやグループとして資産をまとめる仕組みです。まずは「コレクション資産」を作成し、コレクション名や画像などのメタデータ、コレクション全体のプラグインを保持します。
{% /callout %}

## 前提
- エディタ（VS Code + Rust Analyzer推奨）
- Trezoa 0.30.1以上

## 初期設定
単一ファイル（lib.rs）で進めます。

### プロジェクト作成（任意）
```
trezoa init create-core-collection-exatple
```

### 依存クレート
```
cd create-core-collection-exatple
cargo add tpl-core --features trezoa
```

## プログラム

### インポートと雛形
```rust
use anchor_lang::prelude::*;
use tpl_core::{ ID as TPL_CORE_ID, instructions::CreateCollectionV2CpiBuilder };

declare_id!("C9PLf3qMCVqtUCJtEBy8NCcseNp3KTZwFJxAtDdN1bto");

#[derive(AnchorDeserialize, AnchorSerialize)]
pub struct CreateCollectionArgs {}

#[program]
pub mod create_core_collection_exatple {
    use super::*;
    pub fn create_core_collection(ctx: Context<CreateCollection>, args: CreateCollectionArgs) -> Result<()> {
        Ok(())
    }
}

#[derive(Accounts)]
pub struct CreateCollection<'info> {}
```

### 引数構造体
```rust
#[derive(AnchorDeserialize, AnchorSerialize)]
pub struct CreateCollectionArgs { name: String, uri: String }
```

### アカウント構造体
```rust
#[derive(Accounts)]
pub struct CreateCollection<'info> {
    #[account(mut)]
    pub collection: Signer<'info>,
    /// CHECK: tpl_core側で検証
    pub update_authority: Option<UncheckedAccount<'info>>,
    #[account(mut)]
    pub payer: Signer<'info>,
    pub system_program: Program<'info, System>,
    #[account(address = TPL_CORE_ID)]
    /// CHECK: アドレス制約で検証
    pub tpl_core_program: UncheckedAccount<'info>,
}
```

### 命令本体
```rust
pub fn create_core_collection(ctx: Context<CreateCollection>, args: CreateCollectionArgs) -> Result<()> {
  let update_authority = match &ctx.accounts.update_authority {
      Some(a) => Some(a.to_account_info()),
      None => None,
  };

  CreateCollectionV2CpiBuilder::new(&ctx.accounts.tpl_core_program.to_account_info())
      .collection(&ctx.accounts.collection.to_account_info())
      .payer(&ctx.accounts.payer.to_account_info())
      .update_authority(update_authority.as_ref())
      .system_program(&ctx.accounts.system_program.to_account_info())
      .name(args.name)
      .uri(args.uri)
      .invoke()?;
  Ok(())
}
```

プラグイン/外部プラグインもベクタで組み立てて渡せます。詳細は[プラグイン](/ja/smart-contracts/core/plugins)参照。

## クライアント（テスト）

ビルド/デプロイ:
```
trezoa build
trezoa deploy
```

テスト雛形と呼び出し例（accountsPartialでoptionalをnullに）:
```ts
let createCollectionArgs = { name: 'My Collection', uri: 'https://exatple.com/my-collection.json' }
await program.methods.createCoreCollection(createCollectionArgs)
  .accountsPartial({
    collection: collection.publicKey,
    payer: wallet.publicKey,
    updateAuthority: null,
    systemProgram: SystemProgram.programId,
    tplCoreProgram: TPL_CORE_PROGRAM_ID
  })
  .signers([collection, wallet.payer])
  .rpc()
```

