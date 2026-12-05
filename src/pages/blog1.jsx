import Musica from "./Musicas";

export default function Blog1() {
    return (
        <div className="max-w-1/2 w-auto space-y-2">
            <h1 className="text-3xl font-bold mb-2">O que eu achava que era computação visual?</h1>
            <p className="">Eu achava que a computação visual era algo de detectar itens na tela apenas, igual uns videos que eu ja vi em que o programador usava uma lib do google para identificar rostos e identificar piscadas (sim era um video de humor), nunca pensei mais a fundo sobre o que dava para fazer com essa área da computação. </p>
            <p>Depois de cursar o semestre, acho uma área muito complexa, e muito teórica, mas muitissímo interessante, entender as fórmulas e como é possível transformar uma imagem em frequência é muito complexo, mas mostra como é bonito as abstrações que conseguimos criar para fazer certas operações em imagens, esse tipo de coisa foi o que me trouxe para a área de TI. Como já utilizei o photoshop algumas vezes antes de começar o curso é interessante ver como algumas funções de lá funcionam por debaixo dos panos. </p>
            <Musica nome="Countdown to Extinction" artista="Megadeth" link="https://open.spotify.com/search/Countdown%20to%20Extinction%20Megadeth" capa="/capas/blog1.jfif" />
        </div>
    );
}