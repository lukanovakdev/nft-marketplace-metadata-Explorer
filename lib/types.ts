export interface NFTMetadata {
  name: string
  description: string
  image: string
  attributes?: Array<{
    trait_type: string
    value: string | number
  }>
}

export interface NFT {
  tokenId: string
  owner: string
  metadata: NFTMetadata
  price?: string
  forSale: boolean
}

export interface Transaction {
  hash: string
  status: "pending" | "success" | "failed"
  type: "mint" | "list" | "purchase" | "transfer"
  timestamp: number
}
