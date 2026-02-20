import { Layout } from "@/components/layout/Layout";
import { SportCard } from "@/components/SportCard";
import { ContactCard } from "@/components/ContactCard";
import { Facebook, Instagram } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const Index = () => {
  return (
    <Layout data-oid="kzo87-0">
      <section className="py-12 md:py-20" data-oid="2lz:25s">
        <div className="container" data-oid="0gu-f.p">
          <div className="grid md:grid-cols-3 gap-8" data-oid="memgrr1">
            {/* Sport cards */}
            <div
              className="md:col-span-2 grid md:grid-cols-2 gap-6"
              data-oid=".yo20pp"
            >
              <SportCard
                title="Futebol"
                subtitle="Junta-te à equipa!"
                image={heroFutebol}
                link="/futebol"
                data-oid=".o9gou_"
              />

              <SportCard
                title="Andebol"
                subtitle="Vem treinar connosco!"
                image="https://almadaatleticoclube.com/images/handball.png"
                link="/andebol"
                data-oid="c9l:lbr"
              />
            </div>

            {/* Contacts sidebar */}
            <div
              className="bg-card rounded-lg p-6 shadow-md"
              data-oid="1elhy-j"
            >
              <h2 className="section-title mb-6" data-oid="qh-fawp">
                Contactos
              </h2>

              <div className="space-y-6" data-oid="486ygzb">
                <ContactCard
                  title="Secretaria"
                  location="Av. do Cristo Rei, 2800-058 Almada"
                  email="direcao.almadaatleticoclube@gmail.com"
                  data-oid="g8nrvql"
                />

                <ContactCard
                  title="Futebol"
                  location="Campo de Jogos do Pragal"
                  email="futebol.almadaatleticoclube@gmail.com"
                  data-oid="hhfwgif"
                />

                <ContactCard
                  title="Andebol"
                  location="Pavilhão Adelino Moura"
                  email="almadaatleticoclubeandebol@gmail.com"
                  data-oid="cyd5_hf"
                />
              </div>

              {/* Social links */}
              <div
                className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-border"
                data-oid="30_alrg"
              >
                <a
                  href="https://www.facebook.com/almadaatleticoclube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
                  data-oid="x6gqibv"
                >
                  <Facebook size={20} data-oid="ymo5bvq" />
                </a>
                <a
                  href="https://www.instagram.com/almadaatleticoclube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
                  data-oid="c5uoe7h"
                >
                  <Instagram size={20} data-oid="f74_g:z" />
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
