# Update an NFT using the Trezoaplex CLI

# Update name and URI
trz core asset update <assetId> --name "Updated NFT" --uri "https://example.com/new-metadata.json"

# Update with new image
trz core asset update <assetId> --image "./new-image.png"

# Update with JSON metadata file
trz core asset update <assetId> --json "./metadata.json"

# Update with both JSON and image
trz core asset update <assetId> --json "./metadata.json" --image "./new-image.png"
