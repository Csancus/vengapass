import Image from "next/image";
import { clsx } from "clsx";

// Local photos and hosts allowed in next.config.ts images.remotePatterns; other editor-provided URLs render as a plain lazy <img>.
const OPTIMIZABLE = [/^\/(blog|places|top10)\/[^?#]+\.(webp|jpe?g|png|avif)$/, /^https:\/\/images\.unsplash\.com\//, /^https:\/\/vengapass\.com\/wp-content\/uploads\//, /^https:\/\/(?:jutxadykboxztvwyitux|yxsizvjjjmiphmezcmnf)\.supabase\.co\/storage\/v1\/object\/public\/media\//];

/** Fill-mode cover image for blog posts (parent must be relative and sized). */
export function Cover({ src, alt, sizes, priority, className }: { src: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  if (!src) return <div className={clsx("absolute inset-0 bg-gradient-to-br from-brand-600 to-magenta-500", className)} />;
  if (OPTIMIZABLE.some((r) => r.test(src))) return <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={clsx("object-cover", className)} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- host not in remotePatterns
    <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" className={clsx("absolute inset-0 h-full w-full object-cover", className)} />
  );
}
