import { Layout } from "@/components/layout/Layout";
import { SportCard } from "@/components/SportCard";
import { ContactCard } from "@/components/ContactCard";
import { Facebook, Instagram } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const Index = () => {
  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Sport cards */}
            <div className="md:col-span-2 grid md:grid-cols-2 gap-6">
              <SportCard
                title="Futebol"
                subtitle="Junta-te à equipa!"
                image={heroFutebol}
                link="/futebol"
              />

              <SportCard
                title="Andebol"
                subtitle="Vem treinar connosco!"
                image="https://almadaatleticoclube.com/images/handball.png"
                link="/andebol"
              />
            </div>

            {/* Contacts sidebar */}
            <div className="bg-card rounded-lg p-6 shadow-md">
              <h2 className="section-title mb-6">Contactos</h2>

              <div className="space-y-6">
                <ContactCard
                  title="Secretaria"
                  location="Av. do Cristo Rei, 2800-058 Almada"
                  email="direcao.almadaatleticoclube@gmail.com"
                />

                <ContactCard
                  title="Futebol"
                  location="Campo de Jogos do Pragal"
                  email="futebol.almadaatleticoclube@gmail.com"
                />

                <ContactCard
                  title="Andebol"
                  location="Pavilhão Adelino Moura"
                  email="almadaatleticoclubeandebol@gmail.com"
                />
              </div>

              {/* Social links */}
              <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-border">
                <a
                  href="https://www.facebook.com/almadaatleticoclube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="https://www.instagram.com/almadaatleticoclube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-colors"
                >
                  <Instagram size={20} />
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
