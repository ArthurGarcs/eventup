import { createContext, useContext, useState } from "react";

const EventsContext = createContext(null);

const initialEvents = [
  {
    id: 1,
    title: "Feira Comunitária",
    date: "Sáb, 10/02",
    location: "Praça Central",
    description: "Feira local com artesanato, comidas e música ao vivo.",
  },
  {
    id: 2,
    title: "Oficina de Reciclagem",
    date: "Dom, 11/02",
    location: "Centro Cultural",
    description: "Aprenda técnicas simples para reaproveitar materiais.",
  },
  {
    id: 3,
    title: "Mutirão de Limpeza",
    date: "Sáb, 17/02",
    location: "Parque Municipal",
    description: "Ação coletiva para cuidar do parque e áreas verdes.",
  },
];

export function EventsProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);

  function addEvent(newEvent) {
    setEvents((prev) => [{ ...newEvent }, ...prev]);
  }

  function deleteEvent(id) {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }

  function updateEvent(updatedEvent) {
    setEvents((prev) =>
      prev.map((e) => (e.id === updatedEvent.id ? { ...updatedEvent } : e))
    );
  }

  return (
    <EventsContext.Provider
      value={{ events, addEvent, deleteEvent, updateEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error("useEvents must be used within EventsProvider");
  return ctx;
}
