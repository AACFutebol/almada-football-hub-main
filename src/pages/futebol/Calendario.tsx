import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { Link } from "react-router-dom";
import { ChevronLeft, Calendar, MapPin, Clock } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const proximosJogos = [
  {
    date: "25 Jan",
    time: "15:00",
    competition: "Campeonato Distrital",
    home: "Almada AC",
    away: "CF Barreirense",
    location: "Campo de Jogos do Pragal",
  },
  {
    date: "01 Fev",
    time: "16:00",
    competition: "Campeonato Distrital",
    home: "GD Fabril",
    away: "Almada AC",
    location: "Campo do Fabril",
  },
  {
    date: "08 Fev",
    time: "15:00",
    competition: "Taça Distrital",
    home: "Almada AC",
    away: "SC Cova da Piedade",
    location: "Campo de Jogos do Pragal",
  },
];

const Calendario = () => {
  return (
    <Layout data-oid="f7-y8c2">
      <PageHero
        title="Calendário"
        subtitle="Próximos Jogos"
        image={heroFutebol}
        data-oid="ha0z6uj"
      />

      <section className="py-12 md:py-16" data-oid="4qgwigo">
        <div className="container" data-oid="9ktnm6m">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="-hf3fny"
          >
            <ChevronLeft size={20} data-oid="l_3xnl9" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="jrzucu1"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid="lnntyda"
            >
              <Calendar className="w-8 h-8 text-primary" data-oid="hzwwosg" />
            </div>
            <h2 className="section-title mb-4" data-oid="9tdy98d">
              Próximos Jogos
            </h2>
            <p className="text-muted-foreground" data-oid="g73yqgy">
              Acompanha os próximos encontros da equipa sénior de futebol.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4" data-oid="56hseh9">
            {proximosJogos.map((jogo, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                data-oid="zmb.i78"
              >
                <div
                  className="flex flex-col md:flex-row md:items-center gap-4"
                  data-oid="ajujyuv"
                >
                  {/* Date */}
                  <div
                    className="flex-shrink-0 text-center bg-primary text-primary-foreground rounded-lg p-3 w-20"
                    data-oid="ec2v4is"
                  >
                    <div className="text-2xl font-bold" data-oid="f18wer6">
                      {jogo.date.split(" ")[0]}
                    </div>
                    <div className="text-sm uppercase" data-oid="yhxbl6m">
                      {jogo.date.split(" ")[1]}
                    </div>
                  </div>

                  {/* Match info */}
                  <div className="flex-1" data-oid="e4gz3m4">
                    <p
                      className="text-xs text-secondary font-semibold uppercase tracking-wider mb-2"
                      data-oid="kvi5rpy"
                    >
                      {jogo.competition}
                    </p>
                    <div
                      className="flex items-center justify-center md:justify-start gap-4 text-lg font-semibold"
                      data-oid="b901_4c"
                    >
                      <span
                        className={
                          jogo.home === "Almada AC"
                            ? "text-primary"
                            : "text-foreground"
                        }
                        data-oid="14ukfow"
                      >
                        {jogo.home}
                      </span>
                      <span
                        className="text-muted-foreground text-sm"
                        data-oid="nefa2e6"
                      >
                        vs
                      </span>
                      <span
                        className={
                          jogo.away === "Almada AC"
                            ? "text-primary"
                            : "text-foreground"
                        }
                        data-oid="r_6ux3s"
                      >
                        {jogo.away}
                      </span>
                    </div>
                  </div>

                  {/* Time & Location */}
                  <div
                    className="flex-shrink-0 text-right text-sm text-muted-foreground"
                    data-oid="jlgo57t"
                  >
                    <div
                      className="flex items-center justify-end gap-2 mb-1"
                      data-oid="r6g3m84"
                    >
                      <Clock size={14} data-oid="nukq-hu" />
                      <span data-oid="unh157d">{jogo.time}</span>
                    </div>
                    <div
                      className="flex items-center justify-end gap-2"
                      data-oid="tnucyb4"
                    >
                      <MapPin size={14} data-oid="gdaextj" />
                      <span data-oid="5w5y1_o">{jogo.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state note */}
          <p
            className="text-center text-muted-foreground mt-8 text-sm"
            data-oid="ktcjf:d"
          >
            O calendário é atualizado semanalmente. Segue-nos nas redes sociais
            para mais informações.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Calendario;
