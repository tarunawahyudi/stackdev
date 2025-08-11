import { BarChart3, TrendingUp, Activity, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function UsagePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Usage & Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor your API usage, performance metrics, and billing information.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,345</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.9%</div>
            <p className="text-xs text-muted-foreground">
              +0.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">120ms</div>
            <p className="text-xs text-muted-foreground">
              -5ms from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Billing Status</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$24.99</div>
            <p className="text-xs text-muted-foreground">
              Current month usage
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>API Usage Trends</CardTitle>
            <CardDescription>
              Your API usage over the last 30 days
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded">
              <p className="text-gray-500 dark:text-gray-400">Chart placeholder</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Response Time Distribution</CardTitle>
            <CardDescription>
              Performance metrics for the last 7 days
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded">
              <p className="text-gray-500 dark:text-gray-400">Chart placeholder</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Usage Details</CardTitle>
          <CardDescription>
            Detailed breakdown of your API usage by endpoint
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">GET /api/users</p>
                <p className="text-sm text-gray-500">User management endpoint</p>
              </div>
              <div className="text-right">
                <p className="font-medium">5,432 requests</p>
                <p className="text-sm text-gray-500">99.9% success rate</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">POST /api/data</p>
                <p className="text-sm text-gray-500">Data processing endpoint</p>
              </div>
              <div className="text-right">
                <p className="font-medium">3,210 requests</p>
                <p className="text-sm text-gray-500">99.7% success rate</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 border rounded">
              <div>
                <p className="font-medium">GET /api/analytics</p>
                <p className="text-sm text-gray-500">Analytics data endpoint</p>
              </div>
              <div className="text-right">
                <p className="font-medium">2,856 requests</p>
                <p className="text-sm text-gray-500">100% success rate</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}