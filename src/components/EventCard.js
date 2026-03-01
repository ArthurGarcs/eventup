import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext";

export default function EventCard({
  id,
  title,
  date,
  location,
  description,
  city,
  stateUF,
}) {
  const navigate = useNavigate();
  const { deleteEvent } = useEvents();

  const startX = useRef(0);
  const startY = useRef(0);

  function handleDelete() {
    const ok = window.confirm("Deseja excluir este evento?");
    if (ok) deleteEvent(id);
  }

  function onTouchStart(e) {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
  }

  function onTouchEnd(e) {
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;

    const dx = endX - startX.current;
    const dy = endY - startY.current;

    if (Math.abs(dx) > 70 && Math.abs(dy) < 60) {
      if (dx > 0) {
        navigate(`/eventos/${id}`);
      } else {
        handleDelete();
      }
    }
  }

  return (
    <article
      className="event-card"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <h2 className="event-card__title">{title}</h2>

      <p className="event-card__meta">
        <span className="event-card__badge">{date}</span>
        <span className="event-card__dot">•</span>
        <span>{location}</span>
        {city && stateUF ? (
          <>
            <span className="event-card__dot">•</span>
            <span>
              {city} - {stateUF}
            </span>
          </>
        ) : null}
      </p>

      <p className="event-card__desc">{description}</p>

      <div className="event-card__actions">
        <Link to={`/eventos/${id}`} className="event-card__button">
          Ver detalhes
        </Link>

        <button
          type="button"
          className="event-card__button event-card__button--danger"
          onClick={handleDelete}
        >
          Excluir
        </button>
      </div>
    </article>
  );
}
