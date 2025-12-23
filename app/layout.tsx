import React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Web3Provider } from "@/lib/web3-context"
import { Navigation } from "@/components/navigation"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

export const metadata: Metadata = {
  title: "NFT Marketplace",
  description: "Mint, buy, and trade NFTs",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <Web3Provider>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Toaster />
        </Web3Provider>
        <Analytics />
      </body>
    </html>
  )
}
