import { useEffect, useMemo, useState } from "react";
import Planeta from "./Planeta";
import "./App.css";

const planetasDisponibles = [
  "Marte",
  "Europa",
  "Titán",
  "Kepler-22b",
  "Próxima b",
  "Andrómeda IX",
];

function App() {
  const [distancia, setDistancia] = useState(0);
  const [combustible, setCombustible] = useState(100);
  const [estadoNave, setEstadoNave] = useState("En órbita");

  const [planetasVisitados, setPlanetasVisitados] = useState(() => {
    const datosGuardados = localStorage.getItem("planetasVisitados");

    if (datosGuardados) {
      return JSON.parse(datosGuardados);
    }

    return [];
  });

  useEffect(() => {
    console.log("¡El panel de control está listo!");

    return () => {
      console.log("El panel de control se ha apagado.");
    };
  }, []);

  useEffect(() => {
    if (
      combustible <= 0 ||
      estadoNave === "Aterrizando" ||
      estadoNave === "Sin combustible"
    ) {
      return;
    }

    const simulacionVuelo = setTimeout(() => {
      setDistancia((distanciaActual) => distanciaActual + 95);
      setCombustible((combustibleActual) =>
        Math.max(combustibleActual - 4, 0)
      );
    }, 1000);

    return () => {
      clearTimeout(simulacionVuelo);
    };
  }, [combustible, estadoNave]);

  useEffect(() => {
    console.log("¡Combustible actualizado!");

    if (combustible === 0) {
      setEstadoNave("Sin combustible");
    }
  }, [combustible]);

  useEffect(() => {
    if (estadoNave !== "Aterrizando") {
      return;
    }

    const tiempoAterrizaje = setTimeout(() => {
      setEstadoNave("Explorando");
    }, 1200);

    return () => {
      clearTimeout(tiempoAterrizaje);
    };
  }, [estadoNave]);

  useEffect(() => {
    localStorage.setItem(
      "planetasVisitados",
      JSON.stringify(planetasVisitados)
    );
  }, [planetasVisitados]);

  const mensajeEstado = useMemo(() => {
    if (estadoNave === "En órbita") {
      return "La nave se encuentra estable y lista para explorar.";
    }

    if (estadoNave === "Aterrizando") {
      return "La nave está descendiendo hacia un nuevo planeta.";
    }

    if (estadoNave === "Explorando") {
      return "Exploración activa. Sistemas funcionando correctamente.";
    }

    if (estadoNave === "Sin combustible") {
      return "La nave se ha detenido por falta de combustible.";
    }

    return "Estado desconocido.";
  }, [estadoNave]);

  const rendimientoMision = useMemo(() => {
    if (planetasVisitados.length === 0) {
      return "Aún no hay planetas registrados.";
    }

    const distanciaPromedio = Math.round(
      distancia / planetasVisitados.length
    );

    return `Promedio de ${distanciaPromedio} km recorridos por planeta visitado.`;
  }, [distancia, planetasVisitados]);

  const aterrizar = () => {
    if (combustible <= 0) {
      setEstadoNave("Sin combustible");
      return;
    }

    const siguientePlaneta =
      planetasDisponibles[planetasVisitados.length % planetasDisponibles.length];

    const nuevoPlaneta = {
      id: crypto.randomUUID(),
      nombre: siguientePlaneta,
      distanciaDescubrimiento: distancia,
    };

    setEstadoNave("Aterrizando");
    setPlanetasVisitados((planetasActuales) => [
      ...planetasActuales,
      nuevoPlaneta,
    ]);
  };

  const eliminarUltimoPlaneta = () => {
    setPlanetasVisitados((planetasActuales) =>
      planetasActuales.slice(0, -1)
    );
  };

  const reiniciarMision = () => {
    setDistancia(0);
    setCombustible(100);
    setEstadoNave("En órbita");
    setPlanetasVisitados([]);
    localStorage.removeItem("planetasVisitados");
  };

  return (
    <main className="app">
      <section className="hero">
        <p className="etiqueta">Taller React Hooks</p>
        <h1>El Viaje del Explorador Espacial</h1>
        <p>
          Panel de control creado con useState, useEffect y useMemo para
          simular el ciclo de vida de una misión espacial.
        </p>
      </section>

      <section className="panel">
        <div className="dato principal">
          <span>Distancia recorrida</span>
          <strong>{distancia} km</strong>
        </div>

        <div className="dato">
          <span>Combustible</span>
          <strong>{combustible}%</strong>
          <div className="barra">
            <div
              className="progreso"
              style={{ width: `${combustible}%` }}
            ></div>
          </div>
        </div>

        <div className="dato">
          <span>Estado de la nave</span>
          <strong>{estadoNave}</strong>
          <p>{mensajeEstado}</p>
        </div>

        <div className="dato">
          <span>Planetas visitados</span>
          <strong>{planetasVisitados.length}</strong>
          <p>{rendimientoMision}</p>
        </div>
      </section>

      <section className="controles">
        <button onClick={aterrizar}>Aterrizar</button>
        <button onClick={eliminarUltimoPlaneta}>Eliminar último planeta</button>
        <button onClick={reiniciarMision}>Reiniciar misión</button>
      </section>

      <section className="bitacora">
        <h2>Bitácora de planetas</h2>

        {planetasVisitados.length === 0 ? (
          <p className="vacio">
            Todavía no has aterrizado en ningún planeta.
          </p>
        ) : (
          <div className="lista-planetas">
            {planetasVisitados.map((planeta) => (
              <Planeta
                key={planeta.id}
                nombre={planeta.nombre}
                distancia={planeta.distanciaDescubrimiento}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;