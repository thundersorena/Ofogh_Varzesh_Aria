import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BlogArticle } from '../../data/blog';
import { SafeImage } from '../ui/SafeImage';

interface BlogCardProps {
  article: BlogArticle;
}

export function BlogCard({ article }: BlogCardProps) {
  return (
    <Link
      to={`/blog/${article.slug}`}
      className="group flex flex-col rounded-2xl bg-white border border-[#111111]/12 hover:border-[#F58220] transition-colors duration-200 overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1A1A]">
        <SafeImage
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          wrapperClassName="w-full h-full"
        />
      </div>

      <div className="p-6 flex flex-col flex-1 justify-between gap-5">
        <div className="space-y-3">
          {/* Clean zero-pill unboxed metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#777777]">
            <span className="font-medium text-[#F58220]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.datePlaceholder}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
          </div>

          <h3 className="text-lg font-bold text-[#111111] group-hover:text-[#F58220] transition-colors leading-snug">
            {article.title}
          </h3>

          <p className="text-sm text-[#555555] leading-relaxed line-clamp-2">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-4 border-t border-[#111111]/8 flex items-center justify-between text-xs font-semibold text-[#111111] group-hover:text-[#F58220] transition-colors">
          <span>مطالعه مقاله</span>
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
