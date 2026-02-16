import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { Link } from "react-router-dom";
import { ChevronLeft, Users } from "lucide-react";
import equipaSenior from "@/assets/equipa-senior.jpg";

const players = [
  { name: "João Silva", position: "Guarda-Redes", number: 1 },
  { name: "Miguel Santos", position: "Defesa", number: 2 },
  { name: "André Costa", position: "Defesa", number: 3 },
  { name: "Pedro Ferreira", position: "Defesa", number: 4 },
  { name: "Rui Oliveira", position: "Médio", number: 6 },
  { name: "Tiago Martins", position: "Médio", number: 8 },
  { name: "Bruno Almeida", position: "Médio", number: 10 },
  { name: "Carlos Pereira", position: "Avançado", number: 9 },
  { name: "David Sousa", position: "Avançado", number: 11 },
];

const EquipaSenior = () => {
  return (
    <Layout data-oid="x..mbk1">
      <PageHero
        title="Equipa Sénior"
        subtitle="Futebol"
        image={equipaSenior}
        data-oid="50d:us."
      />

      <section className="py-12 md:py-16" data-oid="gvboulb">
        <div className="container" data-oid="ikq35bh">
          <Link
            to="/futebol"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-8"
            data-oid="d5158da"
          >
            <ChevronLeft size={20} data-oid="8uml1lc" />
            Voltar ao Futebol
          </Link>

          <div
            className="max-w-3xl mx-auto text-center mb-12"
            data-oid="b6ite9i"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
              data-oid="pmo4r:5"
            >
              <Users className="w-8 h-8 text-primary" data-oid="f:o32s7" />
            </div>
            <h2 className="section-title mb-4" data-oid="rb9zero">
              O Nosso Plantel
            </h2>
            <p className="text-muted-foreground" data-oid="9pu61hm">
              Conhece os jogadores que representam o Almada Atlético Clube na
              competição sénior.
            </p>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            data-oid="cu84rkc"
          >
            {players.map((player) => (
              <div
                key={player.number}
                className="bg-card rounded-lg p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
                data-oid="xdpn5e8"
              >
                <div
                  className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl"
                  data-oid="548ljn-"
                >
                  {player.number}
                </div>
                <div data-oid="ycsiayg">
                  <h3
                    className="font-semibold text-foreground"
                    data-oid="h0:slfz"
                  >
                    {player.name}
                  </h3>
                  <p
                    className="text-sm text-muted-foreground"
                    data-oid="9_x8-9:"
                  >
                    {player.position}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Staff section */}
          <div className="mt-16" data-oid="g4kjbwl">
            <h2 className="section-title text-center mb-8" data-oid="abomopm">
              Equipa Técnica
            </h2>
            <div
              className="grid sm:grid-cols-3 gap-6 max-w-2xl mx-auto"
              data-oid="mo:xv5e"
            >
              {[
                { name: "Manuel Rodrigues", role: "Treinador Principal" },
                { name: "António Lopes", role: "Treinador Adjunto" },
                { name: "Ricardo Nunes", role: "Preparador Físico" },
              ].map((staff) => (
                <div
                  key={staff.name}
                  className="bg-card rounded-lg p-6 text-center shadow-sm"
                  data-oid="c0xw5hr"
                >
                  <div
                    className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center"
                    data-oid="6lo2wn6"
                  >
                    <Users
                      className="w-8 h-8 text-secondary-foreground"
                      data-oid="jzri1h3"
                    />
                  </div>
                  <h3
                    className="font-semibold text-foreground"
                    data-oid="r-t5yh:"
                  >
                    {staff.name}
                  </h3>
                  <p
                    className="text-sm text-muted-foreground"
                    data-oid="xqn0dqq"
                  >
                    {staff.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EquipaSenior;
