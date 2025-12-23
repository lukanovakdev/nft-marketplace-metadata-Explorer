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
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

interface PurchaseDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  nft: NFT
  onPurchaseComplete: (tokenId: string) => void
}

type TransactionStatus = "idle" | "pending" | "success" | "error"

export function PurchaseDialog({ open, onOpenChange, nft, onPurchaseComplete }: PurchaseDialogProps) {
  const { signer, account } = useWeb3()
  const { toast } = useToast()
  const [status, setStatus] = useState<TransactionStatus>("idle")
  const [txHash, setTxHash] = useState<string>("")

  const handlePurchase = async () => {
    if (!signer || !account) {
      toast({
        title: "Connect wallet",
        variant: "destructive",
      })
      return
    }

    try {
      setStatus("pending")

      await new Promise((resolve) => setTimeout(resolve, 2000))

      const mockTxHash = `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`
      setTxHash(mockTxHash)

      await new Promise((resolve) => setTimeout(resolve, 2000))

      setStatus("success")

      toast({
        title: "Purchase successful!",
      })

      setTimeout(() => {
        onPurchaseComplete(nft.tokenId)
      }, 2000)
    } catch (error) {
      setStatus("error")
      toast({
        title: "Purchase failed",
        description: error instanceof Error ? error.message : "Failed to purchase",
        variant: "destructive",
      })
    }
  }

  const handleClose = () => {
    if (status !== "pending") {
      setStatus("idle")
      setTxHash("")
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Purchase NFT</DialogTitle>
          <DialogDescription>
            {status === "idle" && "Review purchase"}
            {status === "pending" && "Processing..."}
            {status === "success" && "Success!"}
            {status === "error" && "Failed"}
          </DialogDescription>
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
              <p className="text-xs text-muted-foreground font-mono mb-1">Token #{nft.tokenId}</p>
              {nft.metadata.attributes && (
                <div className="flex gap-1 flex-wrap">
                  {nft.metadata.attributes.map((attr, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {attr.trait_type}: {attr.value}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {status === "idle" && (
            <>
              <div className="space-y-2 bg-muted p-4 rounded-lg">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Price</span>
                  <span className="font-mono font-bold">{nft.price} ETH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Platform Fee (2.5%)</span>
                  <span className="font-mono">{(Number.parseFloat(nft.price || "0") * 0.025).toFixed(4)} ETH</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="font-mono font-bold">
                    {(Number.parseFloat(nft.price || "0") * 1.025).toFixed(4)} ETH
                  </span>
                </div>
              </div>
              <Alert>
                <AlertDescription className="text-sm">
                  Transaction is irreversible. Ensure you have enough ETH for gas.
                </AlertDescription>
              </Alert>
            </>
          )}

          {status === "pending" && (
            <Alert>
              <Loader2 className="h-4 w-4 animate-spin" />
              <AlertDescription className="ml-2">
                Processing transaction...
              </AlertDescription>
            </Alert>
          )}

          {status === "success" && (
            <Alert>
              <CheckCircle2 className="h-4 w-4" />
              <AlertDescription className="ml-2">
                <div className="font-semibold mb-1">Purchase successful!</div>
                {txHash && (
                  <div className="text-xs font-mono mt-2 truncate text-muted-foreground">
                    {txHash.slice(0, 10)}...{txHash.slice(-8)}
                  </div>
                )}
              </AlertDescription>
            </Alert>
          )}

          {status === "error" && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="ml-2">
                Transaction failed. Try again.
              </AlertDescription>
            </Alert>
          )}
        </div>

        <DialogFooter>
          {status === "idle" && (
            <>
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handlePurchase}>Confirm Purchase</Button>
            </>
          )}
          {status === "pending" && (
            <Button disabled className="w-full">
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Processing...
            </Button>
          )}
          {(status === "success" || status === "error") && (
            <Button onClick={handleClose} className="w-full">
              Close
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
