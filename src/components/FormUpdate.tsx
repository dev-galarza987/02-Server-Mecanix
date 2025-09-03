import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Mechanic } from "../util/TypesAPI";

export default function FormUpdate() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    fetch(`http://127.0.0.1:4000/api/mechanic/${id}`)
      .then((response) => response.json())
      .then((data: Mechanic) => {
        setName(data.name);
        setPhone(data.phone);
        setEmail(data.email);
      })
      .catch((error) => console.error("Error al buscar los datos de la API:", error));
  }, [id]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const updatedMechanic: Partial<Mechanic> = {};

    if (name) updatedMechanic.name = name;
    if (phone) updatedMechanic.phone = phone;
    if (email) updatedMechanic.email = email;

    fetch(`http://127.0.0.1:4000/api/mechanic/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedMechanic),
      }
    )
      .then((response) => response.json())
      .then(() => {
        navigate("/list");
      })
      .catch((error) =>
        console.error("Error al actualizar el mecánico:", error)
      );
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center my-8">Actualizar Mecánico</h2>
      <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Nombre</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">Teléfono</label>
          <input
            type="text"
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Correo Electrónico</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="text-center">
          <button type="submit" className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            Actualizar Mecánico
          </button>
        </div>
      </form>
    </div>
  );
}
