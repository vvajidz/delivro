import { useState } from 'react';
import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/AdminLayout';
import { menuItems as defaultItems, MenuItem, categories } from '@/data/menuData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Pencil, Trash2, Plus, ImagePlus } from 'lucide-react';
import { toast } from 'sonner';

const AdminMenu = () => {
  const [items, setItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('restaurant_menu');
    return saved ? JSON.parse(saved) : defaultItems;
  });
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  const save = (updated: MenuItem[]) => {
    setItems(updated);
    localStorage.setItem('restaurant_menu', JSON.stringify(updated));
  };

  const handleDelete = (id: string) => {
    save(items.filter(i => i.id !== id));
    toast.success('Item deleted');
  };

  const handleSave = () => {
    if (!editItem) return;
    if (!editItem.name || !editItem.price) { toast.error('Name and price required'); return; }
    if (isNew) {
      save([...items, { ...editItem, id: Date.now().toString() }]);
    } else {
      save(items.map(i => i.id === editItem.id ? editItem : i));
    }
    setEditItem(null);
    toast.success(isNew ? 'Item added' : 'Item updated');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editItem) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return; }
    const reader = new FileReader();
    reader.onloadend = () => {
      setEditItem({ ...editItem, image: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const openNew = () => {
    setIsNew(true);
    setEditItem({ id: '', name: '', description: '', price: 0, category: 'Starters', image: '', rating: 4.5 });
  };

  const openEdit = (item: MenuItem) => {
    setIsNew(false);
    setEditItem({ ...item });
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl font-bold">Menu Management</h1>
          <Button onClick={openNew}><Plus className="w-4 h-4 mr-2" /> Add Item</Button>
        </div>

        <div className="space-y-4">
          {items.map(item => (
            <div key={item.id} className="glass-card p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors">
              <div className="w-16 h-16 sm:w-14 sm:h-14 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground"><ImagePlus className="w-6 h-6" /></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate text-base sm:text-sm">{item.name}</h3>
                <p className="text-xs text-muted-foreground font-medium">{item.category} • <span className="text-primary">${item.price}</span></p>
              </div>
              <div className="flex gap-1 sm:gap-2">
                <Button variant="ghost" size="icon" onClick={() => openEdit(item)} className="h-9 w-9"><Pencil className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="h-9 w-9 text-destructive hover:bg-destructive/10"><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
          ))}
        </div>

        <Dialog open={!!editItem} onOpenChange={o => !o && setEditItem(null)}>
          <DialogContent className="glass-card border-border/50 sm:max-w-lg">
            <DialogHeader><DialogTitle className="font-display">{isNew ? 'Add Menu Item' : 'Edit Menu Item'}</DialogTitle></DialogHeader>
            {editItem && (
              <div className="space-y-4 mt-4">
                {/* Image upload */}
                <div>
                  <Label>Image</Label>
                  <div className="mt-2 flex items-center gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0 border border-border">
                      {editItem.image ? (
                        <img src={editItem.image} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground"><ImagePlus className="w-8 h-8" /></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-sm font-medium">
                        <ImagePlus className="w-4 h-4" /> Upload Image
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </label>
                      <p className="text-xs text-muted-foreground mt-2">JPG, PNG up to 5MB</p>
                    </div>
                  </div>
                </div>

                <div><Label>Name</Label><Input value={editItem.name} onChange={e => setEditItem({ ...editItem, name: e.target.value })} className="bg-muted border-border" /></div>
                <div><Label>Description</Label><Input value={editItem.description} onChange={e => setEditItem({ ...editItem, description: e.target.value })} className="bg-muted border-border" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><Label>Price ($)</Label><Input type="number" step="0.01" value={editItem.price} onChange={e => setEditItem({ ...editItem, price: parseFloat(e.target.value) || 0 })} className="bg-muted border-border" /></div>
                  <div><Label>Rating</Label><Input type="number" step="0.1" min="0" max="5" value={editItem.rating} onChange={e => setEditItem({ ...editItem, rating: parseFloat(e.target.value) || 0 })} className="bg-muted border-border" /></div>
                </div>
                <div>
                  <Label>Category</Label>
                  <Select value={editItem.category} onValueChange={v => setEditItem({ ...editItem, category: v })}>
                    <SelectTrigger className="bg-muted border-border"><SelectValue /></SelectTrigger>
                    <SelectContent>{categories.filter(c => c !== 'All').map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <Button className="w-full" onClick={handleSave}>{isNew ? 'Add Item' : 'Save Changes'}</Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </motion.div>
    </AdminLayout>
  );
};

export default AdminMenu;
