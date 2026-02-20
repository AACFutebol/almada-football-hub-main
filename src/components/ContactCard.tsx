import { Mail, MapPin } from "lucide-react";

interface ContactCardProps {
  title: string;
  location: string;
  email: string;
}

export function ContactCard({ title, location, email }: ContactCardProps) {
  return (
    <div className="contact-item" data-oid="i_702z8">
      <h3 className="font-bold text-primary" data-oid="_3ono71">
        {title}
      </h3>
      <p
        className="text-muted-foreground text-sm flex items-center gap-2 mt-1"
        data-oid="g_t.7in"
      >
        <MapPin size={14} data-oid="-gqm_8l" />
        {location}
      </p>
      <a
        href={`mailto:${email}`}
        className="text-primary hover:text-secondary transition-colors text-sm flex items-center gap-2 mt-1"
        data-oid="pgnsjmj"
      >
        <Mail size={14} data-oid="1bp1apj" />
        {email}
      </a>
    </div>
  );
}
