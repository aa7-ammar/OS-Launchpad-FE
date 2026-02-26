import { useState } from 'react';
import { Github, GitBranch, Search, Award, Target, TrendingUp, Zap, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { authApi } from '@/lib/api';
import { useTheme } from '@/contexts/ThemeContext';

export default function Landing() {
  const [loginOpen, setLoginOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const features = [
    {
      icon: TrendingUp,
      title: 'Real-Time Tracking',
      description: 'Monitor your contributions with beautiful charts and analytics. Watch your impact grow across repositories.',
    },
    {
      icon: Search,
      title: 'Issue Discovery',
      description: 'Find "good first issues" tailored to your skills. Get personalized project recommendations.',
    },
    {
      icon: Award,
      title: 'Badges & Gamification',
      description: 'Earn badges, build streaks, and compete on leaderboards. Make contributing fun and rewarding.',
    },
    {
      icon: Target,
      title: 'Learning Goals',
      description: 'Set personal goals and track your progress. Level up your skills with guided learning paths.',
    },
    {
      icon: Zap,
      title: 'GitHub & GitLab Integration',
      description: 'Seamlessly sync with your GitHub and GitLab accounts. All your contributions in one place.',
    },
    {
      icon: GitBranch,
      title: 'Contribution Calendar',
      description: 'Visualize your open source journey with timeline views. Never lose track of your work.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                <GitBranch className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                OSS Dashboard
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </Button>

              <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
                <DialogTrigger asChild>
                  <Button>Get Started</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Sign in to OSS Dashboard</DialogTitle>
                    <DialogDescription>
                      Connect with your GitHub or GitLab account to get started
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 pt-4">
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={authApi.signInGitHub}
                    >
                      <Github className="mr-2 h-5 w-5" />
                      Sign in with GitHub
                    </Button>

                    <Button
                      className="w-full"
                      size="lg"
                      variant="outline"
                      onClick={authApi.signInGitLab}
                    >
                      <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.6004 9.5927L23.5994 9.5917L20.5944 1.1327C20.5544 1.0387 20.4904 0.9527 20.4094 0.8877C20.3234 0.8177 20.2214 0.7707 20.1124 0.7517C20.0034 0.7327 19.8914 0.7427 19.7874 0.7807C19.6834 0.8187 19.5914 0.8827 19.5204 0.9667L16.6004 4.7787L13.6804 0.9667C13.6094 0.8827 13.5174 0.8187 13.4134 0.7807C13.3094 0.7427 13.1974 0.7327 13.0884 0.7517C12.9794 0.7707 12.8774 0.8177 12.7914 0.8877C12.7104 0.9527 12.6464 1.0387 12.6064 1.1327L9.6004 9.5917L9.5994 9.5927L6.5944 1.1327C6.5544 1.0387 6.4904 0.9527 6.4094 0.8877C6.3234 0.8177 6.2214 0.7707 6.1124 0.7517C6.0034 0.7327 5.8914 0.7427 5.7874 0.7807C5.6834 0.8187 5.5914 0.8827 5.5204 0.9667L2.6004 4.7787" />
                      </svg>
                      Sign in with GitLab
                    </Button>

                    <p className="text-xs text-center text-muted-foreground pt-4">
                      By signing in, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Track. Contribute. Level Up.</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Your Open Source Journey,{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Gamified
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Track contributions, discover perfect-fit issues, earn badges, and level up your skills. 
              Make open source contribution rewarding and fun.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="text-lg px-8">
                    Get Started Free
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Sign in to OSS Dashboard</DialogTitle>
                    <DialogDescription>
                      Connect with your GitHub or GitLab account to get started
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 pt-4">
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={authApi.signInGitHub}
                    >
                      <Github className="mr-2 h-5 w-5" />
                      Sign in with GitHub
                    </Button>

                    <Button
                      className="w-full"
                      size="lg"
                      variant="outline"
                      onClick={authApi.signInGitLab}
                    >
                      <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.6004 9.5927L23.5994 9.5917L20.5944 1.1327C20.5544 1.0387 20.4904 0.9527 20.4094 0.8877C20.3234 0.8177 20.2214 0.7707 20.1124 0.7517C20.0034 0.7327 19.8914 0.7427 19.7874 0.7807C19.6834 0.8187 19.5914 0.8827 19.5204 0.9667L16.6004 4.7787L13.6804 0.9667C13.6094 0.8827 13.5174 0.8187 13.4134 0.7807C13.3094 0.7427 13.1974 0.7327 13.0884 0.7517C12.9794 0.7707 12.8774 0.8177 12.7914 0.8877C12.7104 0.9527 12.6464 1.0387 12.6064 1.1327L9.6004 9.5917L9.5994 9.5927L6.5944 1.1327C6.5544 1.0387 6.4904 0.9527 6.4094 0.8877C6.3234 0.8177 6.2214 0.7707 6.1124 0.7517C6.0034 0.7327 5.8914 0.7427 5.7874 0.7807C5.6834 0.8187 5.5914 0.8827 5.5204 0.9667L2.6004 4.7787" />
                      </svg>
                      Sign in with GitLab
                    </Button>

                    <p className="text-xs text-center text-muted-foreground pt-4">
                      By signing in, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </div>
                </DialogContent>
              </Dialog>

              <Button size="lg" variant="outline" className="text-lg px-8" asChild>
                <a href="#features">Learn More</a>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Github className="h-5 w-5" />
                <span>GitHub</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.6004 9.5927L23.5994 9.5917L20.5944 1.1327C20.5544 1.0387 20.4904 0.9527 20.4094 0.8877C20.3234 0.8177 20.2214 0.7707 20.1124 0.7517C20.0034 0.7327 19.8914 0.7427 19.7874 0.7807C19.6834 0.8187 19.5914 0.8827 19.5204 0.9667L16.6004 4.7787L13.6804 0.9667C13.6094 0.8827 13.5174 0.8187 13.4134 0.7807C13.3094 0.7427 13.1974 0.7327 13.0884 0.7517C12.9794 0.7707 12.8774 0.8177 12.7914 0.8877C12.7104 0.9527 12.6464 1.0387 12.6064 1.1327L9.6004 9.5917L9.5994 9.5927L6.5944 1.1327C6.5544 1.0387 6.4904 0.9527 6.4094 0.8877C6.3234 0.8177 6.2214 0.7707 6.1124 0.7517C6.0034 0.7327 5.8914 0.7427 5.7874 0.7807C5.6834 0.8187 5.5914 0.8827 5.5204 0.9667L2.6004 4.7787" />
                </svg>
                <span>GitLab</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Everything You Need to{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Succeed
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Powerful features designed to make your open source journey seamless and rewarding
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                  <CardHeader>
                    <div className="p-3 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 w-fit mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Level Up Your Open Source Game?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of developers tracking their contributions and growing their skills
              </p>
              <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="text-lg px-8">
                    Start Your Journey
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Sign in to OSS Dashboard</DialogTitle>
                    <DialogDescription>
                      Connect with your GitHub or GitLab account to get started
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 pt-4">
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={authApi.signInGitHub}
                    >
                      <Github className="mr-2 h-5 w-5" />
                      Sign in with GitHub
                    </Button>

                    <Button
                      className="w-full"
                      size="lg"
                      variant="outline"
                      onClick={authApi.signInGitLab}
                    >
                      <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.6004 9.5927L23.5994 9.5917L20.5944 1.1327C20.5544 1.0387 20.4904 0.9527 20.4094 0.8877C20.3234 0.8177 20.2214 0.7707 20.1124 0.7517C20.0034 0.7327 19.8914 0.7427 19.7874 0.7807C19.6834 0.8187 19.5914 0.8827 19.5204 0.9667L16.6004 4.7787L13.6804 0.9667C13.6094 0.8827 13.5174 0.8187 13.4134 0.7807C13.3094 0.7427 13.1974 0.7327 13.0884 0.7517C12.9794 0.7707 12.8774 0.8177 12.7914 0.8877C12.7104 0.9527 12.6464 1.0387 12.6064 1.1327L9.6004 9.5917L9.5994 9.5927L6.5944 1.1327C6.5544 1.0387 6.4904 0.9527 6.4094 0.8877C6.3234 0.8177 6.2214 0.7707 6.1124 0.7517C6.0034 0.7327 5.8914 0.7427 5.7874 0.7807C5.6834 0.8187 5.5914 0.8827 5.5204 0.9667L2.6004 4.7787" />
                      </svg>
                      Sign in with GitLab
                    </Button>

                    <p className="text-xs text-center text-muted-foreground pt-4">
                      By signing in, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                  <GitBranch className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  OSS Dashboard
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Track, contribute, and level up your open source journey.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Roadmap</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Community</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">License</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 OSS Dashboard. Open source project built with ❤️ for the community.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://gitlab.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.6004 9.5927L23.5994 9.5917L20.5944 1.1327C20.5544 1.0387 20.4904 0.9527 20.4094 0.8877C20.3234 0.8177 20.2214 0.7707 20.1124 0.7517C20.0034 0.7327 19.8914 0.7427 19.7874 0.7807C19.6834 0.8187 19.5914 0.8827 19.5204 0.9667L16.6004 4.7787L13.6804 0.9667C13.6094 0.8827 13.5174 0.8187 13.4134 0.7807C13.3094 0.7427 13.1974 0.7327 13.0884 0.7517C12.9794 0.7707 12.8774 0.8177 12.7914 0.8877C12.7104 0.9527 12.6464 1.0387 12.6064 1.1327L9.6004 9.5917L9.5994 9.5927L6.5944 1.1327C6.5544 1.0387 6.4904 0.9527 6.4094 0.8877C6.3234 0.8177 6.2214 0.7707 6.1124 0.7517C6.0034 0.7327 5.8914 0.7427 5.7874 0.7807C5.6834 0.8187 5.5914 0.8827 5.5204 0.9667L2.6004 4.7787" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
