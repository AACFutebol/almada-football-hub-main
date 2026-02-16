interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
}

export function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <div
      className="relative h-[300px] md:h-[400px] overflow-hidden"
      data-oid="-ff49yp"
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
        data-oid="vd952v5"
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/20"
        data-oid="ybzdh:x"
      />

      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        data-oid="q4smh2m"
      >
        <h1
          className="text-4xl md:text-6xl font-bold text-primary-foreground mb-2"
          data-oid="k6s7iwp"
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="text-xl md:text-2xl text-secondary font-semibold"
            data-oid="g2edyo."
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
