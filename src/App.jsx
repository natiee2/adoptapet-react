import { useState } from "react";
import { mascotas } from "./data/mascotas";
import ListaMascotas from "./components/ListaMascotas";
import FiltroEspecie from "./components/FiltroEspecie";

function App() {
  const [filtro, setFiltro] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");

  const texto = busqueda.trim().toLowerCase().slice(0, 30);

  const mascotasFiltradas = mascotas.filter((mascota) => {
    const coincideEspecie =
      filtro === "Todas" || mascota.especie === filtro;

    const coincideNombre = mascota.nombre
      .toLowerCase()
      .includes(texto);

    return coincideEspecie && coincideNombre;
  });

  const urgentes = mascotas.filter(
    (mascota) => mascota.adopcionUrgente
  ).length;

  return (
    <div className="container">
      <h1>🐾 AdoptaPet</h1>

      <h3>Adopciones urgentes: {urgentes}</h3>

      <FiltroEspecie
        filtro={filtro}
        setFiltro={setFiltro}
      />

      <br />

      <input
        type="text"
        placeholder="Buscar por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <br />
      <br />

      {mascotasFiltradas.length > 0 ? (
        <ListaMascotas mascotas={mascotasFiltradas} />
      ) : (
        <h2>No hay mascotas que coincidan</h2>
      )}
    </div>
  );
}

export default App;
