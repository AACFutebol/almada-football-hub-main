import { Layout } from "@/components/layout/Layout";
import { SportCard } from "@/components/SportCard";
import { ContactCard } from "@/components/ContactCard";
import { Facebook, Instagram } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const Index = () => {
  return (
    <Layout data-oid="37nazr2">
      <section className="py-12 md:py-20" data-oid="5g-jij1">
        <div className="container" data-oid="t-6s0a:">
          <div className="grid md:grid-cols-3 gap-8" data-oid="crut50i">
            {/* Sport cards */}
            <div
              className="md:col-span-2 grid md:grid-cols-2 gap-6"
              data-oid="4oazwxa"
            >
              <SportCard
                title="Futebol"
                subtitle="Junta-te à equipa!"
                image={heroFutebol}
                link="/futebol"
                data-oid="xu.tafe"
              />

              <SportCard
                title="Andebol"
                subtitle="Vem treinar connosco!"
                image="https://almadaatleticoclube.com/images/handball.png"
                link="/andebol"
                data-oid="b.io4ll"
              />
            </div>

            {/* Contacts sidebar */}
            <div
              className="bg-card rounded-lg p-6 shadow-md"
              data-oid="yt599de"
            >
              <h2 className="section-title mb-6" data-oid="qi5mncj">
                Contactos
              </h2>

              <div className="space-y-6" data-oid=":ius8l3">
                <ContactCard
                  title="Secretaria"
                  location="Av. do Cristo Rei, 2800-058 Almada"
                  email="direcao.almadaatleticoclube@gmail.com"
                  data-oid="-oxbaf7"
                />

                <ContactCard
                  title="Futebol"
                  location="Campo de Jogos do Pragal"
                  email="futebol.almadaatleticoclube@gmail.com"
                  data-oid="avhh8j4"
                />

                <ContactCard
                  title="Andebol"
                  location="Pavilhão Adelino Moura"
                  email="almadaatleticoclubeandebol@gmail.com"
                  data-oid="pym8r1o"
                />
              </div>

              {/* Social links */}
              <div
                className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-border"
                data-oid="a3g1brg"
              >
                <a
                  href="https://www.facebook.com/almadaatleticoclube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
                  data-oid=":bhnyx-"
                >
                  <Facebook size={20} data-oid="0vcblm7" />
                </a>
                <a
                  href="https://www.instagram.com/almadaatleticoclube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
                  data-oid="hfff9mj"
                >
                  <Instagram size={20} data-oid="23uw-bx" />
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
