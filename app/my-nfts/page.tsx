"use client"

import { useEffect, useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import { useToast } from "@/hooks/use-toast"
import type { NFT } from "@/lib/types"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { Tag, ExternalLink } from "lucide-react"
import Image from "next/image"
import { ListingDialog } from "@/components/listing-dialog"

export default function MyNFTsPage() {
  const { account } = useWeb3()
  const { toast } = useToast()
  const [nfts, setNfts] = useState<NFT[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null)
  const [showListingDialog, setShowListingDialog] = useState(false)

  useEffect(() => {
    if (account) {
      loadMyNFTs()
    } else {
      setLoading(false)
    }
  }, [account])

  const loadMyNFTs = async () => {
    setLoading(true)
    setTimeout(() => {
      setNfts([
        {
          tokenId: "3",
          owner: account || "",
          metadata: {
            name: "Ethereal Wave #003",
            description: "Abstract representation of digital energy flows",
            image: "/nft-artwork-1.jpg",
            attributes: [
              { trait_type: "Rarity", value: "Epic" },
              { trait_type: "Artist", value: "CryptoCreator" },
            ],
          },
          price: "0.8",
          forSale: true,
        },
        {
          tokenId: "4",
          owner: account || "",
          metadata: {
            name: "Neon Genesis #015",
            description: "Vibrant colors meet blockchain innovation",
            image: "/nft-artwork-2.jpg",
            attributes: [
              { trait_type: "Rarity", value: "Rare" },
              { trait_type: "Collection", value: "Genesis" },
            ],
          },
          forSale: false,
        },
        {
          tokenId: "5",
          owner: account || "",
          metadata: {
            name: "Quantum Fusion #027",
            description: "Where quantum mechanics meets digital art",
            image: "/nft-artwork-3.jpg",
            attributes: [
              { trait_type: "Rarity", value: "Legendary" },
              { trait_type: "Power Level", value: "9000" },
            ],
          },
          forSale: false,
        },
      ])
      setLoading(false)
    }, 1000)
  }

  const handleListForSale = (nft: NFT) => {
    setSelectedNFT(nft)
    setShowListingDialog(true)
  }

  const handleListingComplete = async (tokenId: string, price: string) => {
    try {
      setNfts(nfts.map((nft) => (nft.tokenId === tokenId ? { ...nft, price, forSale: true } : nft)))

      toast({
        title: "Listed!",
        description: `Listed for ${price} ETH`,
      })

      setShowListingDialog(false)
      setSelectedNFT(null)
    } catch (error) {
      toast({
        title: "Listing failed",
        description: error instanceof Error ? error.message : "Failed to list",
        variant: "destructive",
      })
    }
  }

  const handleRemoveListing = async (tokenId: string) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setNfts(nfts.map((nft) => (nft.tokenId === tokenId ? { ...nft, price: undefined, forSale: false } : nft)))

      toast({
        title: "Removed",
      })
    } catch (error) {
      toast({
        title: "Error",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-10 w-48 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-64 w-full" />
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (!account) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert className="max-w-2xl mx-auto">
          <AlertDescription>Connect wallet to view NFTs</AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My NFTs</h1>
        <p className="text-muted-foreground">
          {nfts.length} {nfts.length === 1 ? "NFT" : "NFTs"}
        </p>
      </div>

      {nfts.length === 0 ? (
        <Card className="max-w-2xl mx-auto">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              No NFTs yet. Mint or buy from marketplace.
            </p>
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
                <div className="absolute top-2 right-2 flex gap-2">
                  {nft.forSale ? (
                    <Badge className="bg-accent text-accent-foreground">Listed</Badge>
                  ) : (
                    <Badge variant="secondary">Not Listed</Badge>
                  )}
                </div>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg truncate">{nft.metadata.name}</h3>
                    <p className="text-xs text-muted-foreground font-mono">Token #{nft.tokenId}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{nft.metadata.description}</p>
              </CardHeader>
              <CardFooter className="flex flex-col gap-2">
                {nft.forSale && nft.price && (
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="text-sm text-muted-foreground">Listed for</span>
                    <span className="font-mono font-bold">{nft.price} ETH</span>
                  </div>
                )}
                {nft.forSale ? (
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => handleRemoveListing(nft.tokenId)}
                  >
                    Remove Listing
                  </Button>
                ) : (
                  <Button className="w-full gap-2" onClick={() => handleListForSale(nft)}>
                    <Tag className="h-4 w-4" />
                    List for Sale
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {selectedNFT && (
        <ListingDialog
          open={showListingDialog}
          onOpenChange={setShowListingDialog}
          nft={selectedNFT}
          onListingComplete={handleListingComplete}
        />
      )}
    </div>
  )
}
