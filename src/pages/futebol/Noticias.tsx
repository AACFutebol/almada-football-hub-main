import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { Link } from "react-router-dom";
import { ChevronLeft, Newspaper, Calendar } from "lucide-react";
import equipaSenior from "@/assets/equipa-senior.jpg";
import formacao from "@/assets/formacao.jpg";
import heroFutebol from "@/assets/hero-futebol.jpg";

const noticias = [
  {
    title: "Vitória importante frente ao Barreirense",
    date: "18 Janeiro 2026",
    excerpt:
      "A equipa sénior conquistou uma importante vitória por 2-1 no último jogo do campeonato distrital.",
    image: equipaSenior,
  },
  {
    title: "Inscrições abertas para a formação",
    date: "10 Janeiro 2026",
    excerpt:
      "Estão abertas as inscrições para todos os escalões de formação do Almada Atlético Clube.",
    image: formacao,
  },
  {
    title: "Renovação do relvado do campo",
    date: "05 Janeiro 2026",
    excerpt:
      "O Campo de Jogos do Pragal vai receber um novo relvado sintético durante o mês de Fevereiro.",
    image: heroFutebol,
  },
];

const Noticias = () => {
  return (
    <Layout data-oid="4kjqnc-">
      <PageHero
        title="Notícias"
        subtitle="Futebol"
        image={heroFutebol}
        data-oid="n01f8yr"
      />

      <section className="py-12 md:py-16" data-oid="ksi_b-8">
        <div className="container" data-oid="iu0oxqv">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="w157mia"
          >
            <ChevronLeft size={20} data-oid="3zgjj-9" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="09c6a34"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid=":judvtm"
            >
              <Newspaper className="w-8 h-8 text-primary" data-oid="xxgv6_w" />
            </div>
            <h2 className="section-title mb-4" data-oid="p5d9qzy">
              Últimas Notícias
            </h2>
            <p className="text-muted-foreground" data-oid="xow8grw">
              Acompanha as últimas novidades da secção de futebol do Almada AC.
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-oid="mpnlloy"
          >
            {noticias.map((noticia, index) => (
              <article
                key={index}
                className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
                data-oid="qr30jif"
              >
                <div
                  className="relative h-48 overflow-hidden"
                  data-oid=":ph59on"
                >
                  <img
                    src={noticia.image}
                    alt={noticia.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    data-oid="oclop6k"
                  />
                </div>
                <div className="p-5" data-oid="h7k0rds">
                  <div
                    className="flex items-center gap-2 text-xs text-muted-foreground mb-3"
                    data-oid="n.9yogy"
                  >
                    <Calendar size={12} data-oid="de.7f2h" />
                    <span data-oid="u98vs2b">{noticia.date}</span>
                  </div>
                  <h3
                    className="font-bold text-foreground group-hover:text-primary transition-colors mb-2"
                    data-oid="x-d.q8g"
                  >
                    {noticia.title}
                  </h3>
                  <p
                    className="text-sm text-muted-foreground line-clamp-2"
                    data-oid="pu4ow_p"
                  >
                    {noticia.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Social CTA */}
          <div className="mt-12 text-center" data-oid="hax2na5">
            <p className="text-muted-foreground mb-4" data-oid="wb4pp2g">
              Para mais notícias, segue-nos nas redes sociais!
            </p>
            <div className="flex justify-center gap-4" data-oid="4krohnj">
              <a
                href="https://www.facebook.com/almadaatleticoclube"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-secondary hover:text-secondary-foreground transition-colors"
                data-oid="k9:yjoi"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/almadaatleticoclube"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-secondary hover:text-secondary-foreground transition-colors"
                data-oid="ns.5xx_"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Noticias;
