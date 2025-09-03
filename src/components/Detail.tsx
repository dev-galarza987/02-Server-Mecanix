import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Mechanic } from "../util/TypesAPI";

export default function Detail() {
  const [mechanic, setMechanic] = useState<Mechanic | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    fetch(`http://127.0.0.1:4000/api/mechanic/${id}`)
      .then((response) => response.json())
      .then((data) => setMechanic(data))
      .catch((error) =>
        console.error("Error al buscar los datos de la API:", error)
      );
  }, [id]);

  if (!mechanic) {
    return <div className="text-center mt-8">Cargando...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-8">Detalles del Mecánico</h2>
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <p className="text-2xl font-semibold text-gray-800">{mechanic.name}</p>
        <p className="text-gray-600 mt-4">Teléfono: {mechanic.phone}</p>
        <p className="text-gray-600">Correo: {mechanic.email}</p>
        {/* Aquí puedes agregar más detalles del mecánico si los tienes */}
      </div>
    </div>
  );
}
