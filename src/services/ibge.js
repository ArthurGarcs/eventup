const BASE_URL = "https://servicodados.ibge.gov.br/api/v1/localidades";

export async function getStates() {
  const res = await fetch(`${BASE_URL}/estados?orderBy=nome`);
  if (!res.ok) throw new Error("Erro ao carregar estados");
  return res.json();
}

export async function getCitiesByState(uf) {
  const res = await fetch(`${BASE_URL}/estados/${uf}/municipios?orderBy=nome`);
  if (!res.ok) throw new Error("Erro ao carregar cidades");
  return res.json();
}
