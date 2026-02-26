import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
// import IssueCard from '@/components/IssueCard';  // Comment out this line
import SimpleIssueCard from '@/components/SimpleIssueCard';
import { Search, Filter, ExternalLink } from 'lucide-react';
import { issuesApi } from '@/lib/api';

export default function Issues() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const { data: issuesData, isLoading, error } = useQuery({
    queryKey: ['issues', currentPage, selectedLanguage, selectedDifficulty],
    queryFn: () => issuesApi.getIssues({ 
      page: currentPage,
      language: selectedLanguage,
      difficulty: selectedDifficulty
    }),
  });

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const filteredIssues = issuesData?.issues?.filter((issue: any) =>
    issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    issue.labels.some((label: string) => label.toLowerCase().includes(searchTerm.toLowerCase()))
  ) || [];

  if (error) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Error Loading Issues</h2>
            <p className="text-muted-foreground">Please try again later</p>
            <p className="text-sm text-red-500 mt-2">{error.toString()}</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Good First Issues</h1>
          <p className="text-muted-foreground">Discover beginner-friendly open source issues to contribute to</p>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Search & Filter Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search issues by title, description, or labels..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Language Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Language:</label>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedLanguage === '' ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedLanguage('')}
                  >
                    All Languages
                  </Button>
                  {['JavaScript', 'TypeScript', 'Python', 'Java', 'Go', 'Rust'].map((lang) => (
                    <Button
                      key={lang}
                      variant={selectedLanguage === lang ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedLanguage(lang)}
                    >
                      {lang}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Difficulty Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Difficulty:</label>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedDifficulty === '' ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedDifficulty('')}
                  >
                    All Levels
                  </Button>
                  {['beginner', 'intermediate', 'advanced'].map((level) => (
                    <Button
                      key={level}
                      variant={selectedDifficulty === level ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedDifficulty(level)}
                      className="capitalize"
                    >
                      {level}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Search Button */}
              <div className="flex justify-end">
                <Button onClick={handleSearch} className="flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  Search Issues
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        {issuesData && (
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-blue-600">{issuesData.pagination?.total || 0}</div>
                <p className="text-sm text-muted-foreground">Total Issues</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-green-600">{filteredIssues.length}</div>
                <p className="text-sm text-muted-foreground">Matching Filters</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-purple-600">{issuesData.pagination?.page || 1}</div>
                <p className="text-sm text-muted-foreground">Current Page</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Issues List */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-muted rounded w-1/2 mb-4"></div>
                    <div className="flex gap-2">
                      <div className="h-6 bg-muted rounded w-16"></div>
                      <div className="h-6 bg-muted rounded w-20"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredIssues.length > 0 ? (
            <>
              {filteredIssues.map((issue: any) => (
                <SimpleIssueCard key={issue.id} issue={issue} />
              ))}
              
              {/* Simple Pagination */}
              {issuesData && issuesData.pagination && issuesData.pagination.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  
                  <div className="flex items-center gap-2">
                    <span className="px-4 py-2 bg-primary text-primary-foreground rounded">
                      {currentPage}
                    </span>
                    <span className="text-muted-foreground">
                      of {issuesData.pagination.totalPages}
                    </span>
                  </div>
                  
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(Math.min(issuesData.pagination.totalPages, currentPage + 1))}
                    disabled={currentPage === issuesData.pagination.totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold mb-2">No Issues Found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button variant="outline" onClick={() => {
                  setSearchTerm('');
                  setSelectedLanguage('');
                  setSelectedDifficulty('');
                  setCurrentPage(1);
                }}>
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
}
