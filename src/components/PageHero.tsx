interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
}

export function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <div
      className="relative h-[300px] md:h-[400px] overflow-hidden"
      data-oid="nq6_hm0"
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
        data-oid="moq5bm9"
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/20"
        data-oid="8e3k3o8"
      />

      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        data-oid="lw784l0"
      >
        <h1
          className="text-4xl md:text-6xl font-bold text-primary-foreground mb-2"
          data-oid="d-s56_4"
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="text-xl md:text-2xl text-secondary font-semibold"
            data-oid="z0pf9c-"
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
