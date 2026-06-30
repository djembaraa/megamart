import { Search, MapPin, Truck, Tag, Menu, User, ShoppingCart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="hidden md:flex justify-between items-center px-8 py-2 bg-slate-50 text-xs text-slate-500 font-medium">
        <div>Welcome to worldwide MegaMart!</div>
        <div className="flex gap-6">
          <div className="flex items-center gap-1 hover:text-blue-600 cursor-pointer transition-colors"><MapPin size={14} className="text-blue-600" /> Deliver to 423651</div>
          <div className="flex items-center gap-1 hover:text-blue-600 cursor-pointer transition-colors"><Truck size={14} className="text-blue-600" /> Track your order</div>
          <div className="flex items-center gap-1 hover:text-blue-600 cursor-pointer transition-colors"><Tag size={14} className="text-blue-600" /> All Offers</div>
        </div>
      </div>

      {/* Main Header */}
      <div className="flex items-center justify-between px-4 md:px-8 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="bg-blue-100 p-2 rounded-xl text-blue-600">
            <Menu size={24} />
          </div>
          <h1 className="text-2xl font-bold text-blue-600 tracking-tight">MegaMart</h1>
        </div>

        <div className="hidden md:flex flex-1 max-w-2xl px-8">
          <div className="relative w-full shadow-sm hover:shadow-md transition-shadow rounded-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input 
              type="text" 
              placeholder="Search essentials, groceries and more..." 
              className="w-full pl-11 rounded-full bg-slate-50 border-slate-200 focus-visible:ring-blue-500/20 focus-visible:border-blue-500 h-12"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" className="rounded-full font-semibold hover:bg-blue-50 hover:text-blue-700 transition-colors hidden md:flex">
            <User size={18} className="mr-2" /> Sign Up/Sign In
          </Button>
          <Button variant="ghost" className="rounded-full font-semibold hover:bg-blue-50 hover:text-blue-700 transition-colors">
            <ShoppingCart size={18} className="mr-2" /> Cart
          </Button>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="hidden md:flex items-center gap-3 px-8 py-3 overflow-x-auto no-scrollbar border-b border-slate-50">
        {[
          { name: "Groceries", active: true },
          { name: "Premium Fruits" },
          { name: "Home & Kitchen" },
          { name: "Fashion" },
          { name: "Electronics" },
          { name: "Beauty" },
          { name: "Home Improvement" },
          { name: "Sports, Toys & Luggage" },
        ].map((cat, i) => (
          <DropdownMenu key={i}>
            <DropdownMenuTrigger 
              className={`inline-flex items-center justify-center rounded-full px-5 py-5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md outline-none
                ${cat.active ? 'bg-blue-600 text-white shadow-blue-600/20 hover:bg-blue-700' : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700'}`}
            >
              {cat.name} <ChevronDown size={14} className="ml-1 opacity-70" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="rounded-2xl shadow-xl p-2 border-slate-100">
              <DropdownMenuItem className="rounded-xl hover:bg-blue-50 focus:bg-blue-50 cursor-pointer">All {cat.name}</DropdownMenuItem>
              <DropdownMenuItem className="rounded-xl hover:bg-blue-50 focus:bg-blue-50 cursor-pointer">Popular Items</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ))}
      </div>
    </header>
  );
}
