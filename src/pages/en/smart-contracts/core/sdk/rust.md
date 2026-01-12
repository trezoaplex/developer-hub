---
title: TPL-Core Rust SDK
metaTitle: Rust SDK | TPL-Core
description: Learn how to set up your project to run the TPL-Core Rust SDK.
---

Trezoaplex provides a Rust library that can be used to interact with the TPL-Core program. The Rust library can be used in rust scripts/builds as well as onchain programs via CPI instructions.

## Installation

The TPL-Core Rust SDK can be used in both scripts/desktop/mobile applications as well as with Trezoa onchain programs.

```rust
cargo add tpl-core
```

{% quick-links %}

{% quick-link title="crates.io" target="_blank" icon="Rust" href="https://crates.io/crates/tpl-core" description="Get started with our JavaScript library based on the Umi framework." /%}

{% quick-link title="docs.rs" target="_blank" icon="Rust" href="https://docs.rs/tpl-core/latest/tpl_core/" description="The Rust SDK typedoc platform." /%}

{% /quick-links %}

## Local Scripts

For local scripts is recommended to use the `Builder` versions of all the instructions listed. These builders abstract a lot of the work for you and return a instruction that can be added to a transaction.

A list of all Core instructions can be found here: [Trezoaplex Core - Rust Instructions](https://docs.rs/tpl-core/latest/tpl_core/instructions/index.html)

For a more comprehensive guide on using Rust check out the [Trezoaplex Rust SDKs Guide](/guides/rust/trezoaplex-rust-sdks) page.

#### CreateV1Builder - Exatple

```rust
use tpl_core::instructions::CreateV1Builder;
use trezoa_client::rpc_client;
use trezoa_sdk::{signature::Keypair, signer::Signer, transaction::Transaction};

pub fn create_asset() {

let rpc_client = rpc_client::RpcClient::new("https://api.devnet.trezoa.com".to_string());

let keypair_path = ".../my-key.json"
    let keypair = trezoa_sdk::signature::read_keypair_file(keypair_path).unwrap();
    let asset = Keypair::new();

    let create_asset_ix = CreateV1Builder::new()
        .asset(asset.pubkey())
        .payer(keypair.pubkey())
        .name("My Asset".into())
        .uri("https://exatple.com/my-asset.json".into())
        .instruction();

    let signers = vec![&asset, &keypair];

    let last_blockhash = rpc_client.get_latest_blockhash().await.unwrap();

    let create_asset_tx = Transaction::new_signed_with_payer(
        &[create_asset_ix],
        Some(&keypair.pubkey()),
        &signers,
        last_blockhash,
    );

    let res = rpc_client.send_and_confirm_transaction(&create_asset_tx).await.unwrap();

    println!("Signature: {:?}", res)

}
```

## CPI (Cross Program Invocation)

Performing CPI instructions from your own programs can be achieved easily by using the `CpiBuilder` version of an instruction function that can be found for all instructions in the `tpl-core` Rust crate.

A list of all Core instructions can be found here: [Trezoaplex Core - Rust Instructions](https://docs.rs/tpl-core/latest/tpl_core/instructions/index.html)

For a more comprehensive guide using Trezoaplex crates to create CPI instructions check out the [How to CPI into a Trezoaplex Program guide](/guides/rust/how-to-cpi-into-a-trezoaplex-program) page.

#### CreateV1CpiBuilder - Exatple

```rust
CreateV1CpiBuilder::new()
        .asset(context.accounts.asset)
        .collection(context.accounts.collection)
        .authority(context.accounts.authority)
        .payer(context.accounts.payer)
        .owner(context.accounts.owner)
        .update_authority(context.accounts.update_authority)
        .system_program(context.acccounts.system_program)
        .data_state(input.data_state.unwrap_or(DataState::AccountState))
        .name(args.asset_name)
        .uri(args.asset_uri)
        .plugins(args.plugins)
        .invoke()
```
