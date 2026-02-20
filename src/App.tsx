import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Futebol from "./pages/Futebol";
import Estrutura from "./pages/futebol/Estrutura";
import EquipaSenior from "./pages/futebol/EquipaSenior";
import Formacao from "./pages/futebol/Formacao";
import Calendario from "./pages/futebol/Calendario";
import Noticias from "./pages/futebol/Noticias";
import MedicinaDesportiva from "./pages/futebol/MedicinaDesportiva";
import Patrocinadores from "./pages/futebol/Patrocinadores";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient} data-oid="nu_6o:5">
    <TooltipProvider data-oid="tvxd2:u">
      <Toaster data-oid=".t.vy_2" />
      <Sonner data-oid="8zb3tou" />
      <BrowserRouter data-oid="-hp9_52">
        <Routes data-oid="cc5r36t">
          <Route
            path="/"
            element={<Index data-oid="396z-j." />}
            data-oid="kmek40v"
          />

          <Route
            path="/futebol"
            element={<Futebol data-oid="rg:tjnf" />}
            data-oid="zf8xcqp"
          />

          <Route
            path="/futebol/estrutura"
            element={<Estrutura data-oid="a2y5oup" />}
            data-oid="_3xjins"
          />

          <Route
            path="/futebol/equipa-senior"
            element={<EquipaSenior data-oid="m.g::4t" />}
            data-oid="6iruwdn"
          />

          <Route
            path="/futebol/formacao"
            element={<Formacao data-oid="sy73v8h" />}
            data-oid="jrr7bno"
          />

          <Route
            path="/futebol/calendario"
            element={<Calendario data-oid="ep9rbhs" />}
            data-oid="u7_.0mh"
          />

          <Route
            path="/futebol/noticias"
            element={<Noticias data-oid="c_yygg-" />}
            data-oid="9b7yets"
          />

          <Route
            path="/futebol/medicina-desportiva"
            element={<MedicinaDesportiva data-oid="usc:he7" />}
            data-oid="_8rj0uh"
          />

          <Route
            path="/futebol/patrocinadores"
            element={<Patrocinadores data-oid="q8n43n0" />}
            data-oid="mapmd79"
          />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route
            path="*"
            element={<NotFound data-oid="tb4n-5f" />}
            data-oid="ccum3-_"
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
