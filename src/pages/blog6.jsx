import Musica from "./Musicas";

export default function Blog6() {
    return (
        <div className="max-w-1/2 w-auto space-y-2">
            <h1 className="text-3xl font-bold mb-2">Domínio da frequência</h1>
            <p>Eu acho o domínio da frequência meio bizarro. Na minha cabeça, transformar algo em senoides era coisa de áudio, e aí descubro que dá para fazer o mesmo com imagens. A ideia da Transformada de Fourier é que qualquer função periódica pode ser escrita como uma soma de senos e cossenos, então em vez de olhar a imagem pixel por pixel, a gente olha quais frequências formam ela, e ainda dá para voltar para a imagem original com a transformada inversa sem perder nada. É impressionante pensar que um cara chegou nisso e que funciona tão bem. O que mais me chamou atenção foi que uma convolução no domínio espacial vira uma multiplicação no domínio da frequência, então para os filtros passa-baixa e passa-alta muitas vezes faz mais sentido trabalhar por lá, já que é só cortar as frequências altas ou baixas do espectro.</p>
            <p>Também foi aqui que entendi de verdade o que é o aliasing. Pelo teorema da amostragem, a taxa de amostragem precisa ser maior que o dobro da maior frequência do sinal (taxa de Nyquist), se não for, as frequências se sobrepõem e aparecem coisas que não existiam, como o serrilhado nas imagens ou aquele efeito da roda que parece girar para trás nos vídeos. A solução, o antialiasing, é simplesmente borrar a imagem com um filtro passa-baixa antes de reamostrar, por exemplo antes de diminuir o tamanho dela. É engraçado como algo que parece estragar a imagem acaba sendo justamente o que deixa o resultado melhor.</p>
            <Musica nome="My Own Prison" artista="Creed" link="https://open.spotify.com/search/My%20Own%20Prison%20Creed" capa="/capas/blog6.jpg" />
        </div>
    );
}