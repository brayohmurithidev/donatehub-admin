import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  LayoutDashboard,
  Users,
  Heart,
  Settings,
  ChevronLeft,
  ChevronRight,
  Target,
  Gift,
  Building,
  TrendingUp,
  FileText,
  HelpCircle,
} from 'lucide-react'

interface SidebarProps {
  className?: string
}

interface NavItem {
  title: string
  label?: string
  icon: React.ComponentType<{ className?: string }>
  variant: 'default' | 'ghost'
  href: string
}

const navigation: NavItem[] = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    variant: 'default',
    href: '/',
  },
  {
    title: 'Campaigns',
    icon: Target,
    variant: 'ghost',
    href: '/campaigns',
  },
  {
    title: 'Donations',
    icon: Gift,
    variant: 'ghost',
    href: '/donations',
  },
  {
    title: 'Donors',
    icon: Users,
    variant: 'ghost',
    href: '/donors',
  },
  {
    title: 'Organizations',
    icon: Building,
    variant: 'ghost',
    href: '/organizations',
  },
  {
    title: 'Analytics',
    icon: TrendingUp,
    variant: 'ghost',
    href: '/analytics',
  },
  {
    title: 'Reports',
    icon: FileText,
    variant: 'ghost',
    href: '/reports',
  },
]

const secondaryNavigation: NavItem[] = [
  {
    title: 'Settings',
    icon: Settings,
    variant: 'ghost',
    href: '/settings',
  },
  {
    title: 'Help',
    icon: HelpCircle,
    variant: 'ghost',
    href: '/help',
  },
]

export function Sidebar({ className }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <motion.div
      className={cn(
        'flex h-full flex-col border-r border-sidebar-border bg-gradient-to-b from-sidebar to-sidebar/95 text-sidebar-foreground backdrop-blur-sm',
        'shadow-xl',
        className
      )}
      initial={false}
      animate={{ width: isCollapsed ? 64 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border/50 px-4 bg-sidebar/80 backdrop-blur-sm">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              key="logo"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg">
                <Heart className="h-5 w-5" />
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-sidebar-foreground to-sidebar-foreground/80 bg-clip-text text-transparent">
                DonateHub
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-9 w-9 rounded-lg hover:bg-sidebar-accent/50 transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>
      <ScrollArea className="flex-1 px-3 py-6">
        <nav className="space-y-1">
          {navigation.map((item) => (
            <Button
              key={item.title}
              variant={item.variant}
              className={cn(
                'w-full justify-start gap-3 h-11 rounded-xl transition-all duration-200',
                'hover:shadow-md hover:scale-[1.02]',
                item.variant === 'default' 
                  ? 'bg-gradient-to-r from-sidebar-primary to-sidebar-primary/90 text-sidebar-primary-foreground shadow-lg hover:shadow-xl' 
                  : 'hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )}
            >
              <item.icon className="h-4 w-4" />
              <AnimatePresence mode="wait">
                {!isCollapsed && (
                  <motion.span
                    key={item.title}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="font-medium"
                  >
                    {item.title}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          ))}
        </nav>
        <Separator className="my-6 bg-sidebar-border/50" />
        <nav className="space-y-1">
          {secondaryNavigation.map((item) => (
            <Button
              key={item.title}
              variant={item.variant}
              className="w-full justify-start gap-3 h-11 rounded-xl transition-all duration-200 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground hover:shadow-md hover:scale-[1.02]"
            >
              <item.icon className="h-4 w-4" />
              <AnimatePresence mode="wait">
                {!isCollapsed && (
                  <motion.span
                    key={item.title}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="font-medium"
                  >
                    {item.title}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          ))}
        </nav>
      </ScrollArea>
    </motion.div>
  )
}
