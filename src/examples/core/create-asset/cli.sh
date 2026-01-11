# Create an NFT using the Trezoaplex CLI

# Interactive wizard mode (recommended)
trz core asset create --wizard

# Simple creation with name and URI
trz core asset create --name "My NFT" --uri "https://example.com/metadata.json"

# Create with files (image + metadata)
trz core asset create --files --image "./my-nft.png" --json "./metadata.json"
