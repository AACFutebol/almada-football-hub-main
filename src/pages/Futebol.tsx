import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { SubpageCard } from "@/components/SubpageCard";
import heroFutebol from "@/assets/hero-futebol.jpg";
import equipaSenior from "@/assets/equipa-senior.jpg";
import formacao from "@/assets/formacao.jpg";

const futebolSubpages = [
  {
    title: "Estrutura",
    description:
      "Missão, Visão, Valores, Estrutura e Organização da secção de futebol.",
    image: heroFutebol,
    link: "/futebol/estrutura",
  },
  {
    title: "Equipa Sénior",
    description:
      "Conhece a nossa equipa principal, os jogadores e a equipa técnica.",
    image: equipaSenior,
    link: "/futebol/equipa-senior",
  },
  {
    title: "Formação",
    description: "A nossa academia de formação de jovens atletas do clube.",
    image: formacao,
    link: "/futebol/formacao",
  },
  {
    title: "Calendário",
    description: "Consulta os próximos jogos e treinos da secção de futebol.",
    image: heroFutebol,
    link: "/futebol/calendario",
  },
  {
    title: "Notícias",
    description: "As últimas notícias e novidades do futebol do clube.",
    image: equipaSenior,
    link: "/futebol/noticias",
  },
  {
    title: "Medicina Desportiva",
    description:
      "Departamento médico e acompanhamento nutricional dos atletas.",
    image: heroFutebol,
    link: "/futebol/medicina-desportiva",
  },
  {
    title: "Patrocinadores",
    description: "Os patrocinadores que apoiam a secção de futebol do clube.",
    image: heroFutebol,
    link: "/futebol/patrocinadores",
  },
];

const Futebol = () => {
  return (
    <Layout data-oid="32smsyw">
      <PageHero
        title="Futebol"
        subtitle="Campo de Jogos do Pragal"
        image={heroFutebol}
        data-oid=".8n:e0d"
      />

      <section className="py-12 md:py-16" data-oid="iq04z66">
        <div className="container" data-oid="pdqbd8:">
          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="h0ywjhr"
          >
            <p className="text-lg text-muted-foreground" data-oid="mtdsr_2">
              A secção de futebol do Almada Atlético Clube é uma das mais
              emblemáticas do clube, com uma longa história de formação de
              atletas e competição a nível distrital e nacional.
            </p>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-oid="oan7-wl"
          >
            {futebolSubpages.map((subpage) => (
              <SubpageCard
                key={subpage.title}
                {...subpage}
                data-oid="zc20_iz"
              />
            ))}
          </div>

          {/* Contact CTA */}
          <div
            className="mt-16 bg-primary rounded-lg p-8 text-center"
            data-oid="k.-l5_i"
          >
            <h2
              className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4"
              data-oid="pf2uv2m"
            >
              Queres fazer parte da equipa?
            </h2>
            <p
              className="text-primary-foreground/80 mb-6 max-w-xl mx-auto"
              data-oid="-u._5jk"
            >
              Contacta-nos para saber mais sobre inscrições, treinos e como te
              podes juntar à família do futebol do Almada AC.
            </p>
            <a
              href="mailto:futebol.almadaatleticoclube@gmail.com"
              className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-md font-semibold hover:bg-secondary/90 transition-colors"
              data-oid="c2o8.jw"
            >
              Junta-te à Equipa!
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Futebol;
