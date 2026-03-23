import { Link } from "wouter";
import { motion } from "framer-motion";
import { useGetMenuItems } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Coffee, Leaf, Flame, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Home() {
  const { data: menuItems, isLoading } = useGetMenuItems();
  const popularItems = menuItems?.filter(item => item.isPopular && item.isAvailable).slice(0, 3) || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" /> {/* Overlay for readability */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transform transition-transform duration-[20s] ease-linear hover:scale-100"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}csb-interior.webp)` }}
        />
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 text-center text-white mt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent/90 text-white text-sm font-bold tracking-wider uppercase mb-6 shadow-lg">
              Welcome to Araria's Favorite
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 drop-shadow-xl text-white">
              Chai Sutta Bar
            </h1>
            <p className="text-xl md:text-3xl font-light italic mb-10 max-w-2xl mx-auto drop-shadow-md text-white/90">
              "Cuddle the Kulhad"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/menu">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 py-6 text-lg font-semibold shadow-xl shadow-accent/25 hover:shadow-accent/40 transition-all hover:-translate-y-1">
                  Order Now <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <a href="#about">
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 rounded-full px-8 py-6 text-lg font-medium transition-all hover:-translate-y-1">
                  Our Story
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative wave divider */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <svg viewBox="0 0 1440 120" className="w-full h-auto text-background fill-current" preserveAspectRatio="none">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10"
            >
              <img 
                src={`${import.meta.env.BASE_URL}csb-sign.webp`} 
                alt="Chai Sutta Bar Araria Sign" 
                className="w-full h-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
                Brewing Happiness in Every Kulhad
              </h2>
              <div className="w-20 h-1 bg-accent rounded-full mb-8" />
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Welcome to Chai Sutta Bar Araria, where we serve more than just tea — we serve memories. Our signature Kulhad Chai brings the authentic earthy flavor of Indian traditions straight to your hands.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Whether you're looking for a quick snack, a refreshing cold beverage, or the perfect spot to hang out with friends, our warm ambiance and premium quality menu are designed to make you feel right at home.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl text-primary">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Authentic Taste</h4>
                    <p className="text-sm text-muted-foreground">Premium tea leaves</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl text-primary">
                    <Flame className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Freshly Baked</h4>
                    <p className="text-sm text-muted-foreground">Snacks made daily</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl text-primary">
                    <Coffee className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Eco-Friendly</h4>
                    <p className="text-sm text-muted-foreground">Served in Kulhads</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl text-primary">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">100% Quality</h4>
                    <p className="text-sm text-muted-foreground">Hygienic prep</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Items Preview */}
      <section className="py-24 bg-secondary/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground">Crowd Favorites</h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our most loved items that keep people coming back for more.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {popularItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card rounded-2xl p-6 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-accent/10 border border-border/50 hover:border-accent/30 transition-all group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-xl font-bold text-accent">₹{item.price}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-muted-foreground mb-6 line-clamp-2">
                    {item.description || "A classic favorite loved by all our customers."}
                  </p>
                  <Link href={`/menu?category=${item.category}`}>
                    <Button variant="outline" className="w-full rounded-xl border-primary/20 text-primary hover:bg-primary hover:text-white transition-colors">
                      View in Menu
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
          
          <div className="mt-16 text-center">
            <Link href="/menu">
              <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-primary hover:bg-primary/90">
                Explore Full Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
