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
    <Layout data-oid="p5j_mfp">
      <PageHero
        title="Calendário"
        subtitle="Próximos Jogos"
        image={heroFutebol}
        data-oid="oy0k1bm"
      />

      <section className="py-12 md:py-16" data-oid="m._p-ub">
        <div className="container" data-oid="jcr:ewy">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="c4m2:cw"
          >
            <ChevronLeft size={20} data-oid="a63rz-8" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="b499b:l"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid="5:vwoag"
            >
              <Calendar className="w-8 h-8 text-primary" data-oid="a6jr1b1" />
            </div>
            <h2 className="section-title mb-4" data-oid="ip00xc8">
              Próximos Jogos
            </h2>
            <p className="text-muted-foreground" data-oid=":7zqmdx">
              Acompanha os próximos encontros da equipa sénior de futebol.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4" data-oid="0zqmh-u">
            {proximosJogos.map((jogo, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                data-oid="pln8fmv"
              >
                <div
                  className="flex flex-col md:flex-row md:items-center gap-4"
                  data-oid="fl3crpb"
                >
                  {/* Date */}
                  <div
                    className="flex-shrink-0 text-center bg-primary text-primary-foreground rounded-lg p-3 w-20"
                    data-oid="4a7dx5v"
                  >
                    <div className="text-2xl font-bold" data-oid="e:ful8p">
                      {jogo.date.split(" ")[0]}
                    </div>
                    <div className="text-sm uppercase" data-oid="q57tqr9">
                      {jogo.date.split(" ")[1]}
                    </div>
                  </div>

                  {/* Match info */}
                  <div className="flex-1" data-oid="jlyvl9i">
                    <p
                      className="text-xs text-secondary font-semibold uppercase tracking-wider mb-2"
                      data-oid="9.dr.wz"
                    >
                      {jogo.competition}
                    </p>
                    <div
                      className="flex items-center justify-center md:justify-start gap-4 text-lg font-semibold"
                      data-oid="ivywwya"
                    >
                      <span
                        className={
                          jogo.home === "Almada AC"
                            ? "text-primary"
                            : "text-foreground"
                        }
                        data-oid="gntputw"
                      >
                        {jogo.home}
                      </span>
                      <span
                        className="text-muted-foreground text-sm"
                        data-oid="go-n00p"
                      >
                        vs
                      </span>
                      <span
                        className={
                          jogo.away === "Almada AC"
                            ? "text-primary"
                            : "text-foreground"
                        }
                        data-oid="x2tepcs"
                      >
                        {jogo.away}
                      </span>
                    </div>
                  </div>

                  {/* Time & Location */}
                  <div
                    className="flex-shrink-0 text-right text-sm text-muted-foreground"
                    data-oid="55m2w73"
                  >
                    <div
                      className="flex items-center justify-end gap-2 mb-1"
                      data-oid="m6h_6nq"
                    >
                      <Clock size={14} data-oid="8qr_3sp" />
                      <span data-oid="ocf:nt-">{jogo.time}</span>
                    </div>
                    <div
                      className="flex items-center justify-end gap-2"
                      data-oid="w4i2g7u"
                    >
                      <MapPin size={14} data-oid="jl256k1" />
                      <span data-oid=":2:3pt-">{jogo.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state note */}
          <p
            className="text-center text-muted-foreground mt-8 text-sm"
            data-oid="k3n9du1"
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
