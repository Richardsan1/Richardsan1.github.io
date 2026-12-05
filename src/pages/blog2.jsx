import Musica from "./Musicas";

export default function Blog2() {
    return (
        <div className="max-w-1/2 w-auto space-y-2">
            <h1 className="text-3xl font-bold mb-2">Discretização de imagens</h1>
            <p>É muito interessante pensar que boa parte do que fazemos com computadores consiste, basicamente, em pegar dados da realidade, transformá-los em um conjunto reduzido de informações e processá-los de forma eficiente. Com as fotos e vídeos atuais, em Full HD no mínimo, chegando até 4K ou 8K, é difícil perceber que existe uma perda de qualidade em relação ao mundo real. Mas ela existe, e acredito que nunca conseguiremos evitá-la completamente, ao menos não no paradigma atual.</p>
            <p>Ao entender que as imagens são representações discretas de uma cena contínua, me sinto mais íntimo do computador. Eu já sabia que existia um limite para o quanto uma foto consegue registrar do mundo, mas nunca tinha parado para entender de fato como elas funcionavam. Às vezes, esquecemos de olhar para o básico justamente porque ele é básico. É engraçado pensar nisso...</p>
            <Musica nome="Wherever I May Roam" artista="Metallica" link="https://open.spotify.com/search/Wherever%20I%20May%20Roam%20Metallica" capa="/capas/blog2.jfif" />
        </div>
    );
}