import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { Link } from "react-router-dom";
import { ChevronLeft, Stethoscope, Apple } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const MedicinaDesportiva = () => {
  return (
    <Layout data-oid="2zx_-e:">
      <PageHero
        title="Medicina Desportiva"
        subtitle="Futebol"
        image={heroFutebol}
        data-oid="f3-hss1"
      />

      <section className="py-12 md:py-16" data-oid="skvppbl">
        <div className="container" data-oid="rc5.0ac">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="i6n09l0"
          >
            <ChevronLeft size={20} data-oid="3v:bb4v" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="u95j5wj"
          >
            <p className="text-lg text-muted-foreground" data-oid="8qi2r7b">
              A saúde e bem-estar dos nossos atletas é uma prioridade. O
              departamento de medicina desportiva assegura o acompanhamento
              médico e nutricional de todos os jogadores.
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            data-oid=":cde93w"
          >
            {/* Departamento Médico */}
            <div className="bg-card rounded-lg border p-8" data-oid="a84nq4:">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6"
                data-oid="uu6ro_l"
              >
                <Stethoscope
                  className="w-8 h-8 text-primary"
                  data-oid="_nzdor2"
                />
              </div>
              <h2 className="text-2xl font-bold mb-4" data-oid="qw.hdx9">
                Departamento Médico
              </h2>
              <p className="text-muted-foreground mb-6" data-oid="62iy:gh">
                Equipa médica dedicada à prevenção, diagnóstico e tratamento de
                lesões desportivas.
              </p>
              <ul
                className="space-y-3 text-muted-foreground"
                data-oid="nyfeg:-"
              >
                <li className="flex justify-between" data-oid="wxj7n8m">
                  <span data-oid=".9s2-xy">Médico</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="_k1wywu"
                  >
                    A definir
                  </span>
                </li>
                <li className="flex justify-between" data-oid="_rle7jl">
                  <span data-oid="qkmx-n0">Fisioterapeuta</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="qcxu0i0"
                  >
                    A definir
                  </span>
                </li>
                <li className="flex justify-between" data-oid="djxklkq">
                  <span data-oid="yk:q1:5">Massagista</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="ablsyd2"
                  >
                    A definir
                  </span>
                </li>
              </ul>
            </div>

            {/* Nutrição */}
            <div className="bg-card rounded-lg border p-8" data-oid="_o9ebf5">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-6"
                data-oid="4fuk511"
              >
                <Apple className="w-8 h-8 text-secondary" data-oid="65x0mct" />
              </div>
              <h2 className="text-2xl font-bold mb-4" data-oid="62xt6t3">
                Nutrição
              </h2>
              <p className="text-muted-foreground mb-6" data-oid="yuve3.6">
                Acompanhamento nutricional personalizado para otimizar o
                rendimento dos atletas.
              </p>
              <ul
                className="space-y-3 text-muted-foreground"
                data-oid="ad5o3qp"
              >
                <li className="flex justify-between" data-oid="pa4dd6d">
                  <span data-oid="-osvj8f">Nutricionista</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="m_:-4pa"
                  >
                    A definir
                  </span>
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t" data-oid="w2869_m">
                <h3 className="font-semibold mb-3" data-oid="kntjal9">
                  Serviços
                </h3>
                <ul
                  className="space-y-2 text-sm text-muted-foreground"
                  data-oid="y7bee:z"
                >
                  <li data-oid="7o2:qpd">• Avaliação nutricional individual</li>
                  <li data-oid="5bywp4c">
                    • Planos alimentares personalizados
                  </li>
                  <li data-oid="tocz8i-">• Educação alimentar</li>
                  <li data-oid="h7_oz11">• Suplementação desportiva</li>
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
