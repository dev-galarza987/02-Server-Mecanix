import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import NotFound from "./components/NotFound.tsx";
import CreatePage from "./pages/CreatePage.tsx";
import UpdatePage from "./pages/UpdatePage.tsx";
import ListPage from "./pages/ListPage.tsx";
import DetailPage from "./pages/DetailPage.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/detail" element={<DetailPage />} />
        <Route path="/update" element={<UpdatePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
  </BrowserRouter>
);
