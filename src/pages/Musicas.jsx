export default function Musica({ nome, artista, link, capa }) {
    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center gap-4 rounded-md border border-[#26354B] bg-[#121F33] p-3 transition-colors hover:bg-[#1B2B43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6C1]"
        >
            <img
                src={capa}
                alt={`Capa de ${nome}`}
                className="h-16 w-16 shrink-0 rounded object-cover"
            />
            <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-[#55D6C1]">Música do post</span>
                <span className="block font-semibold">{nome}</span>
                <span className="block text-sm">{artista}</span>
            </div>
        </a>
    );
}