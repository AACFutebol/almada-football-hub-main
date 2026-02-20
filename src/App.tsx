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
  <QueryClientProvider client={queryClient} data-oid="g-flnc1">
    <TooltipProvider data-oid="a0g-nc-">
      <Toaster data-oid="qrpi--_" />
      <Sonner data-oid="ou:_gmw" />
      <BrowserRouter data-oid="ea14fy:">
        <Routes data-oid="mp8-7bd">
          <Route
            path="/"
            element={<Index data-oid=".mj5_s." />}
            data-oid=":8rhdy8"
          />

          <Route
            path="/futebol"
            element={<Futebol data-oid="3a72fi1" />}
            data-oid="j7_02dq"
          />

          <Route
            path="/futebol/estrutura"
            element={<Estrutura data-oid="c_oop.d" />}
            data-oid="2le:xt-"
          />

          <Route
            path="/futebol/equipa-senior"
            element={<EquipaSenior data-oid="g38kgpn" />}
            data-oid="uepytnw"
          />

          <Route
            path="/futebol/formacao"
            element={<Formacao data-oid="f2z3ae_" />}
            data-oid="g0v99_u"
          />

          <Route
            path="/futebol/calendario"
            element={<Calendario data-oid="0t.b.-." />}
            data-oid="45.4dzk"
          />

          <Route
            path="/futebol/noticias"
            element={<Noticias data-oid="nsw9mwd" />}
            data-oid="rvz-.9c"
          />

          <Route
            path="/futebol/medicina-desportiva"
            element={<MedicinaDesportiva data-oid=".80bnu:" />}
            data-oid="0h4z:zk"
          />

          <Route
            path="/futebol/patrocinadores"
            element={<Patrocinadores data-oid="2cjwcv_" />}
            data-oid="iyc-x4r"
          />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route
            path="*"
            element={<NotFound data-oid="dpn08n2" />}
            data-oid="7obot0e"
          />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
