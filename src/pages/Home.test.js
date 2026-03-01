import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { EventsProvider } from "../context/EventsContext";
import Home from "./Home";

test("renderiza eventos iniciais e filtra pela busca", async () => {
  render(
    <MemoryRouter>
      <EventsProvider>
        <Home />
      </EventsProvider>
    </MemoryRouter>
  );

  expect(screen.getByText("Feira Comunitária")).toBeInTheDocument();

  const input = screen.getByPlaceholderText(
    "Digite para filtrar por título, local ou descrição..."
  );

  await userEvent.type(input, "Reciclagem");
  expect(screen.getByText("Oficina de Reciclagem")).toBeInTheDocument();
  expect(screen.queryByText("Feira Comunitária")).not.toBeInTheDocument();
});
