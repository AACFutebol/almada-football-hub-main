import { Layout } from "@/components/layout/Layout";
import { SportCard } from "@/components/SportCard";
import { ContactCard } from "@/components/ContactCard";
import { Facebook, Instagram } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const Index = () => {
  return (
    <Layout data-oid="kii.9h0">
      <section className="py-12 md:py-20" data-oid="4s-9ztq">
        <div className="container" data-oid="egcjkvm">
          <div className="grid md:grid-cols-3 gap-8" data-oid="9x-evn5">
            {/* Sport cards */}
            <div
              className="md:col-span-2 grid md:grid-cols-2 gap-6"
              data-oid="_tkbykr"
            >
              <SportCard
                title="Futebol"
                subtitle="Junta-te à equipa!"
                image={heroFutebol}
                link="/futebol"
                data-oid="_h8j5q3"
              />

              <SportCard
                title="Andebol"
                subtitle="Vem treinar connosco!"
                image="https://almadaatleticoclube.com/images/handball.png"
                link="/andebol"
                data-oid=".prq_:k"
              />
            </div>

            {/* Contacts sidebar */}
            <div
              className="bg-card rounded-lg p-6 shadow-md"
              data-oid="d1niwe_"
            >
              <h2 className="section-title mb-6" data-oid="ln1iokp">
                Contactos
              </h2>

              <div className="space-y-6" data-oid="lpxh7jp">
                <ContactCard
                  title="Secretaria"
                  location="Av. do Cristo Rei, 2800-058 Almada"
                  email="direcao.almadaatleticoclube@gmail.com"
                  data-oid="0::hylh"
                />

                <ContactCard
                  title="Futebol"
                  location="Campo de Jogos do Pragal"
                  email="futebol.almadaatleticoclube@gmail.com"
                  data-oid="ubkkwyx"
                />

                <ContactCard
                  title="Andebol"
                  location="Pavilhão Adelino Moura"
                  email="almadaatleticoclubeandebol@gmail.com"
                  data-oid="b9m08v5"
                />
              </div>

              {/* Social links */}
              <div
                className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-border"
                data-oid="p0w_mxo"
              >
                <a
                  href="https://www.facebook.com/almadaatleticoclube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
                  data-oid="ar.1ukd"
                >
                  <Facebook size={20} data-oid="l7.p2qu" />
                </a>
                <a
                  href="https://www.instagram.com/almadaatleticoclube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
                  data-oid="b4zzg2m"
                >
                  <Instagram size={20} data-oid="3_3w04j" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
