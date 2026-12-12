import { Search, X } from 'lucide-react';
import { FLOORING_CATEGORIES } from '../../data/categories';
import { cn } from '../../lib/utils';

interface ProductFiltersProps {
  selectedCategory: string;
  searchQuery: string;
  onCategoryChange: (slug: string) => void;
  onSearchChange: (query: string) => void;
  totalCount: number;
}

export function ProductFilters({
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  totalCount,
}: ProductFiltersProps) {
  return (
    <div className="space-y-6 pb-8 border-b border-[#111111]/12">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full lg:max-w-md">
          <Search
            className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#777777]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="جستجو در نام یا کاربرد محصول..."
            aria-label="جستجوی محصولات"
            className="w-full h-11 pr-10 pl-10 rounded-xl bg-white border border-[#111111]/20 text-sm text-[#111111] placeholder:text-[#777777] focus:outline-none focus:border-[#F58220] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="پاک کردن جستجو"
              className="absolute left-2 top-1/2 -translate-y-1/2 h-7 w-7 inline-flex items-center justify-center text-[#777777] hover:text-[#111111] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <p className="text-xs sm:text-sm text-[#555555] tabular-nums">
          نمایش <span className="font-semibold text-[#111111]">{totalCount}</span> محصول نمونه در کاتالوگ
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="فیلتر دسته‌بندی محصولات">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => onCategoryChange('all')}
          className={cn(
            'min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer',
            selectedCategory === 'all'
              ? 'bg-[#111111] border-[#111111] text-white'
              : 'bg-white border-[#111111]/15 text-[#444444] hover:border-[#F58220] hover:text-[#111111]',
          )}
        >
          همه دسته‌بندی‌ها
        </button>

        {FLOORING_CATEGORIES.map((category) => {
          const active = selectedCategory === category.slug;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onCategoryChange(category.slug)}
              className={cn(
                'min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                active
                  ? 'bg-[#F58220] border-[#F58220] text-[#111111] font-semibold'
                  : 'bg-white border-[#111111]/15 text-[#444444] hover:border-[#F58220] hover:text-[#111111]',
              )}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
