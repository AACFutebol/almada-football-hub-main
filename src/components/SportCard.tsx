import { Link } from "react-router-dom";

interface SportCardProps {
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

export function SportCard({ title, subtitle, image, link }: SportCardProps) {
  return (
    <Link to={link} className="card-sport block group" data-oid="spzsmbp">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        data-oid="..i_4_-"
      />

      <div className="card-sport-overlay" data-oid="rnazo7t">
        <h2
          className="text-3xl font-bold text-primary-foreground"
          data-oid="9k8cn:3"
        >
          {title}
        </h2>
        <p className="text-primary-foreground/90" data-oid="_xvh98c">
          {subtitle}
        </p>
      </div>
    </Link>
  );
}
