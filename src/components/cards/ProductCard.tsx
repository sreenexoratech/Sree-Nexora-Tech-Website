import React from 'react';
import { Link } from 'react-router-dom';
import type { ProductItem } from '../../types';
import { Button } from '../ui/Button';
import {
  Check,
  ExternalLink,
  Laptop,
  Sparkles,
  Layers,
  ShieldCheck,
  Clock,
  Eye
} from 'lucide-react';
import { cn } from '../../lib/utils';

export interface ProductCardProps {
  product: ProductItem;
  className?: string;
  onRequestDemo?: (product: ProductItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  className,
  onRequestDemo
}) => {
  return (
    <div
      className={cn(
        'group relative flex flex-col rounded-[18px] overflow-hidden',
        'bg-[#070D18]/85 border border-[#258BFF]/25 hover:border-[#00C8FF]/50',
        'backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5',
        'shadow-[0_12px_35px_-10px_rgba(3,5,10,0.85)] hover:shadow-[0_25px_60px_-15px_rgba(3,5,10,0.98),0_0_30px_rgba(0,200,255,0.2)]',
        className
      )}
    >
      {/* Product Mockup Header Preview */}
      <div className="relative min-h-[13.5rem] sm:min-h-[14.5rem] w-full bg-gradient-to-b from-[#0A1424] to-[#03050A] flex flex-col items-center justify-between p-3 sm:p-4 border-b border-[#0A1424] overflow-hidden">
        {/* Abstract Blueprint Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,139,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,139,255,0.08)_1px,transparent_1px)] bg-[size:20px_20px] opacity-40" />

        {/* Ambient Glow */}
        <div className="absolute -top-12 w-44 h-44 bg-[#00C8FF]/15 rounded-full blur-3xl group-hover:bg-[#00C8FF]/30 transition-colors duration-500" />

        {/* Category & Status Badges */}
        <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-1.5 mb-3">
          <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase bg-[#03050A]/90 text-[#00C8FF] border border-[#00C8FF]/30 backdrop-blur-md max-w-full">
            <Layers className="w-3 h-3 text-[#00C8FF] shrink-0" />
            <span className="truncate">{product.category}</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase bg-emerald-950/90 text-emerald-400 border border-emerald-500/30 backdrop-blur-md font-mono max-w-full">
            <ShieldCheck className="w-3 h-3 shrink-0" />
            <span className="truncate">{product.badge || product.status}</span>
          </span>
        </div>

        {/* Browser / Application Frame Mockup */}
        <div className="relative my-auto w-full max-w-[320px] sm:max-w-[350px] rounded-xl bg-[#03050A]/95 border border-[#258BFF]/30 shadow-2xl p-3 transform group-hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between pb-2 border-b border-[#0A1424] mb-2">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
              <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
              <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
            </span>
            <span className="flex items-center gap-1 text-[10px] font-mono text-[#00C8FF] font-semibold truncate max-w-[170px]">
              <Laptop className="w-3 h-3 text-[#00C8FF] shrink-0" aria-hidden="true" />
              <span className="truncate">{product.name} Cloud</span>
            </span>
          </div>

          <div className="space-y-1.5 font-mono">
            <div className="flex items-center justify-between gap-2 text-[9px] font-bold">
              <span className="px-1.5 py-0.5 bg-[#1264FF]/20 rounded border border-[#00C8FF]/30 text-[#00C8FF]">
                READY • v2.6
              </span>
              <span className="px-1.5 py-0.5 bg-emerald-950/80 rounded border border-emerald-500/30 text-emerald-300">
                99.9% UPTIME
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 pt-1" aria-hidden="true">
              <div className="h-8 bg-[#070D18] rounded p-1.5 border border-[#258BFF]/20 bg-[linear-gradient(90deg,rgba(0,200,255,0.28)_60%,transparent_60%)] bg-[length:100%_4px] bg-no-repeat bg-[position:6px_center]" />
              <div className="h-8 bg-[#070D18] rounded p-1.5 border border-[#258BFF]/20 bg-[linear-gradient(90deg,rgba(18,100,255,0.35)_55%,transparent_55%)] bg-[length:100%_4px] bg-no-repeat bg-[position:6px_center]" />
              <div className="h-8 bg-[#070D18] rounded p-1.5 border border-[#258BFF]/20 bg-[linear-gradient(90deg,rgba(148,163,184,0.35)_65%,transparent_65%)] bg-[length:100%_4px] bg-no-repeat bg-[position:6px_center]" />
            </div>
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="flex flex-col flex-grow p-6 sm:p-7 justify-between">
        <div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#F8FAFC] group-hover:text-[#00C8FF] transition-colors">
            <Link to={`/products/${product.slug}`} className="hover:underline">
              {product.name}
            </Link>
          </h3>
          <p className="text-xs font-medium text-[#00C8FF] mt-1 font-mono">
            {product.tagline}
          </p>

          <p className="mt-3.5 text-xs sm:text-sm text-[#AAB7C8] leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Main Features */}
          <div className="mt-5 space-y-2">
            <div className="text-[11px] font-bold text-[#C0C7D1] uppercase tracking-wider mb-2 font-mono">
              Main Capabilities:
            </div>
            {product.features.slice(0, 4).map((feature, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-[#F8FAFC]">
                <Check className="w-3.5 h-3.5 text-[#00C8FF] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span className="line-clamp-1">{feature}</span>
              </div>
            ))}
          </div>

          {/* Specifications Pills */}
          {product.specs && (
            <div className="mt-5 pt-4 border-t border-[#0A1424] flex flex-wrap gap-1.5">
              {product.specs.slice(0, 3).map((spec, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#03050A] text-[#AAB7C8] border border-[#258BFF]/20"
                >
                  <strong className="text-[#00C8FF] font-semibold">{spec.label}:</strong> {spec.value}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* 3 Explicit Buttons: View Details, Live Demo, Request a Demo */}
        <div className="mt-6 pt-5 border-t border-[#0A1424] space-y-2.5">
          {/* Top Row: Request a Demo (Primary Highlight) */}
          <Button
            onClick={() => {
              if (onRequestDemo) {
                onRequestDemo(product);
              } else {
                window.location.href = `/contact?demo=${product.slug}`;
              }
            }}
            variant="glow"
            size="sm"
            fullWidth
            leftIcon={<Sparkles className="w-3.5 h-3.5 text-white" />}
          >
            Request a Demo
          </Button>

          {/* Bottom Row: View Details + Live Demo / Demo Coming Soon */}
          <div className="grid grid-cols-2 gap-2">
            <Button
              href={`/products/${product.slug}`}
              variant="outline"
              size="sm"
              className="text-xs"
              aria-label={`View details for ${product.name}`}
              leftIcon={<Eye className="w-3.5 h-3.5" />}
            >
              View Details
            </Button>

            {product.hasLiveDemo && product.demoUrl ? (
              <Button
                href={product.demoUrl}
                isExternal
                variant="secondary"
                size="sm"
                className="text-xs text-[#00C8FF] hover:text-white"
                aria-label={`Open live demo for ${product.name}`}
                rightIcon={<ExternalLink className="w-3 h-3" />}
              >
                Live Demo
              </Button>
            ) : (
              <div
                className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-2 py-2 rounded-xl bg-[#03050A] border border-[#258BFF]/25 text-amber-400 select-none cursor-default font-mono"
                title="Public sandbox not configured. Request a private live demo to experience the software."
              >
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Demo Coming Soon</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
