import { Link } from "react-router";

export default function Inicio() {
    return (
        <div className="max-w-1/2 w-auto space-y-2">
            <h1 className="text-3xl font-bold mb-4">Bem-vindo ao meu Blog</h1>
            <p>Aqui a lista dos posts:</p>
            <ul>
                <li><Link to="/blog1">O que eu achava que era computação visual?</Link></li>
                <li><Link to="/blog2">Discretização de imagens</Link></li>
                <li><Link to="/blog3">Intensidade de imagens</Link></li>
            </ul>
        </div>
    );
}