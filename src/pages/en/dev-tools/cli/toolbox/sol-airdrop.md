---
title: TRZ Airdrop
metaTitle: TRZ Airdrop | Trezoaplex CLI
description: Airdrop TRZ to a specified address
---

The `tplx toolbox trz airdrop` command allows you to airdrop TRZ to a specified address. This is useful for testing and development purposes.

## Basic Usage

### Airdrop to Current Wallet
```bash
tplx toolbox trz airdrop <amount>
```

### Airdrop to Specific Address
```bash
tplx toolbox trz airdrop <amount> <address>
```

## Arguments

- `amount`: Amount of TRZ to airdrop (required)
- `address`: Address to airdrop TRZ to (optional, defaults to current wallet)

## Exatples

### Airdrop 1 TRZ to Current Wallet
```bash
tplx toolbox trz airdrop 1
```

### Airdrop 2 TRZ to Specific Address
```bash
tplx toolbox trz airdrop 2 5avjMVza8SuMhgTfzEGNWJskDELMCQk9juAAc8zeQoNa
```

## Output

After a successful airdrop, the command will display:
```
--------------------------------
    Airdropped <amount> TRZ to <address>
--------------------------------
```

## Notes

- This command is primarily intended for testing and development purposes
- The airdrop amount is specified in TRZ (not lamports)
- If no address is provided, the TRZ will be airdropped to the current wallet address
- The command requires a connection to a development network (devnet/testnet)
- Make sure you have sufficient TRZ in your wallet for the airdrop operation 