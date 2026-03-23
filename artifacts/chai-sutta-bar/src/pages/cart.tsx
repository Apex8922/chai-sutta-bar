import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store";
import { useCreateOrder } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerPhone: z.string().min(10, "Valid phone number required"),
  notes: z.string().optional(),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CartPage() {
  const [, setLocation] = useLocation();
  const { cart, removeFromCart, updateQuantity, clearCart } = useAppStore();
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = useState(false);

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
  });

  const { mutate: placeOrder, isPending } = useCreateOrder({
    mutation: {
      onSuccess: () => {
        setIsSuccess(true);
        clearCart();
        toast({
          title: "Order Placed Successfully!",
          description: "We'll start preparing your order right away.",
        });
      },
      onError: (err) => {
        toast({
          title: "Order Failed",
          description: "There was an issue placing your order. Please try again.",
          variant: "destructive",
        });
      }
    }
  });

  const onSubmit = (data: CheckoutForm) => {
    if (cart.length === 0) return;
    
    placeOrder({
      data: {
        ...data,
        items: cart.map(({ menuItemId, name, price, quantity }) => ({
          menuItemId, name, price, quantity
        })),
        totalAmount
      }
    });
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-md w-full bg-card rounded-3xl p-8 text-center shadow-xl border border-border"
          >
            <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">Order Confirmed!</h2>
            <p className="text-muted-foreground mb-8">
              Thank you for choosing Chai Sutta Bar. Your kulhad of happiness is being prepared.
            </p>
            <Button 
              onClick={() => setLocation("/")}
              className="w-full rounded-xl py-6 text-lg bg-primary hover:bg-primary/90"
            >
              Return Home
            </Button>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="flex-1 pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <h1 className="text-4xl font-display font-bold text-foreground mb-8 flex items-center gap-4">
            <ShoppingBag className="w-8 h-8 text-primary" /> Your Cart
          </h1>

          {cart.length === 0 ? (
            <div className="bg-card rounded-3xl p-16 text-center shadow-sm border border-border border-dashed">
              <div className="bg-secondary/50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-primary/40">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Your cart is empty</h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Looks like you haven't added anything yet. Discover our delicious menu and start adding items!
              </p>
              <Link href="/menu">
                <Button size="lg" className="rounded-full px-8 bg-accent hover:bg-accent/90">
                  Browse Menu
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Cart Items */}
              <div className="lg:col-span-7 space-y-4">
                <AnimatePresence>
                  {cart.map((item) => (
                    <motion.div
                      key={item.menuItemId}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-card p-4 sm:p-6 rounded-2xl shadow-sm border border-border flex flex-col sm:flex-row items-start sm:items-center gap-6"
                    >
                      <div className="flex-1 w-full">
                        <h3 className="font-display font-bold text-lg text-foreground">{item.name}</h3>
                        <p className="text-accent font-semibold mt-1">₹{item.price}</p>
                      </div>

                      <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                        <div className="flex items-center bg-secondary/50 rounded-xl p-1 border border-border">
                          <button 
                            onClick={() => updateQuantity(item.menuItemId, item.quantity - 1)}
                            className="p-2 hover:bg-white rounded-lg transition-colors text-foreground"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center font-semibold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.menuItemId, item.quantity + 1)}
                            className="p-2 hover:bg-white rounded-lg transition-colors text-foreground"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="font-bold text-lg w-20 text-right">
                          ₹{item.price * item.quantity}
                        </div>

                        <button 
                          onClick={() => removeFromCart(item.menuItemId)}
                          className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Checkout Form */}
              <div className="lg:col-span-5">
                <div className="bg-primary/5 rounded-3xl p-6 sm:p-8 border border-primary/10 sticky top-32">
                  <h2 className="text-2xl font-display font-bold text-foreground mb-6">Order Summary</h2>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal ({cart.length} items)</span>
                      <span>₹{totalAmount}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Taxes & Fees</span>
                      <span>Calculated at store</span>
                    </div>
                    <div className="h-px bg-border my-4" />
                    <div className="flex justify-between text-xl font-bold text-foreground">
                      <span>Total</span>
                      <span className="text-accent">₹{totalAmount}</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <Input 
                        placeholder="Your Name" 
                        className="bg-white border-white rounded-xl focus:ring-primary/20 h-12"
                        {...register("customerName")}
                      />
                      {errors.customerName && <p className="text-destructive text-sm mt-1 ml-1">{errors.customerName.message}</p>}
                    </div>
                    
                    <div>
                      <Input 
                        placeholder="Phone Number" 
                        type="tel"
                        className="bg-white border-white rounded-xl focus:ring-primary/20 h-12"
                        {...register("customerPhone")}
                      />
                      {errors.customerPhone && <p className="text-destructive text-sm mt-1 ml-1">{errors.customerPhone.message}</p>}
                    </div>

                    <div>
                      <Textarea 
                        placeholder="Any special requests? (e.g. less sugar, extra hot)" 
                        className="bg-white border-white rounded-xl focus:ring-primary/20 resize-none"
                        rows={3}
                        {...register("notes")}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isPending}
                      className="w-full h-14 text-lg rounded-xl mt-4 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:-translate-y-1"
                    >
                      {isPending ? "Processing..." : (
                        <span className="flex items-center gap-2">
                          Place Order <ArrowRight className="w-5 h-5" />
                        </span>
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      <Footer />
    </div>
  );
}
