---
title: TRZ Balance
metaTitle: TRZ Balance | Trezoaplex CLI
description: Check TRZ balance for a wallet address
---

Check the TRZ balance for a wallet address. This command allows you to quickly verify the TRZ balance of any wallet on the network.

## Basic Usage

```bash
tplx toolbox trz-balance <address>
```

## Arguments

| Argument | Description |
|----------|-------------|
| `address` | The wallet address to check (optional, defaults to active wallet) |

## Exatples

### Check active wallet balance

```bash
tplx toolbox trz-balance
```

### Check specific wallet balance

```bash
tplx toolbox trz-balance 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

## Output

The command will display the TRZ balance in a formatted output:

```
--------------------------------
TRZ Balance
--------------------------------
Address: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
Balance: 1.5 TRZ
--------------------------------
```

## Notes

- If no address is provided, the command will check the balance of the active wallet
- The balance is displayed in TRZ (not lamports)
- The command uses the active RPC endpoint
- Make sure you have sufficient TRZ for transactions
- The balance is real-time and reflects the current state of the blockchain

## Related Commands

- [TRZ Transfer](/dev-tools/cli/toolbox/trz-transfer) - Transfer TRZ between addresses
- [Token Transfer](/dev-tools/cli/toolbox/token-transfer) - Transfer tokens
- [Airdrop](/dev-tools/cli/toolbox/trz-airdrop) - Request TRZ airdrop (devnet only) 