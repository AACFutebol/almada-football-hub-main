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
    <Layout data-oid="fpkd-6s">
      <PageHero
        title="Formação"
        subtitle="Academia de Futebol"
        image={formacao}
        data-oid="tw_ud7z"
      />

      <section className="py-12 md:py-16" data-oid="05j2s24">
        <div className="container" data-oid="-s.-n9t">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="0a4kt0y"
          >
            <ChevronLeft size={20} data-oid="r1prjn-" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="igb:4-h"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid="g9gabzp"
            >
              <GraduationCap
                className="w-8 h-8 text-primary"
                data-oid="0j4vlgt"
              />
            </div>
            <h2 className="section-title mb-4" data-oid="pg:5asb">
              Os Nossos Escalões
            </h2>
            <p className="text-muted-foreground" data-oid="4uwdu:4">
              A formação é uma das prioridades do Almada Atlético Clube.
              Desenvolvemos jovens atletas desde os petizes até aos juniores.
            </p>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-oid="lpfa:p9"
          >
            {escaloes.map((escalao) => (
              <div
                key={escalao.name}
                className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 border-secondary"
                data-oid="aqol861"
              >
                <h3
                  className="text-xl font-bold text-primary mb-2"
                  data-oid="4mjpsrm"
                >
                  {escalao.name}
                </h3>
                <p
                  className="text-sm text-secondary font-semibold mb-4"
                  data-oid="f05_2qw"
                >
                  Nascidos em {escalao.ageRange}
                </p>

                <div
                  className="space-y-2 text-sm text-muted-foreground"
                  data-oid="squfhtm"
                >
                  <div className="flex items-center gap-2" data-oid="v12.t-e">
                    <Calendar
                      size={16}
                      className="text-primary"
                      data-oid="2bq-wgw"
                    />

                    <span data-oid="5v36jx.">{escalao.trainingDays}</span>
                  </div>
                  <div className="flex items-center gap-2" data-oid="j4e64p4">
                    <Users
                      size={16}
                      className="text-primary"
                      data-oid="uf8c7kw"
                    />

                    <span data-oid="ifqx-tj">{escalao.trainingTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            className="mt-16 bg-primary rounded-lg p-8 text-center"
            data-oid="39ggl5x"
          >
            <h2
              className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4"
              data-oid="wq1lsby"
            >
              Inscreve o teu filho(a)!
            </h2>
            <p
              className="text-primary-foreground/80 mb-6 max-w-xl mx-auto"
              data-oid="u0g-4fo"
            >
              As inscrições estão abertas para todos os escalões. Contacta-nos
              para mais informações.
            </p>
            <a
              href="mailto:futebol.almadaatleticoclube@gmail.com"
              className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-md font-semibold hover:bg-secondary/90 transition-colors"
              data-oid="5cbtcbf"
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
