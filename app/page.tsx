import { ChevronLeft, ChevronRight, Apple, Smartphone, Watch, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative w-full rounded-[2rem] overflow-hidden bg-[#1e293b] text-white shadow-2xl hover:shadow-blue-900/20 transition-shadow duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-transparent"></div>
        <div className="relative z-10 px-12 py-16 md:py-24 flex items-center justify-between">
          <div className="space-y-6 max-w-xl">
            <p className="text-blue-300 font-medium tracking-wide">Best Deal Online on smart watches</p>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
              SMART WEARABLE.
            </h1>
            <p className="text-2xl font-semibold text-blue-200">UP to 80% OFF</p>
          </div>
          {/* Placeholder for watch image */}
          <div className="hidden md:block w-72 h-72 bg-blue-800/30 rounded-full border-4 border-blue-500/20 shadow-[0_0_100px_rgba(59,130,246,0.3)] animate-pulse flex items-center justify-center">
            <Watch size={64} className="text-blue-300 opacity-50" />
          </div>
        </div>
        
        {/* Carousel Controls */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md h-12 w-12 shadow-lg">
            <ChevronLeft size={24} />
          </Button>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md h-12 w-12 shadow-lg">
            <ChevronRight size={24} />
          </Button>
        </div>
        
        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-12 z-20 flex gap-2">
          <div className="w-8 h-1.5 rounded-full bg-white"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
        </div>
      </section>

      {/* Smartphones Section */}
      <section className="space-y-6">
        <div className="flex justify-between items-end border-b border-slate-200 pb-2">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Grab the best deal on <span className="text-blue-600">Smartphones</span></h2>
          <Button variant="link" className="text-slate-500 font-semibold hover:text-blue-600">View All <ChevronRight size={16} /></Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {[
            { name: "Galaxy S22 Ultra", price: 32999, oldPrice: 74999, save: 32999 },
            { name: "Galaxy M13 (4GB | 64 GB )", price: 10499, oldPrice: 14999, save: 4500 },
            { name: "Galaxy M33 (4GB | 64 GB )", price: 16999, oldPrice: 24999, save: 8000 },
            { name: "Galaxy M53 (4GB | 64 GB )", price: 31999, oldPrice: 40999, save: 9000 },
            { name: "Galaxy S22 Ultra", price: 67999, oldPrice: 85999, save: 18000 },
          ].map((item, i) => (
            <Card key={i} className="group overflow-hidden rounded-3xl border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 bg-white cursor-pointer relative">
              <Badge className="absolute top-4 right-4 z-10 bg-[#0e74b5] hover:bg-blue-700 text-white rounded-xl px-3 py-1 font-bold shadow-md">
                56% OFF
              </Badge>
              <CardContent className="p-5 space-y-4">
                <div className="aspect-square bg-slate-50 rounded-2xl flex items-center justify-center p-4 mb-4 group-hover:bg-blue-50 transition-colors">
                  <Smartphone size={48} className="text-slate-300 group-hover:text-[#0e74b5] transition-colors" />
                </div>
                <h3 className="font-semibold text-slate-800 line-clamp-1">{item.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg">₹{item.price.toLocaleString()}</span>
                  <span className="text-xs text-slate-400 line-through">₹{item.oldPrice.toLocaleString()}</span>
                </div>
                <div className="pt-2 border-t border-slate-100 text-sm font-semibold text-green-500">
                  Save - ₹{item.save.toLocaleString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Top Categories */}
      <section className="space-y-6">
        <div className="flex justify-between items-end border-b border-slate-200 pb-2">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Shop From <span className="text-blue-600">Top Categories</span></h2>
          <Button variant="link" className="text-slate-500 font-semibold hover:text-blue-600">View All <ChevronRight size={16} /></Button>
        </div>
        
        <div className="flex justify-between items-center overflow-x-auto pb-4 gap-6 no-scrollbar">
          {['Mobile', 'Cosmetics', 'Electronics', 'Furniture', 'Watches', 'Decor', 'Accessories'].map((cat, i) => (
            <div key={i} className="flex flex-col items-center gap-3 cursor-pointer group">
              <div className="w-32 h-32 rounded-full bg-slate-100 flex items-center justify-center shadow-sm group-hover:shadow-lg group-hover:-translate-y-2 transition-all duration-300 group-hover:bg-blue-50 border-4 border-white">
                <div className="w-12 h-12 rounded-full bg-slate-200 group-hover:bg-blue-300 transition-colors"></div>
              </div>
              <span className="font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">{cat}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Electronics Brands */}
      <section className="space-y-6">
        <div className="flex justify-between items-end border-b border-slate-200 pb-2">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Top <span className="text-blue-600">Electronics Brands</span></h2>
          <Button variant="link" className="text-slate-500 font-semibold hover:text-blue-600">View All <ChevronRight size={16} /></Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#333333] rounded-[2rem] p-8 flex justify-between items-center text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer">
            <div className="space-y-4">
              <Badge variant="outline" className="text-white border-white/20 bg-white/10 rounded-xl px-4 py-1">IPHONE</Badge>
              <div className="flex items-center gap-2"><Apple size={32} /></div>
              <p className="text-xl font-bold tracking-tight">UP to 80% OFF</p>
            </div>
            <div className="w-24 h-32 bg-white/10 rounded-xl animate-pulse"></div>
          </div>
          
          <div className="bg-[#fff4d1] rounded-[2rem] p-8 flex justify-between items-center text-slate-800 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer">
            <div className="space-y-4">
              <Badge className="bg-yellow-400 hover:bg-yellow-500 text-black rounded-xl px-4 py-1 border-none">REALME</Badge>
              <h3 className="text-4xl font-extrabold">realme</h3>
              <p className="text-xl font-bold tracking-tight">UP to 80% OFF</p>
            </div>
            <div className="w-24 h-32 bg-yellow-500/20 rounded-xl animate-pulse"></div>
          </div>

          <div className="bg-[#ffe5d9] rounded-[2rem] p-8 flex justify-between items-center text-slate-800 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer">
            <div className="space-y-4">
              <Badge className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-4 py-1 border-none">XIAOMI</Badge>
              <h3 className="text-4xl font-extrabold text-[#ff6700]">mi</h3>
              <p className="text-xl font-bold tracking-tight">UP to 80% OFF</p>
            </div>
            <div className="w-24 h-32 bg-orange-500/20 rounded-xl animate-pulse"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
