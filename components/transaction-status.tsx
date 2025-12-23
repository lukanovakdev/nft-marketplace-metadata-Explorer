"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2, CheckCircle2, XCircle, ExternalLink } from "lucide-react"
import type { Transaction } from "@/lib/types"

interface TransactionStatusProps {
  transaction: Transaction
}

export function TransactionStatus({ transaction }: TransactionStatusProps) {
  const getStatusColor = (status: Transaction["status"]) => {
    switch (status) {
      case "pending":
        return "bg-primary/20 text-primary-foreground"
      case "success":
        return "bg-accent/20 text-accent-foreground"
      case "failed":
        return "bg-destructive/20 text-destructive-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusIcon = (status: Transaction["status"]) => {
    switch (status) {
      case "pending":
        return <Loader2 className="h-4 w-4 animate-spin" />
      case "success":
        return <CheckCircle2 className="h-4 w-4" />
      case "failed":
        return <XCircle className="h-4 w-4" />
      default:
        return null
    }
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {getStatusIcon(transaction.status)}
            <div>
              <div className="font-semibold capitalize">{transaction.type}</div>
              <div className="text-xs text-muted-foreground font-mono">
                {transaction.hash.slice(0, 10)}...{transaction.hash.slice(-8)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={getStatusColor(transaction.status)}>{transaction.status}</Badge>
            <Button variant="ghost" size="icon">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
