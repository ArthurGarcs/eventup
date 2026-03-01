import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { getCitiesByState, getStates } from "../services/ibge";

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, updateEvent } = useEvents();

  const event = events.find((e) => String(e.id) === String(id));

  const [form, setForm] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
    stateUF: "",
    city: "",
  });

  const [errors, setErrors] = useState({});

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);

  useEffect(() => {
    async function loadStates() {
      try {
        setLoadingStates(true);
        const data = await getStates();
        setStates(data);
      } catch (e) {
        setStates([]);
      } finally {
        setLoadingStates(false);
      }
    }

    loadStates();
  }, []);

  useEffect(() => {
    if (event) {
      setForm({
        title: event.title || "",
        date: event.date || "",
        location: event.location || "",
        description: event.description || "",
        stateUF: event.stateUF || "",
        city: event.city || "",
      });
    }
  }, [event]);

  useEffect(() => {
    async function loadCities() {
      if (!form.stateUF) {
        setCities([]);
        return;
      }

      try {
        setLoadingCities(true);
        const data = await getCitiesByState(form.stateUF);
        setCities(data);
      } catch (e) {
        setCities([]);
      } finally {
        setLoadingCities(false);
      }
    }

    loadCities();
  }, [form.stateUF]);

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "stateUF") {
      setForm((prev) => ({ ...prev, stateUF: value, city: "" }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate(values) {
    const newErrors = {};
    if (!values.title.trim()) newErrors.title = "Título é obrigatório.";
    if (!values.date.trim()) newErrors.date = "Data é obrigatória.";
    if (!values.location.trim()) newErrors.location = "Local é obrigatório.";
    if (!values.description.trim())
      newErrors.description = "Descrição é obrigatória.";
    if (!values.stateUF) newErrors.stateUF = "Selecione um estado.";
    if (!values.city) newErrors.city = "Selecione uma cidade.";
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate(form);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      updateEvent({
        id: event.id,
        title: form.title.trim(),
        date: form.date.trim(),
        location: form.location.trim(),
        description: form.description.trim(),
        stateUF: form.stateUF,
        city: form.city,
      });

      navigate(`/eventos/${event.id}`);
    }
  }

  if (!event) {
    return (
      <section className="container">
        <h1>Evento não encontrado</h1>
      </section>
    );
  }

  return (
    <section className="container">
      <h1>Editar evento</h1>
      <p className="muted">Atualize os campos e salve.</p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="form__field">
          <label className="form__label" htmlFor="title">
            Título
          </label>
          <input
            id="title"
            className={
              errors.title ? "form__input form__input--error" : "form__input"
            }
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
          />
          {errors.title && <p className="form__error">{errors.title}</p>}
        </div>

        <div className="form__field">
          <label className="form__label" htmlFor="date">
            Data
          </label>
          <input
            id="date"
            className={
              errors.date ? "form__input form__input--error" : "form__input"
            }
            type="text"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
          {errors.date && <p className="form__error">{errors.date}</p>}
        </div>

        <div className="form__field">
          <label className="form__label" htmlFor="location">
            Local
          </label>
          <input
            id="location"
            className={
              errors.location ? "form__input form__input--error" : "form__input"
            }
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
          />
          {errors.location && <p className="form__error">{errors.location}</p>}
        </div>

        <div className="form__field">
          <label className="form__label" htmlFor="stateUF">
            Estado (UF)
          </label>
          <select
            id="stateUF"
            name="stateUF"
            className={
              errors.stateUF ? "form__input form__input--error" : "form__input"
            }
            value={form.stateUF}
            onChange={handleChange}
            disabled={loadingStates}
          >
            <option value="">
              {loadingStates ? "Carregando estados..." : "Selecione um estado"}
            </option>
            {states.map((uf) => (
              <option key={uf.sigla} value={uf.sigla}>
                {uf.nome} ({uf.sigla})
              </option>
            ))}
          </select>
          {errors.stateUF && <p className="form__error">{errors.stateUF}</p>}
        </div>

        <div className="form__field">
          <label className="form__label" htmlFor="city">
            Cidade
          </label>
          <select
            id="city"
            name="city"
            className={
              errors.city ? "form__input form__input--error" : "form__input"
            }
            value={form.city}
            onChange={handleChange}
            disabled={!form.stateUF || loadingCities}
          >
            <option value="">
              {!form.stateUF
                ? "Selecione um estado primeiro"
                : loadingCities
                ? "Carregando cidades..."
                : "Selecione uma cidade"}
            </option>
            {cities.map((c) => (
              <option key={c.id} value={c.nome}>
                {c.nome}
              </option>
            ))}
          </select>
          {errors.city && <p className="form__error">{errors.city}</p>}
        </div>

        <div className="form__field">
          <label className="form__label" htmlFor="description">
            Descrição
          </label>
          <textarea
            id="description"
            className={
              errors.description
                ? "form__textarea form__input--error"
                : "form__textarea"
            }
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
          />
          {errors.description && (
            <p className="form__error">{errors.description}</p>
          )}
        </div>

        <button className="form__button" type="submit">
          Salvar alterações
        </button>
      </form>
    </section>
  );
}
