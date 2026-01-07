import { Routes, Route } from "react-router-dom";
import Beranda from "./pages/Beranda";
import MainLayout from "./layouts/MainLayout";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Beranda />} />
      </Route>
    </Routes>
  )
}

