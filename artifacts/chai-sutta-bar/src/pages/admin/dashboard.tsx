import { useState } from "react";
import { useLocation } from "wouter";
import { useAppStore } from "@/store";
import { useGetMenuItems, useGetOrders, useCreateMenuItem, useUpdateMenuItem, useDeleteMenuItem, MenuItemCategory, MenuItem } from "@workspace/api-client-react";
import { Coffee, LogOut, LayoutDashboard, UtensilsCrossed, ShoppingCart, Plus, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Admin Layout
export default function AdminDashboard() {
  const [location, setLocation] = useLocation();
  const { adminToken, logoutAdmin } = useAppStore();
  const [activeTab, setActiveTab] = useState<"menu" | "orders">("orders");

  // Redirect if not logged in
  if (!adminToken) {
    setLocation("/admin");
    return null;
  }

  const handleLogout = () => {
    logoutAdmin();
    setLocation("/admin");
  };

  const reqConfig = { request: { headers: { 'x-admin-token': adminToken } } };

  return (
    <div className="min-h-screen bg-secondary/20 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-card border-r border-border shadow-sm flex flex-col">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg">
            <Coffee className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl text-primary">CSB Admin</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
              activeTab === "orders" ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "text-foreground/70 hover:bg-secondary"
            }`}
          >
            <ShoppingCart className="w-5 h-5" /> Live Orders
          </button>
          <button 
            onClick={() => setActiveTab("menu")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
              activeTab === "menu" ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "text-foreground/70 hover:bg-secondary"
            }`}
          >
            <UtensilsCrossed className="w-5 h-5" /> Menu Manager
          </button>
        </nav>

        <div className="p-4 border-t border-border">
          <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
          <header className="mb-8">
            <h1 className="text-3xl font-display font-bold text-foreground">
              {activeTab === "orders" ? "Order Management" : "Menu Management"}
            </h1>
            <p className="text-muted-foreground mt-1">
              {activeTab === "orders" ? "View and manage incoming orders" : "Add, edit, or remove items from your menu"}
            </p>
          </header>

          {activeTab === "orders" ? <OrdersTab reqConfig={reqConfig} /> : <MenuTab reqConfig={reqConfig} />}
        </div>
      </main>
    </div>
  );
}

// ---------------------------------------------------------
// ORDERS TAB
// ---------------------------------------------------------
function OrdersTab({ reqConfig }: { reqConfig: any }) {
  const { data: orders, isLoading, refetch } = useGetOrders(reqConfig);

  if (isLoading) return <LoadingSpinner />;

  if (!orders || orders.length === 0) {
    return (
      <div className="bg-card rounded-2xl border border-dashed border-border p-12 text-center">
        <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h3 className="text-xl font-bold text-foreground">No orders yet</h3>
        <p className="text-muted-foreground">Orders placed by customers will appear here.</p>
        <Button variant="outline" className="mt-4" onClick={() => refetch()}>Refresh List</Button>
      </div>
    );
  }

  // Sort newest first assuming ID goes up
  const sortedOrders = [...orders].sort((a, b) => b.id - a.id);

  return (
    <div className="space-y-4">
      <div className="flex justify-end mb-4">
        <Button variant="outline" size="sm" onClick={() => refetch()}>Refresh Orders</Button>
      </div>
      {sortedOrders.map((order) => (
        <div key={order.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="font-mono font-bold text-lg">#{order.id}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide
                  ${order.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                    order.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 
                    'bg-blue-100 text-blue-700'}`
                }>
                  {order.status}
                </span>
              </div>
              <h3 className="font-bold text-foreground">{order.customerName}</h3>
              <p className="text-sm text-muted-foreground">📞 {order.customerPhone}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground mb-1">Total Amount</p>
              <p className="text-2xl font-bold text-accent">₹{order.totalAmount}</p>
            </div>
          </div>

          <div className="bg-secondary/30 rounded-xl p-4 mb-4">
            <h4 className="text-sm font-semibold mb-2 uppercase tracking-wide text-muted-foreground">Items</h4>
            <ul className="space-y-2">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex justify-between text-sm font-medium">
                  <span>{item.quantity}x {item.name}</span>
                  <span className="text-muted-foreground">₹{item.price * item.quantity}</span>
                </li>
              ))}
            </ul>
          </div>

          {order.notes && (
            <div className="text-sm bg-primary/5 p-3 rounded-lg border border-primary/10 text-primary">
              <span className="font-semibold">Notes:</span> {order.notes}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------
// MENU TAB
// ---------------------------------------------------------
function MenuTab({ reqConfig }: { reqConfig: any }) {
  const { data: menuItems, isLoading, refetch } = useGetMenuItems();
  const { toast } = useToast();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const { mutate: createItem, isPending: isCreating } = useCreateMenuItem(reqConfig);
  const { mutate: updateItem, isPending: isUpdating } = useUpdateMenuItem(reqConfig);
  const { mutate: deleteItem } = useDeleteMenuItem(reqConfig);

  const handleOpenForm = (item?: MenuItem) => {
    setEditingItem(item || null);
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
    if(confirm("Are you sure you want to delete this item?")) {
      deleteItem({ id }, {
        onSuccess: () => {
          toast({ title: "Deleted", description: "Menu item removed." });
          refetch();
        },
        onError: () => toast({ title: "Error", description: "Failed to delete item.", variant: "destructive" })
      });
    }
  };

  const onFormSubmit = (data: any) => {
    const payload = {
      ...data,
      price: Number(data.price),
      isPopular: data.isPopular === "true" || data.isPopular === true,
      isAvailable: data.isAvailable === "true" || data.isAvailable === true,
    };

    if (editingItem) {
      updateItem({ id: editingItem.id, data: payload }, {
        onSuccess: () => {
          toast({ title: "Updated", description: "Menu item updated successfully." });
          setIsFormOpen(false);
          refetch();
        },
        onError: (err: any) => toast({ title: "Error", description: err.message || "Failed to update", variant: "destructive" })
      });
    } else {
      createItem({ data: payload }, {
        onSuccess: () => {
          toast({ title: "Created", description: "New menu item added." });
          setIsFormOpen(false);
          refetch();
        },
        onError: (err: any) => toast({ title: "Error", description: err.message || "Failed to create", variant: "destructive" })
      });
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6 bg-card p-4 rounded-2xl shadow-sm border border-border">
        <div className="text-sm text-muted-foreground font-medium">
          Total Items: {menuItems?.length || 0}
        </div>
        <Button onClick={() => handleOpenForm()} className="bg-primary hover:bg-primary/90 text-white rounded-xl shadow-md">
          <Plus className="w-4 h-4 mr-2" /> Add Menu Item
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {menuItems?.map(item => (
          <div key={item.id} className="bg-card rounded-2xl border border-border p-5 flex flex-col group hover:shadow-lg transition-all">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-bold px-2.5 py-1 bg-secondary rounded-lg uppercase tracking-wider text-secondary-foreground">
                {item.category}
              </span>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleOpenForm(item)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(item.id)} className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <h3 className="font-display font-bold text-lg mb-1">{item.name}</h3>
            <p className="text-accent font-bold mb-3">₹{item.price}</p>
            <p className="text-sm text-muted-foreground flex-1 line-clamp-2">{item.description}</p>
            
            <div className="mt-4 flex gap-2">
              <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${item.isAvailable ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                {item.isAvailable ? 'Available' : 'Unavailable'}
              </span>
              {item.isPopular && (
                <span className="text-[10px] px-2 py-1 rounded-full font-bold uppercase bg-amber-100 text-amber-700 flex items-center gap-1">
                  Popular
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {isFormOpen && (
        <MenuFormDialog 
          item={editingItem} 
          onClose={() => setIsFormOpen(false)} 
          onSubmit={onFormSubmit} 
          isPending={isCreating || isUpdating}
        />
      )}
    </div>
  );
}

// Menu Form Component
function MenuFormDialog({ item, onClose, onSubmit, isPending }: any) {
  const [formData, setFormData] = useState({
    name: item?.name || "",
    price: item?.price || "",
    description: item?.description || "",
    category: item?.category || MenuItemCategory.Tea,
    imageUrl: item?.imageUrl || "",
    isPopular: item?.isPopular || false,
    isAvailable: item?.isAvailable ?? true,
  });

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card border-border rounded-2xl p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex justify-between items-center bg-secondary/30">
          <DialogTitle className="text-xl font-display font-bold">
            {item ? "Edit Menu Item" : "Add Menu Item"}
          </DialogTitle>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Name</label>
            <Input name="name" value={formData.name} onChange={handleChange} required className="rounded-xl border-border bg-white" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Price (₹)</label>
              <Input name="price" type="number" min="0" step="1" value={formData.price} onChange={handleChange} required className="rounded-xl border-border bg-white" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Category</label>
              <select 
                name="category" 
                value={formData.category} 
                onChange={handleChange} 
                className="flex h-10 w-full items-center justify-between rounded-xl border border-border bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {Object.values(MenuItemCategory).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold">Description</label>
            <Textarea name="description" value={formData.description} onChange={handleChange} className="rounded-xl border-border bg-white resize-none" rows={2} />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold">Image URL (Optional)</label>
            <Input name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://..." className="rounded-xl border-border bg-white" />
          </div>
          
          <div className="flex gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
              <input type="checkbox" name="isAvailable" checked={formData.isAvailable} onChange={handleChange} className="rounded w-4 h-4 text-primary border-border focus:ring-primary" />
              Available
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-sm font-medium">
              <input type="checkbox" name="isPopular" checked={formData.isPopular} onChange={handleChange} className="rounded w-4 h-4 text-primary border-border focus:ring-primary" />
              Mark Popular
            </label>
          </div>

          <DialogFooter className="pt-4 border-t border-border mt-6 flex gap-3 sm:justify-end">
            <Button type="button" variant="outline" onClick={onClose} className="rounded-xl">Cancel</Button>
            <Button type="submit" disabled={isPending} className="rounded-xl bg-primary text-white">
              {isPending ? "Saving..." : "Save Item"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );
}
