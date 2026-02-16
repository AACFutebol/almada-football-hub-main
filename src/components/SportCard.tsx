import { Link } from "react-router-dom";

interface SportCardProps {
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

export function SportCard({ title, subtitle, image, link }: SportCardProps) {
  return (
    <Link to={link} className="card-sport block group" data-oid="tp9l17.">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        data-oid="7f153f8"
      />

      <div className="card-sport-overlay" data-oid="ciyy14k">
        <h2
          className="text-3xl font-bold text-primary-foreground"
          data-oid="s8yrc_x"
        >
          {title}
        </h2>
        <p className="text-primary-foreground/90" data-oid="6q3pg2:">
          {subtitle}
        </p>
      </div>
    </Link>
  );
}
