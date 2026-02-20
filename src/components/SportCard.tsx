import { Link } from "react-router-dom";

interface SportCardProps {
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

export function SportCard({ title, subtitle, image, link }: SportCardProps) {
  return (
    <Link to={link} className="card-sport block group" data-oid="yuyon_n">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        data-oid="j4.paqm"
      />

      <div className="card-sport-overlay" data-oid="bgy7.o.">
        <h2
          className="text-3xl font-bold text-primary-foreground"
          data-oid=":w6y0n9"
        >
          {title}
        </h2>
        <p className="text-primary-foreground/90" data-oid="2uqh1w2">
          {subtitle}
        </p>
      </div>
    </Link>
  );
}
