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
  <QueryClientProvider client={queryClient} data-oid="1iait33">
    <TooltipProvider data-oid="4xc28xq">
      <Toaster data-oid="ymg3izp" />
      <Sonner data-oid="_7qyzd5" />
      <BrowserRouter data-oid=".j:cr_z">
        <Routes data-oid="s576o-s">
          <Route
            path="/"
            element={<Index data-oid="gql5sn4" />}
            data-oid="2x6qgv-"
          />

          <Route
            path="/futebol"
            element={<Futebol data-oid=".s9-hs3" />}
            data-oid="nnfzjbv"
          />

          <Route
            path="/futebol/estrutura"
            element={<Estrutura data-oid="dkz22jc" />}
            data-oid="6nu_ngh"
          />

          <Route
            path="/futebol/equipa-senior"
            element={<EquipaSenior data-oid="n69oqsp" />}
            data-oid="-qjzfvo"
          />

          <Route
            path="/futebol/formacao"
            element={<Formacao data-oid="30ihijg" />}
            data-oid="2:stk-e"
          />

          <Route
            path="/futebol/calendario"
            element={<Calendario data-oid="y6o1f66" />}
            data-oid=".jy0hby"
          />

          <Route
            path="/futebol/noticias"
            element={<Noticias data-oid="9mdhfyb" />}
            data-oid=".thc8tt"
          />

          <Route
            path="/futebol/medicina-desportiva"
            element={<MedicinaDesportiva data-oid="x5ugauh" />}
            data-oid="6hp-nnz"
          />

          <Route
            path="/futebol/patrocinadores"
            element={<Patrocinadores data-oid="jhvgsei" />}
            data-oid="14da2cm"
          />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route
            path="*"
            element={<NotFound data-oid="azky1-1" />}
            data-oid="1o284cx"
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
