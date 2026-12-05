import { Link } from "react-router";
import Musica from "./Musicas";

const posts = [
    { to: "/blog1", titulo: "O que eu achava que era computação visual?", resumo: "O que eu imaginava antes de começar a matéria." },
    { to: "/blog2", titulo: "Discretização de imagens", resumo: "Como uma cena contínua vira um monte de pixels." },
    { to: "/blog3", titulo: "Intensidade de imagens", resumo: "Transformadas logarítmica, de potência e contraste." },
    { to: "/blog4", titulo: "Filtragem espacial", resumo: "Kernels, convolução e o filtro de mediana." },
    { to: "/blog5", titulo: "Detecção de bordas", resumo: "Gradiente, Sobel, Prewitt e o detector de Canny." },
    { to: "/blog6", titulo: "Domínio da frequência", resumo: "Fourier, dualidade e aliasing." },
    { to: "/blog7", titulo: "Pipeline gráfica", resumo: "Como uma cena 3D vira uma imagem na tela." },
    { to: "/blog8", titulo: "O que eu aprendi com computação visual", resumo: "Reflexão final sobre o semestre." },
];

export default function Inicio() {
    return (
        <div className="max-w-1/2 w-auto space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold">Bem-vindo ao meu blog</h1>
                <p>Aqui eu escrevi sobre o que fui aprendendo na matéria de Computação Visual durante o semestre, do jeito que eu entendi, com o que achei mais interessante em cada assunto. Cada post também tem uma música que eu recomendo.</p>
            </div>
            <ul className="space-y-3">
                {posts.map((post, i) => (
                    <li key={post.to}>
                        <Link
                            to={post.to}
                            className="flex items-baseline gap-4 rounded-md border border-[#CCBAA6] bg-[#E0CDBE] px-4 py-3 transition-colors hover:bg-[#CCBAA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A39082]"
                        >
                            <span className="font-mono text-sm text-[#A39082]">{String(i + 1).padStart(2, "0")}</span>
                            <span>
                                <span className="block font-semibold">{post.titulo}</span>
                                <span className="block text-sm">{post.resumo}</span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
            <Musica
                nome="Duvet"
                artista="bôa"
                link="https://open.spotify.com/search/Duvet%20b%C3%B4a"
                capa="/capas/inicio.jfif"
            />
        </div>
    );
}