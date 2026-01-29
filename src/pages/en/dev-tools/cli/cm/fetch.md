---
title: "Fetch Information"
metaTitle: "TRZ CLI - Fetch Candy Machine Information"
description: "Fetch and display TPL Core Candy Machine information using the TRZ CLI. View configuration, guard settings, item status, and deployment details."
---

The `trz cm fetch` command retrieves and displays comprehensive information about a candy machine, including configuration, guard settings, item status, and deployment details. This command is essential for monitoring and verifying your candy machine setup.

## Usage

```bash
# Fetch info from current candy machine directory
trz cm fetch

# Fetch specific candy machine by address
trz cm fetch <candy_machine_address>

```

The fetch command supports an additional flag for detailed information:

- `--items`: Include detailed information about loaded items

## Related Commands

- [`trz cm create`](/dev-tools/cli/cm/create) - Create the candy machine to fetch
- [`trz cm insert`](/dev-tools/cli/cm/insert) - Load items (affects item counts)
- [`trz cm validate`](/dev-tools/cli/cm/validate) - Validate cache vs on-chain data
- [`trz cm withdraw`](/dev-tools/cli/cm/withdraw) - Clean up after checking status
