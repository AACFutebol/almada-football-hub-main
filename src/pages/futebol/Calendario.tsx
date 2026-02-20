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
    <Layout>
      <PageHero
        title="Calendário"
        subtitle="Próximos Jogos"
        image={heroFutebol}
      />

      <section className="py-12 md:py-16">
        <div className="container">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
          >
            <ChevronLeft size={20} />
            Voltar ao Futebol
          </Link>

          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Calendar className="w-8 h-8 text-primary" />
            </div>
            <h2 className="section-title mb-4">Próximos Jogos</h2>
            <p className="text-muted-foreground">
              Acompanha os próximos encontros da equipa sénior de futebol.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {proximosJogos.map((jogo, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Date */}
                  <div className="flex-shrink-0 text-center bg-primary text-primary-foreground rounded-lg p-3 w-20">
                    <div className="text-2xl font-bold">
                      {jogo.date.split(" ")[0]}
                    </div>
                    <div className="text-sm uppercase">
                      {jogo.date.split(" ")[1]}
                    </div>
                  </div>

                  {/* Match info */}
                  <div className="flex-1">
                    <p className="text-xs text-secondary font-semibold uppercase tracking-wider mb-2">
                      {jogo.competition}
                    </p>
                    <div className="flex items-center justify-center md:justify-start gap-4 text-lg font-semibold">
                      <span
                        className={
                          jogo.home === "Almada AC"
                            ? "text-primary"
                            : "text-foreground"
                        }
                      >
                        {jogo.home}
                      </span>
                      <span className="text-muted-foreground text-sm">vs</span>
                      <span
                        className={
                          jogo.away === "Almada AC"
                            ? "text-primary"
                            : "text-foreground"
                        }
                      >
                        {jogo.away}
                      </span>
                    </div>
                  </div>

                  {/* Time & Location */}
                  <div className="flex-shrink-0 text-right text-sm text-muted-foreground">
                    <div className="flex items-center justify-end gap-2 mb-1">
                      <Clock size={14} />
                      <span>{jogo.time}</span>
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <MapPin size={14} />
                      <span>{jogo.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state note */}
          <p className="text-center text-muted-foreground mt-8 text-sm">
            O calendário é atualizado semanalmente. Segue-nos nas redes sociais
            para mais informações.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Calendario;
