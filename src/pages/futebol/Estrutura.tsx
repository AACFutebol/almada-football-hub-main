import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/PageHero";
import heroFutebol from "@/assets/hero-futebol.jpg";
import organigrama from "@/assets/Organigrama AAC v3.png";
import { Target, Users, Eye, Heart, Flag, BookOpen } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

const Estrutura = () => {
  return (
    <Layout>
      <PageHero
        title="Estrutura"
        subtitle="Missão, Visão, Valores e Organização"
        image={heroFutebol}
      />

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {/* Missão */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary p-3 rounded-lg">
                <Target className="h-6 w-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Missão</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Promover e desenvolver o futebol de formação como instrumento educativo, social e desportivo, assegurando um ambiente de aprendizagem saudável, disciplinado e de respeito mútuo. O Almada Atlético Clube visa formar atletas e cidadãos, promovendo a ética, o esforço, a cooperação e o fair play.
            </p>
          </div>

          {/* Visão */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-secondary p-3 rounded-lg">
                <Eye className="h-6 w-6 text-secondary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Visão</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ser reconhecido como entidade formadora de referência, pela qualidade do seu trabalho técnico, pedagógico e humano. O Almada Atlético Clube pretende afirmar-se como um modelo de formação sustentável e inovador, valorizando a competência, a integridade e a proximidade com a comunidade.
            </p>
          </div>

          {/* Valores */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-accent p-3 rounded-lg">
                <Heart className="h-6 w-6 text-accent-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">Valores</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-lg border">
                <h3 className="font-bold text-lg mb-2">Ética e integridade</h3>
                <p className="text-muted-foreground">
                  atuar com lealdade, transparência e justiça;
                </p>
              </div>

              <div className="bg-card p-6 rounded-lg border">
                <h3 className="font-bold text-lg mb-2">Disciplina e responsabilidade</h3>
                <p className="text-muted-foreground">
                  cumprir horários, regras e compromissos;
                </p>
              </div>

              <div className="bg-card p-6 rounded-lg border">
                <h3 className="font-bold text-lg mb-2">Trabalho em equipa</h3>
                <p className="text-muted-foreground">
                  valorizar o grupo acima do individual;
                </p>
              </div>

              <div className="bg-card p-6 rounded-lg border">
                <h3 className="font-bold text-lg mb-2">Respeito</h3>
                <p className="text-muted-foreground">
                  tratar colegas, treinadores, árbitros e adversários com urbanidade;
                </p>
              </div>

              <div className="bg-card p-6 rounded-lg border">
                <h3 className="font-bold text-lg mb-2">Esforço e compromisso</h3>
                <p className="text-muted-foreground">
                  procurar sempre dar o melhor de si;
                </p>
              </div>

              <div className="bg-card p-6 rounded-lg border">
                <h3 className="font-bold text-lg mb-2">Sustentabilidade</h3>
                <p className="text-muted-foreground">
                  utilizar os recursos do clube de forma responsável.
                </p>
              </div>
            </div>
          </div>

          {/* Estrutura e Organização */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary p-3 rounded-lg">
                <Users className="h-6 w-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Estrutura e Organização
              </h2>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <Dialog>
                <DialogTrigger asChild>
                  <img
                    src={organigrama}
                    alt="Organigrama do Almada Atlético Clube – clique para ampliar"
                    className="w-full h-auto max-w-full mx-auto cursor-pointer transition-transform hover:scale-105"
                    title="Clique para ampliar"
                  />
                </DialogTrigger>
                <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-auto bg-white">
                  <img
                    src={organigrama}
                    alt="Organigrama ampliado"
                    className="w-full h-auto object-contain"
                  />
                </DialogContent>
              </Dialog>
              <p className="text-sm text-muted-foreground mt-2 text-center">
                Clique na imagem para ampliar o organigrama
              </p>
            </div>

            {/* Texto adicionado abaixo do organigrama */}
            <div className="mt-10">
              <p className="text-lg font-bold mb-4">
                O Departamento de Formação está estruturado em três áreas interdependentes:
              </p>
              <ol className="list-decimal pl-6 space-y-4 text-muted-foreground text-base">
                <li>
                  <strong>Coordenação Técnica</strong>: supervisiona a planificação e metodologia de treino, acompanhando o desempenho das equipas e dos treinadores.
                </li>
                <li>
                  <strong>Gestão Administrativa e Logística</strong>: trata da documentação, inscrições, comunicação e gestão de equipamentos.
                </li>
                <li>
                  <strong>Apoio Médico e Social</strong>: assegura a vigilância médica e o acompanhamento do bem-estar dos atletas.
                </li>
              </ol>

              <p className="mt-6 text-muted-foreground leading-relaxed text-base">
                A Direção do clube exerce funções de supervisão e garante o cumprimento dos princípios e regulamentos definidos neste manual.
              </p>
            </div>
          </div>

          {/* Objectivos Estratégicos */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-secondary p-3 rounded-lg">
                <Target className="h-6 w-6 text-secondary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Objectivos Estratégicos
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3 bg-card p-4 rounded-lg border">
                <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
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

              <div className="flex items-start gap-3 bg-card p-4 rounded-lg border">
                <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                  2
                </span>
                <div className="flex-1">
                  <p className="font-medium text-foreground mb-2">
                    Formação Humana e Social
                  </p>
                  <ul className="space-y-1.5 text-muted-foreground text-sm">
                    <li>a) Desenvolver o sentido de responsabilidade e autonomia;</li>
                    <li>b) Encorajar o respeito pelas regras e pela comunidade;</li>
                    <li>c) Combater comportamentos de exclusão, discriminação ou violência.</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-card p-4 rounded-lg border">
                <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                  3
                </span>
                <div className="flex-1">
                  <p className="font-medium text-foreground mb-2">
                    Formação Académica
                  </p>
                  <ul className="space-y-1.5 text-muted-foreground text-sm">
                    <li>a) Valorizar o sucesso escolar como parte integrante da formação;</li>
                    <li>b) Articular o calendário desportivo com o percurso académico;</li>
                    <li>c) Promover hábitos de estudo e acompanhamento pedagógico.</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-card p-4 rounded-lg border">
                <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                  4
                </span>
                <div className="flex-1">
                  <p className="font-medium text-foreground mb-2">
                    Formação Institucional
                  </p>
                  <ul className="space-y-1.5 text-muted-foreground text-sm">
                    <li>a) Reforçar a identidade e o prestígio do clube;</li>
                    <li>b) Assegurar uma estrutura de formação profissional e eficiente;</li>
                    <li>c) Promover a melhoria contínua dos processos e práticas internas.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Bandeira da Ética */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-accent p-3 rounded-lg">
                <Flag className="h-6 w-6 text-accent-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Bandeira da Ética
              </h2>
            </div>
            <div className="bg-card p-8 rounded-lg border">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                O Almada Atlético Clube assume o compromisso de promover os valores éticos no desporto, defendendo o fair play, o respeito e a integridade em todas as competições e atividades.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Respeito pelos adversários e árbitros",
                  "Combate à violência no desporto",
                  "Promoção da inclusão e igualdade",
                  "Tolerância zero à discriminação",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Manual de Acolhimento e Boas Práticas */}
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary p-3 rounded-lg">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Manual de Acolhimento e Boas Práticas
              </h2>
            </div>

            <div className="bg-card rounded-lg border overflow-hidden relative">
              {/* Overlay to hide top-right icon and block clicks */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-white z-20 pointer-events-auto" />

              <iframe
                src="https://drive.google.com/file/d/1gGWryHiX-1bRlMPWtfOlvhMRa-WgzP_o/preview"
                width="100%"
                height="800px"
                allow="autoplay"
                style={{ border: "none" }}
                title="Manual de Acolhimento e Boas Práticas"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Estrutura;
