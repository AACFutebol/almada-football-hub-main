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
    <Layout data-oid="4u5w8qz">
      <PageHero
        title="Calendário"
        subtitle="Próximos Jogos"
        image={heroFutebol}
        data-oid="3ffjx59"
      />

      <section className="py-12 md:py-16" data-oid="ziqqn2n">
        <div className="container" data-oid="p_dlvwi">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="g6hc08y"
          >
            <ChevronLeft size={20} data-oid="hns9elv" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="7k2f6zs"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid="xiu.0ag"
            >
              <Calendar className="w-8 h-8 text-primary" data-oid="q714.7r" />
            </div>
            <h2 className="section-title mb-4" data-oid="3zdc-.g">
              Próximos Jogos
            </h2>
            <p className="text-muted-foreground" data-oid="-c_jzem">
              Acompanha os próximos encontros da equipa sénior de futebol.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4" data-oid="sa-01.l">
            {proximosJogos.map((jogo, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                data-oid="3jtyjbh"
              >
                <div
                  className="flex flex-col md:flex-row md:items-center gap-4"
                  data-oid="nz8s4:y"
                >
                  {/* Date */}
                  <div
                    className="flex-shrink-0 text-center bg-primary text-primary-foreground rounded-lg p-3 w-20"
                    data-oid="kzz00hl"
                  >
                    <div className="text-2xl font-bold" data-oid="xtm_z0e">
                      {jogo.date.split(" ")[0]}
                    </div>
                    <div className="text-sm uppercase" data-oid="1y0r04t">
                      {jogo.date.split(" ")[1]}
                    </div>
                  </div>

                  {/* Match info */}
                  <div className="flex-1" data-oid="7bw6bmr">
                    <p
                      className="text-xs text-secondary font-semibold uppercase tracking-wider mb-2"
                      data-oid="7x:8kil"
                    >
                      {jogo.competition}
                    </p>
                    <div
                      className="flex items-center justify-center md:justify-start gap-4 text-lg font-semibold"
                      data-oid="zoozirn"
                    >
                      <span
                        className={
                          jogo.home === "Almada AC"
                            ? "text-primary"
                            : "text-foreground"
                        }
                        data-oid="olyxmp7"
                      >
                        {jogo.home}
                      </span>
                      <span
                        className="text-muted-foreground text-sm"
                        data-oid=":y4sf42"
                      >
                        vs
                      </span>
                      <span
                        className={
                          jogo.away === "Almada AC"
                            ? "text-primary"
                            : "text-foreground"
                        }
                        data-oid="e_7bmy4"
                      >
                        {jogo.away}
                      </span>
                    </div>
                  </div>

                  {/* Time & Location */}
                  <div
                    className="flex-shrink-0 text-right text-sm text-muted-foreground"
                    data-oid="ec7rwfj"
                  >
                    <div
                      className="flex items-center justify-end gap-2 mb-1"
                      data-oid="8rl-ji8"
                    >
                      <Clock size={14} data-oid="27cvgpw" />
                      <span data-oid="su9v4y9">{jogo.time}</span>
                    </div>
                    <div
                      className="flex items-center justify-end gap-2"
                      data-oid="y7t4qsb"
                    >
                      <MapPin size={14} data-oid=":ygc0er" />
                      <span data-oid="c6g_n4o">{jogo.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state note */}
          <p
            className="text-center text-muted-foreground mt-8 text-sm"
            data-oid="pvvscbv"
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
