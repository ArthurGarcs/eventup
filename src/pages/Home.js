import { useMemo, useState } from "react";
import EventCard from "../components/EventCard";
import { useEvents } from "../context/EventsContext";

export default function Home() {
  const { events } = useEvents();
  const [query, setQuery] = useState("");

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return events;

    return events.filter((event) => {
      const text =
        `${event.title} ${event.location} ${event.description}`.toLowerCase();
      return text.includes(q);
    });
  }, [query, events]);

  return (
    <section className="container">
      <h1>Eventos</h1>
      <p className="muted">Listagem inicial de eventos.</p>

      <div className="search">
        <label className="search__label" htmlFor="search">
          Buscar
        </label>
        <input
          id="search"
          className="search__input"
          type="text"
          placeholder="Digite para filtrar por título, local ou descrição..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {filteredEvents.length === 0 ? (
        <p className="muted">Nenhum evento encontrado.</p>
      ) : (
        <div className="events-grid">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              id={event.id}
              title={event.title}
              date={event.date}
              location={event.location}
              description={event.description}
              city={event.city}
              stateUF={event.stateUF}
            />
          ))}
        </div>
      )}
    </section>
  );
}
