---
title: "Withdraw"
metaTitle: "TPLX CLI - Withdraw Candy Machine"
description: "Withdraw and delete TPL Core Candy Machines using the TPLX CLI to reclaim rent TRZ."
---

The `tplx cm withdraw` command withdraws and deletes a candy machine, recovering any remaining TRZ balance and cleaning up the on-chain account. This operation is irreversible and should be used when the candy machine is no longer needed. Already minted NFTs are not affected.

{% callout title="Irreversible" type="warning" %}
This command is irreversible. Once executed your candy machine is destroyed and can not be recreated.
{% /callout %}

## Usage

```bash
# Withdraw candy machine from current directory
tplx cm withdraw

# Withdraw specific candy machine by address
tplx cm withdraw --address <candy_machine_address>

```

Optional Flags that you can use:

- `--address`: Specify candy machine address directly
- `--force`: *Danger* Skip confirmation prompts (use with extreme caution)

### ⚠️ Irreversible Operation

- **Permanent Deletion**: The candy machine account will be permanently deleted
- **No Recovery**: Cannot be undone or restored
- **Data Loss**: All on-chain configuration and state will be lost
- **Minted NFTs**: Existing minted NFTs are not affected

### 🛡️ Best Practices

**Planning:**

- Plan withdrawal timing carefully
- Coordinate with team members

**Execution:**

- Double-check all parameters
- Use devnet for practice

## Related Commands

- [`tplx cm fetch`](/dev-tools/cli/cm/fetch) - Check status before withdrawal
- [`tplx cm create`](/dev-tools/cli/cm/create) - Create new candy machines
- [`tplx cm validate`](/dev-tools/cli/cm/validate) - Validate before withdrawal
- [`trezoa balance`](https://docs.trezoa.com/cli) - Check recovered balance
