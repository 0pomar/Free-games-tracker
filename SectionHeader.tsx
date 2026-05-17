import { type LucideIcon } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  count?: number;
  icon: LucideIcon;
  iconColor?: string;
  id?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  count,
  icon: Icon,
  iconColor = 'text-accent-cyan',
  id,
}: SectionHeaderProps) {
  return (
    <div id={id} className="flex items-start justify-between mb-6 scroll-mt-20">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-bg-card border border-border-subtle">
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div>
          <h2 className="font-display text-2xl font-black text-text-primary flex items-center gap-3">
            {title}
            {count !== undefined && (
              <span className="text-sm font-mono font-normal text-text-muted bg-bg-card border border-border-subtle px-2 py-0.5 rounded-full">
                {count}
              </span>
            )}
          </h2>
          {subtitle && <p className="text-text-secondary text-sm mt-0.5">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
