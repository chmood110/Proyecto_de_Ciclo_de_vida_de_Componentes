import { useEffect } from "react";

function Planeta({ nombre, distancia }) {
  useEffect(() => {
    console.log(`¡El planeta ${nombre} ha aparecido!`);

    return () => {
      console.log(`¡El planeta ${nombre} ha desaparecido!`);
    };
  }, [nombre]);

  return (
    <article className="planeta">
      <div className="orbita"></div>

      <div>
        <h3>{nombre}</h3>
        <p>Descubierto a los {distancia} km de viaje.</p>
      </div>
    </article>
  );
}

export default Planeta;
