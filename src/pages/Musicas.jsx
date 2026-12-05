export default function Musica({ nome, artista, link, capa }) {
    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center gap-4 rounded-md border border-[#CCBAA6] bg-[#E0CDBE] p-3 transition-colors hover:bg-[#CCBAA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A39082]"
        >
            <img
                src={capa}
                alt={`Capa de ${nome}`}
                className="h-16 w-16 shrink-0 rounded object-cover"
            />
            <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-[#A39082]">Música do post</span>
                <span className="block font-semibold">{nome}</span>
                <span className="block text-sm">{artista}</span>
            </div>
        </a>
    );
}