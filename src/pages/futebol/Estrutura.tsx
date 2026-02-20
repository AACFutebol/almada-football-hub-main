import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import heroFutebol from "@/assets/hero-futebol.jpg";
import { Target, Eye, Heart, Users } from "lucide-react";
const Estrutura = () => {
  return (
    <Layout data-oid="t:pxe._">
      <PageHero
        title="Estrutura"
        subtitle="Missão, Visão, Valores e Organização"
        image={heroFutebol}
        data-oid="cojp0y6"
      />

      <section className="py-12 md:py-16" data-oid="ziwlbuc">
        <div className="container h-[2582px]" data-oid="ccrc6_7" key="olk-wpmX">
          {/* Missão */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="zou-481">
            <div className="flex items-center gap-3 mb-6" data-oid="2q9enbe">
              <div className="bg-primary p-3 rounded-lg" data-oid="a-o7ir:">
                <Target
                  className="h-6 w-6 text-primary-foreground"
                  data-oid="w4ih7wl"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="cfd1tsc">
                Missão
              </h2>
            </div>
            <p
              className="text-lg text-muted-foreground leading-relaxed"
              data-oid="u_ewwjt"
            >
              Promover e desenvolver o futebol de formação como instrumento
              educativo, social e desportivo, assegurando um ambiente de
              aprendizagem saudável, disciplinado e de respeito mútuo. O Almada
              Atlético Clube visa formar atletas e cidadãos, promovendo a ética,
              o esforço, a cooperação e o fair play.
            </p>
          </div>

          {/* Visão */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="t7gku3z">
            <div className="flex items-center gap-3 mb-6" data-oid="zz6k59:">
              <div className="bg-secondary p-3 rounded-lg" data-oid="jtjx5ap">
                <Eye
                  className="h-6 w-6 text-secondary-foreground"
                  data-oid="-8h9a8w"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="8g8hhik">
                Visão
              </h2>
            </div>
            <p
              className="text-lg text-muted-foreground leading-relaxed"
              data-oid="23sljvg"
            >
              Ser reconhecido como entidade formadora de referência, pela
              qualidade do seu trabalho técnico, pedagógico e humano. O Almada
              Atlético Clube pretende afirmar-se como um modelo de formação
              sustentável e inovador, valorizando a competência, a integridade e
              a proximidade com a comunidade.
            </p>
          </div>

          {/* Valores */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="jt_rhp8">
            <div className="flex items-center gap-3 mb-6" data-oid="v5cplur">
              <div className="bg-accent p-3 rounded-lg" data-oid="x7uj4wj">
                <Heart
                  className="h-6 w-6 text-accent-foreground"
                  data-oid="ui186c0"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="js2byak">
                Valores
              </h2>
            </div>
            <div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-oid="v3v0sg-"
            >
              <div className="bg-card p-6 rounded-lg border" data-oid="k96tyae">
                <h3 className="font-bold text-lg mb-2" data-oid="tnchewm">
                  Ética e integridade
                </h3>
                <p className="text-muted-foreground" data-oid="75b-1oq">
                  atuar com lealdade, transparência e justiça;
                </p>
              </div>

              <div
                className="bg-card p-6 rounded-lg border"
                data-oid="k96tyae-2"
              >
                <h3 className="font-bold text-lg mb-2" data-oid="tnchewm-2">
                  Disciplina e responsabilidade
                </h3>
                <p className="text-muted-foreground" data-oid="75b-1oq-2">
                  cumprir horários, regras e compromissos;
                </p>
              </div>

              <div
                className="bg-card p-6 rounded-lg border"
                data-oid="k96tyae-3"
              >
                <h3 className="font-bold text-lg mb-2" data-oid="tnchewm-3">
                  Trabalho em equipa
                </h3>
                <p className="text-muted-foreground" data-oid="75b-1oq-3">
                  valorizar o grupo acima do individual;
                </p>
              </div>

              <div
                className="bg-card p-6 rounded-lg border"
                data-oid="k96tyae-4"
              >
                <h3 className="font-bold text-lg mb-2" data-oid="tnchewm-4">
                  Respeito
                </h3>
                <p className="text-muted-foreground" data-oid="75b-1oq-4">
                  tratar colegas, treinadores, árbitros e adversários com
                  urbanidade;
                </p>
              </div>

              <div
                className="bg-card p-6 rounded-lg border"
                data-oid="k96tyae-5"
              >
                <h3 className="font-bold text-lg mb-2" data-oid="tnchewm-5">
                  Esforço e compromisso
                </h3>
                <p className="text-muted-foreground" data-oid="75b-1oq-5">
                  procurar sempre dar o melhor de si;
                </p>
              </div>

              <div
                className="bg-card p-6 rounded-lg border"
                data-oid="k96tyae-6"
              >
                <h3 className="font-bold text-lg mb-2" data-oid="tnchewm-6">
                  Sustentabilidade
                </h3>
                <p className="text-muted-foreground" data-oid="75b-1oq-6">
                  utilizar os recursos do clube de forma responsável.
                </p>
              </div>
            </div>
          </div>

          {/* Estrutura e Organização */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="r20mclm">
            <div className="flex items-center gap-3 mb-6" data-oid="4ujk-su">
              <div className="bg-primary p-3 rounded-lg" data-oid="f5_ftzx">
                <Users
                  className="h-6 w-6 text-primary-foreground"
                  data-oid="ofpo.ul"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="_ou2q1k">
                Estrutura e Organização
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6" data-oid="_.yekj8">
              <div className="bg-card p-6 rounded-lg border" data-oid="r-.n:gy">
                <h3
                  className="font-bold text-xl mb-4 text-primary"
                  data-oid="mw0z2fp"
                >
                  Direção da Secção
                </h3>
                <ul className="space-y-3" data-oid=":e8bbnn">
                  <li className="flex justify-between" data-oid="_pnco1b">
                    <span className="text-muted-foreground" data-oid="vp852.:">
                      Coordenador Geral
                    </span>
                    <span className="font-medium" data-oid="r_m8qq3">
                      A definir
                    </span>
                  </li>
                  <li className="flex justify-between" data-oid="adv1_5y">
                    <span className="text-muted-foreground" data-oid="thgw6f9">
                      Diretor Técnico
                    </span>
                    <span className="font-medium" data-oid="9br-jo5">
                      A definir
                    </span>
                  </li>
                  <li className="flex justify-between" data-oid="bl_st9z">
                    <span className="text-muted-foreground" data-oid="_l:2sub">
                      Coordenador Formação
                    </span>
                    <span className="font-medium" data-oid="exah4hz">
                      A definir
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-card p-6 rounded-lg border" data-oid="6fwur5k">
                <h3
                  className="font-bold text-xl mb-4 text-primary"
                  data-oid="rfitv_7"
                >
                  Equipa Técnica
                </h3>
                <ul className="space-y-3" data-oid="4xb4ji7">
                  <li className="flex justify-between" data-oid=":6knbm1">
                    <span className="text-muted-foreground" data-oid="0:ridif">
                      Treinador Principal
                    </span>
                    <span className="font-medium" data-oid="y-yc34b">
                      A definir
                    </span>
                  </li>
                  <li className="flex justify-between" data-oid="01w60wd">
                    <span className="text-muted-foreground" data-oid="3yxt2az">
                      Treinador Adjunto
                    </span>
                    <span className="font-medium" data-oid="6:bc2or">
                      A definir
                    </span>
                  </li>
                  <li className="flex justify-between" data-oid="stb2pnw">
                    <span className="text-muted-foreground" data-oid="40.fmvf">
                      Preparador Físico
                    </span>
                    <span className="font-medium" data-oid="0-gna5m">
                      A definir
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Objectivos Estratégicos */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="vbtn886">
            <div className="flex items-center gap-3 mb-6" data-oid="eha_ayd">
              <div className="bg-secondary p-3 rounded-lg" data-oid="itp.p4g">
                <Target
                  className="h-6 w-6 text-secondary-foreground"
                  data-oid="x_7xi3g"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="gib5fgr">
                Objectivos Estratégicos
              </h2>
            </div>
            <div className="flex items-start gap-3 bg-card p-4 rounded-lg border" data-oid="vmsje-1">  {/* keep or update oid */}
  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0" data-oid="h90bh-5-1">
    1
  </span>
  <div className="flex-1">
    <p className="font-medium text-foreground mb-2">
      Formação Desportiva
    </p>
    <ul className="space-y-1.5 text-muted-foreground text-sm">
      <li>a) Garantir treinos de qualidade, adaptados à idade e ao nível competitivo;</li>
      <li>b) Promover a evolução técnica e tática dos atletas;</li>
      <li>c) Formar jogadores preparados para integrar equipas seniores.</li>
    </ul>
  </div>
</div>

              <div
                className="flex items-start gap-3 bg-card p-4 rounded-lg border"
                data-oid="v:m5je9-2"
                key="olk-gMed"
              >
                <span
                  className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  data-oid="h90bh:5-2"
                >
                  2
                </span>
                <p className="text-muted-foreground" data-oid="c59gqqr-2">
                  Formação Humana e Social
                  <br data-oid="e4oxu3t" />
                  a) Desenvolver o sentido de responsabilidade e autonomia;
                  <br data-oid="-4508:6" />
                  b) Encorajar o respeito pelas regras e pela comunidade;
                  <br data-oid="9ld2_b:" />
                  c) Combater comportamentos de exclusão, discriminação ou
                  violência.
                </p>
              </div>

              <div
                className="flex items-start gap-3 bg-card p-4 rounded-lg border"
                data-oid="vmsje-3"
                key="olk--5E1"
              >
                <span
                  className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  data-oid="h90bh-5-3"
                >
                  3
                </span>
                <div className="flex-1" data-oid="0m5mqra">
                  <p
                    className="font-medium text-foreground mb-2"
                    data-oid="ydbk1j3"
                  >
                    Formação Académica
                  </p>
                  <ul
                    className="space-y-1.5 text-muted-foreground text-sm"
                    data-oid="r3trnqi"
                  >
                    <li data-oid="9a5maee">
                      a) Valorizar o sucesso escolar como parte integrante da
                      formação;
                    </li>
                    <li data-oid="lmbdfnk">
                      b) Articular o calendário desportivo com o percurso
                      académico;
                    </li>
                    <li data-oid="gufqrf1">
                      c) Promover hábitos de estudo e acompanhamento pedagógico.
                    </li>
                  </ul>
                </div>
              </div>

              <div
                className="flex items-start gap-3 bg-card p-4 rounded-lg border"
                data-oid="vmsje-4"
                key="olk-wcAt"
              >
                <span
                  className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                  data-oid="h90bh-5-4"
                >
                  4
                </span>
                <div className="flex-1" data-oid="_mjv1yy">
                  <p
                    className="font-medium text-foreground mb-2"
                    data-oid="3uoj38b"
                  >
                    Formação Institucional
                  </p>
                  <ul
                    className="space-y-1.5 text-muted-foreground text-sm"
                    data-oid="cap4m2:"
                  >
                    <li data-oid="apcztgj">
                      a) Reforçar a identidade e o prestígio do clube;
                    </li>
                    <li data-oid="aaj5aq2">
                      b) Assegurar uma estrutura de formação profissional e
                      eficiente;
                    </li>
                    <li data-oid="g:fdo04">
                      c) Promover a melhoria contínua dos processos e práticas
                      internas.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Bandeira da Ética */}
          <div className="max-w-4xl mx-auto mb-16" data-oid="ek2u50n">
            <div className="flex items-center gap-3 mb-6" data-oid="7.t_x9v">
              <div className="bg-accent p-3 rounded-lg" data-oid="7j2k11v">
                <Heart
                  className="h-6 w-6 text-accent-foreground"
                  data-oid="1.6_6pa"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="li-smrt">
                Bandeira da Ética
              </h2>
            </div>
            <div className="bg-card p-8 rounded-lg border" data-oid="89om80f">
              <p
                className="text-lg text-muted-foreground leading-relaxed mb-6"
                data-oid="c:7mbq6"
              >
                O Almada Atlético Clube assume o compromisso de promover os
                valores éticos no desporto, defendendo o fair play, o respeito e
                a integridade em todas as competições e atividades.
              </p>
              <div className="grid sm:grid-cols-2 gap-4" data-oid="rbl3ir-">
                {[
                  "Respeito pelos adversários e árbitros",
                  "Combate à violência no desporto",
                  "Promoção da inclusão e igualdade",
                  "Tolerância zero à discriminação",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2"
                    data-oid="bt6ckw_"
                  >
                    <div
                      className="w-2 h-2 bg-primary rounded-full"
                      data-oid="_fl5f71"
                    />

                    <span className="text-muted-foreground" data-oid="7_9xx.p">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Manual de Acolhimento e Boas Práticas */}
          <div className="max-w-4xl mx-auto" data-oid="mzkwzx0">
            <div className="flex items-center gap-3 mb-6" data-oid="fkivnrc">
              <div className="bg-primary p-3 rounded-lg" data-oid="e7w:p.7">
                <Users
                  className="h-6 w-6 text-primary-foreground"
                  data-oid="t_wy:98"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold" data-oid="bzyh4lv">
                Manual de Acolhimento e Boas Práticas
              </h2>
            </div>
            <div className="bg-card p-8 rounded-lg border" data-oid="i6-j6:p">
              <p
                className="text-lg text-muted-foreground leading-relaxed mb-6"
                data-oid="mzdttw:"
              >
                O Manual de Acolhimento e Boas Práticas do Almada Atlético Clube
                estabelece as normas e procedimentos que orientam a conduta de
                todos os membros da secção de futebol.
              </p>
              <div className="grid md:grid-cols-3 gap-6" data-oid="v3yvltz">
                <div className="text-center p-4" data-oid="kqj1gi2">
                  <h3 className="font-bold text-lg mb-2" data-oid="y0sasak">
                    Atletas
                  </h3>
                  <p
                    className="text-sm text-muted-foreground"
                    data-oid="w07bvhb"
                  >
                    Direitos, deveres e regras de conduta para todos os
                    jogadores
                  </p>
                </div>
                <div className="text-center p-4" data-oid="sv2oesh">
                  <h3 className="font-bold text-lg mb-2" data-oid="py7q3i7">
                    Pais e Encarregados
                  </h3>
                  <p
                    className="text-sm text-muted-foreground"
                    data-oid=".dykz_0"
                  >
                    Orientações para o acompanhamento responsável dos atletas
                  </p>
                </div>
                <div className="text-center p-4" data-oid="s:i9w9f">
                  <h3 className="font-bold text-lg mb-2" data-oid="9nbw2bl">
                    Treinadores
                  </h3>
                  <p
                    className="text-sm text-muted-foreground"
                    data-oid="k024z3s"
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
