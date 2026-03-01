import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye, 
  MoreVertical,
  FileText,
  Calendar,
  User,
  CheckCircle,
  XCircle,
  Filter,
  ArrowLeft,
  Save
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { useTranslation } from 'react-i18next';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  publishDate: string;
  status: 'published' | 'draft' | 'archived';
  category: string;
  views: number;
}

const initialArticles: Article[] = [
  {
    id: 1,
    title: 'OOH Advertising Trends for 2025',
    excerpt: 'Discover the latest trends in out-of-home advertising and how they can benefit your business...',
    author: 'Admin User',
    publishDate: '2025-02-15',
    status: 'published',
    category: 'Industry Insights',
    views: 1250
  },
  {
    id: 2,
    title: 'Why Billboard Advertising Still Matters',
    excerpt: 'In the digital age, traditional billboard advertising continues to deliver impressive ROI...',
    author: 'Admin User',
    publishDate: '2025-02-10',
    status: 'published',
    category: 'Marketing Tips',
    views: 890
  },
  {
    id: 3,
    title: 'FastWin Media Expands to Siem Reap',
    excerpt: 'We are excited to announce our expansion into the historic city of Siem Reap...',
    author: 'Admin User',
    publishDate: '2025-02-20',
    status: 'draft',
    category: 'Company News',
    views: 0
  },
  {
    id: 4,
    title: 'The Power of Transit Advertising',
    excerpt: 'Learn how bus and tuk-tuk advertising can help you reach millions of commuters...',
    author: 'Admin User',
    publishDate: '2025-01-28',
    status: 'published',
    category: 'Industry Insights',
    views: 2100
  },
  {
    id: 5,
    title: 'Best Locations for OOH in Phnom Penh',
    excerpt: 'A comprehensive guide to the most effective billboard and display locations...',
    author: 'Admin User',
    publishDate: '2025-01-15',
    status: 'archived',
    category: 'Marketing Tips',
    views: 3400
  },
  {
    id: 6,
    title: 'New Partnership with Smart Axiata',
    excerpt: 'FastWin Media is proud to announce a strategic partnership with Smart Axiata...',
    author: 'Admin User',
    publishDate: '2025-02-18',
    status: 'published',
    category: 'Company News',
    views: 567
  }
];

interface ArticlesPageProps {
  onBack: () => void;
}

export function ArticlesPage({ onBack }: ArticlesPageProps) {
  const { t } = useTranslation();
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);
  const [isEditSheetOpen, setIsEditSheetOpen] = useState(false);
  const [isDeleteSheetOpen, setIsDeleteSheetOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [newArticle, setNewArticle] = useState<Partial<Article>>({
    title: '',
    excerpt: '',
    status: 'draft',
    category: 'Company News'
  });

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || article.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <Badge className="bg-green-100 text-green-700"><CheckCircle className="w-3 h-3 mr-1" /> {t('common.published')}</Badge>;
      case 'draft':
        return <Badge className="bg-yellow-100 text-yellow-700"><FileText className="w-3 h-3 mr-1" /> {t('common.draft')}</Badge>;
      case 'archived':
        return <Badge className="bg-gray-100 text-gray-600"><XCircle className="w-3 h-3 mr-1" /> {t('common.archived')}</Badge>;
      default:
        return null;
    }
  };

  const handleAddArticle = () => {
    if (newArticle.title && newArticle.excerpt) {
      const article: Article = {
        id: articles.length + 1,
        title: newArticle.title,
        excerpt: newArticle.excerpt,
        author: 'Admin User',
        publishDate: new Date().toISOString().split('T')[0],
        status: newArticle.status as 'published' | 'draft' | 'archived',
        category: newArticle.category || 'Company News',
        views: 0
      };
      setArticles([...articles, article]);
      setNewArticle({ title: '', excerpt: '', status: 'draft', category: 'Company News' });
      setIsAddSheetOpen(false);
    }
  };

  const handleEditArticle = () => {
    if (selectedArticle) {
      setArticles(articles.map(a => a.id === selectedArticle.id ? selectedArticle : a));
      setIsEditSheetOpen(false);
      setSelectedArticle(null);
    }
  };

  const handleDeleteArticle = () => {
    if (selectedArticle) {
      setArticles(articles.filter(a => a.id !== selectedArticle.id));
      setIsDeleteSheetOpen(false);
      setSelectedArticle(null);
    }
  };

  const togglePublish = (id: number) => {
    setArticles(articles.map(a => 
      a.id === id ? { ...a, status: a.status === 'published' ? 'draft' : 'published' as 'published' | 'draft' | 'archived' } : a
    ));
  };

  const AddArticleFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsAddSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleAddArticle} className="bg-blue-700 hover:bg-blue-800">
        <Save className="w-4 h-4 mr-2" />
        {t('common.create')}
      </Button>
    </div>
  );

  const EditArticleFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsEditSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleEditArticle} className="bg-blue-700 hover:bg-blue-800">
        <Save className="w-4 h-4 mr-2" />
        {t('common.save')}
      </Button>
    </div>
  );

  const DeleteArticleFooter = (
    <div className="flex justify-end gap-3">
      <Button variant="outline" onClick={() => setIsDeleteSheetOpen(false)}>
        {t('common.cancel')}
      </Button>
      <Button onClick={handleDeleteArticle} variant="destructive">
        <Trash2 className="w-4 h-4 mr-2" />
        {t('common.delete')}
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'hsl(var(--background))' }}>
      {/* Page Header Banner */}
      <div className="profile-banner">
        <div className="content-container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={onBack}
                className="text-white hover:bg-white/20"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                {t('common.back')}
              </Button>
              <div>
                <h1 className="text-2xl font-bold">{t('pages.articles.title')}</h1>
                <p className="text-blue-100 text-sm mt-1">{t('pages.articles.subtitle')}</p>
              </div>
            </div>
            <Button 
              onClick={() => setIsAddSheetOpen(true)}
              className="bg-white text-blue-700 hover:bg-blue-50"
            >
              <Plus className="w-4 h-4 mr-2" />
              {t('pages.articles.newArticle')}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-container">
        {/* Search and Filter */}
        <Card 
          className="mb-6"
          style={{ 
            backgroundColor: 'hsl(var(--card))',
            borderColor: 'hsl(var(--border))' 
          }}
        >
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'hsl(var(--muted-foreground))' }} />
                <Input
                  type="text"
                  placeholder={t('common.search')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4" style={{ color: 'hsl(var(--muted-foreground))' }} />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-200 dark:border-gray-700 rounded-md px-3 py-2 text-sm"
                  style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                >
                  <option value="all">{t('common.all')}</option>
                  <option value="published">{t('common.published')}</option>
                  <option value="draft">{t('common.draft')}</option>
                  <option value="archived">{t('common.archived')}</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Articles List */}
        <div className="space-y-4">
          {filteredArticles.map((article) => (
            <Card 
              key={article.id} 
              className="card-hover"
              style={{ 
                backgroundColor: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))' 
              }}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-lg" style={{ color: 'hsl(var(--foreground))' }}>{article.title}</h3>
                      {getStatusBadge(article.status)}
                    </div>
                    <p className="text-sm mb-3 line-clamp-2" style={{ color: 'hsl(var(--muted-foreground))' }}>{article.excerpt}</p>
                    <div className="flex items-center space-x-4 text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {article.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {article.publishDate}
                      </div>
                      <Badge variant="outline" className="text-blue-600 border-blue-200">
                        {article.category}
                      </Badge>
                      {article.status === 'published' && (
                        <div className="flex items-center text-blue-600">
                          <Eye className="w-4 h-4 mr-1" />
                          {article.views.toLocaleString()} views
                        </div>
                      )}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="ml-4" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" style={{ backgroundColor: 'hsl(var(--card))' }}>
                      <DropdownMenuItem onClick={() => { setSelectedArticle(article); setIsEditSheetOpen(true); }}>
                        <Edit2 className="w-4 h-4 mr-2" /> {t('common.edit')}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => togglePublish(article.id)}>
                        {article.status === 'published' ? (
                          <><XCircle className="w-4 h-4 mr-2" /> Unpublish</>
                        ) : (
                          <><CheckCircle className="w-4 h-4 mr-2" /> Publish</>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" /> {t('common.preview')}
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => { setSelectedArticle(article); setIsDeleteSheetOpen(true); }}
                        className="text-red-600"
                      >
                        <Trash2 className="w-4 h-4 mr-2" /> {t('common.delete')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add Article Sheet */}
      <SlideInSheet
        isOpen={isAddSheetOpen}
        onClose={() => setIsAddSheetOpen(false)}
        title={t('pages.articles.newArticle')}
        footer={AddArticleFooter}
        size="lg"
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>{t('pages.articles.articleTitle')}</Label>
            <Input
              value={newArticle.title}
              onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
              placeholder={t('pages.articles.articleTitle')}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>{t('pages.articles.category')}</Label>
              <select
                value={newArticle.category}
                onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })}
                className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
                style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
              >
                <option value="Company News">Company News</option>
                <option value="Industry Insights">Industry Insights</option>
                <option value="Marketing Tips">Marketing Tips</option>
                <option value="Case Studies">Case Studies</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>{t('common.status')}</Label>
              <select
                value={newArticle.status}
                onChange={(e) => setNewArticle({ ...newArticle, status: e.target.value as 'published' | 'draft' | 'archived' })}
                className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
                style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
              >
                <option value="draft">{t('common.draft')}</option>
                <option value="published">{t('common.published')}</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>{t('pages.articles.excerpt')}</Label>
            <textarea
              value={newArticle.excerpt}
              onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
              placeholder={t('pages.articles.excerpt')}
              className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 min-h-[80px]"
              style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
            />
          </div>
          <div className="space-y-2">
            <Label>{t('pages.articles.content')}</Label>
            <textarea
              placeholder={t('pages.articles.content')}
              className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 min-h-[150px]"
              style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
            />
          </div>
        </div>
      </SlideInSheet>

      {/* Edit Article Sheet */}
      <SlideInSheet
        isOpen={isEditSheetOpen}
        onClose={() => setIsEditSheetOpen(false)}
        title={t('common.edit')}
        footer={EditArticleFooter}
        size="lg"
      >
        {selectedArticle && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('pages.articles.articleTitle')}</Label>
              <Input
                value={selectedArticle.title}
                onChange={(e) => setSelectedArticle({ ...selectedArticle, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t('pages.articles.category')}</Label>
                <select
                  value={selectedArticle.category}
                  onChange={(e) => setSelectedArticle({ ...selectedArticle, category: e.target.value })}
                  className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
                  style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                >
                  <option value="Company News">Company News</option>
                  <option value="Industry Insights">Industry Insights</option>
                  <option value="Marketing Tips">Marketing Tips</option>
                  <option value="Case Studies">Case Studies</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>{t('common.status')}</Label>
                <select
                  value={selectedArticle.status}
                  onChange={(e) => setSelectedArticle({ ...selectedArticle, status: e.target.value as 'published' | 'draft' | 'archived' })}
                  className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2"
                  style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
                >
                  <option value="draft">{t('common.draft')}</option>
                  <option value="published">{t('common.published')}</option>
                  <option value="archived">{t('common.archived')}</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>{t('pages.articles.excerpt')}</Label>
              <textarea
                value={selectedArticle.excerpt}
                onChange={(e) => setSelectedArticle({ ...selectedArticle, excerpt: e.target.value })}
                className="w-full border border-gray-200 dark:border-gray-700 rounded-md p-2 min-h-[80px]"
                style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
              />
            </div>
          </div>
        )}
      </SlideInSheet>

      {/* Delete Confirmation Sheet */}
      <SlideInSheet
        isOpen={isDeleteSheetOpen}
        onClose={() => setIsDeleteSheetOpen(false)}
        title={t('common.delete')}
        footer={DeleteArticleFooter}
        size="sm"
      >
        <p style={{ color: 'hsl(var(--foreground))' }}>
          {t('common.confirmDelete')} <strong>{selectedArticle?.title}</strong>?
        </p>
        <p className="text-sm mt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {t('common.cannotUndo')}
        </p>
      </SlideInSheet>
    </div>
  );
}
