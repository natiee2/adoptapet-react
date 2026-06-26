import PropTypes from "prop-types";

function FiltroEspecie({ filtro, setFiltro }) {
  return (
    <div>
      <button onClick={() => setFiltro("Todas")}>Todas</button>
      <button onClick={() => setFiltro("Perro")}>Perro</button>
      <button onClick={() => setFiltro("Gato")}>Gato</button>
      <button onClick={() => setFiltro("Otro")}>Otro</button>
    </div>
  );
}

FiltroEspecie.propTypes = {
  filtro: PropTypes.string,
  setFiltro: PropTypes.func.isRequired,
};

export default FiltroEspecie;
