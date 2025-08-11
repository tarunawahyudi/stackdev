import Link from 'next/link';
import { BookOpen, ArrowRight, Clock, User } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const guides = [
  {
    title: 'Getting Started',
    description: 'Set up your development environment and make your first API call.',
    readTime: '5 min read',
    difficulty: 'Beginner',
    href: '/guides/getting-started',
    tags: ['setup', 'authentication', 'first-steps'],
  },
  {
    title: 'API Authentication',
    description: 'Learn how to securely authenticate your API requests using access keys.',
    readTime: '8 min read',
    difficulty: 'Beginner',
    href: '/guides/authentication',
    tags: ['security', 'api-keys', 'authentication'],
  },
  {
    title: 'Error Handling',
    description: 'Best practices for handling errors and implementing retry logic.',
    readTime: '12 min read',
    difficulty: 'Intermediate',
    href: '/guides/error-handling',
    tags: ['errors', 'retry', 'resilience'],
  },
  {
    title: 'Rate Limiting',
    description: 'Understand API rate limits and how to handle them in your applications.',
    readTime: '10 min read',
    difficulty: 'Intermediate',
    href: '/guides/rate-limiting',
    tags: ['limits', 'throttling', 'optimization'],
  },
  {
    title: 'Webhooks',
    description: 'Set up and handle webhook events for real-time notifications.',
    readTime: '15 min read',
    difficulty: 'Advanced',
    href: '/guides/webhooks',
    tags: ['webhooks', 'events', 'real-time'],
  },
  {
    title: 'SDK Integration',
    description: 'Use our official SDKs to integrate with your favorite programming language.',
    readTime: '10 min read',
    difficulty: 'Beginner',
    href: '/guides/sdk-integration',
    tags: ['sdk', 'integration', 'libraries'],
  },
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'Beginner':
      return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
    case 'Intermediate':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
    case 'Advanced':
      return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
  }
};

export default function GuidesPage() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Developer Guides
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Step-by-step guides to help you integrate our platform and build amazing applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <Card
              key={guide.title}
              className="group hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-200 dark:hover:border-blue-800"
            >
              <Link href={guide.href}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <Badge className={getDifficultyColor(guide.difficulty)}>
                      {guide.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {guide.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {guide.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {guide.readTime}
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      Guide
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {guide.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                    Read guide
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        {/* Getting Started Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              New to our platform?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Start with our getting started guide to set up your development environment 
              and make your first API call in minutes.
            </p>
            <Link
              href="/guides/getting-started"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}