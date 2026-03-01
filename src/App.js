import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import CreateEvent from "./pages/CreateEvent";
import EventDetails from "./pages/EventDetails";
import EditEvent from "./pages/EditEvent";

export default function App() {
  return (
    <div className="app">
      <Header />

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/eventos/novo" element={<CreateEvent />} />
          <Route path="/eventos/:id" element={<EventDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/eventos/:id/editar" element={<EditEvent />} />
        </Routes>
      </main>
    </div>
  );
}
