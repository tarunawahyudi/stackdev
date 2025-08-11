# StackDev - Modern Developer Documentation Platform

A comprehensive developer documentation and knowledge management website with user dashboard, built with Next.js 13+ App Router, TypeScript, and Tailwind CSS.

## Features

### Public Documentation Site
- **Products**: Information about platform features, tech stack, and available tools
- **Guides**: Step-by-step usage guides and setup instructions for new users
- **Tutorials**: Practical examples and feature implementation walkthroughs
- **Best Practices**: Recommended standards and usage patterns
- **Community**: Forums, chat groups, and community channels information

### User Dashboard (Authentication Required)
- **Access Keys**: View, create, and manage API keys with security features
- **Profile Settings**: User profile management and preferences
- **Usage & Analytics**: API usage statistics and activity monitoring
- **Support**: Contact channels and help resources

### Core Features
- **Spotlight Search**: macOS Spotlight-style instant search across all documentation
- **Dark Mode**: Smooth theme toggle with system preference detection
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop
- **Markdown Support**: Rich content with syntax-highlighted code blocks
- **Authentication**: Secure login system for dashboard access
- **SEO Optimized**: Proper metadata and search engine optimization

## Technology Stack

### Frontend
- **Next.js 13+** with App Router and React Server Components
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Shadcn/ui** for UI components
- **Lucide React** for icons

### State Management & Utilities
- **Zustand** for client-side state management
- **React Hook Form** with Zod validation
- **Prism React Renderer** for syntax highlighting
- **Next Themes** for dark mode support

### Authentication & Security
- **JWT** for token-based authentication
- **bcrypt** for password hashing
- **Secure cookie handling**

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd stackdev-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   JWT_SECRET=your-super-secret-jwt-key-here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Demo Authentication
Use these credentials to test the dashboard:
- **Email**: demo@example.com
- **Password**: password123

### Search Feature
- Press `Cmd/Ctrl + K` to open spotlight search
- Search across all documentation content instantly
- Navigate directly to any page from search results

### API Key Management
1. Sign in to access the dashboard
2. Navigate to "Access Keys" section
3. Create new API keys with descriptive names
4. Copy keys securely (they're masked by default)
5. Delete compromised keys immediately

## Project Structure

```
├── app/                          # Next.js 13 App Router pages
│   ├── (auth)/                   # Authentication routes
│   ├── dashboard/                # Protected dashboard pages
│   ├── products/                 # Product documentation
│   ├── guides/                   # User guides
│   ├── tutorials/                # Tutorial content
│   ├── best-practices/           # Best practices guides
│   ├── community/                # Community information
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Homepage
├── components/                   # React components
│   ├── ui/                      # Shadcn/ui components
│   ├── layout/                  # Layout components
│   ├── search/                  # Search functionality
│   └── content/                 # Content components
├── lib/                         # Utility functions
│   ├── auth.ts                  # Authentication logic
│   ├── search.ts                # Search functionality
│   └── utils.ts                 # General utilities
├── stores/                      # Zustand stores
│   └── useStore.ts              # Global state management
└── styles/                      # Global styles
    └── globals.css              # Tailwind CSS imports
```

## Key Components

### Authentication System
- JWT-based authentication with secure token storage
- Password hashing with bcrypt
- Protected routes with middleware
- Demo user for testing purposes

### Search Implementation
- Real-time search across all documentation
- Keyboard shortcuts (Cmd/Ctrl + K)
- Category-based filtering
- Fuzzy matching for better results

### Dashboard Features
- Overview with key metrics and activity
- API key management with security features
- Profile settings and preferences
- Usage analytics and monitoring
- Support channels and help resources

## Development

### Adding New Content
1. Create new pages in the appropriate `app/` directory
2. Update search content in `lib/search.ts`
3. Add navigation links where appropriate
4. Ensure proper SEO metadata

### Extending Authentication
1. Modify user schema in `lib/auth.ts`
2. Update authentication forms as needed
3. Add new protected routes to dashboard

### Customizing Theme
1. Update Tailwind config for colors and spacing
2. Modify CSS variables in `globals.css`
3. Update component themes in `components/ui/`

## Security Considerations

- API keys are hashed and secured
- Environment variables for secrets
- HTTPS enforcement in production
- Input validation and sanitization
- JWT token expiration and rotation

## Performance Optimizations

- Server-side rendering with Next.js
- Code splitting and lazy loading
- Optimized images and assets
- Efficient search indexing
- Responsive design patterns

## Deployment

### Building for Production
```bash
npm run build
npm start
```

### Environment Variables
Ensure these are set in production:
```env
JWT_SECRET=<secure-random-string>
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

- Documentation: Browse the guides and tutorials
- Community: Join our Discord server
- Issues: Report bugs on GitHub
- Support: Contact us through the dashboard

---

Built with ❤️ by the Stacklab team
