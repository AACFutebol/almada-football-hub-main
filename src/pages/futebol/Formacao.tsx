import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { Link } from "react-router-dom";
import { ChevronLeft, GraduationCap, Calendar, Users } from "lucide-react";
import formacao from "@/assets/formacao.jpg";

const escaloes = [
  {
    name: "Sub-19",
    ageRange: "2006-2007",
    trainingDays: "Terça, Quinta e Sexta",
    trainingTime: "19:30 - 21:00",
  },
  {
    name: "Sub-17",
    ageRange: "2008-2009",
    trainingDays: "Segunda, Quarta e Sexta",
    trainingTime: "18:30 - 20:00",
  },
  {
    name: "Sub-15",
    ageRange: "2010-2011",
    trainingDays: "Terça, Quinta e Sábado",
    trainingTime: "17:30 - 19:00",
  },
  {
    name: "Sub-13",
    ageRange: "2012-2013",
    trainingDays: "Segunda, Quarta e Sábado",
    trainingTime: "17:00 - 18:30",
  },
  {
    name: "Sub-11",
    ageRange: "2014-2015",
    trainingDays: "Terça e Quinta",
    trainingTime: "17:00 - 18:00",
  },
  {
    name: "Petizes",
    ageRange: "2016+",
    trainingDays: "Sábado",
    trainingTime: "10:00 - 11:30",
  },
];

const Formacao = () => {
  return (
    <Layout data-oid="646i_ip">
      <PageHero
        title="Formação"
        subtitle="Academia de Futebol"
        image={formacao}
        data-oid="2ox53.8"
      />

      <section className="py-12 md:py-16" data-oid="hz2-ocw">
        <div className="container" data-oid=":-jbgg_">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="a13np.d"
          >
            <ChevronLeft size={20} data-oid="u.:ou1w" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="uh1xtn2"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid=":r:s:7y"
            >
              <GraduationCap
                className="w-8 h-8 text-primary"
                data-oid="j5oglhk"
              />
            </div>
            <h2 className="section-title mb-4" data-oid="yn-j664">
              Os Nossos Escalões
            </h2>
            <p className="text-muted-foreground" data-oid="n0rx5u-">
              A formação é uma das prioridades do Almada Atlético Clube.
              Desenvolvemos jovens atletas desde os petizes até aos juniores.
            </p>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-oid="1x.s2.:"
          >
            {escaloes.map((escalao) => (
              <div
                key={escalao.name}
                className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 border-secondary"
                data-oid="_x2jf48"
              >
                <h3
                  className="text-xl font-bold text-primary mb-2"
                  data-oid="aeazhmt"
                >
                  {escalao.name}
                </h3>
                <p
                  className="text-sm text-secondary font-semibold mb-4"
                  data-oid="1omjd7d"
                >
                  Nascidos em {escalao.ageRange}
                </p>

                <div
                  className="space-y-2 text-sm text-muted-foreground"
                  data-oid="vm5km7l"
                >
                  <div className="flex items-center gap-2" data-oid="lq01ahc">
                    <Calendar
                      size={16}
                      className="text-primary"
                      data-oid=".cygx_c"
                    />

                    <span data-oid="upwyqu4">{escalao.trainingDays}</span>
                  </div>
                  <div className="flex items-center gap-2" data-oid="t9ef-x-">
                    <Users
                      size={16}
                      className="text-primary"
                      data-oid="gbr4rx0"
                    />

                    <span data-oid="dxcoch9">{escalao.trainingTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            className="mt-16 bg-primary rounded-lg p-8 text-center"
            data-oid="rnnxmv7"
          >
            <h2
              className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4"
              data-oid="w0ls7lx"
            >
              Inscreve o teu filho(a)!
            </h2>
            <p
              className="text-primary-foreground/80 mb-6 max-w-xl mx-auto"
              data-oid="m4tbeur"
            >
              As inscrições estão abertas para todos os escalões. Contacta-nos
              para mais informações.
            </p>
            <a
              href="mailto:futebol.almadaatleticoclube@gmail.com"
              className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-md font-semibold hover:bg-secondary/90 transition-colors"
              data-oid="t_nt6o3"
            >
              Contactar
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Formacao;
