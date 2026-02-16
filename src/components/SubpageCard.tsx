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
      data-oid="8hrc98:"
    >
      <div className="relative h-48 overflow-hidden" data-oid="dqm-_bi">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          data-oid="4sh_x:y"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"
          data-oid="xu34lab"
        />
      </div>
      <div className="p-5" data-oid="1yb20u.">
        <h3
          className="text-xl font-bold text-primary group-hover:text-secondary transition-colors flex items-center gap-2"
          data-oid="abbqg45"
        >
          {title}
          <ChevronRight
            className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
            data-oid="vbi1muq"
          />
        </h3>
        <p className="text-muted-foreground mt-2 text-sm" data-oid="pn6ku45">
          {description}
        </p>
      </div>
    </Link>
  );
}
