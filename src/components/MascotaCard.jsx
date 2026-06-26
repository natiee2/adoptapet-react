import PropTypes from "prop-types";

function MascotaCard({
  nombre = "Sin nombre",
  raza = "Sin raza",
  edad = 0,
  especie = "Otro",
  descripcion = "Sin descripción",
  caracteristicas = [],
  adopcionUrgente = false,
}) {
  return (
    <div className={`card ${especie.toLowerCase()}`}>
      {adopcionUrgente && (
        <span className="urgente">🚨 URGENTE</span>
      )}

      <h2>{nombre}</h2>

      <p><strong>Raza:</strong> {raza}</p>

      <p><strong>Edad:</strong> {edad} años</p>

      <p><strong>Especie:</strong> {especie}</p>

      <p>{descripcion}</p>

      <h4>Características</h4>

      <ul>
        {caracteristicas.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

MascotaCard.propTypes = {
  nombre: PropTypes.string,
  raza: PropTypes.string,
  edad: PropTypes.number,
  especie: PropTypes.string,
  descripcion: PropTypes.string,
  caracteristicas: PropTypes.array,
  adopcionUrgente: PropTypes.bool,
};

export default MascotaCard; 
