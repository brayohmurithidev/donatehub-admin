import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  Heart,
  Users,
  Building2,
  Clock,
  TrendingUp,
} from 'lucide-react'

interface Activity {
  id: string
  type: 'donation' | 'campaign_update' | 'new_donor' | 'milestone'
  title: string
  description: string
  amount?: number
  user: string
  userAvatar: string
  timestamp: string
  organization?: string
}

const activities: Activity[] = [
  {
    id: '1',
    type: 'donation',
    title: 'New Donation Received',
    description: 'Anonymous donor contributed to Clean Water Campaign',
    amount: 500,
    user: 'Anonymous',
    userAvatar: '/avatars/anonymous.jpg',
    timestamp: '2 hours ago',
    organization: 'WaterAid International',
  },
  {
    id: '2',
    type: 'campaign_update',
    title: 'Campaign Milestone Reached',
    description: 'Education for All Children reached 75% of funding goal',
    user: 'Campaign Manager',
    userAvatar: '/avatars/manager.jpg',
    timestamp: '4 hours ago',
    organization: 'Save the Children',
  },
  {
    id: '3',
    type: 'new_donor',
    title: 'New Donor Registered',
    description: 'Sarah Johnson joined the platform',
    user: 'Sarah Johnson',
    userAvatar: '/avatars/sarah.jpg',
    timestamp: '6 hours ago',
  },
  {
    id: '4',
    type: 'milestone',
    title: 'Organization Milestone',
    description: 'Red Cross reached 1000 total donors',
    user: 'System',
    userAvatar: '/avatars/system.jpg',
    timestamp: '1 day ago',
    organization: 'Red Cross',
  },
  {
    id: '5',
    type: 'donation',
    title: 'Large Donation',
    description: 'Corporate donation from TechCorp Inc.',
    amount: 10000,
    user: 'TechCorp Inc.',
    userAvatar: '/avatars/corporate.jpg',
    timestamp: '1 day ago',
    organization: 'Emergency Relief Fund',
  },
]

const getActivityIcon = (type: Activity['type']) => {
  switch (type) {
    case 'donation':
      return <Heart className="h-4 w-4 text-red-500" />
    case 'campaign_update':
      return <TrendingUp className="h-4 w-4 text-blue-500" />
    case 'new_donor':
      return <Users className="h-4 w-4 text-green-500" />
    case 'milestone':
      return <Building2 className="h-4 w-4 text-purple-500" />
    default:
      return <Clock className="h-4 w-4 text-gray-500" />
  }
}

const getActivityColor = (type: Activity['type']) => {
  switch (type) {
    case 'donation':
      return 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
    case 'campaign_update':
      return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
    case 'new_donor':
      return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400'
    case 'milestone':
      return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
    default:
      return 'bg-gray-50 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
  }
}

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader className="border-b border-border/20 bg-muted/20">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 p-2.5">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/30 transition-all duration-200 hover:shadow-md group"
              >
                <div className="flex-shrink-0">
                  <Avatar className="h-10 w-10 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-200">
                    <AvatarImage src={activity.userAvatar} alt={activity.user} />
                    <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/10 text-primary font-semibold">
                      {activity.user.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge 
                      variant="secondary" 
                      className={cn('text-xs font-medium px-3 py-1 rounded-full', getActivityColor(activity.type))}
                    >
                      {getActivityIcon(activity.type)}
                      <span className="ml-2 capitalize">
                        {activity.type.replace('_', ' ')}
                      </span>
                    </Badge>
                    {activity.amount && (
                      <span className="text-sm font-bold text-success bg-success/10 px-2 py-1 rounded-lg">
                        ${activity.amount.toLocaleString()}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-base font-semibold text-foreground mb-2">
                    {activity.title}
                  </p>
                  
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    {activity.description}
                  </p>
                  
                  <div className="flex items-center justify-between bg-muted/20 p-3 rounded-lg">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-medium">by {activity.user}</span>
                      {activity.organization && (
                        <>
                          <span className="text-muted-foreground/50">•</span>
                          <span className="font-medium">{activity.organization}</span>
                        </>
                      )}
                    </div>
                    <span className="text-xs font-medium text-muted-foreground bg-background/80 px-2 py-1 rounded-md">
                      {activity.timestamp}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
