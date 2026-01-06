interface PageHeaderProps {
  badge?: string;
  title: string;
  description?: string;
}

export function PageHeader({ badge, title, description }: PageHeaderProps) {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.1)_0%,_transparent_50%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {badge && (
            <span className="inline-block px-4 py-2 rounded-full bg-primary-foreground/10 text-sm font-medium text-primary-foreground mb-6">
              {badge}
            </span>
          )}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            {title}
          </h1>
          {description && (
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
