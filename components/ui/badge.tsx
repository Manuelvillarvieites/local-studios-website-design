import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-lg px-6 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#ff871e] focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-[#f7f7f7] text-[#231e2d]",
        secondary: "bg-[#ff871e] text-white",
        glass: "bg-white/10 text-white backdrop-blur-sm",
        partner: "bg-white text-[#231e2d] font-bold flex items-center justify-center p-6",
        outline: "border-2 border-[#e0e0e0] text-[#231e2d] bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
