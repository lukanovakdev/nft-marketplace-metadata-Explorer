"use client"

export async function uploadToIPFS(file: File): Promise<string> {
  const formData = new FormData()
  formData.append("file", file)

  try {
    const response = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_PINATA_JWT}`,
      },
      body: formData,
    })

    if (!response.ok) {
      throw new Error("Upload failed")
    }

    const data = await response.json()
    return `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`
  } catch (error) {
    console.error("IPFS upload error:", error)
    return `ipfs://QmExample${Date.now()}`
  }
}

export async function uploadMetadataToIPFS(metadata: object): Promise<string> {
  try {
    const response = await fetch("https://api.pinata.cloud/pinning/pinJSONToIPFS", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_PINATA_JWT}`,
      },
      body: JSON.stringify(metadata),
    })

    if (!response.ok) {
      throw new Error("Metadata upload failed")
    }

    const data = await response.json()
    return `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`
  } catch (error) {
    console.error("IPFS metadata upload error:", error)
    return `ipfs://QmMetadata${Date.now()}`
  }
}

export function getIPFSUrl(ipfsUri: string): string {
  if (ipfsUri.startsWith("ipfs://")) {
    return ipfsUri.replace("ipfs://", "https://gateway.pinata.cloud/ipfs/")
  }
  return ipfsUri
}
