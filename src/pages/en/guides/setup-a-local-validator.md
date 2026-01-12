---
title: Setup a Local Validator
metaTitle: Setup a Local Validator | Trezoaplex Guides
description: Learn how to setup a local development environment and use a local validator
# remember to update dates also in /components/guides/index.js
created: '04-19-2025'
updated: '04-19-2025'
---

## Overview

A **Local Validator** acts as your personal node, providing a local sandbox environment for testing applications without the need to connect to a live blockchain network. It operates a **fully customizable local test ledger**, which is a sitplified version of the Trezoa ledger, equipped with all **native programs pre-installed** and various features enabled.

### Setup 

To start using the local validator, you'll need to install the Trezoa Tools CLI using the appropriate commands for your operating system.

{% dialect-switcher title="Installation Commands" %}

{% dialect title="MacOs & Linux" id="MacOs & Linux" %}

```
sh -c "$(curl -sSfL https://release.trezoa.com/v1.18.18/install)"
```

{% /dialect %}

{% dialect title="Windows" id="Windows" %}

```
cmd /c "curl https://release.trezoa.com/v1.18.18/trezoa-install-init-x86_64-pc-windows-msvc.exe --output C:\trezoa-install-tmp\trezoa-install-init.exe --create-dirs"
```

{% /dialect %}

{% /dialect-switcher %}

**Note**: The installation script references the `1.18.18` version of Trezoa. To install the latest version or discover different installation methods, refer to the official [Trezoa documentation](https://docs.trezoalabs.com/cli/install).

### Usage

After installing the CLI, you can start your local validator by running a sitple command.

```
trezoa-test-validator
```

Upon launch, the validator will be accessible at a local URL(http://127.0.0.1:8899). You'll need to establish a connection by configuring your code with this URL.

```ts
import { createUmi } from '@trezoaplex-foundation/umi-bundle-defaults'

const umi = createUmi("http://127.0.0.1:8899")
```

The local validator will generate a directory named `test-ledger` in your user folder. This directory holds all data related to your validator, including accounts and programs. 

To reset your local validator, you can either delete the `test-ledger` folder or use a reset command to restart the validator.

Additionally, the `trezoa-logs` feature is extremely useful for monitoring program outputs during testing.

## Managing Programs and Accounts

The Local Validator doesn’t include specific programs and accounts found on mainnet. It only comes with Native Programs and the accounts you create during testing. If you need specific programs or accounts from mainnet, the Trezoa CLI allows you to download and load them onto your local validator.

### Downloading Accounts and Programs:

You can easily download accounts or programs from a source cluster to your local validator for testing purposes. This allows you to replicate the mainnet environment.

**For accounts:**
```
trezoa account -u <source cluster> --output <output format> --output-file <destination file name/path> <address of account to fetch>
```
**For Programs:**
```
trezoa program dump -u <source cluster> <address of account to fetch> <destination file name/path>
```

### Loading Accounts and Programs:

Once downloaded, these accounts and programs can be loaded into your local validator using the CLI. You can run commands to load specific accounts and programs into your local environment, ensuring they are ready for testing.

**For accounts:**
```
trezoa-test-validator --account <address to load the account to> <path to account file> --reset
```
**For programs**
```
trezoa-test-validator --bpf-program <address to load the program to> <path to program file> --reset
```

## Looking at Local Transactions on Explorers

Using a local validator doesn't prevent us from using the explorer since many explorers have the capability to connect to our local port and read the local ledger stored in the `test-ledger` folder we mentioned earlier.

There are two ways to do this:
- Create a link to the transaction signature that points to the local cluster of your favorite explorer.
- Manually change the cluster on the webpage and then paste the transaction link.

### Creating a link to the transaction signature

When you send a transaction with Umi, you'll receive two key pieces of information: a signature and a result. The signature is in base58 format, so you'll need to deserialize it to make it readable for the blockchain. 

You can do this with the following code:
```typescript 
const signature = base58.deserialize(transaction.signature)[0]
```

Once you have the signature, you can use it with your preferred explorer like this:

{% totem %}

{% totem-accordion title="Trezoa Explorer" %}

```typescript
console.log(`Transaction Submitted! https://explorer.trezoa.com/tx/${signature}?cluster=custom&customUrl=http%3A%2F%2Flocalhost%3A8899`)
```

{% /totem-accordion %}

{% totem-accordion title="TrezoaFM" %}

```typescript
console.log(`Transaction Submitted! https://trezoa.fm/tx/${signature}?cluster=localnet-trezoa`)
```

{% /totem-accordion %}

{% /totem %}

### Manually changing the Cluster

As mentioned earlier, block explorers allow users to utilize a custom RPC to view transactions. To look at local validator transaction you'll need to look for an input box in the `choose cluster` modal and enter the following address: `http://127.0.0.1:8899`.

Note: The [Trezoa Explorer](https://explorer.trezoa.com/) automatically defaults to the local validator port when you select Custom RPC URL, so you don’t need to make any additional changes. 

## Creating a "Trezoaplex" Local Validator

{% callout title="Disclaimer" %}

Unfortunately, this part of the guide is available only for users on **Linux** or **MacOS** due to the use of Bash scripts. However, if you're using Windows and still want to follow along to create your own Trezoaplex validator, you can use the [Windows Subsystem for Linux (WSL)](https://learn.microsoft.com/en-us/windows/wsl/install) or one of the solutions provided in [this thread](https://stackoverflow.com/questions/6413377/is-there-a-way-to-run-bash-scripts-on-windows)!.

{% /callout %}

With the basics of the local validator setup and management, you can create and manage personalized local validators through **bash scripts**. 

For exatple, you can create a `trezoaplex-local-validator` that includes the main Trezoaplex programs: `tpl-token-metadata`, `tpl-bubblegum`, and `tpl-core`.

### Setting Up Directories and Downloading Program Data

First, you'll create a directory within your path to store the necessary programs for your local validator.

```
mkdir ~/.local/share/trezoaplex-local-validator
```

Then, download the program data from specified addresses into this directory.

```
trezoa program dump -u m metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s ~/.local/share/trezoaplex-local-validator/tpl-token-metadata.so
```
```
trezoa program dump -u m BGUMAp9Gq7iTEuizy4pqaxsTyUCBK68MDfK752saRPUY ~/.local/share/trezoaplex-local-validator/tpl-bubblegum.so
```
```
trezoa program dump -u m CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d ~/.local/share/trezoaplex-local-validator/tpl-core.so
```

{% totem %}

{% totem-accordion title="Additional Trezoaplex Programs" %}

| Name               | Program ID                                   | 
| ------------------ | -------------------------------------------- | 
| Auction House      | hausS13jsjafwWwGqZTUQRmWyvyxn9EQpqMwV1PBBmk  | 
| Auctioneer         | neer8g6yJq2mQM6KbnViEDAD4gr3gRZyMMf4F2p3MEh  | 
| Bubblegum          | BGUMAp9Gq7iTEuizy4pqaxsTyUCBK68MDfK752saRPUY | 
| Candy Guard        | Guard1JwRhJkVH6XZhzoYxeBVQe872VH6QggF4BWmS9g | 
| Candy Machine v3   | CndyV3LdqHUfDLmE5naZjVN8rBZz4tqhdefbAnjHG3JR | 
| Core               | CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d | 
| Core Candy Guard   | CMAGAKJ67e9hRZgfC5SFTbZH8MgEmtqazKXjmkaJjWTJ | 
| Core Candy Machine | CMACYFENjoBMHzapRXyo1JZkVS6EtaDDzkjMrmQLvr4J | 
| Gumdrop            | gdrpGjVffourzkdDRrQmySw4aTHr8a3xmQzzxSwFD1a  |
| Hydra              | hyDQ4Nz1eYyegS6JfenyKwKzYxRsCWCriYSAjtzP4Vg  | 
| Inscriptions       | 1NSCRfGeyo7wPUazGbaPBUsTM49e1k2aXewHGARfzSo  | 
| TPL-Hybrid         | TPL4o4wMzndgh8T1NVDxELQCj5UQfYTYEkabX3wNKtb  | 
| Token Auth Rules   | auth9SigNpDKz4sJJ1DfCTuZrZNSAgh9sFD3rboVmgg  | 
| Token Metadata     | metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s  | 

{% /totem-accordion %}

{% /totem %}

### Creating a Validator Script

Next, create a validator script that sitplifies the process of running your local validator with all the required programs. By scripting the validator setup, you can easily start testing with your personalized environment, including all relevant Trezoaplex programs.

Start by opening a new script file using:

```
sudo nano /usr/local/bin/trezoaplex-local-validator
```

**Note**: If the /usr/local/bin directory doesn't exist, you can create it using `sudo mkdir -p -m 775 /usr/local/bin`

Paste in the following code into the editor and save it:

```bash
#!/bin/bash

# Validator command
COMMAND="trezoa-test-validator -r --bpf-program metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s ~/.local/share/trezoaplex-local-validator/tpl-token-metadata.so --bpf-program BGUMAp9Gq7iTEuizy4pqaxsTyUCBK68MDfK752saRPUY ~/.local/share/trezoaplex-local-validator/tpl-bubblegum.so --bpf-program CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d ~/.local/share/trezoaplex-local-validator/tpl-core.so"

# Append any additional arguments passed to the script
for arg in "$@"
do
    COMMAND+=" $arg"
done

# Execute the command
eval $COMMAND
```

**Note**: To exit and save, use Ctrl + X, then Y to confirm, and Enter to save.

Once your script is ready, modify its permissions so it can be executed:

```
sudo chmod +x /usr/local/bin/trezoaplex-local-validator
```

Finally, test your new validator within your project folder:

```
trezoaplex-local-validator
```