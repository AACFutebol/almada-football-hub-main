import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import { Link } from "react-router-dom";
import { ChevronLeft, Stethoscope, Apple } from "lucide-react";
import heroFutebol from "@/assets/hero-futebol.jpg";

const MedicinaDesportiva = () => {
  return (
    <Layout>
      <PageHero
        title="Medicina Desportiva"
        subtitle="Futebol"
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
            <p className="text-lg text-muted-foreground">
              A saúde e bem-estar dos nossos atletas é uma prioridade. O
              departamento de medicina desportiva assegura o acompanhamento
              médico e nutricional de todos os jogadores.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Departamento Médico */}
            <div className="bg-card rounded-lg border p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <Stethoscope className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Departamento Médico</h2>
              <p className="text-muted-foreground mb-6">
                Equipa médica dedicada à prevenção, diagnóstico e tratamento de
                lesões desportivas.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex justify-between">
                  <span>Médico</span>
                  <span className="font-medium text-foreground">A definir</span>
                </li>
                <li className="flex justify-between">
                  <span>Fisioterapeuta</span>
                  <span className="font-medium text-foreground">A definir</span>
                </li>
                <li className="flex justify-between">
                  <span>Massagista</span>
                  <span className="font-medium text-foreground">A definir</span>
                </li>
              </ul>
            </div>

            {/* Nutrição */}
            <div className="bg-card rounded-lg border p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-6">
                <Apple className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Nutrição</h2>
              <p className="text-muted-foreground mb-6">
                Acompanhamento nutricional personalizado para otimizar o
                rendimento dos atletas.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex justify-between">
                  <span>Nutricionista</span>
                  <span className="font-medium text-foreground">A definir</span>
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold mb-3">Serviços</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Avaliação nutricional individual</li>
                  <li>• Planos alimentares personalizados</li>
                  <li>• Educação alimentar</li>
                  <li>• Suplementação desportiva</li>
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
