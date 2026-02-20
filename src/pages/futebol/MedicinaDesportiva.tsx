import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { Link } from "react-router-dom";
import { ChevronLeft, Stethoscope, Apple } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const MedicinaDesportiva = () => {
  return (
    <Layout data-oid="wo4_7e7">
      <PageHero
        title="Medicina Desportiva"
        subtitle="Futebol"
        image={heroFutebol}
        data-oid="cx-q0k5"
      />

      <section className="py-12 md:py-16" data-oid="c_97pol">
        <div className="container" data-oid="xgod0s1">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="not1n4i"
          >
            <ChevronLeft size={20} data-oid=":he6_0e" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="fdu:75y"
          >
            <p className="text-lg text-muted-foreground" data-oid="1kpkw-s">
              A saúde e bem-estar dos nossos atletas é uma prioridade. O
              departamento de medicina desportiva assegura o acompanhamento
              médico e nutricional de todos os jogadores.
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            data-oid="cx4vgjk"
          >
            {/* Departamento Médico */}
            <div className="bg-card rounded-lg border p-8" data-oid="zklj9lq">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6"
                data-oid="x:80ot7"
              >
                <Stethoscope
                  className="w-8 h-8 text-primary"
                  data-oid="ln_8ap6"
                />
              </div>
              <h2 className="text-2xl font-bold mb-4" data-oid="u.ityl_">
                Departamento Médico
              </h2>
              <p className="text-muted-foreground mb-6" data-oid=":.bxfps">
                Equipa médica dedicada à prevenção, diagnóstico e tratamento de
                lesões desportivas.
              </p>
              <ul
                className="space-y-3 text-muted-foreground"
                data-oid="rvr8vzi"
              >
                <li className="flex justify-between" data-oid="0xni2io">
                  <span data-oid="f9w6s--">Médico</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="l98c3cu"
                  >
                    A definir
                  </span>
                </li>
                <li className="flex justify-between" data-oid="n8yhn7g">
                  <span data-oid=".2s8f65">Fisioterapeuta</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="sn6yxr7"
                  >
                    A definir
                  </span>
                </li>
                <li className="flex justify-between" data-oid="4xw0u48">
                  <span data-oid="6aoxuy-">Massagista</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="h8rsbaf"
                  >
                    A definir
                  </span>
                </li>
              </ul>
            </div>

            {/* Nutrição */}
            <div className="bg-card rounded-lg border p-8" data-oid="tcb-kdn">
              <div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-6"
                data-oid="76f2y3_"
              >
                <Apple className="w-8 h-8 text-secondary" data-oid="a8ajy6-" />
              </div>
              <h2 className="text-2xl font-bold mb-4" data-oid=":q5bcka">
                Nutrição
              </h2>
              <p className="text-muted-foreground mb-6" data-oid="5wpemab">
                Acompanhamento nutricional personalizado para otimizar o
                rendimento dos atletas.
              </p>
              <ul
                className="space-y-3 text-muted-foreground"
                data-oid="myiq3jc"
              >
                <li className="flex justify-between" data-oid="6depqjl">
                  <span data-oid="p-rscle">Nutricionista</span>
                  <span
                    className="font-medium text-foreground"
                    data-oid="g_08:lf"
                  >
                    A definir
                  </span>
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t" data-oid="f2wf_tx">
                <h3 className="font-semibold mb-3" data-oid="uy.zn96">
                  Serviços
                </h3>
                <ul
                  className="space-y-2 text-sm text-muted-foreground"
                  data-oid="jhd6mzw"
                >
                  <li data-oid="hgcss:6">• Avaliação nutricional individual</li>
                  <li data-oid="ddjvmde">
                    • Planos alimentares personalizados
                  </li>
                  <li data-oid="f0s423j">• Educação alimentar</li>
                  <li data-oid="ttwvck3">• Suplementação desportiva</li>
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
