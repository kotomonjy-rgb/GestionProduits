
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import { useState } from "react";

import Dashboard from "./pages/Dasboard";
import Utilisateurs from "./pages/Utilisateurs";
import Layout from "./layouts/Layout";
import Parametres from "./pages/Parametres";
import Logout from "./pages/Logout";
import Login from "./pages/Login";
import Organismes from "./pages/Organismes";
import Badges from "./pages/Badges";
import NT from "./pages/NT";
import Statistiques from "./pages/Statistiques";
import UserPasswordChange from "./pages/UserPasswordChange";
import Paiements from "./pages/Paiements";
export default function App() {

  const [isConnected, setIsConnected] = useState(
    () => !!sessionStorage.getItem("token")
  );

  function connecter() {
    setIsConnected(true);
  }

  function deconnecter() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setIsConnected(false);
  }

  return (
    <BrowserRouter basename="/ReactProject">

      <Routes>

        {/* Page Login */}
        <Route
          path="/login"
          element={
            isConnected
              ? <Navigate to="/" replace />
              : <Login onLogin={connecter} />
          }
        />

        {/* Pages protégées */}
        <Route
          element={
            isConnected
              ? <Layout />
              : <Navigate to="/login" replace />
          }
        >         

          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/badges"
            element={<Badges TypeBadge="0" key="tca-traitement"/>}
          />

          <Route
            path="/nt"
            element={<NT />}
          />

          <Route
            path="/paiements"
            element={<Paiements />}
          />

          <Route
            path="/tcaValides"
            element={<Badges TypeBadge="1" key="tca-valide"/>}
          />

          <Route
            path="/tcaInvalides"
            element={<Badges TypeBadge="2" key="tca-invvalide"/>}
          />

          <Route
            path="/statistiques"
            element={<Statistiques />}
          />

          <Route
            path="/organismes"
            element={<Organismes />}
          />
          <Route
            path="/utilisateurs"
            element={<Utilisateurs />}
          />

          <Route
            path="/parametres"
            element={<Parametres />}
          />

          <Route
            path="/userPasswordChange"
            element={<UserPasswordChange />}
          />
          
          <Route
            path="/logout"
            element={<Logout onLogout={deconnecter} />}
          />

        </Route>

        {/* Route inconnue */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}
