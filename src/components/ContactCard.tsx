import { Mail, MapPin } from "lucide-react";

interface ContactCardProps {
  title: string;
  location: string;
  email: string;
}

export function ContactCard({ title, location, email }: ContactCardProps) {
  return (
    <div className="contact-item" data-oid="4g4yvn.">
      <h3 className="font-bold text-primary" data-oid="aq5-dz.">
        {title}
      </h3>
      <p
        className="text-muted-foreground text-sm flex items-center gap-2 mt-1"
        data-oid="c70o5fh"
      >
        <MapPin size={14} data-oid="9rls6.c" />
        {location}
      </p>
      <a
        href={`mailto:${email}`}
        className="text-primary hover:text-secondary transition-colors text-sm flex items-center gap-2 mt-1"
        data-oid="2:ebif_"
      >
        <Mail size={14} data-oid="7k0.06y" />
        {email}
      </a>
    </div>
  );
}
