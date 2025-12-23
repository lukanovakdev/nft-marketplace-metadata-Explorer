"use client"

import { useEffect, useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import type { NFT } from "@/lib/types"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ShoppingCart, ExternalLink } from "lucide-react"
import Image from "next/image"
import { PurchaseDialog } from "@/components/purchase-dialog"

export default function MarketplacePage() {
  const { account } = useWeb3()
  const [nfts, setNfts] = useState<NFT[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null)
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false)

  useEffect(() => {
    loadMarketplace()
  }, [])

  const loadMarketplace = async () => {
    setLoading(true)
    setTimeout(() => {
      setNfts([
        {
          tokenId: "1",
          owner: "0x1234567890123456789012345678901234567890",
          metadata: {
            name: "Cosmic Voyager #001",
            description: "Journey through the digital cosmos",
            image: "/abstract-cosmic-art-nft.jpg",
            attributes: [
              { trait_type: "Rarity", value: "Legendary" },
              { trait_type: "Edition", value: "1/100" },
            ],
          },
          price: "0.5",
          forSale: true,
        },
        {
          tokenId: "2",
          owner: "0x9876543210987654321098765432109876543210",
          metadata: {
            name: "Digital Dreams #042",
            description: "Where reality meets imagination",
            image: "/digital-abstract-art-nft.jpg",
            attributes: [
              { trait_type: "Rarity", value: "Rare" },
              { trait_type: "Edition", value: "42/500" },
            ],
          },
          price: "0.25",
          forSale: true,
        },
      ])
      setLoading(false)
    }, 1000)
  }

  const handlePurchaseClick = (nft: NFT) => {
    setSelectedNFT(nft)
    setShowPurchaseDialog(true)
  }

  const handlePurchaseComplete = (tokenId: string) => {
    setNfts(nfts.filter((nft) => nft.tokenId !== tokenId))
    setShowPurchaseDialog(false)
    setSelectedNFT(null)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-6 w-96" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-64 w-full" />
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Marketplace</h1>
        <p className="text-muted-foreground">Browse and buy NFTs</p>
      </div>

      {!account && (
        <Card className="mb-8">
          <CardContent className="pt-6">
            <p className="text-center">Connect wallet to purchase</p>
          </CardContent>
        </Card>
      )}

      {nfts.length === 0 ? (
        <Card className="max-w-2xl mx-auto">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">No listings yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {nfts.map((nft) => (
            <Card key={nft.tokenId} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative aspect-square">
                <Image
                  src={nft.metadata.image || "/placeholder.svg"}
                  alt={nft.metadata.name}
                  fill
                  className="object-cover"
                />
                {nft.metadata.attributes && (
                  <Badge className="absolute top-2 right-2">
                    {nft.metadata.attributes[0].value}
                  </Badge>
                )}
              </div>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-lg truncate">{nft.metadata.name}</h3>
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{nft.metadata.description}</p>
              </CardHeader>
              <CardFooter className="flex flex-col gap-3">
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm text-muted-foreground">Price</span>
                  <span className="font-mono font-bold text-lg">{nft.price} ETH</span>
                </div>
                <Button
                  className="w-full gap-2"
                  disabled={!account || nft.owner.toLowerCase() === account?.toLowerCase()}
                  onClick={() => handlePurchaseClick(nft)}
                >
                  <ShoppingCart className="h-4 w-4" />
                  {nft.owner.toLowerCase() === account?.toLowerCase() ? "You own this" : "Purchase"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {selectedNFT && (
        <PurchaseDialog
          open={showPurchaseDialog}
          onOpenChange={setShowPurchaseDialog}
          nft={selectedNFT}
          onPurchaseComplete={handlePurchaseComplete}
        />
      )}
    </div>
  )
}
