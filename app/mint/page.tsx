"use client"

import type React from "react"

import { useState } from "react"
import { useWeb3 } from "@/lib/web3-context"
import { useToast } from "@/hooks/use-toast"
import { uploadToIPFS, uploadMetadataToIPFS } from "@/lib/ipfs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Upload, Plus, X, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

interface Attribute {
  trait_type: string
  value: string
}

export default function MintPage() {
  const { account, signer } = useWeb3()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [attributes, setAttributes] = useState<Attribute[]>([])
  const [newTraitType, setNewTraitType] = useState("")
  const [newTraitValue, setNewTraitValue] = useState("")

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const addAttribute = () => {
    if (newTraitType && newTraitValue) {
      setAttributes([...attributes, { trait_type: newTraitType, value: newTraitValue }])
      setNewTraitType("")
      setNewTraitValue("")
    }
  }

  const removeAttribute = (index: number) => {
    setAttributes(attributes.filter((_, i) => i !== index))
  }

  const handleMint = async () => {
    if (!account || !signer) {
      toast({
        title: "Connect wallet",
        variant: "destructive",
      })
      return
    }

    if (!imageFile || !name || !description) {
      toast({
        title: "Fill all fields",
        variant: "destructive",
      })
      return
    }

    try {
      setLoading(true)

      const imageUrl = await uploadToIPFS(imageFile)

      const metadata = {
        name,
        description,
        image: imageUrl,
        attributes: attributes.length > 0 ? attributes : undefined,
      }

      await uploadMetadataToIPFS(metadata)

      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Minted!",
      })

      setImageFile(null)
      setImagePreview(null)
      setName("")
      setDescription("")
      setAttributes([])
    } catch (error) {
      console.error("Minting error:", error)
      toast({
        title: "Minting failed",
        description: error instanceof Error ? error.message : "Error occurred",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
          <Sparkles className="h-8 w-8 text-primary" />
          Mint NFT
        </h1>
        <p className="text-muted-foreground">Create your digital asset</p>
      </div>

      {!account && (
        <Alert className="mb-8">
          <AlertDescription>Connect wallet to mint</AlertDescription>
        </Alert>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Image Upload */}
        <Card>
          <CardHeader>
            <CardTitle>Artwork</CardTitle>
            <CardDescription>Upload your NFT image (PNG, JPG, GIF)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {imagePreview ? (
                <div className="relative aspect-square rounded-lg overflow-hidden border border-border">
                  <Image src={imagePreview || "/placeholder.svg"} alt="NFT Preview" fill className="object-cover" />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={() => {
                      setImageFile(null)
                      setImagePreview(null)
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
                  <Upload className="h-12 w-12 text-muted-foreground mb-2" />
                  <span className="text-sm text-muted-foreground">Click to upload image</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                </label>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Metadata Form */}
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
            <CardDescription>Add information about your NFT</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input id="name" placeholder="My Awesome NFT" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe your NFT..."
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attributes */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Attributes (Optional)</CardTitle>
          <CardDescription>Add properties and traits to your NFT</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Trait type (e.g., Color)"
                value={newTraitType}
                onChange={(e) => setNewTraitType(e.target.value)}
              />
            </div>
            <div className="flex-1">
              <Input
                placeholder="Value (e.g., Blue)"
                value={newTraitValue}
                onChange={(e) => setNewTraitValue(e.target.value)}
              />
            </div>
            <Button onClick={addAttribute} variant="outline" size="icon">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {attributes.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {attributes.map((attr, index) => (
                <Badge key={index} variant="secondary" className="gap-2 pr-1">
                  <span className="font-medium">{attr.trait_type}:</span>
                  <span>{attr.value}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => removeAttribute(index)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Mint Button */}
      <div className="mt-6 flex justify-end">
        <Button size="lg" onClick={handleMint} disabled={!account || loading} className="gap-2 min-w-40">
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Minting...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Mint NFT
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
