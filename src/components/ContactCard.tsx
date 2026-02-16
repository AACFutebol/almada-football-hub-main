import { Mail, MapPin } from "lucide-react";

interface ContactCardProps {
  title: string;
  location: string;
  email: string;
}

export function ContactCard({ title, location, email }: ContactCardProps) {
  return (
    <div className="contact-item" data-oid="35.5i_p">
      <h3 className="font-bold text-primary" data-oid="rl9-18v">
        {title}
      </h3>
      <p
        className="text-muted-foreground text-sm flex items-center gap-2 mt-1"
        data-oid="37z990f"
      >
        <MapPin size={14} data-oid="59:zkyr" />
        {location}
      </p>
      <a
        href={`mailto:${email}`}
        className="text-primary hover:text-secondary transition-colors text-sm flex items-center gap-2 mt-1"
        data-oid="t6:0z2w"
      >
        <Mail size={14} data-oid="jndxjuf" />
        {email}
      </a>
    </div>
  );
}
