import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Edit, Trash2, Plus, Save, X } from 'lucide-react';
import { ContentItem, InsertContentItem, UpdateContentItem } from '@shared/schema';

interface EditingItem extends Partial<ContentItem> {
  isNew?: boolean;
}

export default function AdminContent() {
  const [editingItem, setEditingItem] = useState<EditingItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();

  // Fetch all content items
  const { data: contentItems = [], isLoading, error } = useQuery<ContentItem[]>({
    queryKey: ['/api/content'],
  });

  // Create content item mutation
  const createMutation = useMutation({
    mutationFn: async (data: InsertContentItem) => {
      const response = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || '콘텐츠 생성 실패');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content'] });
      setIsCreating(false);
      setEditingItem(null);
      toast({ description: '콘텐츠가 생성되었습니다.' });
    },
    onError: (error) => {
      toast({ 
        variant: 'destructive',
        description: error.message || '콘텐츠 생성 중 오류가 발생했습니다.' 
      });
    },
  });

  // Update content item mutation
  const updateMutation = useMutation({
    mutationFn: async ({ key, data }: { key: string; data: UpdateContentItem }) => {
      const response = await fetch(`/api/content/${key}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || '콘텐츠 수정 실패');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content'] });
      setEditingItem(null);
      toast({ description: '콘텐츠가 수정되었습니다.' });
    },
    onError: (error) => {
      toast({ 
        variant: 'destructive',
        description: error.message || '콘텐츠 수정 중 오류가 발생했습니다.' 
      });
    },
  });

  // Delete content item mutation
  const deleteMutation = useMutation({
    mutationFn: async (key: string) => {
      const response = await fetch(`/api/content/${key}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || '콘텐츠 삭제 실패');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content'] });
      toast({ description: '콘텐츠가 삭제되었습니다.' });
    },
    onError: (error) => {
      toast({ 
        variant: 'destructive',
        description: error.message || '콘텐츠 삭제 중 오류가 발생했습니다.' 
      });
    },
  });

  const handleStartCreate = () => {
    setIsCreating(true);
    setEditingItem({
      key: '',
      type: 'text',
      value: '',
      description: '',
      category: 'homepage',
      isNew: true,
    });
  };

  const handleStartEdit = (item: ContentItem) => {
    setEditingItem({ ...item });
  };

  const handleSave = () => {
    if (!editingItem) return;

    if (editingItem.isNew) {
      // Create new item
      createMutation.mutate({
        key: editingItem.key!,
        type: editingItem.type!,
        value: editingItem.value!,
        description: editingItem.description || null,
        category: editingItem.category || null,
      });
    } else {
      // Update existing item
      updateMutation.mutate({
        key: editingItem.key!,
        data: {
          type: editingItem.type,
          value: editingItem.value,
          description: editingItem.description,
          category: editingItem.category,
        }
      });
    }
  };

  const handleCancel = () => {
    setEditingItem(null);
    setIsCreating(false);
  };

  const handleDelete = (key: string) => {
    deleteMutation.mutate(key);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-24 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 flex items-center justify-center">
        <Card>
          <CardContent className="pt-6">
            <div className="text-red-600">콘텐츠를 불러오는 중 오류가 발생했습니다.</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            콘텐츠 관리
          </h1>
          <Button onClick={handleStartCreate} className="flex items-center gap-2" data-testid="button-create-content">
            <Plus className="w-4 h-4" />
            콘텐츠 추가
          </Button>
        </div>

        {/* Editing Form */}
        {editingItem && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>
                {editingItem.isNew ? '새 콘텐츠 생성' : '콘텐츠 수정'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="key">키 (고유 식별자)</Label>
                  <Input
                    id="key"
                    value={editingItem.key || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, key: e.target.value })}
                    disabled={!editingItem.isNew}
                    placeholder="예: homepage_title"
                    data-testid="input-content-key"
                  />
                </div>
                
                <div>
                  <Label htmlFor="type">타입</Label>
                  <Select 
                    value={editingItem.type || 'text'}
                    onValueChange={(value) => setEditingItem({ ...editingItem, type: value })}
                  >
                    <SelectTrigger data-testid="select-content-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">텍스트</SelectItem>
                      <SelectItem value="html">HTML</SelectItem>
                      <SelectItem value="image">이미지</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="category">카테고리</Label>
                  <Select 
                    value={editingItem.category || ''}
                    onValueChange={(value) => setEditingItem({ ...editingItem, category: value })}
                  >
                    <SelectTrigger data-testid="select-content-category">
                      <SelectValue placeholder="카테고리 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="homepage">홈페이지</SelectItem>
                      <SelectItem value="categories">카테고리</SelectItem>
                      <SelectItem value="general">일반</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="description">설명</Label>
                  <Input
                    id="description"
                    value={editingItem.description || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    placeholder="이 콘텐츠에 대한 설명"
                    data-testid="input-content-description"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="value">내용</Label>
                <Textarea
                  id="value"
                  value={editingItem.value || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, value: e.target.value })}
                  rows={4}
                  placeholder="콘텐츠 내용을 입력하세요"
                  data-testid="textarea-content-value"
                />
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={handleSave} 
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="flex items-center gap-2"
                  data-testid="button-save-content"
                >
                  <Save className="w-4 h-4" />
                  {editingItem.isNew ? '생성' : '수정'}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleCancel}
                  className="flex items-center gap-2"
                  data-testid="button-cancel-edit"
                >
                  <X className="w-4 h-4" />
                  취소
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Content Items Grid */}
        <div className="grid gap-4">
          {contentItems.map((item: ContentItem) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-sm bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                        {item.key}
                      </span>
                      <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                        {item.type}
                      </span>
                      {item.category && (
                        <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">
                          {item.category}
                        </span>
                      )}
                    </div>
                    
                    {item.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {item.description}
                      </p>
                    )}
                    
                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-sm max-h-20 overflow-hidden">
                      {item.value}
                    </div>
                    
                    <p className="text-xs text-gray-500 mt-2">
                      마지막 수정: {new Date(item.updatedAt).toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleStartEdit(item)}
                      data-testid={`button-edit-${item.key}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="destructive"
                          data-testid={`button-delete-${item.key}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>콘텐츠 삭제</AlertDialogTitle>
                          <AlertDialogDescription>
                            '{item.key}' 콘텐츠를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>취소</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(item.key)}
                            className="bg-red-600 hover:bg-red-700"
                            data-testid={`confirm-delete-${item.key}`}
                          >
                            삭제
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {contentItems.length === 0 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-gray-500 mb-4">등록된 콘텐츠가 없습니다.</p>
              <Button onClick={handleStartCreate} data-testid="button-create-first-content">
                첫 콘텐츠 추가하기
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}