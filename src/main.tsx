import React from "react";
import ReactDOM from "react-dom/client";
import { AuthProvider } from "./components/AuthContext.tsx";
import App from "./App";


ReactDOM.createRoot(document.getElementById("root")!).render( //находит HTML-элемент с ID root, создаёт в нём корень React и отображает компонент App
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);