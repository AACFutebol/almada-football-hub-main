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
    <Layout data-oid="4i6pkh5">
      <PageHero
        title="Formação"
        subtitle="Academia de Futebol"
        image={formacao}
        data-oid="sq0-uix"
      />

      <section className="py-12 md:py-16" data-oid="jo9yuwq">
        <div className="container" data-oid="qfahlmx">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="xttq:2k"
          >
            <ChevronLeft size={20} data-oid="1ukplwg" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="x8gsly:"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid="y:5npbr"
            >
              <GraduationCap
                className="w-8 h-8 text-primary"
                data-oid=".1w7qzc"
              />
            </div>
            <h2 className="section-title mb-4" data-oid="k3ev4._">
              Os Nossos Escalões
            </h2>
            <p className="text-muted-foreground" data-oid="m8hrq6b">
              A formação é uma das prioridades do Almada Atlético Clube.
              Desenvolvemos jovens atletas desde os petizes até aos juniores.
            </p>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-oid="w65y9v_"
          >
            {escaloes.map((escalao) => (
              <div
                key={escalao.name}
                className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 border-secondary"
                data-oid="3o6cmy_"
              >
                <h3
                  className="text-xl font-bold text-primary mb-2"
                  data-oid="-wg:yrv"
                >
                  {escalao.name}
                </h3>
                <p
                  className="text-sm text-secondary font-semibold mb-4"
                  data-oid="u-jb87x"
                >
                  Nascidos em {escalao.ageRange}
                </p>

                <div
                  className="space-y-2 text-sm text-muted-foreground"
                  data-oid="4spquro"
                >
                  <div className="flex items-center gap-2" data-oid="cqmbs_h">
                    <Calendar
                      size={16}
                      className="text-primary"
                      data-oid="tdni5jl"
                    />

                    <span data-oid="f.:rjzz">{escalao.trainingDays}</span>
                  </div>
                  <div className="flex items-center gap-2" data-oid="svv1q_h">
                    <Users
                      size={16}
                      className="text-primary"
                      data-oid="8z_5e-7"
                    />

                    <span data-oid="qivl:ep">{escalao.trainingTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            className="mt-16 bg-primary rounded-lg p-8 text-center"
            data-oid="3pc3g6l"
          >
            <h2
              className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4"
              data-oid="ab3dr_:"
            >
              Inscreve o teu filho(a)!
            </h2>
            <p
              className="text-primary-foreground/80 mb-6 max-w-xl mx-auto"
              data-oid="21c:ir:"
            >
              As inscrições estão abertas para todos os escalões. Contacta-nos
              para mais informações.
            </p>
            <a
              href="mailto:futebol.almadaatleticoclube@gmail.com"
              className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-md font-semibold hover:bg-secondary/90 transition-colors"
              data-oid="5x425z3"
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
