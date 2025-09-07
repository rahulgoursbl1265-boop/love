"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter } from 'lucide-react';

export default function ProductFilters() {
  return (
    <div className="flex items-center gap-4">
       <Filter className="h-5 w-5 text-muted-foreground" />
      <Select>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="featured">Featured</SelectItem>
          <SelectItem value="newest">Newest</SelectItem>
          <SelectItem value="price-asc">Price: Low to High</SelectItem>
          <SelectItem value="price-desc">Price: High to Low</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          <SelectItem value="home-decor">Home Decor</SelectItem>
          <SelectItem value="office">Office</SelectItem>
          <SelectItem value="electronics">Electronics</SelectItem>
          <SelectItem value="gadgets">Gadgets</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
