import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopNavbar } from '@/components/layout/TopNavbar'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { CampaignTable } from '@/components/dashboard/CampaignTable'
import { DonorsTable } from '@/components/dashboard/DonorsTable'
import {
  DollarSign,
  Users,
  Heart,
  Building2,
  TrendingUp,
  Target,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Dashboard() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle('dark')
  }

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const metrics = [
    {
      title: 'Total Donations',
      value: '$2.4M',
      description: 'Lifetime platform donations',
      icon: DollarSign,
      trend: {
        value: 12.5,
        isPositive: true,
        period: 'month',
      },
    },
    {
      title: 'Active Donors',
      value: '12,847',
      description: 'Registered donors',
      icon: Users,
      trend: {
        value: 8.2,
        isPositive: true,
        period: 'month',
      },
    },
    {
      title: 'Active Campaigns',
      value: '156',
      description: 'Currently running',
      icon: Heart,
      trend: {
        value: 3.1,
        isPositive: true,
        period: 'month',
      },
    },
    {
      title: 'Organizations',
      value: '89',
      description: 'Partner organizations',
      icon: Building2,
      trend: {
        value: 1.8,
        isPositive: true,
        period: 'month',
      },
    },
    {
      title: 'Success Rate',
      value: '94.2%',
      description: 'Campaigns reaching goals',
      icon: Target,
      trend: {
        value: 2.3,
        isPositive: true,
        period: 'month',
      },
    },
    {
      title: 'Monthly Growth',
      value: '+18.7%',
      description: 'Platform growth rate',
      icon: TrendingUp,
      trend: {
        value: 18.7,
        isPositive: true,
        period: 'month',
      },
    },
  ]

  return (
    <div className={cn('min-h-screen bg-background', isDarkMode && 'dark')}>
      <div className="flex h-screen">
        {/* Sidebar */}
        <Sidebar className="hidden md:flex" />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Navigation */}
          <TopNavbar
            isDarkMode={isDarkMode}
            onToggleDarkMode={toggleDarkMode}
            onMenuClick={toggleSidebar}
          />
          
          {/* Dashboard Content */}
          <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-background via-background to-muted/20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8 max-w-7xl mx-auto"
            >
              {/* Page Header */}
              <motion.div 
                className="space-y-3 text-center lg:text-left"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h1 className="text-4xl lg:text-5xl font-bold tracking-tight bg-gradient-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                  Welcome back! Here's what's happening with your donation platform today.
                </p>
              </motion.div>

              {/* Metrics Grid */}
              <motion.div 
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {metrics.map((metric, index) => (
                  <motion.div
                    key={metric.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  >
                    <MetricCard {...metric} />
                  </motion.div>
                ))}
              </motion.div>

              {/* Content Grid */}
              <motion.div 
                className="grid gap-8 lg:grid-cols-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {/* Recent Activity */}
                <div className="space-y-6">
                  <RecentActivity />
                </div>

                {/* Campaign Table */}
                <div className="space-y-6">
                  <CampaignTable />
                </div>
              </motion.div>

              {/* Full Width Tables for larger screens */}
              <motion.div 
                className="hidden xl:block space-y-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <CampaignTable />
                <DonorsTable />
              </motion.div>
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  )
}


