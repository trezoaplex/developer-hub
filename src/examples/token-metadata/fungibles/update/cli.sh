# Update Token Metadata using the Trezoaplex CLI

# Interactive editor mode (opens metadata JSON in your default editor)
trz toolbox token update <MINT_ADDRESS> --editor

# Update specific fields via flags
trz toolbox token update <MINT_ADDRESS> --name "New Token Name"
trz toolbox token update <MINT_ADDRESS> --symbol "NEW"
trz toolbox token update <MINT_ADDRESS> --description "Updated description"

# Update with new image
trz toolbox token update <MINT_ADDRESS> --image ./new-image.png

# Update multiple fields at once
trz toolbox token update <MINT_ADDRESS> \
  --name "Updated Token" \
  --symbol "UPD" \
  --description "An updated token description" \
  --image ./updated-image.png

# Note: You must be the update authority to update token metadata
# Note: --editor flag cannot be combined with other update flags
