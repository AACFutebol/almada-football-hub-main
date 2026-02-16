import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { Link } from "react-router-dom";
import { ChevronLeft, Stethoscope, Apple } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const MedicinaDesportiva = () => {
  return (
    <Layout data-oid="dy5aau.">
      <PageHero
        title="Medicina Desportiva"
        subtitle="Futebol"
        image={heroFutebol}
        data-oid="l0geo:o"
      />

      <section className="py-12 md:py-16" data-oid="u7t-jr3">
        <div className="container" data-oid="e53mkus">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="p2tygxn"
          >
            <ChevronLeft size={20} data-oid="iamd32c" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="3h2ptcl"
          >
            <p className="text-lg text-muted-foreground" data-oid="k8rx7wv">
              A saúde e bem-estar dos nossos atletas é uma prioridade. O
              departamento de medicina desportiva assegura o acompanhamento
              médico e nutricional de todos os jogadores.
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            data-oid="temlg-b"
          >
            {/* Departamento Médico */}
            <div className="bg-card rounded-lg border p-8" data-oid="y0r68j8">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6"
                data-oid="zq-un.4"
              >
                <Stethoscope
                  className="w-8 h-8 text-primary"
                  data-oid="793k216"
                />
              </div>
              <h2 className="text-2xl font-bold mb-4" data-oid="kn1810_">
                Departamento Médico
              </h2>
              <p className="text-muted-foreground mb-6" data-oid="o_x_b-q">
                Equipa médica dedicada à prevenção, diagnóstico e tratamento de
                lesões desportivas.
              </p>
              <ul
                className="space-y-3 text-muted-foreground"
                data-oid="sk.qj-u"
              >
                <li className="flex justify-between" data-oid="9t30l_w">
                  <span data-oid="650md7p">Médico</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid=".h-0o9p"
                  >
                    A definir
                  </span>
                </li>
                <li className="flex justify-between" data-oid="ybazfju">
                  <span data-oid="9v4ylf4">Fisioterapeuta</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="bqh8usi"
                  >
                    A definir
                  </span>
                </li>
                <li className="flex justify-between" data-oid="or9khl6">
                  <span data-oid="j_8d:rp">Massagista</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="c:n_8m9"
                  >
                    A definir
                  </span>
                </li>
              </ul>
            </div>

            {/* Nutrição */}
            <div className="bg-card rounded-lg border p-8" data-oid="tdwdawr">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-6"
                data-oid="2epne.2"
              >
                <Apple className="w-8 h-8 text-secondary" data-oid="xfodij-" />
              </div>
              <h2 className="text-2xl font-bold mb-4" data-oid="o4.5bft">
                Nutrição
              </h2>
              <p className="text-muted-foreground mb-6" data-oid="3vk1qib">
                Acompanhamento nutricional personalizado para otimizar o
                rendimento dos atletas.
              </p>
              <ul
                className="space-y-3 text-muted-foreground"
                data-oid="smkwr87"
              >
                <li className="flex justify-between" data-oid="vcp..9.">
                  <span data-oid=":.zd8l_">Nutricionista</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="bod-q.."
                  >
                    A definir
                  </span>
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t" data-oid="r::b.jy">
                <h3 className="font-semibold mb-3" data-oid="fvrohjp">
                  Serviços
                </h3>
                <ul
                  className="space-y-2 text-sm text-muted-foreground"
                  data-oid="wrf3ibr"
                >
                  <li data-oid="z9ml_by">• Avaliação nutricional individual</li>
                  <li data-oid="yzfixtr">
                    • Planos alimentares personalizados
                  </li>
                  <li data-oid="oi629--">• Educação alimentar</li>
                  <li data-oid="6-.9bnc">• Suplementação desportiva</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MedicinaDesportiva;
