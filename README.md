# Open Source Contributor Dashboard

A modern, responsive frontend application for tracking open source contributions, discovering issues, and gamifying your OSS journey.

## Features

- 🎯 **Dashboard**: Personalized overview with stats, streaks, and recent activity
- 🔍 **Issues Explorer**: Discover and filter "good first issues" with pagination
- 👤 **Profile Management**: Update skills, interests, and learning goals
- 🏆 **Badges & Gamification**: Earn achievements and compete on leaderboards
- 🎓 **Learning Goals**: Set and track contribution objectives
- 📊 **Contribution Timeline**: Visualize your OSS journey with heatmaps
- 🌓 **Dark/Light Mode**: Seamless theme switching
- 📱 **Responsive Design**: Optimized for desktop, tablet, and mobile

## Tech Stack

- **React 18** with TypeScript
- **Vite** for blazing-fast builds
- **Tailwind CSS** for styling
- **React Query** for data fetching
- **React Router** for navigation
- **Shadcn UI** for components

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd oss-contributor-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Configure API base URL (optional):
Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

If not set, it defaults to `http://localhost:3000/api`.

4. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:8080`.

## API Integration

This frontend consumes the following REST API endpoints:

### Authentication
- `GET /api/auth/session` - Get current user session
- `GET /api/auth/signin/github` - Redirect to GitHub OAuth
- `GET /api/auth/signin/gitlab` - Redirect to GitLab OAuth
- `POST /api/auth/signout` - Sign out user

### Issues
- `GET /api/issues` - Get paginated issues (supports filters: `page`, `labels`, `language`, `difficulty`)
- `GET /api/issues/:id` - Get single issue details

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### Badges
- `GET /api/badges` - Get user badges
- `GET /api/badges/leaderboard` - Get top contributors

### Contributions
- `GET /api/contributions` - Get user contribution history

### Goals
- `GET /api/goals` - Get learning goals
- `POST /api/goals` - Create new goal
- `PUT /api/goals/:id` - Update goal
- `DELETE /api/goals/:id` - Delete goal

All API requests include credentials (cookies) for session management.

## Building for Production

```bash
npm run build
```

The optimized build will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn UI components
│   ├── Layout.tsx      # Main layout with navigation
│   ├── StatCard.tsx    # Statistics display card
│   ├── IssueCard.tsx   # Issue item component
│   └── BadgeCard.tsx   # Badge display component
├── contexts/           # React contexts
│   ├── AuthContext.tsx # Authentication state
│   └── ThemeContext.tsx # Theme management
├── pages/              # Page components
│   ├── Landing.tsx     # Landing/auth page
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Issues.tsx      # Issues explorer
│   ├── Profile.tsx     # User profile
│   ├── Badges.tsx      # Badges & leaderboard
│   ├── Goals.tsx       # Learning goals
│   └── Contributions.tsx # Contribution timeline
├── lib/
│   ├── api.ts          # API client & helpers
│   └── utils.ts        # Utility functions
└── App.tsx             # Root component with routing
```

## Customization

### Theme Colors

Edit `src/index.css` to customize the color palette. The design system uses HSL colors with semantic tokens.

### API Configuration

Update `src/lib/api.ts` to modify API endpoints or add new ones.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.
