# Fetch an NFT using the Trezoaplex CLI

# Fetch asset by ID
trz core fetch asset <assetId>

# Download all files to a directory
trz core fetch asset <assetId> --download --output ./assets

# Download only the image
trz core fetch asset <assetId> --download --image

# Download only the metadata
trz core fetch asset <assetId> --download --metadata
