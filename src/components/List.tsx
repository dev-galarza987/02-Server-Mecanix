import { useEffect, useState } from "react";
import type { Mechanic } from "../util/TypesAPI";

export default function List() {
  const [mechanic, setMechanic] = useState<Mechanic[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:4000/api/mechanic")
      .then((response) => response.json())
      .then((data) => {
        setMechanic(data);
        console.table(data);
      })
      .catch((error) =>
        console.error("Error al buscar los datos de la API:", error)
      );
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-8">Listado de Mecánicos</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mechanic.map((mecanico: Mechanic) => (
          <div key={mecanico.id} className="bg-white rounded-lg shadow-md p-6">
            <p className="text-xl font-semibold text-gray-800">{mecanico.name}</p>
            <p className="text-gray-600 mt-2">Teléfono: {mecanico.phone}</p>
            <p className="text-gray-600">Correo: {mecanico.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
