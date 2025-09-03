import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DataTable } from '@/components/ui/data-table'
import { campaignsColumns } from './campaigns-columns'
import { campaignsData } from '@/data/campaigns'
import { Target } from 'lucide-react'

export function CampaignTable() {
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
              <Target className="h-5 w-5 text-primary" />
            </div>
            Active Campaigns
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <DataTable
            columns={campaignsColumns}
            data={campaignsData}
            searchKey="title"
            searchPlaceholder="Search campaigns..."
            pageSize={5}
            showColumnVisibility={true}
            showPagination={true}
            showSearch={true}
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}
