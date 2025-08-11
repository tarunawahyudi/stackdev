import { Zap, Code, Database, Cloud, Shield, Cpu, Globe, Layers } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Products
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Powerful tools and services designed to accelerate your development workflow
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Core Platform */}
          <Card className="border-2 hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Zap className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                <Badge variant="secondary">Popular</Badge>
              </div>
              <CardTitle className="text-2xl">Core Platform</CardTitle>
              <CardDescription>
                Our flagship development platform with comprehensive APIs and services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center">
                  <Code className="h-4 w-4 text-green-600 mr-2" />
                  RESTful APIs with OpenAPI documentation
                </li>
                <li className="flex items-center">
                  <Database className="h-4 w-4 text-green-600 mr-2" />
                  Real-time data processing and analytics
                </li>
                <li className="flex items-center">
                  <Shield className="h-4 w-4 text-green-600 mr-2" />
                  Enterprise-grade security and compliance
                </li>
                <li className="flex items-center">
                  <Cloud className="h-4 w-4 text-green-600 mr-2" />
                  Global CDN and edge computing
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Developer Tools */}
          <Card className="border-2 hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Code className="h-10 w-10 text-purple-600 dark:text-purple-400" />
                <Badge variant="outline">New</Badge>
              </div>
              <CardTitle className="text-2xl">Developer Tools</CardTitle>
              <CardDescription>
                Command-line tools, SDKs, and integrations for seamless development
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center">
                  <Cpu className="h-4 w-4 text-green-600 mr-2" />
                  CLI tools for project scaffolding
                </li>
                <li className="flex items-center">
                  <Layers className="h-4 w-4 text-green-600 mr-2" />
                  Multi-language SDKs (Node.js, Python, Go)
                </li>
                <li className="flex items-center">
                  <Globe className="h-4 w-4 text-green-600 mr-2" />
                  IDE extensions and plugins
                </li>
                <li className="flex items-center">
                  <Database className="h-4 w-4 text-green-600 mr-2" />
                  Local development environment
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Feature Comparison */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Platform Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 dark:bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold mb-2">Lightning Fast</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Sub-100ms response times with global edge locations
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold mb-2">Enterprise Security</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                SOC 2 Type II certified with end-to-end encryption
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 dark:bg-purple-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Database className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold mb-2">Scalable Infrastructure</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Auto-scaling to handle millions of requests per second
              </p>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Technology Stack</CardTitle>
            <CardDescription>
              Built on modern, proven technologies for reliability and performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Backend</h4>
                <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <p>Node.js</p>
                  <p>TypeScript</p>
                  <p>Express.js</p>
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Database</h4>
                <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <p>PostgreSQL</p>
                  <p>Redis</p>
                  <p>ClickHouse</p>
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Infrastructure</h4>
                <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <p>AWS</p>
                  <p>Kubernetes</p>
                  <p>Docker</p>
                </div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Monitoring</h4>
                <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <p>Prometheus</p>
                  <p>Grafana</p>
                  <p>Jaeger</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}