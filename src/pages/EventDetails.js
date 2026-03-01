import { useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventsContext";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events } = useEvents();

  const startX = useRef(0);
  const startY = useRef(0);

  const event = events.find((e) => String(e.id) === String(id));

  function onTouchStart(e) {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
  }

  function onTouchEnd(e) {
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;

    const dx = endX - startX.current;
    const dy = endY - startY.current;

    if (dx > 80 && Math.abs(dy) < 60) {
      navigate(-1);
    }
  }

  if (!event) {
    return (
      <section className="container">
        <h1>Evento não encontrado</h1>
        <Link to="/" className="link-button">
          Voltar
        </Link>
      </section>
    );
  }

  return (
    <section
      className="container"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <h1>{event.title}</h1>

      <p className="muted">
        {event.date} • {event.location}
      </p>

      <p>{event.description}</p>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <Link to="/" className="link-button">
          Voltar
        </Link>
        <Link to={`/eventos/${event.id}/editar`} className="link-button">
          Editar
        </Link>
      </div>
    </section>
  );
}
