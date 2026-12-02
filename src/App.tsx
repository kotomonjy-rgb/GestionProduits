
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
import Fruits from "./pages/Fruits";
import Categories from "./pages/Categories";
import Produits from "./pages/Produits";
import Logout from "./pages/Logout";
import Login from "./pages/Login";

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
              ? <Layout onLogout={deconnecter} />
              : <Navigate to="/login" replace />
          }
        >

          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/fruits"
            element={<Fruits />}
          />

          <Route
            path="/categories"
            element={<Categories />}
          />

          <Route
            path="/produits"
            element={<Produits />}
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
