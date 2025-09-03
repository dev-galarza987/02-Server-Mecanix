import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-100 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-gray-800">
          Mecanix
        </Link>
        <ul className="flex space-x-4">
          <li>
            <Link to="/" className="text-gray-600 hover:text-gray-800">
              Home
            </Link>
          </li>
          <li>
            <Link to="/create" className="text-gray-600 hover:text-gray-800">
              Crear
            </Link>
          </li>
          <li>
            <Link to="/list" className="text-gray-600 hover:text-gray-800">
              Listar
            </Link>
          </li>
          {/* <li>
            <Link to="/update" className="text-gray-600 hover:text-gray-800">
              Actualizar
            </Link>
          </li> */}
          {/* <li>
            <Link to="/detail" className="text-gray-600 hover:text-gray-800">
              Detalle
            </Link>
          </li> */}
        </ul>
      </div>
    </nav>
  );
}
