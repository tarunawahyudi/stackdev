import { MessageCircle, Github, Twitter, Users, Heart, Star, Calendar, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function CommunityPage() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Developer Community
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Join thousands of developers building amazing applications together.
            Share knowledge, get help, and collaborate with our vibrant community.
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              15,000+
            </div>
            <p className="text-gray-600 dark:text-gray-400">Developers</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              2,500+
            </div>
            <p className="text-gray-600 dark:text-gray-400">Projects Built</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              500+
            </div>
            <p className="text-gray-600 dark:text-gray-400">Contributors</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
              24/7
            </div>
            <p className="text-gray-600 dark:text-gray-400">Community Support</p>
          </div>
        </div>

        {/* Community Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <MessageCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <CardTitle>Discord Community</CardTitle>
                  <Badge variant="secondary">Most Active</Badge>
                </div>
              </div>
              <CardDescription>
                Join our Discord server for real-time discussions, Q&A, and community events.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">12K+ members</span>
                <span className="text-sm text-green-600 dark:text-green-400">Online now: 1.2K</span>
              </div>
              <Button className="w-full">
                <ExternalLink className="mr-2 h-4 w-4" />
                Join Discord
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gray-900 dark:bg-gray-100 rounded-lg">
                  <Github className="h-6 w-6 text-white dark:text-gray-900" />
                </div>
                <div>
                  <CardTitle>GitHub</CardTitle>
                  <Badge variant="outline">Open Source</Badge>
                </div>
              </div>
              <CardDescription>
                Contribute to our open-source projects, report issues, and share your code.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">500+ repositories</span>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span className="text-sm">8.5K stars</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <ExternalLink className="mr-2 h-4 w-4" />
                View on GitHub
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-500 rounded-lg">
                  <Twitter className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle>Twitter</CardTitle>
                  <Badge variant="outline">Updates</Badge>
                </div>
              </div>
              <CardDescription>
                Follow us for the latest updates, tips, and community highlights.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600 dark:text-gray-400">25K+ followers</span>
                <span className="text-sm text-blue-600 dark:text-blue-400">Daily updates</span>
              </div>
              <Button variant="outline" className="w-full">
                <ExternalLink className="mr-2 h-4 w-4" />
                Follow @devdocs
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Community Guidelines */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Heart className="h-6 w-6 text-red-500 mr-2" />
              Community Guidelines
            </CardTitle>
            <CardDescription>
              Help us maintain a welcoming and inclusive environment for everyone
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-green-600 dark:text-green-400 mb-3">✅ Do</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Be respectful and inclusive in all interactions</li>
                  <li>• Help others and share your knowledge</li>
                  <li>• Search before asking questions</li>
                  <li>• Provide detailed information when asking for help</li>
                  <li>• Use appropriate channels for different topics</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-red-600 dark:text-red-400 mb-3">❌ Don't</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Spam or self-promote excessively</li>
                  <li>• Share sensitive information like API keys</li>
                  <li>• Engage in harassment or toxic behavior</li>
                  <li>• Post off-topic content</li>
                  <li>• DM community members without permission</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Community Events */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Upcoming Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    Virtual Meetup
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="h-4 w-4 mr-1" />
                    Jan 25, 2024
                  </div>
                </div>
                <CardTitle>Building Scalable APIs</CardTitle>
                <CardDescription>
                  Join our monthly virtual meetup to discuss API design patterns and best practices.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">7:00 PM EST</span>
                  <Button size="sm">Register</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                    Workshop
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="h-4 w-4 mr-1" />
                    Feb 8, 2024
                  </div>
                </div>
                <CardTitle>Real-time Applications with WebSockets</CardTitle>
                <CardDescription>
                  Hands-on workshop covering WebSocket implementation and real-time features.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">2:00 PM EST</span>
                  <Button size="sm" variant="outline">Coming Soon</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Community Contributions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-2" />
              Featured Community Projects
            </CardTitle>
            <CardDescription>
              Amazing projects built by our community members
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">StackDev CLI</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Command-line tool for managing API keys and documentation
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">by @johndoe</span>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 text-yellow-500 mr-1" />
                    <span className="text-xs">245</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">React StackDev Hook</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  React hook for easy API integration and state management
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">by @janesmit</span>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 text-yellow-500 mr-1" />
                    <span className="text-xs">189</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">API Monitor Dashboard</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Beautiful dashboard for monitoring API performance and usage
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">by @alexchen</span>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 text-yellow-500 mr-1" />
                    <span className="text-xs">156</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
