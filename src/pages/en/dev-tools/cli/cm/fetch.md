---
title: "Fetch Information"
metaTitle: "TPLX CLI - Fetch Candy Machine Information"
description: "Fetch and display TPL Core Candy Machine information using the TPLX CLI. View configuration, guard settings, item status, and deployment details."
---

The `tplx cm fetch` command retrieves and displays comprehensive information about a candy machine, including configuration, guard settings, item status, and deployment details. This command is essential for monitoring and verifying your candy machine setup.

## Usage

```bash
# Fetch info from current candy machine directory
tplx cm fetch

# Fetch specific candy machine by address
tplx cm fetch <candy_machine_address>

```

The fetch command supports an additional flag for detailed information:

- `--items`: Include detailed information about loaded items

## Related Commands

- [`tplx cm create`](/dev-tools/cli/cm/create) - Create the candy machine to fetch
- [`tplx cm insert`](/dev-tools/cli/cm/insert) - Load items (affects item counts)
- [`tplx cm validate`](/dev-tools/cli/cm/validate) - Validate cache vs on-chain data
- [`tplx cm withdraw`](/dev-tools/cli/cm/withdraw) - Clean up after checking status
