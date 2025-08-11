import { CodeBlock } from '@/components/content/CodeBlock';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function GettingStartedPage() {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
              Beginner
            </Badge>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
              <Clock className="h-4 w-4 mr-1" />
              5 min read
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Getting Started
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Set up your development environment and make your first API call in just a few minutes.
          </p>
        </div>

        {/* Prerequisites */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Prerequisites</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                A StackDev account (sign up is free)
              </li>
              <li className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                Basic knowledge of HTTP requests
              </li>
              <li className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                Your favorite code editor or terminal
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Step 1 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Step 1: Create Your Account
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            If you haven't already, create a free StackDev account to get access to our APIs and dashboard.
          </p>
          <Alert>
            <AlertDescription>
              Once you have an account, you can access your personal dashboard to manage API keys and monitor usage.
              <Link href="/login" className="ml-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                Sign in here →
              </Link>
            </AlertDescription>
          </Alert>
        </div>

        {/* Step 2 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Step 2: Get Your API Key
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Navigate to your dashboard and create a new API key. This key will authenticate your requests to our API.
          </p>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">
              🔑 API Key Best Practices
            </h3>
            <ul className="text-blue-800 dark:text-blue-300 text-sm space-y-1">
              <li>• Never commit API keys to version control</li>
              <li>• Use environment variables to store keys</li>
              <li>• Rotate keys regularly for better security</li>
              <li>• Use different keys for development and production</li>
            </ul>
          </div>
        </div>

        {/* Step 3 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Step 3: Make Your First Request
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Let's make a simple API call to verify everything is working correctly.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Using cURL</h3>
              <CodeBlock language="bash" title="Terminal">
{`curl -X GET https://api.devdocs.com/v1/health \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
              </CodeBlock>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Using JavaScript (fetch)</h3>
              <CodeBlock language="javascript" title="main.js">
{`const API_KEY = process.env.DEVDOCS_API_KEY;

async function checkHealth() {
  try {
    const response = await fetch('https://api.devdocs.com/v1/health', {
      method: 'GET',
      headers: {
        'Authorization': \`Bearer \${API_KEY}\`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    console.log('API Response:', data);
  } catch (error) {
    console.error('Error:', error);
  }
}

checkHealth();`}
              </CodeBlock>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Using Python (requests)</h3>
              <CodeBlock language="python" title="main.py">
{`import os
import requests

API_KEY = os.getenv('DEVDOCS_API_KEY')

def check_health():
    url = 'https://api.devdocs.com/v1/health'
    headers = {
        'Authorization': f'Bearer {API_KEY}',
        'Content-Type': 'application/json'
    }

    try:
        response = requests.get(url, headers=headers)
        response.raise_for_status()

        data = response.json()
        print('API Response:', data)
    except requests.exceptions.RequestException as e:
        print('Error:', e)

if __name__ == '__main__':
    check_health()`}
              </CodeBlock>
            </div>
          </div>
        </div>

        {/* Expected Response */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Expected Response
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            If everything is configured correctly, you should receive a response like this:
          </p>
          <CodeBlock language="json" title="Response">
{`{
  "status": "ok",
  "message": "API is healthy",
  "timestamp": "2024-01-15T10:30:00Z",
  "version": "1.0.0"
}`}
          </CodeBlock>
        </div>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
            <CardDescription>
              Now that you've made your first API call, here's what to explore next:
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                href="/guides/authentication"
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <h3 className="font-semibold mb-2 flex items-center">
                  API Authentication
                  <ArrowRight className="h-4 w-4 ml-2" />
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Learn about different authentication methods and security best practices.
                </p>
              </Link>

              <Link
                href="/tutorials/first-app"
                className="p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <h3 className="font-semibold mb-2 flex items-center">
                  Build Your First App
                  <ArrowRight className="h-4 w-4 ml-2" />
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Follow a step-by-step tutorial to create a complete application.
                </p>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
