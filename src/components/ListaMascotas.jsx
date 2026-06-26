import PropTypes from "prop-types";
import MascotaCard from "./MascotaCard";

function ListaMascotas({ mascotas }) {
  return (
    <div>
      {mascotas.map((mascota) => (
        <MascotaCard
          key={mascota.id}
          nombre={mascota.nombre}
          raza={mascota.raza}
          edad={mascota.edad}
          especie={mascota.especie}
          descripcion={mascota.descripcion}
          caracteristicas={mascota.caracteristicas}
          adopcionUrgente={mascota.adopcionUrgente}
        />
      ))}
    </div>
  );
}

ListaMascotas.propTypes = {
  mascotas: PropTypes.array.isRequired,
};

export default ListaMascotas; 
