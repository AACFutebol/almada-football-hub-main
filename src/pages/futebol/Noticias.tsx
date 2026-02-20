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
    <Layout>
      <PageHero title="Notícias" subtitle="Futebol" image={heroFutebol} />

      <section className="py-12 md:py-16">
        <div className="container">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
          >
            <ChevronLeft size={20} />
            Voltar ao Futebol
          </Link>

          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Newspaper className="w-8 h-8 text-primary" />
            </div>
            <h2 className="section-title mb-4">Últimas Notícias</h2>
            <p className="text-muted-foreground">
              Acompanha as últimas novidades da secção de futebol do Almada AC.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {noticias.map((noticia, index) => (
              <article
                key={index}
                className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={noticia.image}
                    alt={noticia.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <Calendar size={12} />
                    <span>{noticia.date}</span>
                  </div>
                  <h3 className="font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {noticia.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {noticia.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Social CTA */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              Para mais notícias, segue-nos nas redes sociais!
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://www.facebook.com/almadaatleticoclube"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/almadaatleticoclube"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-secondary hover:text-secondary-foreground transition-colors"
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
