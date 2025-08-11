import { MessageCircle, Mail, Phone, Book, HelpCircle, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function SupportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Support & Help
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Get help with your account, API integration, or technical questions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5" />
              <span>Live Chat</span>
            </CardTitle>
            <CardDescription>
              Chat with our support team in real-time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Available Monday-Friday, 9 AM - 6 PM EST
            </p>
            <Button>
              Start Chat
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>Email Support</span>
            </CardTitle>
            <CardDescription>
              Send us a detailed message about your issue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Response within 24 hours
            </p>
            <Button variant="outline">
              Send Email
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Common Questions</CardTitle>
          <CardDescription>
            Quick answers to frequently asked questions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <h4 className="font-medium mb-2 flex items-center">
                <HelpCircle className="h-4 w-4 mr-2" />
                How do I get started with the API?
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Check out our getting started guide to learn how to authenticate and make your first API call.
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <h4 className="font-medium mb-2 flex items-center">
                <HelpCircle className="h-4 w-4 mr-2" />
                What should I do if my API key is compromised?
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Immediately delete the compromised key from your Access Keys page and create a new one.
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <h4 className="font-medium mb-2 flex items-center">
                <HelpCircle className="h-4 w-4 mr-2" />
                How can I monitor my API usage?
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Visit the Usage & Analytics page to see detailed statistics about your API calls and performance metrics.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-base">
              <Book className="h-5 w-5" />
              <span>Documentation</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Comprehensive guides and API reference
            </p>
            <Button variant="outline" size="sm" className="w-full">
              <ExternalLink className="h-4 w-4 mr-2" />
              View Docs
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-base">
              <MessageCircle className="h-5 w-5" />
              <span>Community</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Join our developer community
            </p>
            <Button variant="outline" size="sm" className="w-full">
              <ExternalLink className="h-4 w-4 mr-2" />
              Join Discord
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-base">
              <Phone className="h-5 w-5" />
              <span>Status Page</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Check system status and uptime
            </p>
            <Button variant="outline" size="sm" className="w-full">
              <ExternalLink className="h-4 w-4 mr-2" />
              View Status
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}