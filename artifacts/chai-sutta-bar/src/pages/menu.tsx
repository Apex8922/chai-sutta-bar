import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetMenuItems } from "@workspace/api-client-react";
import { MenuItemCategory, MenuItem } from "@workspace/api-client-react";
import { useAppStore } from "@/store";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Plus, Check, ShoppingBag, Coffee, Search, Flame } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";

export default function MenuPage() {
  const { data: menuItems, isLoading } = useGetMenuItems();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  const categories = ["All", ...Object.values(MenuItemCategory)];

  const filteredItems = useMemo(() => {
    if (!menuItems) return [];
    let items = menuItems.filter(item => item.isAvailable);
    
    if (activeCategory !== "All") {
      items = items.filter(item => item.category === activeCategory);
    }
    
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(item => 
        item.name.toLowerCase().includes(q) || 
        (item.description && item.description.toLowerCase().includes(q))
      );
    }
    
    return items;
  }, [menuItems, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="flex-1 pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4">Our Menu</h1>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our carefully crafted selection of beverages and bites.
            </p>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 bg-card p-4 rounded-2xl shadow-sm border border-border">
            {/* Category Pills */}
            <div className="flex overflow-x-auto pb-2 md:pb-0 w-full md:w-auto hide-scrollbar gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                    activeCategory === cat 
                      ? "bg-primary text-white shadow-md shadow-primary/20 scale-105" 
                      : "bg-secondary/50 text-foreground hover:bg-secondary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground" />
              </div>
              <Input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-full rounded-xl bg-background border-border focus:ring-accent"
              />
            </div>
          </div>

          {/* Menu Grid */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-primary">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
              <p>Loading the goodness...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-24 bg-card rounded-3xl border border-dashed border-border">
              <Coffee className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-2xl font-bold text-foreground mb-2">No items found</h3>
              <p className="text-muted-foreground">Try selecting a different category or adjusting your search.</p>
              <Button 
                variant="outline" 
                className="mt-6 rounded-full"
                onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence>
                {filteredItems.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}

        </div>
      </div>

      <Footer />
    </div>
  );
}

function MenuItemCard({ item }: { item: MenuItem }) {
  const { addToCart } = useAppStore();
  const { toast } = useToast();
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    addToCart({
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      imageUrl: item.imageUrl
    });
    
    setIsAdded(true);
    toast({
      title: "Added to Cart",
      description: `${item.name} has been added to your order.`,
      duration: 2000,
    });
    
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-card rounded-2xl flex flex-col h-full overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 border border-border/60 hover:border-primary/20 transition-all duration-300 group"
    >
      {/* Optional Image Area - showing placeholder pattern if no image */}
      <div className={`h-40 w-full relative flex items-center justify-center overflow-hidden ${item.imageUrl ? 'bg-black' : 'bg-secondary/40'}`}>
        {item.isPopular && (
          <div className="absolute top-3 left-3 z-10 bg-accent text-white text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full shadow-md flex items-center gap-1">
            <Flame className="w-3 h-3" /> Popular
          </div>
        )}
        
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <Coffee className="w-16 h-16 text-primary/10 group-hover:scale-110 transition-transform duration-500" />
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-display font-bold text-lg text-foreground leading-tight">
            {item.name}
          </h3>
          <span className="font-bold text-accent whitespace-nowrap bg-accent/10 px-2 py-1 rounded-lg text-sm">
            ₹{item.price}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-6 flex-1 line-clamp-3">
          {item.description || "A delicious addition to your day."}
        </p>
        
        <Button 
          onClick={handleAdd}
          className={`w-full rounded-xl flex items-center justify-center gap-2 transition-all duration-300 ${
            isAdded 
              ? "bg-emerald-500 hover:bg-emerald-600 text-white" 
              : "bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5"
          }`}
        >
          {isAdded ? (
            <><Check className="w-4 h-4" /> Added</>
          ) : (
            <><Plus className="w-4 h-4" /> Add to Cart</>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
