"use client"

import { useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import { useToast } from "@/hooks/use-toast"
import type { NFT } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Search, Loader2, ExternalLink, User, Tag, ImageIcon, FileJson } from "lucide-react"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ExplorerPage() {
  const { provider } = useWeb3()
  const { toast } = useToast()
  const [tokenId, setTokenId] = useState("")
  const [loading, setLoading] = useState(false)
  const [nft, setNft] = useState<NFT | null>(null)
  const [metadata, setMetadata] = useState<string>("")

  const handleSearch = async () => {
    if (!tokenId) {
      toast({
        title: "Enter token ID",
        variant: "destructive",
      })
      return
    }

    try {
      setLoading(true)
      setNft(null)
      setMetadata("")

      await new Promise((resolve) => setTimeout(resolve, 1500))

      const mockNFT: NFT = {
        tokenId: tokenId,
        owner: "0x1234567890123456789012345678901234567890",
        metadata: {
          name: `Digital Asset #${tokenId}`,
          description: "Unique blockchain-verified digital collectible",
          image: "/nft-artwork-1.jpg",
          attributes: [
            { trait_type: "Rarity", value: "Legendary" },
            { trait_type: "Generation", value: "Genesis" },
            { trait_type: "Power", value: 95 },
            { trait_type: "Element", value: "Cyber" },
          ],
        },
        price: "0.75",
        forSale: true,
      }

      setNft(mockNFT)
      setMetadata(JSON.stringify(mockNFT.metadata, null, 2))
    } catch (error) {
      toast({
        title: "Search failed",
        description: error instanceof Error ? error.message : "Failed to find NFT",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Explorer</h1>
        <p className="text-muted-foreground">Search NFT metadata</p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Search NFT</CardTitle>
          <CardDescription>Enter token ID</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="tokenId" className="sr-only">
                Token ID
              </Label>
              <Input
                id="tokenId"
                type="number"
                placeholder="Enter token ID (e.g., 1)"
                value={tokenId}
                onChange={(e) => setTokenId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} disabled={loading} className="gap-2 min-w-32">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  Search
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {nft && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Visual Preview */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  Artwork
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-square rounded-lg overflow-hidden border border-border">
                  <Image
                    src={nft.metadata.image || "/placeholder.svg"}
                    alt={nft.metadata.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Attributes
                </CardTitle>
              </CardHeader>
              <CardContent>
                {nft.metadata.attributes && nft.metadata.attributes.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3">
                    {nft.metadata.attributes.map((attr, i) => (
                      <div key={i} className="bg-muted p-3 rounded-lg">
                        <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          {attr.trait_type}
                        </div>
                        <div className="font-semibold">{attr.value}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No attributes available</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileJson className="h-5 w-5" />
                  Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{nft.metadata.name}</h3>
                  <p className="text-sm text-muted-foreground">Token #{nft.tokenId}</p>
                </div>

                <Separator />

                <div>
                  <Label className="text-xs text-muted-foreground">Description</Label>
                  <p className="text-sm mt-1">{nft.metadata.description}</p>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Owner
                    </span>
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                      {nft.owner.slice(0, 6)}...{nft.owner.slice(-4)}
                    </code>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Status</span>
                    {nft.forSale ? (
                      <Badge className="bg-accent text-accent-foreground">Listed for Sale</Badge>
                    ) : (
                      <Badge variant="secondary">Not for Sale</Badge>
                    )}
                  </div>

                  {nft.forSale && nft.price && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Price</span>
                      <span className="font-mono font-bold">{nft.price} ETH</span>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
                    <ExternalLink className="h-4 w-4" />
                    View on Etherscan
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
                    <ExternalLink className="h-4 w-4" />
                    IPFS Gateway
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Raw Metadata</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="formatted">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="formatted">Formatted</TabsTrigger>
                    <TabsTrigger value="raw">Raw JSON</TabsTrigger>
                  </TabsList>
                  <TabsContent value="formatted" className="mt-4 space-y-2">
                    {Object.entries(nft.metadata).map(([key, value]) => (
                      <div key={key} className="flex justify-between text-sm py-1">
                        <span className="text-muted-foreground font-mono">{key}:</span>
                        <span className="font-mono text-xs">
                          {typeof value === "object" ? "[Object]" : String(value).slice(0, 30)}
                        </span>
                      </div>
                    ))}
                  </TabsContent>
                  <TabsContent value="raw" className="mt-4">
                    <pre className="bg-muted p-4 rounded-lg text-xs overflow-auto max-h-64 font-mono">{metadata}</pre>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {!nft && !loading && (
        <Alert>
          <Search className="h-4 w-4" />
          <AlertDescription className="ml-2">
            Enter a token ID to search
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
