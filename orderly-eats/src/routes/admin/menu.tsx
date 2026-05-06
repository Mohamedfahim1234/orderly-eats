import React, { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Dish } from "@/lib/data";
import { menuApi } from "@/lib/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff,
  Image as ImageIcon,
  Tag as TagIcon,
  Loader2
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/menu")({
  component: MenuManager,
});

function MenuManager() {
  const [menu, setMenu] = useState<Dish[]>([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Dish | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    menuApi.list(true).then(setMenu).catch(console.error);
  }, []);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    category: "Main Course",
    price: "",
    description: "",
    image: "",
    prepTime: "15",
    veg: true
  });

  const filteredMenu = menu.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase()) || 
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenModal = (item?: Dish) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        category: item.category,
        price: item.price.toString(),
        description: item.description,
        image: item.image,
        prepTime: item.prepTime.toString(),
        veg: item.veg
      });
    } else {
      setEditingItem(null);
      setFormData({
        name: "",
        category: "Main Course",
        price: "",
        description: "",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop",
        prepTime: "15",
        veg: true
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price),
      description: formData.description,
      image: formData.image,
      prepTime: parseInt(formData.prepTime),
      veg: formData.veg,
      bestseller: editingItem?.bestseller ?? false,
      available: true,
    };

    try {
      const updatedDish = editingItem
        ? await menuApi.update(editingItem.id, payload)
        : await menuApi.create(payload);
      if (editingItem) {
        setMenu(menu.map(item => item.id === editingItem.id ? updatedDish : item));
        toast.success("Menu item updated successfully");
      } else {
        setMenu([updatedDish, ...menu]);
        toast.success("New item added to menu");
      }
      setIsModalOpen(false);
    } catch {
      toast.error("Could not save menu item");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleAvailability = (id: string) => {
    toast.success("Availability updated");
  };

  const deleteItem = async (id: string) => {
    try {
      await menuApi.remove(id);
      setMenu(menu.filter(item => item.id !== id));
      toast.error("Item deleted from menu");
    } catch {
      toast.error("Could not delete item");
    }
  };

  return (
    <div className="space-y-8 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">Menu Manager</h1>
          <p className="text-muted-foreground mt-1 text-lg">Add, edit, and manage your food items</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="rounded-xl shadow-warm bg-gradient-warm h-12 px-6">
          <Plus size={20} className="mr-2" /> Add New Item
        </Button>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] flex flex-col p-0 rounded-[2.5rem] border-none shadow-premium bg-card/95 backdrop-blur-xl overflow-hidden">
          <form onSubmit={handleSubmit} className="flex flex-col h-full overflow-hidden">
            <DialogHeader className="p-8 pb-4">
              <DialogTitle className="font-display text-2xl">
                {editingItem ? "Edit Menu Item" : "Add New Dish"}
              </DialogTitle>
              <DialogDescription>
                Fill in the details below to {editingItem ? "update the" : "create a new"} dish.
              </DialogDescription>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto px-8 py-2 custom-scrollbar">
              <div className="grid gap-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Dish Name</Label>
                    <Input 
                      id="name" 
                      required 
                      placeholder="e.g. Truffle Pizza" 
                      className="h-11 rounded-xl bg-secondary/50 border-none focus:ring-2 focus:ring-primary text-sm"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="category" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Category</Label>
                    <select 
                      id="category" 
                      className="w-full h-11 rounded-xl bg-secondary/50 border-none px-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                    >
                      <option>Main Course</option>
                      <option>Starters</option>
                      <option>Desserts</option>
                      <option>Beverages</option>
                      <option>Specials</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="price" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Price ($)</Label>
                    <Input 
                      id="price" 
                      type="number" 
                      step="0.01" 
                      required 
                      placeholder="15.99" 
                      className="h-11 rounded-xl bg-secondary/50 border-none focus:ring-2 focus:ring-primary text-sm"
                      value={formData.price}
                      onChange={e => setFormData({...formData, price: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="prep" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Prep Time (mins)</Label>
                    <Input 
                      id="prep" 
                      type="number" 
                      required 
                      placeholder="20" 
                      className="h-11 rounded-xl bg-secondary/50 border-none focus:ring-2 focus:ring-primary text-sm"
                      value={formData.prepTime}
                      onChange={e => setFormData({...formData, prepTime: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 px-3 py-3 rounded-xl bg-secondary/30 ring-1 ring-border/20 mb-4">
                  <input 
                    type="checkbox" 
                    id="veg" 
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                    checked={formData.veg}
                    onChange={e => setFormData({...formData, veg: e.target.checked})}
                  />
                  <Label htmlFor="veg" className="text-xs font-bold text-muted-foreground cursor-pointer">Vegetarian Dish (Mark if this is a veg dish)</Label>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="desc" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Description</Label>
                  <Textarea 
                    id="desc" 
                    required 
                    placeholder="Describe the dish ingredients..." 
                    className="rounded-xl bg-secondary/50 border-none focus:ring-2 focus:ring-primary min-h-[80px] text-sm py-3"
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Dish Image</Label>
                  <div className="flex items-center gap-6 p-4 rounded-2xl border-2 border-dashed border-border/40 bg-secondary/10">
                    <div className="h-20 w-20 rounded-xl bg-card flex items-center justify-center overflow-hidden shadow-soft ring-2 ring-primary/5 flex-shrink-0">
                      {formData.image ? (
                        <img src={formData.image} className="h-full w-full object-cover" />
                      ) : (
                        <ImageIcon size={24} className="text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-bold text-muted-foreground mb-2">
                        {formData.image ? "Image ready for upload" : "No image selected"}
                      </p>
                      <input 
                        type="file" 
                        id="file-upload" 
                        className="hidden" 
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm" 
                        className="rounded-lg h-8 text-[10px] font-bold uppercase tracking-wider border-primary/20 text-primary hover:bg-primary/5"
                        onClick={() => document.getElementById('file-upload')?.click()}
                      >
                        {formData.image ? "Change Image" : "Select Image"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter className="p-8 pt-4 border-t border-border/40 bg-card/30">
              <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)} className="rounded-xl h-11">Cancel</Button>
              <Button type="submit" disabled={isSubmitting} className="rounded-xl h-11 px-8 shadow-warm bg-gradient-warm min-w-[140px]">
                {isSubmitting ? <Loader2 size={18} className="animate-spin mr-2" /> : (editingItem ? "Update Item" : "Add to Menu")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Card className="rounded-[2.5rem] border-none shadow-soft overflow-hidden">
        <CardHeader className="border-b border-border/40 bg-card/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input 
                type="text" 
                placeholder="Search by name or category..." 
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/50 border-none text-sm focus:ring-2 focus:ring-primary outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="rounded-xl">
                <Filter size={16} className="mr-2" /> Filters
              </Button>
              <span className="text-xs font-bold text-muted-foreground ml-2">
                {filteredMenu.length} Items Total
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-secondary/30 text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Item Details</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Prep Time</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {filteredMenu.map((item) => (
                  <tr key={item.id} className="hover:bg-secondary/20 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-secondary overflow-hidden shadow-soft flex-shrink-0">
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div>
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className="text-[10px] text-muted-foreground line-clamp-1 max-w-[200px]">{item.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-wider">
                        <TagIcon size={10} /> {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono font-bold text-sm">
                      ${item.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-muted-foreground">
                      {item.prepTime} mins
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success text-[10px] font-bold uppercase tracking-widest">
                        Available
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-xl hover:bg-secondary">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-2xl p-2 shadow-premium border-none min-w-[160px]">
                          <DropdownMenuItem onClick={() => handleOpenModal(item)} className="rounded-xl px-3 py-2 cursor-pointer focus:bg-secondary">
                            <Edit2 size={14} className="mr-2 text-muted-foreground" /> Edit Item
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="rounded-xl px-3 py-2 cursor-pointer focus:bg-secondary"
                            onClick={() => toggleAvailability(item.id)}
                          >
                            <EyeOff size={14} className="mr-2 text-muted-foreground" /> Mark Unavailable
                          </DropdownMenuItem>
                          <div className="my-1 border-t border-border/40" />
                          <DropdownMenuItem 
                            className="rounded-xl px-3 py-2 cursor-pointer focus:bg-destructive/10 text-destructive focus:text-destructive"
                            onClick={() => deleteItem(item.id)}
                          >
                            <Trash2 size={14} className="mr-2" /> Delete Item
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
