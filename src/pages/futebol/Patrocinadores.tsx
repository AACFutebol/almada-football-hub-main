import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { Link } from "react-router-dom";
import { ChevronLeft, Handshake } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const Patrocinadores = () => {
  return (
    <Layout data-oid=".x09a0m">
      <PageHero
        title="Patrocinadores"
        subtitle="Futebol"
        image={heroFutebol}
        data-oid="c9ljf8w"
      />

      <section className="py-12 md:py-16" data-oid="nxe4mcd">
        <div className="container" data-oid="6ml2ema">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="cwg:103"
          >
            <ChevronLeft size={20} data-oid="tzec52r" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="z1.ykli"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid="4uct409"
            >
              <Handshake className="w-8 h-8 text-primary" data-oid="bc:afsd" />
            </div>
            <h2 className="section-title mb-4" data-oid="7ohwiob">
              Os Nossos Patrocinadores
            </h2>
            <p className="text-muted-foreground" data-oid="k713qlc">
              Agradecemos a todos os patrocinadores que apoiam a secção de
              futebol do Almada Atlético Clube.
            </p>
          </div>

          {/* Placeholder for sponsors */}
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12"
            data-oid="56hp4sf"
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-card rounded-lg border p-8 flex items-center justify-center min-h-[150px]"
                data-oid="ahwihvc"
              >
                <p
                  className="text-muted-foreground text-center"
                  data-oid="t_n1:qn"
                >
                  Patrocinador {i}
                  <br data-oid="k0nz:z5" />
                  <span className="text-sm" data-oid="qe-lqps">
                    (Em breve)
                  </span>
                </p>
              </div>
            ))}
          </div>

          {/* CTA for sponsors */}
          <div
            className="bg-primary rounded-lg p-8 text-center max-w-2xl mx-auto"
            data-oid="ohjtx60"
          >
            <h3
              className="text-xl md:text-2xl font-bold text-primary-foreground mb-4"
              data-oid="kx.7keu"
            >
              Quer ser patrocinador?
            </h3>
            <p className="text-primary-foreground/80 mb-6" data-oid="8m966c-">
              Contacte-nos para saber mais sobre as oportunidades de patrocínio
              e parceria.
            </p>
            <a
              href="mailto:futebol.almadaatleticoclube@gmail.com"
              className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-md font-semibold hover:bg-secondary/90 transition-colors"
              data-oid="mlfucem"
            >
              Contactar
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Patrocinadores;
