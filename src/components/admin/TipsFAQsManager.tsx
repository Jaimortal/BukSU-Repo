import { useState } from 'react';
import { Plus, Edit, Trash2, X, Save, GripVertical } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';

export interface TipFAQ {
  id: string;
  title: string;
  description: string;
  type: 'tip' | 'faq';
  questions?: string[];
}

interface TipsFAQsManagerProps {
  items: TipFAQ[];
  onAdd: (item: Omit<TipFAQ, 'id'>) => void;
  onEdit: (id: string, item: Omit<TipFAQ, 'id'>) => void;
  onDelete: (id: string) => void;
}

export function TipsFAQsManager({ items, onAdd, onEdit, onDelete }: TipsFAQsManagerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TipFAQ | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'tip' | 'faq'>('all');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'tip' as 'tip' | 'faq',
    questions: [] as string[],
  });

  const [questionInput, setQuestionInput] = useState('');

  const filteredItems = items.filter((item) => 
    filterType === 'all' || item.type === filterType
  );

  const handleOpenModal = (item?: TipFAQ) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title,
        description: item.description,
        type: item.type,
        questions: item.questions || [],
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        description: '',
        type: 'tip',
        questions: [],
      });
    }
    setQuestionInput('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({
      title: '',
      description: '',
      type: 'tip',
      questions: [],
    });
    setQuestionInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      onEdit(editingItem.id, formData);
    } else {
      onAdd(formData);
    }
    handleCloseModal();
  };

  const handleAddQuestion = () => {
    if (questionInput.trim()) {
      setFormData({
        ...formData,
        questions: [...formData.questions, questionInput.trim()],
      });
      setQuestionInput('');
    }
  };

  const handleRemoveQuestion = (index: number) => {
    setFormData({
      ...formData,
      questions: formData.questions.filter((_, i) => i !== index),
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      onDelete(id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-2">Tips & FAQs Management</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage tips and frequently asked questions
          </p>
        </div>
        <Button
          onClick={() => handleOpenModal()}
          className="bg-gradient-to-r from-[#151b32] to-[#4e92b6]"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Item
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <Button
            variant={filterType === 'all' ? 'default' : 'outline'}
            onClick={() => setFilterType('all')}
            className={filterType === 'all' ? 'bg-gradient-to-r from-[#151b32] to-[#4e92b6]' : ''}
          >
            All
          </Button>
          <Button
            variant={filterType === 'tip' ? 'default' : 'outline'}
            onClick={() => setFilterType('tip')}
            className={filterType === 'tip' ? 'bg-gradient-to-r from-[#151b32] to-[#4e92b6]' : ''}
          >
            Tips
          </Button>
          <Button
            variant={filterType === 'faq' ? 'default' : 'outline'}
            onClick={() => setFilterType('faq')}
            className={filterType === 'faq' ? 'bg-gradient-to-r from-[#151b32] to-[#4e92b6]' : ''}
          >
            FAQs
          </Button>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredItems.length === 0 ? (
          <div className="col-span-full bg-white dark:bg-gray-800 rounded-xl p-8 text-center shadow-sm border border-gray-200 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400">No items found</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3 flex-1">
                  <GripVertical className="w-5 h-5 text-gray-400 mt-1 cursor-move" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-gray-900 dark:text-white">{item.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded ${
                        item.type === 'tip'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                          : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                      }`}>
                        {item.type.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {item.description}
                    </p>
                    {item.questions && item.questions.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Sample Questions:</p>
                        {item.questions.map((q, i) => (
                          <p key={i} className="text-sm text-gray-700 dark:text-gray-300">
                            • {q}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenModal(item)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(item.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={handleCloseModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit Item' : 'Add New Item'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Type</Label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="tip"
                    checked={formData.type === 'tip'}
                    onChange={(e) => setFormData({ ...formData, type: 'tip' })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Tip</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="faq"
                    checked={formData.type === 'faq'}
                    onChange={(e) => setFormData({ ...formData, type: 'faq' })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">FAQ</span>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g., Be Specific"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="e.g., Ask clear questions for better results"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                required
              />
            </div>

            {formData.type === 'faq' && (
              <div className="space-y-2">
                <Label>Sample Questions</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a sample question"
                    value={questionInput}
                    onChange={(e) => setQuestionInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddQuestion();
                      }
                    }}
                  />
                  <Button type="button" onClick={handleAddQuestion} variant="outline">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {formData.questions.length > 0 && (
                  <div className="space-y-2 mt-2">
                    {formData.questions.map((q, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700 rounded">
                        <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">{q}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveQuestion(i)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-2 pt-4">
              <Button type="submit" className="bg-gradient-to-r from-[#151b32] to-[#4e92b6]">
                <Save className="w-4 h-4 mr-2" />
                {editingItem ? 'Update Item' : 'Add Item'}
              </Button>
              <Button type="button" variant="outline" onClick={handleCloseModal}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
