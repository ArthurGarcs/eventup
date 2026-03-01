import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "./Header";

test("renderiza links do menu", () => {
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  );

  expect(screen.getByText("Eventos")).toBeInTheDocument();
  expect(screen.getByText("Cadastrar")).toBeInTheDocument();
  expect(screen.getByText("Backlog")).toBeInTheDocument();
});
