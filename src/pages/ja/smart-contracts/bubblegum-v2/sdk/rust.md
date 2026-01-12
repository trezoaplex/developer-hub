---
title: TPL-Bubblegum Rust SDK
metaTitle: Rust SDK | TPL-Bubblegum
description: TPL-Bubblegum V2 Rust SDKを実行するためのプロジェクト設定方法を学びます。
---

TrezoaplexはTPL-Bubblegumプログラムとの相互作用に使用できるRustライブラリを提供しています。Rustライブラリは、Rustスクリプト/ビルドや、CPI命令を介したオンチェーンプログラムで使用できます。

## インストール

TPL-Bubblegum Rust SDKは、スクリプト/デスクトップ/モバイルアプリケーション、およびTrezoaオンチェーンプログラムの両方で使用できます。

```rust
cargo add tpl-bubblegum
```

{% quick-links %}

{% quick-link title="crates.io" target="_blank" icon="Rust" href="https://crates.io/crates/tpl-bubblegum" description="TPL-Bubblegum Rustクレートを開始しましょう。" /%}

{% quick-link title="docs.rs" target="_blank" icon="Rust" href="https://docs.rs/TPL-Bubblegum/latest/tpl_bubblegum/" description="TPL-BubblegumのRust SDK typedocプラットフォーム。" /%}

{% /quick-links %}

## ローカルスクリプト

ローカルスクリプトの場合、リストされたすべての命令の`Builder`バージョンを使用することをお勧めします。これらのビルダーは多くの作業を抽象化し、トランザクションに追加できる命令を返します。

すべてのBubblegum命令のリストはこちらで確認できます：[TPL-Bubblegum - Rust Instructions](https://docs.rs/tpl-bubblegum/latest/tpl_bubblegum/instructions/index.html)

Rustの使用に関するより包括的なガイドについては、[Trezoaplex Rust SDKガイド](/ja/guides/rust/trezoaplex-rust-sdks)ページをご覧ください。

#### CreateTreeConfigBuilder - 例

```rust
use tpl_bubblegum::{instructions::CreateTreeConfigV2Builder, programs::{SPL_ACCOUNT_COMPRESSION_ID, SPL_NOOP_ID}};
use trezoa_client::{nonblocking::rpc_client, rpc_config::RpcSendTransactionConfig};
use trezoa_sdk::{commitment_config::CommitmentConfig, pubkey::Pubkey, signature::Keypair, signer::Signer, system_program, transaction::Transaction};

#[tokio::main]
pub async fn create_tree(keypair: Keypair) {
    let rpc_client = rpc_client::RpcClient::new("https://api.devnet.trezoa.com/".to_string());

    let payer = keypair;
        

    let asset = Keypair::new();

    let merkle_tree = Keypair::new();

    let tree_config = Pubkey::find_program_address(
        &[
            &merkle_tree.pubkey().to_bytes(),
        ],
        &tpl_bubblegum::ID,
    );

    let create_tree_config_ix = CreateTreeConfigV2Builder::new()
        .merkle_tree(merkle_tree.pubkey())
        .tree_config(tree_config.0)
        .payer(payer.pubkey())
        .max_depth(20)
        .max_buffer_size(1024)
        .public(false)
        .instruction();

    let signers = vec![&asset, &payer];

    let last_blockhash = rpc_client.get_latest_blockhash().await;

    let create_tree_config_tx = Transaction::new_signed_with_payer(
        &[create_tree_config_ix],
        Some(&payer.pubkey()),
        &signers,
        last_blockhash.unwrap(),
    );

    let res = rpc_client
        .send_transaction_with_config(&create_tree_config_tx, RpcSendTransactionConfig {
            skip_preflight: false,
            preflight_commitment: Some(CommitmentConfig::confirmed().commitment),
            encoding: None,
            max_retries: None,
            min_context_slot: None,
        })
        .await
        .unwrap();

    println!("Signature: {:?}", res);
}
```

## CPI（クロスプログラム呼び出し）

独自のプログラムからCPI命令を実行することは、`TPL-Bubblegum` Rustクレート内のすべての命令に対して見つけることができる命令関数の`CpiBuilder`バージョンを使用することで簡単に実現できます。

すべてのBubblegum命令のリストはこちらで確認できます：[Trezoaplex Bubblegum - Rust Instructions](https://docs.rs/tpl-bubblegum/latest/tpl_bubblegum/instructions/index.html)

TrezoaplexクレートとCPI命令の作成に関するより包括的なガイドについては、[TrezoaplexプログラムへのCPI方法ガイド](/ja/guides/rust/how-to-cpi-into-a-trezoaplex-program)ページをご覧ください。

#### CreateTreeConfigCpiBuilder - 例

```rust
CreateTreeConfigV2CpiBuilder::new()
        .merkle_tree(context.accounts.merkle_tree)
        .tree_config(context.accounts.tree_config)
        .payer(context.accounts.payer)
        .tree_creator(context.accounts.tree_creator)
        .log_wrapper(SPL_NOOP_ID)
        .compression_program(context.accounts.compression_program)
        .system_program(context.accounts.system_program)
        .max_depth(20)
        .max_buffer_size(1024)
        .public(false)
        .invoke()
```