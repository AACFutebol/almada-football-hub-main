import { Mail, MapPin } from "lucide-react";

interface ContactCardProps {
  title: string;
  location: string;
  email: string;
}

export function ContactCard({ title, location, email }: ContactCardProps) {
  return (
    <div className="contact-item" data-oid="v99eh4q">
      <h3 className="font-bold text-primary" data-oid="appj69z">
        {title}
      </h3>
      <p
        className="text-muted-foreground text-sm flex items-center gap-2 mt-1"
        data-oid="ini3maj"
      >
        <MapPin size={14} data-oid="npaz-52" />
        {location}
      </p>
      <a
        href={`mailto:${email}`}
        className="text-primary hover:text-secondary transition-colors text-sm flex items-center gap-2 mt-1"
        data-oid="-sukx1-"
      >
        <Mail size={14} data-oid="yr6ttke" />
        {email}
      </a>
    </div>
  );
}
