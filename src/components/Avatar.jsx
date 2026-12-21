import { initials } from '../lib/utils';

export function Avatar({ src, name, size = 'md', className = '' }) {
  const sizes = { sm: 'h-8 w-8 text-[10px]', md: 'h-10 w-10 text-xs', lg: 'h-14 w-14 text-sm', xl: 'h-24 w-24 text-xl' };
  const base = `inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/10 text-gray-200 ring-1 ring-white/10 ${sizes[size] || sizes.md} ${className}`;
  if (src) return <img src={src} alt={name || 'Avatar'} className={`${base} object-cover`} />;
  return <div className={base}><span className="font-semibold">{initials(name)}</span></div>;
}
