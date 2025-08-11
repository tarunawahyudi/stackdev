'use client';

import { useState, useEffect } from 'react';
import { Key, Plus, Copy, Trash2, Eye, EyeOff, Check, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '@/stores/useStore';
import { getUserAccessKeys, generateAccessKey, deleteAccessKey, type AccessKey } from '@/lib/auth';

const keySchema = z.object({
  name: z.string().min(1, 'Key name is required').max(50, 'Key name must be less than 50 characters'),
});

type KeyForm = z.infer<typeof keySchema>;

export default function AccessKeysPage() {
  const { user } = useAuthStore();
  const [keys, setKeys] = useState<AccessKey[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());
  const [copiedKeys, setCopiedKeys] = useState<Set<string>>(new Set());

  const form = useForm<KeyForm>({
    resolver: zodResolver(keySchema),
    defaultValues: {
      name: '',
    },
  });

  useEffect(() => {
    if (user) {
      const userKeys = getUserAccessKeys(user.id);
      setKeys(userKeys);
    }
  }, [user]);

  const handleCreateKey = async (values: KeyForm) => {
    if (!user) return;

    try {
      const newKey = generateAccessKey(user.id, values.name);
      setKeys(prev => [...prev, newKey]);
      setIsCreateDialogOpen(false);
      form.reset();
    } catch (error) {
      console.error('Failed to create key:', error);
    }
  };

  const handleDeleteKey = async (keyId: string) => {
    if (!user) return;

    const success = deleteAccessKey(user.id, keyId);
    if (success) {
      setKeys(prev => prev.filter(key => key.id !== keyId));
      setVisibleKeys(prev => {
        const updated = new Set(prev);
        updated.delete(keyId);
        return updated;
      });
    }
  };

  const handleCopyKey = async (keyValue: string, keyId: string) => {
    try {
      await navigator.clipboard.writeText(keyValue);
      setCopiedKeys(prev => new Set(prev).add(keyId));
      setTimeout(() => {
        setCopiedKeys(prev => {
          const updated = new Set(prev);
          updated.delete(keyId);
          return updated;
        });
      }, 2000);
    } catch (error) {
      console.error('Failed to copy key:', error);
    }
  };

  const toggleKeyVisibility = (keyId: string) => {
    setVisibleKeys(prev => {
      const updated = new Set(prev);
      if (updated.has(keyId)) {
        updated.delete(keyId);
      } else {
        updated.add(keyId);
      }
      return updated;
    });
  };

  const formatKey = (key: string, keyId: string) => {
    const isVisible = visibleKeys.has(keyId);
    if (isVisible) {
      return key;
    }
    return key.substring(0, 8) + '••••••••••••••••••••••••';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Access Keys
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your API keys for secure access to our services.
          </p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create New Key
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Access Key</DialogTitle>
              <DialogDescription>
                Generate a new API key for your applications. Give it a descriptive name to help you remember what it's used for.
              </DialogDescription>
            </DialogHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleCreateKey)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Key Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Production API Key"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex justify-end space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsCreateDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create Key
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          Keep your API keys secure and never share them publicly. If you suspect a key has been compromised, delete it immediately and create a new one.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4">
        {keys.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Key className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No API keys yet
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-center mb-6">
                Create your first API key to start accessing our services.
              </p>
              <Button onClick={() => setIsCreateDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Key
              </Button>
            </CardContent>
          </Card>
        ) : (
          keys.map((key) => (
            <Card key={key.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Key className="h-5 w-5" />
                      <span>{key.name}</span>
                    </CardTitle>
                    <CardDescription>
                      Created {new Date(key.createdAt).toLocaleDateString()}
                      {key.lastUsed && (
                        <> • Last used {new Date(key.lastUsed).toLocaleDateString()}</>
                      )}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      key.isActive 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                        : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {key.isActive ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      API Key
                    </label>
                    <div className="flex items-center space-x-2 mt-1">
                      <code className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded border font-mono text-sm">
                        {formatKey(key.key, key.id)}
                      </code>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleKeyVisibility(key.id)}
                      >
                        {visibleKeys.has(key.id) ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCopyKey(key.key, key.id)}
                      >
                        {copiedKeys.has(key.id) ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteKey(key.id)}
                        className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}