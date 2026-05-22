// Augment framer-motion props so motion elements accept common HTML attributes like className
import * as React from 'react'

declare module 'framer-motion' {
  // Ensure MotionProps can include common HTML attributes used in JSX
  interface MotionProps {
    className?: React.HTMLAttributes<any>['className']
    id?: React.HTMLAttributes<any>['id']
    style?: React.CSSProperties
    // allow any other HTML attributes to be passed through
    [key: string]: any
  }
}
