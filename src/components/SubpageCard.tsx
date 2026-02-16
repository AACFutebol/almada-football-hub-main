import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface SubpageCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export function SubpageCard({
  title,
  description,
  image,
  link,
}: SubpageCardProps) {
  return (
    <Link
      to={link}
      className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
      data-oid="barqh2r"
    >
      <div className="relative h-48 overflow-hidden" data-oid="h5lpw..">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          data-oid="346tps_"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"
          data-oid="hecg8cz"
        />
      </div>
      <div className="p-5" data-oid="s0nt7yy">
        <h3
          className="text-xl font-bold text-primary group-hover:text-secondary transition-colors flex items-center gap-2"
          data-oid="kmny57a"
        >
          {title}
          <ChevronRight
            className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
            data-oid="mda58-l"
          />
        </h3>
        <p className="text-muted-foreground mt-2 text-sm" data-oid="k5w0gbl">
          {description}
        </p>
      </div>
    </Link>
  );
}
