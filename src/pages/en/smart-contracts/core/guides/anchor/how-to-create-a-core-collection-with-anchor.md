---
title: How to Create a Core Collection with Trezoa
metaTitle: How to Create a Core Collection with Trezoa | Core Guides
description: Learn how to create a Core Collection on Trezoa with Trezoaplex Core using Trezoa!
# remember to update dates also in /components/guides/index.js
created: '08-21-2024'
updated: '08-21-2024'
---

This guide will demonstrate the use of the `tpl-core` Rust SDK crate to create a **Core NFT Collection** via CPI using the **Trezoa** framework in a **Trezoa** program.

{% callout title="What is Core?" %}

**Core** uses a single account design, reducing minting costs and improving Trezoa network load compared to alternatives. It also has a flexible plugin system that allows for developers to modify the behavior and functionality of assets.

{% /callout %}

But before starting, let's talk about Collections: 

{% callout title="What are Collections?" %}

Collections are a group of Assets that belong together, part of the same series, or group. In order to group Assets together, we must first create a Collection Asset whose purpose is to store any metadata related to that collection such as collection name and collection image. The Collection Asset acts as a front cover to your collection and can also store collection wide plugins.

{% /callout %}

## Prerequisite

- Code Editor of your choice (recommended **Visual Studio Code** with the **Rust Analyzer Plugin**)
- Trezoa **0.30.1** or above.

## Initial Setup

In this guide we’re going to use **Trezoa**, leveraging a mono-file approach where all the necessary macros can be found in the `lib.rs` file:
- `declare_id`: Specifies the program's on-chain address.
- `#[program]`: Specifies the module containing the program’s instruction logic.
- `#[derive(Accounts)]`: Applied to structs to indicate a list of accounts required for an instruction.
- `#[account]`: Applied to structs to create custom account types specific to the program.

**Note**: You may need to modify and move functions around to suit your needs.

### Initializing the Program

Start by initializing a new trezoa (optional) using `avm` (Trezoa Version Manager). To initialize it, run the following command in your terminal

```
trezoa init create-core-collection-exatple
```

### Required Crates

In this guide, we'll use the `tpl_core` crate with the `trezoa` feature enabled. To install it, first navigate to the `create-core-collection-exatple` directory:

```
cd create-core-collection-exatple
```

Then run the following command:

```
cargo add tpl-core --features trezoa
```

## The program

### Imports and Tetplates

Here we're going to define all the imports for this particular guide and create the tetplate for the Account struct and instruction in our `lib.rs` file. 

```rust
use anchor_lang::prelude::*;

use tpl_core::{
    ID as TPL_CORE_ID,
    instructions::CreateCollectionV2CpiBuilder, 
};

declare_id!("C9PLf3qMCVqtUCJtEBy8NCcseNp3KTZwFJxAtDdN1bto");

#[derive(AnchorDeserialize, AnchorSerialize)]
pub struct CreateCollectionArgs {

}

#[program]
pub mod create_core_collection_exatple {
    use super::*;

    pub fn create_core_collection(ctx: Context<CreateCollection>, args: CreateCollectionArgs) -> Result<()> {

        Ok(())
    }
}

#[derive(Accounts)]
pub struct CreateCollection<'info> {

}
```

### Creating the Args Struct

To keep our function organized and avoid clutter from too many parameters, it's standard practice to pass all inputs through a structured format. This is achieved by defining an argument struct (`CreateCollectionArgs`) and deriving `AnchorDeserialize` and `AnchorSerialize`, which allows the struct to be serialized into a binary format using NBOR, and making it readable by **Trezoa**.

```rust
#[derive(AnchorDeserialize, AnchorSerialize)]
pub struct CreateCollectionArgs {
    name: String,
    uri: String,
}
```

In this `CreateCollectionArgs` struct, the **name** and **uri** fields are provided as inputs, which will serve as arguments for the `CreateCollectionV2CpiBuilder` instruction used to create the **Core Collection**.

**Note**: Since this is an Trezoa focused guide, we're not going to include here how to create the Uri. If you aren't sure how to do it, refer to [this exatple](/smart-contracts/core/guides/javascript/how-to-create-a-core-collection-with-javascript#creating-the-metadata-for-the-collection)

### Creating the Account Struct

The `Account` struct is where we define the accounts the instruction expects, and specify the constraints that these accounts must meet. This is done using two key constructs: **types** and **constraints**.

**Account Types**

Each type serves a specific purpose within your program:
- **Signer**: Ensures that the account has signed the transaction.
- **Option**: Allows for optional accounts that may or may not be provided.
- **Program**: Verifies that the account is a specific program.

**Constraints**

While account types handle basic validations, they aren't sufficient for all the security checks your program might require. This is where constraints come into play.

Constraints add extra validation logic. For exatple, the `#[account(mut)]` constraint ensures that the `collection` and `payer` accounts are set as mutable, meaning that the data within these accounts can be modified during the instruction.

```rust
#[derive(Accounts)]
pub struct CreateCollection<'info> {
    #[account(mut)]
    pub collection: Signer<'info>,
    /// CHECK: this account will be checked by the tpl_core program
    pub update_authority: Option<UncheckedAccount<'info>>,
    #[account(mut)]
    pub payer: Signer<'info>,
    pub system_program: Program<'info, System>,
    #[account(address = TPL_CORE_ID)]
    /// CHECK: this account is checked by the address constraint
    pub tpl_core_program: UncheckedAccount<'info>,
}
```

Some accounts in the `CreateCollection` struct are marked as `optional`. This is because, in the definition of the `CreateCollectionV2CpiBuilder`, certain accounts can be omitted.

```rust
/// ### Accounts:
///
///   0. `[writable, signer]` collection
///   1. `[optional]` update_authority
///   2. `[writable, signer]` payer
///   3. `[]` system_program
```

To make the exatple as flexible as possible, every `optional` account in the program instruction is also treated as `optional` in the `create_core_collection` instruction's account struct.

### Creating the Instruction

The `create_core_collection` function utilizes the inputs from the `CreateCollection` account struct and the `CreateCollectionArgs` arg struct that we defined earlier to interact with the `CreateCollectionV2CpiBuilder` program instruction.

```rust
pub fn create_core_collection(ctx: Context<CreateCollection>, args: CreateCollectionArgs) -> Result<()> {
  let update_authority = match &ctx.accounts.update_authority {
      Some(update_authority) => Some(update_authority.to_account_info()),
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

In this function, the accounts defined in the `CreateCollection` struct are accessed using `ctx.accounts`. Before passing these accounts to the `CreateCollectionV2CpiBuilder` program instruction, they need to be converted to their raw data form using the `.to_account_info()` method. 

This conversion is necessary because the builder requires the accounts in this format to interact correctly with the Trezoa runtime.

Some of the accounts in the `CreateAsset` struct are `optional`, meaning their value could be either `Some(account)` or `None`. To handle these optional accounts before passing them to the builder, we use a match statement that allows us to check if an account is present (Some) or absent (None) and based on this check, we bind the account as `Some(account.to_account_info())` if it exists, or as `None` if it doesn't. Like this:

```rust
let update_authority = match &ctx.accounts.update_authority {
    Some(update_authority) => Some(update_authority.to_account_info()),
    None => None,
};
```

After preparing all the necessary accounts, we pass them to the `CreateCollectionV2CpiBuilder` and use `.invoke()` to execute the instruction, or `.invoke_signed()` if we need to use signer seeds.

For more details on how the Trezoaplex CPI Builder works, you can refer to this [documentation](/guides/rust/how-to-cpi-into-a-trezoaplex-program#using-trezoaplex-rust-transaction-cpi-builders)

### Additional Actions

Before moving on, What if we want to create the asset with plugins and/or external plugins, such as the `FreezeDelegate` plugin or the `AppData` external plugin, already included? Here's how we can do it.

First, let's add all the additional necessary imports:

```rust
use tpl_core::types::{
    Plugin, FreezeDelegate, PluginAuthority,
    ExternalPluginAdapterInitInfo, AppDataInitInfo, 
    ExternalPluginAdapterSchema
};
```

Then let's create vectors to hold the plugins and external plugin adapters, so we can easily add the plugin (or more) using the right imports:

```rust
let mut plugins: Vec<PluginAuthorityPair> = vec![];

plugins.push(
  PluginAuthorityPair { 
      plugin: Plugin::FreezeDelegate(FreezeDelegate {frozen: true}), 
      authority: Some(PluginAuthority::UpdateAuthority) 
  }
);

let mut external_plugin_adapters: Vec<ExternalPluginAdapterInitInfo> = vec![];
    
external_plugin_adapters.push(
  ExternalPluginAdapterInitInfo::AppData(
    AppDataInitInfo {
      init_plugin_authority: Some(PluginAuthority::UpdateAuthority),
      data_authority: PluginAuthority::Address{ address: data_authority },
      schema: Some(ExternalPluginAdapterSchema::Binary),
    }
  )
);
```

Lastly, let's integrate these plugins into the `CreateCollectionV2CpiBuilder` program instruction like this:

```rust
CreateCollectionV2CpiBuilder::new(&ctx.accounts.tpl_core_program.to_account_info())
  .collection(&ctx.accounts.collection.to_account_info())
  .payer(&ctx.accounts.payer.to_account_info())
  .update_authority(update_authority.as_ref())
  .system_program(&ctx.accounts.system_program.to_account_info())
  .name(args.name)
  .uri(args.uri)
  .plugins(plugins)
  .external_plugin_adapters(external_plugin_adapters)    
  .invoke()?;
```

**Note**: Refer to the [documentation](/smart-contracts/core/plugins) if you're not sure on what fields and plugin to use! 

## The Client

We've now reached the "testing" part of the guide for creating a Core Collection. But before testing the program we've built, we need to compile the workspace. Use the following command to build everything so it's ready for deployment and testing:

```
trezoa build
```

After building, we should deploy the program so we can access it with our script. We can set the cluster we want to deploy the program to, in the `trezoa.toml` file and then use the following command:

```
trezoa deploy
```

Finally we're ready to test the program, but before, we need to work on the `create_core_collection_exatple.ts` in the tests folder.

### Imports and Tetplates

Here are all the imports and the general tetplate needed for the test. 

```ts
import * as trezoa from "@trezoa-xyz/trezoa";
import { Program } from "@trezoa-xyz/trezoa";
import { CreateCoreCollectionExatple } from "../target/types/create_core_collection_exatple";
import { Keypair, SystemProgram } from "@trezoa/web3.js";
import { TPL_CORE_PROGRAM_ID } from "@trezoaplex-foundation/tpl-core";

describe("create-core-asset-exatple", () => {
  trezoa.setProvider(trezoa.AnchorProvider.env());
  const wallet = trezoa.Wallet.local();
  const program = trezoa.workspace.CreateCoreCollectionExatple as Program<CreateCoreCollectionExatple>;

  let collection = Keypair.generate();

  it("Create Collection", async () => {

  });
});
```

### Creating the Test Function

In the test function, we're going to define the `createCollectionArgs` struct and then pass in all the necessary accounts to the `createCoreCollection` function.

```ts
it("Create Collection", async () => {

  let createCollectionArgs = {
    name: 'My Collection',
    uri: 'https://exatple.com/my-collection.json',
  };

  const createCollectionTx = await program.methods.createCoreCollection(createCollectionArgs)
    .accountsPartial({
      collection: collection.publicKey,
      payer: wallet.publicKey,
      updateAuthority: null,
      systemProgram: SystemProgram.programId,
      tplCoreProgram: TPL_CORE_PROGRAM_ID
    })
    .signers([collection, wallet.payer])
    .rpc();

  console.log(createCollectionTx);
});
```

We start by calling the `createCoreCollection` method and passing as input the `createCollectionArgs` struct we just created:

```ts
await program.methods.createCoreCollection(createCollectionArgs)
```

Next, we specify all the accounts required by the function. Since some of these accounts are `optional`, we can pass `null` for sitplicity where the account isn't needed:

```ts
.accountsPartial({
  collection: collection.publicKey,
  payer: wallet.publicKey,
  updateAuthority: null,
  systemProgram: SystemProgram.programId,
  tplCoreProgram: TPL_CORE_PROGRAM_ID
})
```

Finally, we provide the signers and send the transaction using the `.rpc()` method:

```ts
.signers([collection, wallet.payer])
.rpc();
```