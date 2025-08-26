const data = [
    {
        "id": 1, 
        "nome":  "Spider-Man: No Way Home",
        "nota": "5.0",
        "imagem": "https://resizing.flixster.com/wouDuoTzmfpwzvVDiTldrBHkbTo=/206x305/v2/https://resizing.flixster.com/8PNiwC2bpe9OecfYZSOVkvYC5vk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2U5NGM0Y2Q1LTAyYTItNGFjNC1hNWZhLWMzYjJjOTdjMTFhOS5qcGc=",
        "sinopse": "Após ter sua identidade revelada, Peter Parker busca a ajuda do Doutor Estranho para fazer o mundo esquecer que ele é o Homem-Aranha. O feitiço sai do controle e vilões de outros universos surgem, forçando Peter a enfrentar ameaças de realidades alternativas."
    },

    {
        "id": 2, 
        "nome":  "Spider-Man: Into the Spider-Verse",
        "nota": "4.8",
        "imagem": "https://upload.wikimedia.org/wikipedia/pt/thumb/3/33/Spider-Man_Into_the_spider-verse_poster_c%C3%B3pia.png/250px-Spider-Man_Into_the_spider-verse_poster_c%C3%B3pia.png",
        "sinopse": "Após ter sua identidade revelada, Peter Parker busca a ajuda do Doutor Estranho para fazer o mundo esquecer que ele é o Homem-Aranha. O feitiço sai do controle e vilões de outros universos surgem, forçando Peter a enfrentar ameaças de realidades alternativas."

    },

    {
        "id": 3, 
        "nome":  "Spider-Man: Far From Home",
        "nota": "4.6",
        "imagem": "https://m.media-amazon.com/images/M/MV5BMzNhNTE0NWQtN2E1Ny00NjcwLTg1YTctMGY1NmMwODJmY2NmXkEyXkFqcGc@._V1_.jpg",
        "sinopse": "Miles Morales é um adolescente comum do Brooklyn até ser picado por uma aranha radioativa. Quando o multiverso é ameaçado, diferentes versões do Homem-Aranha de outras realidades aparecem para ajudá-lo a entender seu papel como herói."

    },
    
    {
        "id": 4, 
        "nome":  "Spider-Man: Homecoming",
        "nota": "4.0",
        "imagem": "https://upload.wikimedia.org/wikipedia/pt/8/87/Spider-Man_Homecoming.png",
        "sinopse": "Durante uma viagem escolar à Europa, Peter Parker é recrutado por Nick Fury para enfrentar criaturas elementares. Ao lado de Mysterio, ele luta para proteger o mundo e tenta seguir em frente após a morte de Tony Stark."

    },
    
    {
        "id": 5, 
        "nome":  "Spider-Man 2",
        "nota": "3.5",
        "imagem": "https://m.media-amazon.com/images/I/81fsCuH2seL._UF894,1000_QL80_.jpg",
        "sinopse": "Depois de ajudar o Homem de Ferro em um confronto com os Vingadores, Peter Parker volta à rotina escolar tentando se firmar como herói. Ele enfrenta o vilão Abutre enquanto aprende que ser um verdadeiro herói vai além dos superpoderes."

    },
    
    {
        "id": 6, 
        "nome":  "Spider-Man 3",
        "nota": "4.1",
        "imagem": "https://upload.wikimedia.org/wikipedia/pt/3/37/Spider-Man_3.jpg",
        "sinopse": "Peter Parker está sobrecarregado com sua vida dupla como estudante e herói. Quando o brilhante Dr. Otto Octavius se transforma no vilão Doutor Octopus, Peter deve escolher entre seus desejos pessoais e sua responsabilidade como Homem-Aranha."

    },
    
    {
        "id": 7, 
        "nome":  "Barbie (2023)",
        "nota": "3.2",
        "imagem": "https://imusic.b-cdn.net/images/item/original/851/5051892239851.jpg?barbie-2023-barbie-dvd&class=scaled&v=1698060693",
          "sinopse": "Peter Parker está sobrecarregado com sua vida dupla como estudante e herói. Quando o brilhante Dr. Otto Octavius se transforma no vilão Doutor Octopus, Peter deve escolher entre seus desejos pessoais e sua responsabilidade como Homem-Aranha."
    },
    
    {
        "id": 8, 
        "nome":  "Barbie: Magic of Pegasus",
        "nota": "4.2",
        "imagem": "https://upload.wikimedia.org/wikipedia/pt/0/04/Barbie_and_the_Magic_of_Pegasus.png",
        "sinopse": "O simbionte alienígena muda a personalidade de Peter Parker, despertando seu lado mais sombrio. Ele enfrenta conflitos internos e inimigos poderosos, como o Homem-Areia e Venom, enquanto tenta manter seus relacionamentos intactos."

    },
    
    {
        "id": 9, 
        "nome":  "Spider-Man: The Animated Series",
        "nota": "4.0",
        "imagem": "https://m.media-amazon.com/images/M/MV5BYWRkN2M1NmQtZjhjMi00ODFjLTk2ODctYWJiOWNkNjg1OGY4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        "sinopse": "Barbie começa a questionar seu papel em Barbieland e parte em uma jornada no mundo real em busca de respostas sobre identidade e propósito. Uma sátira divertida e crítica sobre estereótipos, padrões e o poder da imaginação feminina."

    },
    
    {
        "id": 10, 
        "nome":  "Barbie Princess Charm School",
        "nota": "4.7",
        "imagem": "https://m.media-amazon.com/images/I/91T6ClLM9SL._AC_UF894,1000_QL80_.jpg",
        "sinopse": "Barbie interpreta a princesa Annika, que embarca em uma aventura mágica para derrotar o feiticeiro Wenlock e libertar sua família transformada em pedra. Com a ajuda de um cavalo alado e novas amizades, ela descobre o poder da coragem e do amor."

    },
    
    {
        "id": 11, 
        "nome":  "Spider-Man: Into the Spider-Verse (Sequel)",
        "nota": "4.6",
        "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLT20sjadJtSX9c1_I9TCn-Va5tPnF_Wi2Sw&s",
        "sinopse": "A série animada dos anos 90 segue Peter Parker enquanto equilibra sua vida como estudante universitário e herói mascarado. Enfrentando inimigos clássicos como o Duende Verde, Venom e o Rei do Crime, a série é um marco nostálgico para os fãs."

    },
    
    {
        "id": 12, 
        "nome":  "Barbie: A Fashion Fairytale",
        "nota": "4.2",
        "imagem": "https://m.media-amazon.com/images/S/pv-target-images/8be6a49f929dda6ce77e9cc0386822bb200845e7b23718637b6be51cd0dab3e6.jpg",
        "sinopse": "Blair Willows é uma garota comum que é aceita na Escola de Princesas. Lá, ela faz novas amizades e descobre segredos sobre seu passado que podem mudar o futuro do reino. Uma história encantadora sobre coragem, amizade e realeza."

    },
    
    {
        "id": 13, 
        "nome":  "Spider-Man: The Movie",
        "nota": "4.4",
        "imagem": "https://upload.wikimedia.org/wikipedia/en/thumb/6/6c/Spider-Man_%282002_film%29_poster.jpg/250px-Spider-Man_%282002_film%29_poster.jpg",
        "sinopse": "Miles Morales retorna em uma nova aventura através do multiverso, encontrando versões ainda mais diversas do Homem-Aranha. Enquanto enfrenta novos desafios, ele questiona o que significa ser um verdadeiro herói em um universo cheio de possibilidades."

    },
    
    {
        "id": 14, 
        "nome":  "Spider-Man: Web of Shadows",
        "nota": "4.6",
        "imagem": "https://m.media-amazon.com/images/I/51TDhWEBK0L._AC_UF1000,1000_QL80_.jpg",
        "sinopse": "Após ser demitida de um filme, Barbie viaja para Paris e descobre que sua tia está prestes a fechar sua casa de moda. Com a ajuda de fadas mágicas e um estilista talentoso, ela salva o negócio e encontra seu próprio estilo."

    },
    {
        "id": 15, 
        "nome":  "Barbie and the Diamond Castle",
        "nota": "4.7",
        "imagem": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDQNyGmWE35jlq1MWcTY4A0eUhFLBuMsfQdg&s",
        "sinopse": "O primeiro filme da trilogia de Sam Raimi mostra a origem do Homem-Aranha, desde a picada da aranha até sua luta contra o Duende Verde. Peter Parker aprende que grandes poderes trazem grandes responsabilidades enquanto lida com amor e perda."

    },
    {
        "id": 16, 
        "nome":  "Spider-Man: The Animated Series (90s)",
        "nota": "5.0",
        "imagem": "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p492370_b_v8_ah.jpg",
        "sinopse": "Nesta aventura sombria, o simbionte retorna e ameaça transformar Nova York em um caos. O jogador pode controlar escolhas morais de Peter Parker, influenciando o rumo da história. Heróis e vilões se unem numa batalha épica pelo controle da cidade."

    },
    {
        "id": 17, 
        "nome":  "Barbie: The Princess & the Pauper",
        "nota": "4.4",
        "imagem": "https://upload.wikimedia.org/wikipedia/pt/7/70/Barbie_as_the_Princess_and_the_Pauper_poster.jpg",
        "sinopse": "Barbie e sua melhor amiga descobrem um castelo mágico onde a música tem poder transformador. Juntas, elas enfrentam uma vilã invejosa e provam que a verdadeira amizade brilha mais do que qualquer diamante."

    },
    {
        "id": 18, 
        "nome":  "Spider-Man: Maximum Carnage",
        "nota": "4.8",
        "imagem": "https://m.media-amazon.com/images/I/914Gonj-Z5L._UF1000,1000_QL80_.jpg",
        "sinopse": "Clássica série animada dos anos 90 que acompanha o Homem-Aranha enfrentando vilões icônicos como Rei do Crime, Venom e Doutor Octopus, enquanto lida com dilemas pessoais e morais em uma Nova York caótica e cheia de perigos."

    },
    {
        "id": 19, 
        "nome":  "Barbie as The Princess and the Pauper",
        "nota": "2.8",
        "imagem": "https://upload.wikimedia.org/wikipedia/pt/thumb/7/70/Barbie_as_the_Princess_and_the_Pauper_poster.jpg/250px-Barbie_as_the_Princess_and_the_Pauper_poster.jpg",
        "sinopse": "Nesta encantadora aventura musical, Barbie interpreta duas jovens de mundos opostos que descobrem que são mais parecidas do que imaginam. Unidas pelo destino, elas enfrentam desafios e aprendem o valor da empatia e da união."

    },
    {
        "id": 20, 
        "nome":  "Spider-Man: The Video Game",
        "nota": "5.0",
        "imagem": "https://image.api.playstation.com/vulcan/img/rnd/202011/0714/At7kpPioyCSPENS5x6gHesjR.png",
        "sinopse": "Um jogo de ação intensa baseado nos quadrinhos, onde o Homem-Aranha enfrenta Carnificina e diversos vilões. A história mistura narrativa envolvente com combates frenéticos, sendo um clássico entre os fãs do herói."

    },
    {
        "id": 21, 
        "nome":  "Spider-Man 2099",
        "nota": "4.7",
        "imagem": "https://m.media-amazon.com/images/I/91bw4Ga7lEL._UF894,1000_QL80_.jpg",
        "sinopse": "Uma versão alternativa da mesma história, com pequenas diferenças na produção e dublagem. Ainda traz a jornada de duas jovens que trocam de lugar e enfrentam os desafios da realeza com coragem e música."

    },
    {
        "id": 22, 
        "nome":  "Barbie: The Nutcracker",
        "nota": "4.6",
        "imagem": "https://m.media-amazon.com/images/M/MV5BZTE0OWE5ZTctM2U2YS00MWQyLWFkODAtMjI3Mzg0MWY3ZmQ5XkEyXkFqcGc@._V1_.jpg",
        "sinopse": "Neste conto inspirado no clássico balé, Barbie interpreta Clara, uma garota que entra em um mundo encantado onde precisa derrotar o Rei Rato com a ajuda do Quebra-Nozes. Uma aventura mágica sobre coragem e sonhos."

    }
]

export default data;
