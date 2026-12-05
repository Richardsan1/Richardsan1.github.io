import Musica from "./Musicas";

export default function Blog5() {
    return (
        <div className="max-w-1/2 w-auto space-y-2">
            <h1 className="text-3xl font-bold mb-2">Detecção de bordas</h1>
            <p>A detecção de bordas foi onde as coisas começaram a se conectar com aquela ideia que eu tinha no começo do semestre, de que computação visual era detectar coisas na tela. Uma borda nada mais é do que uma mudança brusca de intensidade entre pixels, que geralmente marca o limite entre um objeto e outro, e para encontrar essas mudanças usamos derivadas. A primeira derivada tem um pico onde está a borda e a segunda cruza o zero nesse ponto. Na prática, usamos o gradiente, que aponta para onde a intensidade mais muda e permite calcular a magnitude e a orientação da borda. Para calcular isso na imagem existem filtros como o Prewitt, que mede as variações na horizontal e na vertical, e o Sobel, que faz a mesma coisa mas dá mais peso aos pixels centrais.</p>
            <p>O que mais gostei foi o detector de Canny, porque ele não é só um filtro, é um processo inteiro: primeiro suaviza a imagem com um filtro Gaussiano para tirar o ruído, depois calcula o gradiente, faz a supressão de não-máximos para deixar as bordas finas e por fim aplica a limiarização por histerese. Essa última parte achei bem inteligente, ela usa dois limites, um para bordas fortes e outro para fracas, e só mantém as fracas se estiverem conectadas a uma forte. Assim um ruído solto não vira borda, mas uma borda de verdade que ficou fraca em algum trecho não se perde. É legal ver que até uma coisa que parece simples, como achar o contorno de um objeto, precisa de tanto cuidado para funcionar bem.</p>
            <Musica nome="Endless..." artista="Thurisaz" link="https://open.spotify.com/search/Endless%20Thurisaz" capa="/capas/blog5.jfif" />
        </div>
    );
}