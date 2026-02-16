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
  <QueryClientProvider client={queryClient} data-oid=":znb6ws">
    <TooltipProvider data-oid="8ufz0os">
      <Toaster data-oid="63bdni3" />
      <Sonner data-oid="4m9z:hq" />
      <BrowserRouter data-oid="1m5tihc">
        <Routes data-oid="ek3033h">
          <Route
            path="/"
            element={<Index data-oid="pxobbe1" />}
            data-oid="cvpto:3"
          />

          <Route
            path="/futebol"
            element={<Futebol data-oid="0mws3tl" />}
            data-oid="6s--lrw"
          />

          <Route
            path="/futebol/estrutura"
            element={<Estrutura data-oid="qfyoaln" />}
            data-oid="2ghk6qz"
          />

          <Route
            path="/futebol/equipa-senior"
            element={<EquipaSenior data-oid="4mv2yt4" />}
            data-oid="oivobvg"
          />

          <Route
            path="/futebol/formacao"
            element={<Formacao data-oid="ukv1pe1" />}
            data-oid="m1.gjn0"
          />

          <Route
            path="/futebol/calendario"
            element={<Calendario data-oid="pwzfuvw" />}
            data-oid=":zh-6e3"
          />

          <Route
            path="/futebol/noticias"
            element={<Noticias data-oid="uzryhov" />}
            data-oid="b1k1a3f"
          />

          <Route
            path="/futebol/medicina-desportiva"
            element={<MedicinaDesportiva data-oid="dydhn-b" />}
            data-oid="l3mjr-9"
          />

          <Route
            path="/futebol/patrocinadores"
            element={<Patrocinadores data-oid="bp6:bo9" />}
            data-oid="sjcy-yl"
          />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route
            path="*"
            element={<NotFound data-oid="jk8svz4" />}
            data-oid="7do9rvn"
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
