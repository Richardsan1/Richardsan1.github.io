import Musica from "./Musicas";

export default function Blog3() {
    return (
        <div className="max-w-1/2 w-auto space-y-2">
            <h1 className="text-3xl font-bold mb-2">Intensidade de imagens</h1>
            <p>Nesta semana, gostaria de destacar que sempre existe mais de uma maneira de fazer a mesma coisa. Até mesmo na transformação da intensidade de uma imagem, existem diferentes abordagens. É possível chegar a resultados semelhantes, mas o interessante é que cada método facilita alcançar determinados objetivos. Por exemplo, as transformadas logarítmica e de potência permitem modificar a intensidade de uma imagem, mas cada uma tem suas particularidades: a logarítmica é útil para realçar detalhes em regiões mais escuras, enquanto a transformada de potência pode ser ajustada para realçar detalhes em diferentes faixas de intensidade, inclusive nas regiões mais claras. Acho importante conhecer esses métodos, nem que seja apenas pelo nome, pois isso nos dá mais recursos na hora de lidar com um problema real.</p>
            <h2 className="text-xl font-bold mb-2">Pergunta do blog: Não dá para ver muitos detalhes na foto revelada porque ela está com baixo contraste… O que podemos fazer para melhorar o resultado?</h2>
            <p>Depois de pesquisar, descobri que seriam necessárias algumas transformações para melhorar o resultado. Usaria a transformação linear de contraste para expandir a faixa de intensidades, Transformação de potência com o objetivo de ajustar regiões escuras e claras, equalizar o histograma para melhorar a distribuição de contraste e um filtro passa-alta para realçar bordas e detalhes</p>
            <Musica nome="Soldier of Fortune" artista="Opeth" link="https://open.spotify.com/search/Soldier%20of%20Fortune%20Opeth" capa="/capas/blog3.jfif" />
        </div>
    );
}