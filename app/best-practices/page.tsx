import { Shield, Code, Zap, Users, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CodeBlock } from '@/components/content/CodeBlock';

const practices = [
  {
    title: 'Code Quality Standards',
    description: 'Maintain high-quality, readable, and maintainable code',
    icon: Code,
    href: '/best-practices/code-quality',
  },
  {
    title: 'Security Guidelines',
    description: 'Essential security practices for building secure applications',
    icon: Shield,
    href: '/best-practices/security',
  },
  {
    title: 'Performance Optimization',
    description: 'Best practices for building fast and efficient applications',
    icon: Zap,
    href: '/best-practices/performance',
  },
  {
    title: 'Team Collaboration',
    description: 'Guidelines for effective team development and code reviews',
    icon: Users,
    href: '/best-practices/collaboration',
  },
];

export default function BestPracticesPage() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Best Practices
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Industry-tested guidelines and recommendations for building robust, secure, and maintainable applications
          </p>
        </div>

        {/* Quick Guidelines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Do:</strong> Always validate user input, use environment variables for secrets, 
              and implement proper error handling in your applications.
            </AlertDescription>
          </Alert>

          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Don't:</strong> Hardcode API keys, ignore error responses, 
              or skip input validation in production applications.
            </AlertDescription>
          </Alert>
        </div>

        {/* Main Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {practices.map((practice) => {
            const Icon = practice.icon;
            return (
              <Card
                key={practice.title}
                className="group hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-200 dark:hover:border-blue-800"
              >
                <CardHeader>
                  <Icon className="h-10 w-10 text-blue-600 dark:text-blue-400 mb-4" />
                  <CardTitle className="text-xl group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {practice.title}
                  </CardTitle>
                  <CardDescription>
                    {practice.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        {/* Key Principles */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Core Development Principles
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Security First</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  Always use HTTPS for API communications
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  Store API keys and secrets in environment variables
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  Implement proper authentication and authorization
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  Validate and sanitize all user inputs
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Code Quality</h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  Write self-documenting code with clear naming
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  Follow consistent formatting and style guidelines
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  Implement comprehensive error handling
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  Add meaningful comments for complex logic
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Example: Secure API Client
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">✅ Good Practice</h3>
              <CodeBlock language="javascript" title="api-client.js">
{`class APIClient {
  constructor() {
    this.apiKey = process.env.DEVDOCS_API_KEY;
    this.baseURL = 'https://api.devdocs.com';
    
    if (!this.apiKey) {
      throw new Error('API key is required');
    }
  }

  async makeRequest(endpoint, options = {}) {
    const url = \`\${this.baseURL}\${endpoint}\`;
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Authorization': \`Bearer \${this.apiKey}\`,
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new APIError(
          \`API request failed: \${response.status}\`,
          response.status
        );
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }
}

class APIError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'APIError';
    this.statusCode = statusCode;
  }
}`}
              </CodeBlock>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3 text-red-600 dark:text-red-400">❌ Poor Practice</h3>
              <CodeBlock language="javascript" title="bad-example.js">
{`// Don't do this!
const API_KEY = 'dk_live_1234567890abcdef'; // Hardcoded secret
const baseURL = 'http://api.devdocs.com'; // Insecure HTTP

function getData(endpoint) {
  // No error handling
  fetch(baseURL + endpoint, {
    headers: {
      'Authorization': API_KEY, // Wrong format
    }
  })
  .then(r => r.json()) // No status check
  .then(console.log); // Basic logging
}`}
              </CodeBlock>
            </div>
          </div>
        </div>

        {/* Performance Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Zap className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mr-2" />
              Performance Best Practices
            </CardTitle>
            <CardDescription>
              Key strategies for optimizing your application performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">API Optimization</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Implement request caching where appropriate</li>
                  <li>• Use compression for large payloads</li>
                  <li>• Implement retry logic with exponential backoff</li>
                  <li>• Monitor and respect rate limits</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Frontend Performance</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Minimize bundle sizes and use code splitting</li>
                  <li>• Implement lazy loading for heavy components</li>
                  <li>• Optimize images and use modern formats</li>
                  <li>• Use CDN for static assets</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}