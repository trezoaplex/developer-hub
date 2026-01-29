---
title: "Validate Cache"
metaTitle: "TRZ CLI - Validate Cache Command"
description: "Validate candy machine asset cache and uploads using the TRZ CLI. Comprehensive validation, error detection, and cache integrity verification."
---

The `trz cm validate` command validates the asset cache file to ensure all assets are properly uploaded and accessible. It provides comprehensive validation, error detection, and cache integrity verification.

## Usage

```bash
# Validate cache in current candy machine directory
trz cm validate

# Validate specific cache file
trz cm validate <path_to_asset_cache>

# Validate on-chain insertions (requires candy machine to exist)
trz cm validate --onchain
```

If the validation command shows issues, depending on the error you might want to check the issues with your assets or run the upload or insert command.

## Related Commands

- [`trz cm upload`](/dev-tools/cli/cm/upload) - Upload assets and create cache
- [`trz cm create`](/dev-tools/cli/cm/create) - Create candy machine
- [`trz cm insert`](/dev-tools/cli/cm/insert) - Insert validated assets
- [`trz cm fetch`](/dev-tools/cli/cm/fetch) - Check candy machine status

## Next Steps

1. **[Fix any issues](/dev-tools/cli/cm/upload)** found during validation
2. **[Create candy machine](/dev-tools/cli/cm/create)** if cache is valid
3. **[Insert items](/dev-tools/cli/cm/insert)** to load assets
4. **[Monitor deployment](/dev-tools/cli/cm/fetch)** to ensure success
