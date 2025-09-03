import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  description?: string
  icon: React.ComponentType<{ className?: string }>
  trend?: {
    value: number
    isPositive: boolean
    period: string
  }
  className?: string
}

export function MetricCard({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  trend, 
  className 
}: MetricCardProps) {
  const getTrendIcon = () => {
    if (!trend) return <Minus className="h-4 w-4 text-muted-foreground" />
    return trend.isPositive ? (
      <TrendingUp className="h-4 w-4 text-success" />
    ) : (
      <TrendingDown className="h-4 w-4 text-destructive" />
    )
  }

  const getTrendColor = () => {
    if (!trend) return 'text-muted-foreground'
    return trend.isPositive ? 'text-success' : 'text-destructive'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      <Card className={cn(
        'overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-card to-card/50',
        'backdrop-blur-sm relative group',
        className
      )}>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
          <CardTitle className="text-sm font-semibold text-muted-foreground tracking-wide uppercase">
            {title}
          </CardTitle>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 p-2.5 shadow-md group-hover:shadow-lg transition-all duration-300">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="text-3xl font-bold tracking-tight mb-2 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            {value}
          </div>
          {description && (
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
              {description}
            </p>
          )}
          {trend && (
            <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50 backdrop-blur-sm">
              {getTrendIcon()}
              <span className={cn('text-sm font-semibold', getTrendColor())}>
                {trend.isPositive ? '+' : ''}{trend.value}%
              </span>
              <span className="text-xs text-muted-foreground">
                from last {trend.period}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
