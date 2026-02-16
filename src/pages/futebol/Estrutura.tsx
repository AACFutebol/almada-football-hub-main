import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import heroFutebol from "@/assets/hero-futebol.jpg";
import { Target, Eye, Heart, Users } from "lucide-react";
const Estrutura = () => {
  return (
    <Layout data-oid=".q6.196">
      <PageHero
        title="Estrutura"
        subtitle="Missão, Visão, Valores e Organização"
        image={heroFutebol}
        data-oid="xokqqvi"
      />

      <section className="py-12 md:py-16" data-oid="9i6p9l1">
        <div className="container" data-oid="2:jdf:-">
          {/* Missão */}
          <div className="max-w-4xl mx-auto mb-16" data-oid=".gwjdki">
            <div className="flex items-center gap-3 mb-6" data-oid="qqotsv1">
              <div className="bg-primary p-3 rounded-lg" data-oid="3fa.kfo">
                <Target
                  className="h-6 w-6 text-primary-foreground"
                  data-oid="r:oxnjm"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="9.yn60_">
                Missão
              </h2>
            </div>
            <p
              className="text-lg text-muted-foreground leading-relaxed"
              data-oid="n642:56"
            >
              Promover e desenvolver o futebol de formação como instrumento
              educativo, social e desportivo, assegurando um ambiente de
              aprendizagem saudável, disciplinado e de respeito mútuo. O Almada
              Atlético Clube visa formar atletas e cidadãos, promovendo a ética,
              o esforço, a cooperação e o fair play.
            </p>
          </div>

          {/* Visão */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="u:dhtv7">
            <div className="flex items-center gap-3 mb-6" data-oid="o1qn0u_">
              <div className="bg-secondary p-3 rounded-lg" data-oid="vlznjyi">
                <Eye
                  className="h-6 w-6 text-secondary-foreground"
                  data-oid="u2q9k:u"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="r__.i7b">
                Visão
              </h2>
            </div>
            <p
              className="text-lg text-muted-foreground leading-relaxed"
              data-oid="7qyvpsy"
            >
              Ser reconhecido como entidade formadora de referência, pela
              qualidade do seu trabalho técnico, pedagógico e humano. O Almada
              Atlético Clube pretende afirmar-se como um modelo de formação
              sustentável e inovador, valorizando a competência, a integridade e
              a proximidade com a comunidade.
            </p>
          </div>

          {/* Valores */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="p63xb2i">
            <div className="flex items-center gap-3 mb-6" data-oid="5rf.aq0">
              <div className="bg-accent p-3 rounded-lg" data-oid="tv0lzfc">
                <Heart
                  className="h-6 w-6 text-accent-foreground"
                  data-oid="pgrmu2w"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="x2x-d27">
                Valores
              </h2>
            </div>
            <div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-oid="h50jx1x"
            >
              {[
                {
                  title: "Ética e integridade",
                  description:
                    "Pelos adversários, árbitros, colegas e pelo jogo.",
                },
                {
                  title: "Disciplina e responsabilidade",
                  description:
                    "Empenho total em todos os treinos e competições.",
                },
                {
                  title: "Trabalho em equipa",
                  description: "Competir com lealdade e espírito desportivo.",
                },
                {
                  title: "Respeito",
                  description: "Unidos somos mais fortes.",
                },
                {
                  title: "Esforço e compromisso",
                  description: "Aprender sempre, com vitórias e derrotas.",
                },
                {
                  title: "Sustentabilidade",
                  description: "Amor pelo clube e pelo futebol.",
                },
              ].map((valor) => (
                <div
                  key={valor.title}
                  className="bg-card p-6 rounded-lg border"
                  data-oid="hbum452"
                >
                  <h3 className="font-bold text-lg mb-2" data-oid="6nkp0vp">
                    {valor.title}
                  </h3>
                  <p className="text-muted-foreground" data-oid="h9_f5fh">
                    {valor.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Estrutura e Organização */}
          <div className="max-w-4xl mx-auto mb-16" data-oid=".ght9a:">
            <div className="flex items-center gap-3 mb-6" data-oid="0pb96yy">
              <div className="bg-primary p-3 rounded-lg" data-oid="hu9f-ix">
                <Users
                  className="h-6 w-6 text-primary-foreground"
                  data-oid="ecszdz1"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="2y2k0da">
                Estrutura e Organização
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6" data-oid="94aqqya">
              <div className="bg-card p-6 rounded-lg border" data-oid="xk.9nhk">
                <h3
                  className="font-bold text-xl mb-4 text-primary"
                  data-oid="-88hmhm"
                >
                  Direção da Secção
                </h3>
                <ul className="space-y-3" data-oid="z.crn37">
                  <li className="flex justify-between" data-oid="drf5d5r">
                    <span className="text-muted-foreground" data-oid="ssish29">
                      Coordenador Geral
                    </span>
                    <span className="font-medium" data-oid="kp21bui">
                      A definir
                    </span>
                  </li>
                  <li className="flex justify-between" data-oid="kpi8orw">
                    <span className="text-muted-foreground" data-oid="qv-vh0:">
                      Diretor Técnico
                    </span>
                    <span className="font-medium" data-oid="c1q34-w">
                      A definir
                    </span>
                  </li>
                  <li className="flex justify-between" data-oid="f-nhgry">
                    <span className="text-muted-foreground" data-oid="vu4960n">
                      Coordenador Formação
                    </span>
                    <span className="font-medium" data-oid="vb451-w">
                      A definir
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-card p-6 rounded-lg border" data-oid="5ao-0sm">
                <h3
                  className="font-bold text-xl mb-4 text-primary"
                  data-oid="07ar67a"
                >
                  Equipa Técnica
                </h3>
                <ul className="space-y-3" data-oid="aq75z7x">
                  <li className="flex justify-between" data-oid=".0xilxj">
                    <span className="text-muted-foreground" data-oid="5fp2y6e">
                      Treinador Principal
                    </span>
                    <span className="font-medium" data-oid="4w7e4-k">
                      A definir
                    </span>
                  </li>
                  <li className="flex justify-between" data-oid="uqpq1ip">
                    <span className="text-muted-foreground" data-oid="uhj:yot">
                      Treinador Adjunto
                    </span>
                    <span className="font-medium" data-oid="c7ellew">
                      A definir
                    </span>
                  </li>
                  <li className="flex justify-between" data-oid="nfhj875">
                    <span className="text-muted-foreground" data-oid="kshg9:5">
                      Preparador Físico
                    </span>
                    <span className="font-medium" data-oid="8sl9s1n">
                      A definir
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Objectivos Estratégicos */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="zu03-7m">
            <div className="flex items-center gap-3 mb-6" data-oid="-3tfl8:">
              <div className="bg-secondary p-3 rounded-lg" data-oid="ua00yfd">
                <Target
                  className="h-6 w-6 text-secondary-foreground"
                  data-oid="owjt_h7"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="v6tf::e">
                Objectivos Estratégicos
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6" data-oid="y6elqd-">
              {[
                "Promover a formação integral dos jovens atletas",
                "Garantir competitividade em todos os escalões",
                "Fortalecer a ligação com a comunidade local",
                "Desenvolver parcerias estratégicas sustentáveis",
                "Melhorar continuamente as infraestruturas",
                "Fomentar uma cultura de excelência desportiva",
              ].map((objetivo, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-card p-4 rounded-lg border"
                  data-oid="mmek:c8"
                >
                  <span
                    className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                    data-oid="2l9y1m-"
                  >
                    {index + 1}
                  </span>
                  <p className="text-muted-foreground" data-oid="_:m2l5p">
                    {objetivo}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bandeira da Ética */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="6t:8v22">
            <div className="flex items-center gap-3 mb-6" data-oid="ir2ts3v">
              <div className="bg-accent p-3 rounded-lg" data-oid=".tui5oz">
                <Heart
                  className="h-6 w-6 text-accent-foreground"
                  data-oid="ub9c.jk"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="p.pmkoi">
                Bandeira da Ética
              </h2>
            </div>
            <div className="bg-card p-8 rounded-lg border" data-oid="0jsv-j.">
              <p
                className="text-lg text-muted-foreground leading-relaxed mb-6"
                data-oid="n65f:wt"
              >
                O Almada Atlético Clube assume o compromisso de promover os
                valores éticos no desporto, defendendo o fair play, o respeito e
                a integridade em todas as competições e atividades.
              </p>
              <div className="grid sm:grid-cols-2 gap-4" data-oid="o861bgy">
                {[
                  "Respeito pelos adversários e árbitros",
                  "Combate à violência no desporto",
                  "Promoção da inclusão e igualdade",
                  "Tolerância zero à discriminação",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2"
                    data-oid="wuxvhxh"
                  >
                    <div
                      className="w-2 h-2 bg-primary rounded-full"
                      data-oid="qvh85tq"
                    />

                    <span className="text-muted-foreground" data-oid="0vv9zs.">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Manual de Acolhimento e Boas Práticas */}
          <div className="max-w-4xl mx-auto" data-oid="bnl4mzz">
            <div className="flex items-center gap-3 mb-6" data-oid="ks14lhg">
              <div className="bg-primary p-3 rounded-lg" data-oid="x_2mval">
                <Users
                  className="h-6 w-6 text-primary-foreground"
                  data-oid="fynvcsj"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="kca3jod">
                Manual de Acolhimento e Boas Práticas
              </h2>
            </div>
            <div className="bg-card p-8 rounded-lg border" data-oid=".xw3t02">
              <p
                className="text-lg text-muted-foreground leading-relaxed mb-6"
                data-oid="q8otxyh"
              >
                O Manual de Acolhimento e Boas Práticas do Almada Atlético Clube
                estabelece as normas e procedimentos que orientam a conduta de
                todos os membros da secção de futebol.
              </p>
              <div className="grid md:grid-cols-3 gap-6" data-oid="8vtihcl">
                <div className="text-center p-4" data-oid="r:.o508">
                  <h3 className="font-bold text-lg mb-2" data-oid="2orfo:p">
                    Atletas
                  </h3>
                  <p
                    className="text-sm text-muted-foreground"
                    data-oid="f:l4b1b"
                  >
                    Direitos, deveres e regras de conduta para todos os
                    jogadores
                  </p>
                </div>
                <div className="text-center p-4" data-oid="q5a5cn:">
                  <h3 className="font-bold text-lg mb-2" data-oid="dvkqonf">
                    Pais e Encarregados
                  </h3>
                  <p
                    className="text-sm text-muted-foreground"
                    data-oid="okq44bp"
                  >
                    Orientações para o acompanhamento responsável dos atletas
                  </p>
                </div>
                <div className="text-center p-4" data-oid="ghpi_71">
                  <h3 className="font-bold text-lg mb-2" data-oid="ob364gz">
                    Treinadores
                  </h3>
                  <p
                    className="text-sm text-muted-foreground"
                    data-oid="oc61gte"
                  >
                    Código de conduta e responsabilidades da equipa técnica
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default Estrutura;
