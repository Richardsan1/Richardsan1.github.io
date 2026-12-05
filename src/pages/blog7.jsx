import Musica from "./Musicas";

export default function Blog7() {
    return (
        <div className="max-w-1/2 w-auto space-y-2">
            <h1 className="text-3xl font-bold mb-2">Pipeline gráfica</h1>
            <p>Acho muito interessante aprender a pipeline gráfica para entender como as coisas são renderizadas, principalmente nos jogos, que é uma arte que eu gosto muito. Já tentei aprender a desenvolver jogos, mas era muita matemática e acabei desistindo por não conseguir aprender na época, também tinha pouco conhecimento teórico de computação. Agora vendo a pipeline fica mais claro o caminho, ela pega uma cena 3D com geometria, luzes, materiais e uma câmera virtual e transforma em uma imagem 2D, passando pelos estágios de aplicação (código na CPU, colisão, animação, input), geometria (transformações, iluminação dos vértices, projeção, corte e mapeamento na tela), rasterização (descobrir quais pixels estão dentro de cada triângulo) e processamento de pixel, onde a cor é calculada e o z-buffer decide o que fica na frente.</p>
            <p>Uma coisa que me fez pensar foi o conceito de bottleneck, a velocidade de renderização é definida pelo estágio mais lento, então não adianta otimizar o que não é o gargalo. Fico imaginando se os jogos atuais são pesados porque de fato são muito robustos ou porque é mais fácil usar qualquer engine que facilita o desenvolvimento e nem se preocupar em otimizar, até porque hoje em dia sobra poder computacional. O Windows atualmente ocupa 6-7 GB de RAM só por abrir em um PC com 16, é simplesmente ridícula a inflação do software.</p>
            <Musica nome="The Bard's Song (In the Forest)" artista="Blind Guardian" link="https://open.spotify.com/search/The%20Bard's%20Song%20In%20the%20Forest%20Blind%20Guardian" capa="/capas/blog7.jfif" />
        </div>
    );
}