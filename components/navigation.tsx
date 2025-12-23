"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { WalletButton } from "@/components/wallet-button"
import { cn } from "@/lib/utils"
import { Hexagon } from "lucide-react"

const navItems = [
  { href: "/", label: "Marketplace" },
  { href: "/mint", label: "Mint" },
  { href: "/my-nfts", label: "My NFTs" },
  { href: "/explorer", label: "Explorer" },
] as const

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <Hexagon className="h-6 w-6 text-primary" />
              <span className="font-mono text-lg font-bold">NFT Market</span>
            </Link>
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <WalletButton />
        </div>
      </div>
    </nav>
  )
}
