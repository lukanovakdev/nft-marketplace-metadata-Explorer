"use client"

import { useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import { useToast } from "@/hooks/use-toast"
import type { NFT } from "@/lib/types"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2 } from "lucide-react"
import Image from "next/image"

interface ListingDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  nft: NFT
  onListingComplete: (tokenId: string, price: string) => void
}

export function ListingDialog({ open, onOpenChange, nft, onListingComplete }: ListingDialogProps) {
  const { signer } = useWeb3()
  const { toast } = useToast()
  const [price, setPrice] = useState("")
  const [loading, setLoading] = useState(false)

  const handleList = async () => {
    if (!signer) {
      toast({
        title: "Connect wallet",
        variant: "destructive",
      })
      return
    }

    if (!price || Number.parseFloat(price) <= 0) {
      toast({
        title: "Invalid price",
        variant: "destructive",
      })
      return
    }

    try {
      setLoading(true)

      await new Promise((resolve) => setTimeout(resolve, 2000))

      onListingComplete(nft.tokenId, price)
    } catch (error) {
      toast({
        title: "Listing failed",
        description: error instanceof Error ? error.message : "Failed to list",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>List for Sale</DialogTitle>
          <DialogDescription>Set price</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-border shrink-0">
              <Image
                src={nft.metadata.image || "/placeholder.svg"}
                alt={nft.metadata.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate">{nft.metadata.name}</h3>
              <p className="text-xs text-muted-foreground font-mono">Token #{nft.tokenId}</p>
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{nft.metadata.description}</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Price (ETH)</Label>
            <Input
              id="price"
              type="number"
              step="0.001"
              min="0"
              placeholder="0.5"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">Enter the price in ETH</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleList} disabled={loading || !price}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Listing...
              </>
            ) : (
              "List NFT"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
