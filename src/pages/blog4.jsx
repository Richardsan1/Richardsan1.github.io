import Musica from "./Musicas";

export default function Blog4() {
    return (
        <div className="max-w-1/2 w-auto space-y-2">
            <h1 className="text-3xl font-bold mb-2">Filtragem espacial</h1>
            <p>A filtragem espacial foi a parte em que comecei a ver as imagens de outro jeito. A ideia é mudar o valor de um pixel olhando também para os vizinhos dele, usando uma matriz chamada kernel (ou máscara) que vai percorrendo a imagem e gerando uma imagem nova, sem mexer na original. A operação usada é a convolução, que é quase igual à correlação, a única diferença é que na convolução o kernel é rotacionado em 180° antes de ser aplicado, e se o kernel for simétrico tanto faz. Com isso dá para fazer filtros passa-baixa, que suavizam a imagem e reduzem ruído, como o filtro de média, e filtros passa-alta, que fazem o contrário e destacam bordas e detalhes. Como já usei o Photoshop algumas vezes, foi legal perceber que o blur e o sharpen de lá são basicamente isso.</p>
            <p>O que mais me chamou atenção foram os filtros não lineares, que em vez de fazer uma conta com pesos pegam um valor da vizinhança: o mínimo, o máximo, a moda ou a mediana. A mediana é a mais interessante, porque ela ordena os valores e pega o do meio, então um ponto branco ou preto isolado simplesmente some. Por isso ela funciona muito bem contra o ruído sal e pimenta, e ainda preserva melhor as bordas do que a média, que acaba borrando tudo. É mais um caso de que não existe um filtro melhor que o outro, depende do que você quer fazer com a imagem.</p>
            <Musica nome="Shape of My Heart" artista="Sting" link="https://open.spotify.com/search/Shape%20of%20My%20Heart%20Sting" capa="/capas/blog4.jfif" />
        </div>
    );
}