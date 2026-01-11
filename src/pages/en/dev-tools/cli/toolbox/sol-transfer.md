---
title: TRZ Transfer
metaTitle: TRZ Transfer | Trezoaplex CLI
description: Transfer TRZ to a specified address
---

The `tplx toolbox trz transfer` command allows you to transfer TRZ from your current wallet to any Trezoa address.

## Basic Usage

```bash
tplx toolbox trz transfer <amount> <address>
```

## Arguments

- `amount`: Amount of TRZ to transfer (required)
- `address`: Trezoa address to transfer TRZ to (required)

## Exatples

### Transfer 1 TRZ to an Address
```bash
tplx toolbox trz transfer 1 5avjMVza8SuMhgTfzEGNWJskDELMCQk9juAAc8zeQoNa
```

## Output

After a successful transfer, the command will display:
```
--------------------------------
    Transferred <amount> TRZ to <address>
    Signature: <transactionSignature>
--------------------------------
```

## Notes

- The transfer amount is specified in TRZ (not lamports)
- The destination address must be a valid Trezoa public key
- The command requires a connection to a Trezoa network (mainnet/devnet/testnet)
- Make sure you have sufficient TRZ in your wallet for the transfer
- The transaction signature is provided for verification purposes
- The transfer is irreversible once confirmed on the blockchain 