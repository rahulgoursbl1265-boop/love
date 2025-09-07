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
          <SelectValue placeholder="Sort by / क्रमबद्ध करें" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="featured">Featured / विशेष रुप से प्रदर्शित</SelectItem>
          <SelectItem value="newest">Newest / नवीनतम</SelectItem>
          <SelectItem value="price-asc">Price: Low to High / मूल्य: कम से उच्च</SelectItem>
          <SelectItem value="price-desc">Price: High to Low / मूल्य: उच्च से कम</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Category / श्रेणी" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All / सभी</SelectItem>
          <SelectItem value="home-decor">Home Decor / गृह सज्जा</SelectItem>
          <SelectItem value="office">Office / कार्यालय</SelectItem>
          <SelectItem value="electronics">Electronics / इलेक्ट्रॉनिक्स</SelectItem>
          <SelectItem value="gadgets">Gadgets / गैजेट्स</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
