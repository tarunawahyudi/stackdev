import Link from 'next/link';
import { Code, ArrowRight, Clock, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const tutorials = [
  {
    title: 'Building Your First App',
    description: 'Create a complete application from scratch using our platform APIs.',
    readTime: '30 min',
    difficulty: 'Beginner',
    href: '/tutorials/first-app',
    featured: true,
    tags: ['react', 'api', 'authentication'],
  },
  {
    title: 'Advanced Data Processing',
    description: 'Learn to process large datasets efficiently with our data APIs.',
    readTime: '45 min',
    difficulty: 'Advanced',
    href: '/tutorials/data-processing',
    featured: false,
    tags: ['data', 'performance', 'optimization'],
  },
  {
    title: 'Real-time Chat Application',
    description: 'Build a real-time chat app using WebSockets and our messaging APIs.',
    readTime: '60 min',
    difficulty: 'Intermediate',
    href: '/tutorials/realtime-chat',
    featured: true,
    tags: ['websockets', 'real-time', 'chat'],
  },
  {
    title: 'E-commerce Integration',
    description: 'Integrate payment processing and inventory management APIs.',
    readTime: '40 min',
    difficulty: 'Intermediate',
    href: '/tutorials/ecommerce',
    featured: false,
    tags: ['payments', 'inventory', 'ecommerce'],
  },
  {
    title: 'Mobile App Backend',
    description: 'Create a scalable backend for mobile applications.',
    readTime: '35 min',
    difficulty: 'Intermediate',
    href: '/tutorials/mobile-backend',
    featured: false,
    tags: ['mobile', 'backend', 'scalability'],
  },
  {
    title: 'Analytics Dashboard',
    description: 'Build a comprehensive analytics dashboard with charts and metrics.',
    readTime: '50 min',
    difficulty: 'Advanced',
    href: '/tutorials/analytics-dashboard',
    featured: true,
    tags: ['analytics', 'dashboard', 'charts'],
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

export default function TutorialsPage() {
  const featuredTutorials = tutorials.filter(tutorial => tutorial.featured);
  const otherTutorials = tutorials.filter(tutorial => !tutorial.featured);

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Developer Tutorials
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Step-by-step tutorials to help you build real applications and implement advanced features
          </p>
        </div>

        {/* Featured Tutorials */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <Star className="h-5 w-5 text-yellow-500 mr-2" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Featured Tutorials
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredTutorials.map((tutorial) => (
              <Card
                key={tutorial.title}
                className="group hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-200 dark:hover:border-blue-800"
              >
                <Link href={tutorial.href}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        <Code className="h-6 w-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <Star className="h-4 w-4 text-yellow-500" />
                      </div>
                      <Badge className={getDifficultyColor(tutorial.difficulty)}>
                        {tutorial.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-xl">
                      {tutorial.title}
                    </CardTitle>
                    <CardDescription>
                      {tutorial.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {tutorial.readTime}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {tutorial.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                      Start tutorial
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        {/* All Tutorials */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            All Tutorials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherTutorials.map((tutorial) => (
              <Card
                key={tutorial.title}
                className="group hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-200 dark:hover:border-blue-800"
              >
                <Link href={tutorial.href}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <Code className="h-6 w-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                      <Badge className={getDifficultyColor(tutorial.difficulty)}>
                        {tutorial.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {tutorial.title}
                    </CardTitle>
                    <CardDescription>
                      {tutorial.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {tutorial.readTime}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {tutorial.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                      Start tutorial
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        {/* Learning Path */}
        <div className="mt-16 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Recommended Learning Path
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              New to our platform? Follow this learning path to build your skills progressively.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/tutorials/first-app"
                className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                1. First App
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <div className="text-gray-400 text-2xl">→</div>
              <Link
                href="/tutorials/realtime-chat"
                className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                2. Real-time Features
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <div className="text-gray-400 text-2xl">→</div>
              <Link
                href="/tutorials/data-processing"
                className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                3. Advanced Topics
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}