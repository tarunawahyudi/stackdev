export interface SearchableContent {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
  tags: string[];
}

// Mock searchable content
export const searchableContent: SearchableContent[] = [
  {
    id: '1',
    title: 'Getting Started Guide',
    description: 'Learn how to set up and configure your development environment.',
    category: 'Guides',
    url: '/guides/getting-started',
    tags: ['setup', 'installation', 'configuration'],
  },
  {
    id: '2',
    title: 'API Authentication',
    description: 'Understand how to authenticate your API requests securely.',
    category: 'Guides',
    url: '/guides/authentication',
    tags: ['api', 'security', 'auth', 'keys'],
  },
  {
    id: '3',
    title: 'Building Your First App',
    description: 'Step-by-step tutorial to create your first application.',
    category: 'Tutorials',
    url: '/tutorials/first-app',
    tags: ['tutorial', 'beginner', 'app', 'development'],
  },
  {
    id: '4',
    title: 'Advanced Data Processing',
    description: 'Learn advanced techniques for processing large datasets.',
    category: 'Tutorials',
    url: '/tutorials/data-processing',
    tags: ['advanced', 'data', 'processing', 'optimization'],
  },
  {
    id: '5',
    title: 'Core Platform Features',
    description: 'Explore the main features and capabilities of our platform.',
    category: 'Products',
    url: '/products/platform',
    tags: ['platform', 'features', 'overview'],
  },
  {
    id: '6',
    title: 'Developer Tools',
    description: 'Comprehensive toolkit for developers including CLI, SDKs, and more.',
    category: 'Products',
    url: '/products/tools',
    tags: ['tools', 'cli', 'sdk', 'development'],
  },
  {
    id: '7',
    title: 'Code Quality Standards',
    description: 'Best practices for maintaining high-quality, maintainable code.',
    category: 'Best Practices',
    url: '/best-practices/code-quality',
    tags: ['code', 'quality', 'standards', 'maintainability'],
  },
  {
    id: '8',
    title: 'Security Guidelines',
    description: 'Essential security practices for building secure applications.',
    category: 'Best Practices',
    url: '/best-practices/security',
    tags: ['security', 'guidelines', 'best practices'],
  },
  {
    id: '9',
    title: 'Developer Community',
    description: 'Join our vibrant community of developers and contributors.',
    category: 'Community',
    url: '/community',
    tags: ['community', 'forum', 'discord', 'collaboration'],
  },
];

export function searchContent(query: string): SearchableContent[] {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const normalizedQuery = query.toLowerCase().trim();
  
  return searchableContent.filter(item => {
    const searchText = `${item.title} ${item.description} ${item.category} ${item.tags.join(' ')}`.toLowerCase();
    return searchText.includes(normalizedQuery);
  }).sort((a, b) => {
    // Prioritize title matches
    const aTitle = a.title.toLowerCase().includes(normalizedQuery);
    const bTitle = b.title.toLowerCase().includes(normalizedQuery);
    
    if (aTitle && !bTitle) return -1;
    if (!aTitle && bTitle) return 1;
    
    return 0;
  });
}