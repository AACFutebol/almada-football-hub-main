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
    <Layout data-oid="qnh.jxs">
      <PageHero
        title="Notícias"
        subtitle="Futebol"
        image={heroFutebol}
        data-oid="97esi5x"
      />

      <section className="py-12 md:py-16" data-oid=":pe8eqc">
        <div className="container" data-oid="_dfx41g">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="h8q8zrm"
          >
            <ChevronLeft size={20} data-oid="4m2v805" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="hrpdz86"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid="6y7:gyw"
            >
              <Newspaper className="w-8 h-8 text-primary" data-oid="pfzi_.." />
            </div>
            <h2 className="section-title mb-4" data-oid="-6q8hd9">
              Últimas Notícias
            </h2>
            <p className="text-muted-foreground" data-oid="ny:-lxx">
              Acompanha as últimas novidades da secção de futebol do Almada AC.
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-oid="ubf91v0"
          >
            {noticias.map((noticia, index) => (
              <article
                key={index}
                className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
                data-oid="sgp1hmr"
              >
                <div
                  className="relative h-48 overflow-hidden"
                  data-oid="gs9hxyc"
                >
                  <img
                    src={noticia.image}
                    alt={noticia.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    data-oid=".9804_5"
                  />
                </div>
                <div className="p-5" data-oid="s093gek">
                  <div
                    className="flex items-center gap-2 text-xs text-muted-foreground mb-3"
                    data-oid="emrvfdl"
                  >
                    <Calendar size={12} data-oid="v_.l_k2" />
                    <span data-oid="2v_o0wr">{noticia.date}</span>
                  </div>
                  <h3
                    className="font-bold text-foreground group-hover:text-primary transition-colors mb-2"
                    data-oid="fvwcqrb"
                  >
                    {noticia.title}
                  </h3>
                  <p
                    className="text-sm text-muted-foreground line-clamp-2"
                    data-oid="ivgvh9."
                  >
                    {noticia.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Social CTA */}
          <div className="mt-12 text-center" data-oid="0_qikz9">
            <p className="text-muted-foreground mb-4" data-oid="5a.pz:4">
              Para mais notícias, segue-nos nas redes sociais!
            </p>
            <div className="flex justify-center gap-4" data-oid="x44cia:">
              <a
                href="https://www.facebook.com/almadaatleticoclube"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-secondary hover:text-secondary-foreground transition-colors"
                data-oid="ryh6qec"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/almadaatleticoclube"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-secondary hover:text-secondary-foreground transition-colors"
                data-oid="4zg-1gu"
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
