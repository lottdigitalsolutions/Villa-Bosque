// Villa Bosque — página principal.
// Gerado a partir do protótipo (Claude Design): a lógica é a mesma classe do protótipo
// e o template foi convertido para JSX. Edite aqui normalmente.
import React from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { DCLogic, __t, __css } from "./dc-runtime.jsx";

class Component extends DCLogic {
  constructor(p) {
    super(p);
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    this.today = t;
    this.booked = new Set();
    this.state = {
      offset: 0,
      start: null,
      end: null,
      calRev: 0,
      calLoading: true,
      calSynced: false,
      revIdx: 0,
      lang: "PT",
      faq: 0,
      guideOpen: false,
      guideTab: 0,
      toursOpen: false,
      wide: typeof window !== "undefined" ? window.innerWidth >= 900 : true,
    };
    this.onResize = () => {
      const w = window.innerWidth >= 900;
      if (w !== this.state.wide) this.setState({ wide: w });
    };
    this.leafSpec = [
      { d: 0, y: 18, amp: 6, s: 34, c: "#6b7a4a", rot: 540, f: "1.6s", z: 0 },
      { d: 0.08, y: 46, amp: 8, s: 22, c: "#8a9a5b", rot: -420, f: "1.2s", z: 2 },
      { d: 0.15, y: 70, amp: 5, s: 40, c: "#4d5a3c", rot: 360, f: "1.9s", z: 0 },
      { d: 0.24, y: 30, amp: 9, s: 20, c: "#c0643f", rot: -600, f: "1.1s", z: 0 },
      { d: 0.32, y: 82, amp: 6, s: 30, c: "#6b7a4a", rot: 480, f: "1.5s", z: 2 },
      { d: 0.41, y: 56, amp: 7, s: 26, c: "#8a9a5b", rot: -380, f: "1.3s", z: 0 },
      { d: 0.5, y: 12, amp: 5, s: 36, c: "#4d5a3c", rot: 420, f: "1.7s", z: 0 },
    ];
    this.aboutTitle = "Conforto, tranquilidade e espaço de sobra para curtir com a família";
    this.aboutBody =
      "Nossa casa de praia reúne o encanto, a amplitude e a liberdade de uma verdadeira chácara. A 400 m da praia e bem próxima do Rio Santo Antônio, são 3 mil m² de área verde, cercados pela natureza e preparados para proporcionar momentos de lazer, diversão e convivência para toda a família. Aqui, cada experiência tem um encanto especial: a conexão com a natureza, a alegria de interagir com os animais e o prazer de reunir os amigos ao redor do fogo de chão, apreciando um bom vinho e boas conversas sob o céu estrelado. Muito mais que uma hospedagem, um convite para viver momentos únicos, criar memórias e desfrutar o melhor da vida.";
    this.aboutBodyWords = this.aboutBody.split(" ");
    this.aboutTitleWords = this.aboutTitle.split(" ");
    this.I18N = {
      EN: {
        "62 avaliações no Airbnb": "62 reviews on Airbnb",
        "Site por": "Website by",
        "© 2026 Villa Bosque · Barra de Santo Antônio, Alagoas":
          "© 2026 Villa Bosque · Barra de Santo Antônio, Alagoas",
        "4,97": "4.97",
        "avaliações no Airbnb": "reviews on Airbnb",
        "Nota 4,97 de 5": "Rated 4.97 out of 5",
        "Ver post": "View post",
        "Abrir post da piscina no Instagram": "Open the pool post on Instagram",
        "Abrir post do fogo de chão no Instagram": "Open the fire pit post on Instagram",
        "São Miguel dos Milagres": "São Miguel dos Milagres",
        "Destino imperdível do litoral norte de Alagoas, com piscinas naturais e passeios de jangada.":
          "A must-see on the north coast of Alagoas, with natural pools and jangada boat trips.",
        "Piscina adulto e infantil vista de cima": "Adult and kids' pool from above",
        "Sinuca no salão de jogos, à noite": "Pool table in the games room, at night",
        "Rede no jardim": "Hammock in the garden",
        "Coelhos na hora da comida": "Rabbits at feeding time",
        "Guia do hóspede": "Guest guide",
        "Guia do": "Guest",
        hóspede: "guide",
        "Fechar guia": "Close guide",
        "Seções do guia": "Guide sections",
        "Regras da casa": "House rules",
        "Roupa de cama e banho": "Bed and bath linen",
        Instruções: "Instructions",
        "Estabelecimentos locais": "Local shops",
        "Contatos de emergência": "Emergency contacts",
        "Antes de ir": "Before you leave",
        "Querido(a) hóspede, fique atento(a) às regras da nossa hospedagem. Elas foram criadas para que todos aproveitem o espaço com tranquilidade e segurança. Muito obrigado!":
          "Dear guest, please keep our house rules in mind. They were made so everyone can enjoy the place in peace and safety. Thank you very much!",
        "Evite som alto": "Avoid loud music",
        "Das 22:00 às 8:00.": "From 10 pm to 8 am.",
        Animais: "Animals",
        "Animais de grande porte ou agressivos não são permitidos.": "Large or aggressive animals are not allowed.",
        "Proibido fumar": "No smoking",
        "Nos quartos ou em ambientes que possam causar incêndios.":
          "In the bedrooms or anywhere that could cause a fire.",
        "Proibido fazer festas": "No parties",
        "Com convidados extras.": "With extra guests.",
        "Importante!": "Important!",
        "Caso alguma dessas regras seja descumprida, poderá haver aplicação de multas. Por favor, evite aborrecimentos.":
          "If any of these rules is broken, fines may apply. Please avoid any trouble.",
        "Para sua comodidade, oferecemos roupa de cama e banho.":
          "For your convenience, we provide bed and bath linen.",
        "Estadias de até 7 dias": "Stays of up to 7 days",
        "É oferecido um conjunto de roupa de cama e banho, disponível desde o check-in. Se quiser uma troca nesse período, é cobrada uma taxa extra de R$ 100,00.":
          "One set of bed and bath linen is provided, available from check-in. If you'd like a change during this period, there is an extra fee of R$ 100.00.",
        "Estadias acima de 7 dias": "Stays longer than 7 days",
        "Oferecemos a troca das roupas de cama e banho. Combinamos a data e o horário do recolhimento e da entrega das peças novas.":
          "We change the bed and bath linen. We'll agree on a date and time to collect the used set and deliver the new one.",
        Avarias: "Damage",
        "Todas as peças são higienizadas antes do uso. Se forem encontradas avarias (furos, rasgos, manchas etc.), será cobrado o valor da peça avariada.":
          "All items are cleaned before use. If any damage is found (holes, tears, stains, etc.), the value of the damaged item will be charged.",
        "Check-in": "Check-in",
        "Check-out": "Check-out",
        "A partir das 13:00. A entrada antes desse horário pode ser combinada previamente, se houver disponibilidade.":
          "From 1 pm. Earlier arrival can be arranged in advance, subject to availability.",
        "Até as 13:00. Um check-out mais tarde pode ser combinado previamente, se a casa não tiver outra entrada no dia seguinte.":
          "By 1 pm. A later check-out can be arranged in advance if there's no other arrival the next day.",
        Cancelamentos: "Cancellations",
        "A reserva pode ser cancelada até 1 dia antes da entrada. O valor pago não é devolvido: fica como crédito para uma nova reserva, pelo prazo do contrato.":
          "Bookings can be cancelled up to 1 day before arrival. The amount paid is not refunded: it stays as credit for a new booking, for the period set in the contract.",
        Chegada: "Arrival",
        "A chave é entregue pelo caseiro no horário combinado, ou é liberado o self check-in. A portaria do condomínio libera a entrada após receber a lista com o nome de todos os hóspedes.":
          "The caretaker hands over the key at the agreed time, or self check-in is enabled. The condominium gate lets you in once it receives the list with the names of all guests.",
        "Para compras de alimentos e artigos em geral, recomendamos:":
          "For groceries and general shopping, we recommend:",
        "Água, carnes, bebidas, carvão, gelo, utensílios e alimentos.":
          "Water, meat, drinks, charcoal, ice, household items and food.",
        "Na rua principal da cidade, para o que não der para pedir por delivery.":
          "On the town's main street, for anything you can't get delivered.",
        "O gás é por nossa conta. Se precisar repor durante a estadia, peça pelo número abaixo e nos avise para fazermos o pagamento.":
          "Gas is on us. If it needs refilling during your stay, order it from the number below and let us know so we can pay.",
        "Comida e petiscos de qualidade com preço muito bom.": "Quality food and snacks at a great price.",
        "· Delivery": "· Delivery",
        "Separamos alguns números úteis para ter à mão caso algum problema mais grave aconteça.":
          "Here are some useful numbers to keep at hand in case anything serious happens.",
        "Polícia Militar": "Military Police",
        "Corpo de Bombeiros": "Fire Department",
        Farmácia: "Pharmacy",
        "Remédios e itens de higiene pessoal, com entrega.": "Medicines and personal care items, with delivery.",
        "Posto de saúde": "Health center",
        "Há um posto de saúde na cidade para atendimento médico.": "There's a health center in town for medical care.",
        "Recolha o lixo comum.": "Take out the regular trash.",
        "Evite deixar comida exposta na área externa ou nas panelas.":
          "Don't leave food out in the outdoor area or in the pans.",
        "Verifique se não está esquecendo nenhum pertence.": "Make sure you're not leaving anything behind.",
        "Feche todas as janelas e portas.": "Close all windows and doors.",
        "Desligue os ar-condicionados, a bomba da piscina e as lâmpadas.":
          "Turn off the air conditioners, the pool pump and the lights.",
        "Avise-nos se algum dano tiver acontecido.": "Let us know if anything was damaged.",
        "Por favor, envie-nos uma mensagem quando fizer o check-out.": "Please send us a message when you check out.",
        "Viveiro com coelhos e patos": "Enclosure with rabbits and ducks",
        "Hora de alimentar os coelhos": "Feeding time for the rabbits",
        "Criação de coelhos e aves, a parte favorita das crianças": "Rabbits and birds, the kids' favorite part",
        "Viveiro amplo, coberto e telado": "Large, covered, screened enclosure",
        "Banheiro com barras de apoio": "Bathroom with grab bars",
        "Banheiro com janela e box de vidro": "Bathroom with window and glass shower",
        "Bancada em granito e box de vidro": "Granite counter and glass shower",
        "Banheiro com espelho decorativo": "Bathroom with decorative mirror",
        "Pia e box de vidro": "Sink and glass shower",
        "Box de vidro e chuveiro elétrico": "Glass shower and electric shower head",
        "Bancadas em granito": "Granite counters",
        "Campo de futebol": "Soccer field",
        "Parquinho na sombra": "Shaded playground",
        "Jogos de tabuleiro e frescobol": "Board games and beach paddles",
        "Campo de futebol gramado com rede de proteção": "Grass soccer field with safety net",
        "Parquinho, slackline e jogos de tabuleiro": "Playground, slackline and board games",
        "Cama de casal e de solteiro": "Double and single bed",
        "Duas camas de casal": "Two double beds",
        "Duas camas de casal, com TV": "Two double beds, with TV",
        "Cama de casal e duas de solteiro": "Double bed and two singles",
        "Duas camas de casal e uma de solteiro": "Two double beds and a single",
        "Sala de estar com TV": "Living room with TV",
        "Área interna": "Indoors",
        "Área externa": "Outdoors",
        "Sala de estar": "Living room",
        "Sala com TV": "TV room",
        "Espaço gourmet com churrasqueira": "Gourmet area with barbecue",
        "Pia e bancada do espaço gourmet": "Gourmet area sink and counter",
        "Sala na varanda": "Veranda lounge",
        Churrasqueira: "Barbecue grill",
        Cozinha: "Kitchen",
        "Quiosque no jardim": "Garden gazebo",
        "Oba! Agora é só enviar.": "Yay! Now just send it.",
        "Agora escolha a saída.": "Now pick your check-out.",
        "Psiu! Escolha a data de entrada.": "Psst! Pick your check-in date.",
        "Cozinha e Sala de Estar": "Kitchen and Living Room",
        Descrição: "Description",
        "Redário e rede de descanso no jardim": "Hammock area and net lounger in the garden",
        "Fogo de chão para as noites": "Fire pit for the evenings",
        "Piscina e casa principal": "Pool and main house",
        "Piscina infantil com cascata": "Kids' pool with waterfall",
        "Piscina adulto e infantil": "Adult and kids' pool",
        "Piscina e lounge": "Pool and lounge",
        "Lounge para leitura e descanso": "Reading and relaxation lounge",
        "Quiosques ao redor da piscina": "Kiosks around the pool",
        "Jardim e piscina à noite": "Garden and pool at night",
        "Rede de descanso": "Net lounger",
        "Foto ampliada": "Enlarged photo",
        "Repetir animação": "Replay animation",
        "Futebol com a galera": "Soccer with the gang",
        "Brincadeiras na piscina": "Pool games",
        "Para os pequenos": "For the little ones",
        "Onde as crianças passam o dia": "Where the kids spend the day",
        "Piscina rasinha, coelhos para alimentar, parquinho e muito gramado. Espaço de sobra para brincar o dia inteiro.":
          "A shallow pool, rabbits to feed, a playground and lots of lawn. Plenty of room to play all day long.",
        "Piscina rasinha": "Shallow pool",
        "Hora dos coelhos": "Rabbit time",
        "Parquinho e slackline": "Playground and slackline",
        "Futebol no gramado": "Soccer on the lawn",
        "Sinuca e totó": "Pool table and foosball",
        "Soneca no redário": "Nap in the hammocks",
        "Mergulho em família": "A family swim",
        "fotos · ver galeria": "photos · view gallery",
        "Encontro do mar com": "Where the sea meets",
        "o Rio Santo Antônio": "the Santo Antônio River",
        "Praia da Barra de": "Barra de Santo Antônio",
        "Santo Antônio": "Beach",
        "4 banheiros": "4 bathrooms",
        "4 quartos com ar-condicionado": "4 air-conditioned bedrooms",
        "400 m da praia": "400 m from the beach",
        "5 estrelas": "5 stars",
        "A casa": "The house",
        "A casa": "The house",
        "Praia paradisíaca e preservada, com coqueiros ao longo da orla e mar tranquilo. Por não ter estrutura de bar na areia, vale levar cadeiras, guarda-sol e cooler.":
          "A preserved paradise beach lined with coconut palms and calm waters. Since there are no beach bars, bring chairs, an umbrella, and a cooler.",
        "A praia fica a 400 m. Maceió está a 45 km.": "The beach is 400 m away. Maceió is 45 km away.",
        Abril: "April",
        "Abrir no Google Maps": "Open in Google Maps",
        "Abrir no Waze": "Open in Waze",
        "Abrir post 1 no Instagram": "Open post 1 on Instagram",
        "Abrir post 2 no Instagram": "Open post 2 on Instagram",
        "Acessar Airbnb": "Go to Airbnb",
        "Acompanhe a casa no Instagram.": "Follow the house on Instagram.",
        Agenda: "Calendar",
        Agosto: "August",
        "Alta temporada": "High season",
        "Ar-condicionado": "Air conditioning",
        "Até 16 pessoas, ou 20 com crianças pequenas": "Up to 16 guests, or 20 with young children",
        "16 adultos, até 20 com crianças.": "16 adults, up to 20 with children.",
        "Banheiro 2": "Bathroom 2",
        "Banheiro 3": "Bathroom 3",
        "Banheiro 4": "Bathroom 4",
        "Banheiro 1": "Bathroom 1",
        Banheiro: "Bathroom",
        Banheiros: "Bathrooms",
        "Calendário atualizado com as reservas. Escolha a entrada e a saída e envie pelo WhatsApp.":
          "Calendar updated with current bookings. Pick your check-in and check-out and send them via WhatsApp.",
        "Campo de futebol": "Soccer field",
        "Campo e quadras": "Field and courts",
        "2 quartos": "2 bedrooms",
        Sobre: "About",
        "O lugar é aconchegante, equipe super atenciosa e a praia maravilhosa!!!":
          "The place is cozy, the team is super attentive, and the beach is wonderful!!!",
        "A casa de Karyna é perfeita para dias de tranquilidade com a família ou amigos. A casa tem muitas opções de lazer e toda a estrutura. O campinho e a piscina são perfeitos para divertir crianças e adultos. O condomínio é tranquilo e possui outras opções de lazer.":
          "Karyna's house is perfect for peaceful days with family or friends. The house has many leisure options and complete infrastructure. The soccer field and pool are perfect for entertaining kids and adults. The condominium is quiet and offers other leisure options.",
        "2 banheiros": "2 bathrooms",
        "Cozinha completa": "Full kitchen",
        "Área de Lazer": "Leisure Area",
        Experiências: "Experiences",
        "Praia e Rio": "Beach & River",
        "VER FOTOS": "VIEW PHOTOS",
        "2 quartos, 2 banheiros, sala de estar, cozinha completa e churrasqueira.":
          "2 bedrooms, 2 bathrooms, living room, full kitchen, and barbecue grill.",
        "2 quartos, 2 banheiros, sala de estar e cozinha completa.":
          "2 bedrooms, 2 bathrooms, living room, and full kitchen.",
        "Piscina adulto e infantil com cascata, redário, quiosques e jardim.":
          "Adult and kids' pool with waterfall, hammocks, gazebos, and garden.",
        "4 quartos com ar-condicionado, camas de casal e de solteiro.":
          "4 air-conditioned bedrooms with double and single beds.",
        "4 banheiros com box de vidro, chuveiro elétrico e bancadas em granito.":
          "4 bathrooms with glass shower enclosures and granite countertops.",
        "Fogo de chão, criação de coelhos e aves, salão de jogos, campo e parquinho.":
          "Fire pit, rabbits and birds, game room, soccer field, and playground.",
        "A 400 m da praia paradisíaca da Barra de Santo Antônio e perto do Rio.":
          "400 m from the paradise beach of Barra de Santo Antônio and near the river.",
        "Casa Principal": "Main House",
        Anexo: "Annex",
        "Casa maravilhosa, ambientes internos e externos muito acolhedores e tranquilos. Todos os presentes ficaram querendo retornar outras vezes, Karyna está de parabéns por ter um ambiente tão agradável. Assim como o tratamento dela, carismática e prestativa em todos os momentos, o que facilitou cada vez mais a estadia. Estamos todos ansiosos para voltar!":
          "Wonderful house, with very cozy and peaceful indoor and outdoor spaces. Everyone who came wants to return again. Congratulations to Karyna for such a pleasant place, and for her warm, helpful attention at every moment, which made the stay even easier. We are all looking forward to coming back!",
        "A experiência da estadia foi extremamente satisfatória, vivemos dias felizes e de descanso na casa. O espaço é exatamente igual às fotos, muito limpo, organizado e com diversas opções de lazer para tirar as crianças das telas. A piscina é outro ponto forte, sempre com uma temperatura agradável e durante a noite a água fica ainda mais quentinha, parecendo ser aquecida. A anfitriã, Karyna, estava sempre em prontidão para qualquer necessidade que surgisse. Do mesmo modo, o zelador, Antônio, e a cozinheira, Maria, foram cordiais e muito solícitos. O condomínio é tranquilo e arborizado, próximo à praia, entretanto o trecho não nos agradou muito, pois apesar de ser um lugar bonito, por ser próximo ao rio, a água estava um pouco turva e com vegetações, o que não tornou o banho tão convidativo. Entretanto, isso não foi um grande empecilho, pois a casa fica bem próxima a duas outras praias (cerca de 4 km). Enfim, a experiência foi excelente e queremos voltar outras vezes.":
          "Our stay was extremely satisfying; we had happy, restful days at the house. The place looks exactly like the photos: very clean, well organized and full of leisure options to get the kids away from screens. The pool is another highlight, always at a pleasant temperature, and at night the water gets even warmer, as if it were heated. The host, Karyna, was always ready for anything we needed. Likewise, the caretaker, Antônio, and the cook, Maria, were friendly and very helpful. The condominium is quiet, full of trees and close to the beach, although we didn't love that stretch: it is a beautiful spot, but being near the river the water was a bit murky with some vegetation, which made swimming less inviting. Still, that wasn't a big problem, since the house is very close to two other beaches (about 4 km). All in all, it was an excellent experience and we want to come back again.",
        "Minha experiência com a família foi ótima, recomendo o lugar e voltarei um dia. A casa fica em um ponto estratégico para quem quer explorar a região, pois em cerca de 2 horas de carro você consegue chegar nas melhores praias da região Norte de Maceió. A casa tem uma piscina infantil bem grande, os animais, o playground, então é bem pensada para quem vai em família. O condomínio é super tranquilo e não ouvimos barulhos externos. O caseiro e a responsável pela limpeza foram muito proativos, deram dicas da casa e dos arredores. No geral, a casa fez da experiência algo muito agradável.":
          "My experience with my family was great; I recommend the place and will come back one day. The house is in a strategic spot for exploring the area: within about 2 hours by car you can reach the best beaches north of Maceió. It has a very large kids' pool, the animals and the playground, so it's well thought out for families. The condominium is super quiet and we heard no outside noise. The caretaker and the cleaning staff were very proactive and gave us tips about the house and the surroundings. Overall, the house made the experience very pleasant.",
        Churrasqueira: "Barbecue grill",
        "Churrasqueira e fogo de chão": "Barbecue grill and fire pit",
        "Casa de praia com o encanto, o espaço e a liberdade de uma chácara — Condomínio Bosque Rio Mar, Barra de Santo Antônio, Alagoas.":
          "A beach house with the charm, space, and freedom of a country retreat — Condomínio Bosque Rio Mar, Barra de Santo Antônio, Alagoas.",
        Coelhos: "Rabbits",
        "Coelhos e pássaros": "Rabbits and birds",
        "Como faço a reserva?": "How do I book?",
        "Como é a piscina?": "What is the pool like?",
        "Conforto, tranquilidade e espaço de sobra para curtir com a família":
          "Comfort, peace and plenty of room to enjoy with your family",
        "Conheça cada canto da casa.": "Discover every corner of the house.",
        Contato: "Contact",
        Cozinha: "Kitchen",
        "Cozinha e fogo": "Kitchen and fire",
        "Cozinha equipada": "Fully equipped kitchen",
        Crianças: "Kids",
        "Criação de animais": "Farm animals",
        "Criação de coelhos e pássaros, a parte favorita das crianças": "Rabbits and birds, the kids' favorite part",
        Depoimentos: "Reviews",
        Reserva: "Booking",
        Dezembro: "December",
        Dúvidas: "FAQ",
        "Dúvidas comuns.": "Common questions.",
        Entrada: "Check-in",
        "Escolha as datas no calendário e envie o pedido pelo WhatsApp. Confirmamos disponibilidade e valores por lá.":
          "Pick your dates on the calendar and send the request via WhatsApp. We'll confirm availability and rates there.",
        Esportes: "Sports",
        "Esportes e parquinhos": "Sports and playgrounds",
        "Falar no WhatsApp": "Chat on WhatsApp",
        "Falésias coloridas e praia extensa, quase deserta.": "Colorful cliffs and a long, almost deserted beach.",
        Fechar: "Close",
        "Fechar galeria": "Close gallery",
        "Feita para desacelerar.": "Made for slowing down.",
        Fevereiro: "February",
        "Fogo de chão": "Fire pit",
        "Foto anterior": "Previous photo",
        Fotos: "Photos",
        "Fotos da Villa Bosque": "Villa Bosque photos",
        "Fotos da casa, dos coelhos e dos fins de tarde no litoral norte de Alagoas.":
          "Photos of the house, the rabbits and the late afternoons on the north coast of Alagoas.",
        Galeria: "Gallery",
        Gramado: "Lawn",
        "Guia da região": "Local guide",
        "Histórias de quem passou por aqui": "Stories from those who stayed here",
        "Hóspede no Airbnb": "Airbnb guest",
        "O check-in é às 12:00 e o check-out às 14:00, mas esses horários podem variar conforme a época do ano e a disponibilidade.":
          "Check-in is at 12:00 PM and check-out is at 2:00 PM, though these times may vary depending on the time of year and availability.",
        "Pode fazer festa com som alto?": "Are parties with loud music allowed?",
        "Comemorações familiares são permitidas e o som deve ser ambiente. Evitar som alto principalmente entre 22:00 e 8:00 horas.":
          "Family celebrations are allowed with ambient music. Avoid loud music, especially between 10:00 PM and 8:00 AM.",
        "O que está incluído no pacote?": "What is included in the package?",
        "Taxa de limpeza, piscineiro e energia até 50kw/dia. Para estimular o consumo consciente da energia, só cobramos quando ultrapassa essa média estabelecida.":
          "Cleaning fee, pool attendant, and electricity up to 50 kW/day. To encourage mindful energy use, we only charge if usage exceeds this daily average.",
        Janeiro: "January",
        Julho: "July",
        Junho: "June",
        Lazer: "Leisure",
        Limpar: "Clear",
        Localização: "Location",
        "Lugar para a família toda, conforto para cada um.": "Room for the whole family, comfort for everyone.",
        Maio: "May",
        Março: "March",
        "Muito espaço para brincar": "Lots of room to play",
        "Mês anterior": "Previous month",
        Navegação: "Navigation",
        Noites: "Nights",
        "Nota de exemplo · avaliações no Airbnb": "Sample rating · Airbnb reviews",
        Novembro: "November",
        "O encontro do rio com o mar, ótimo para banho tranquilo com as crianças.":
          "Where the river meets the sea, great for a calm swim with the kids.",
        "O endereço completo e as instruções de acesso ao condomínio são enviados após a confirmação da reserva.":
          "The full address and directions to the condominium are sent once your booking is confirmed.",
        Ocupado: "Booked",
        "Onde fica a casa": "Where the house is",
        Outubro: "October",
        Parquinho: "Playground",
        "Parquinho infantil": "Kids' playground",
        "Passe pelas categorias e clique em uma delas para ver todas as fotos, da área de lazer aos quartos.":
          "Browse the categories and click one to see all its photos, from the leisure area to the bedrooms.",
        "Perguntas frequentes": "Frequently asked questions",
        "Pets bem-vindos": "Pets welcome",
        Piscina: "Pool",
        "Piscina adulto e infantil privativa": "Private adult and kids' pool",
        "Piscina adulto e infantil privativa, com cascata": "Private adult and kids' pool with a waterfall",
        "Piscina privativa com área adulto e área infantil, com cascata, aquecida naturalmente no verão.":
          "Private pool with an adult area and a kids' area, with a waterfall, naturally heated in the summer.",
        "Piscina adulto e infantil": "Adult and kids' pool",
        "Piscina e gramado": "Pool and lawn",
        "Piscina infantil": "Kids' pool",
        Piscinas: "Pools",
        "Posso levar meu pet?": "Can I bring my pet?",
        "Praia com piscinas naturais no litoral norte de Alagoas":
          "Beach with natural pools on the north coast of Alagoas",
        "Praia de Barra de Santo Antônio": "Barra de Santo Antônio Beach",
        "Praia de Carro Quebrado": "Carro Quebrado Beach",
        "Próxima foto": "Next photo",
        "Próximo mês": "Next month",
        Pássaros: "Birds",
        Quadras: "Courts",
        "Quadras de vôlei e basquete": "Volleyball and basketball courts",
        "Qual a distância até a praia?": "How far is the beach?",
        "Qual o horário de check-in e check-out?": "What are the check-in and check-out times?",
        "Quantas pessoas a casa comporta?": "How many guests does the house sleep?",
        Quarto: "Bedroom",
        "Quarto 1": "Bedroom 1",
        "Quarto 2": "Bedroom 2",
        "Quarto 3": "Bedroom 3",
        "Quarto 4": "Bedroom 4",
        Quartos: "Bedrooms",
        "Quem já ficou": "Past guests",
        "Redes para descansar à sombra, com o vento do litoral":
          "Hammocks to rest in the shade, with the coastal breeze",
        Redário: "Hammock area",
        "Redário com redes à sombra": "Hammock area in the shade",
        "Rio, mar e piscinas naturais.": "River, sea and natural pools.",
        Rodapé: "Footer",
        "Salão de jogos": "Game room",
        "Salão de jogos com sinuca e totó": "Game room with pool table and foosball",
        Saída: "Check-out",
        "Seguir no Instagram": "Follow on Instagram",
        Setembro: "September",
        "Sim, pets são bem-vindos.": "Yes, pets are welcome.",
        Sinuca: "Pool table",
        "Slackline e parquinho infantil": "Slackline and kids' playground",
        "Sua casa para reunir todo mundo": "Your beach house to bring everyone together",
        "Sua estadia": "Your stay",
        "Nossa casa de praia reúne o encanto, a amplitude e a liberdade de uma verdadeira chácara. A 400 m da praia e bem próxima do Rio Santo Antônio, são 3 mil m² de área verde, cercados pela natureza e preparados para proporcionar momentos de lazer, diversão e convivência para toda a família. Aqui, cada experiência tem um encanto especial: a conexão com a natureza, a alegria de interagir com os animais e o prazer de reunir os amigos ao redor do fogo de chão, apreciando um bom vinho e boas conversas sob o céu estrelado. Muito mais que uma hospedagem, um convite para viver momentos únicos, criar memórias e desfrutar o melhor da vida.":
          "Our beach house brings together the charm, space, and freedom of a true country retreat. Just 400 m from the beach and close to the Santo Antônio River, it offers 3,000 m² of green area surrounded by nature and designed for leisure, fun, and quality time for the whole family. Here, every experience has its own charm: connecting with nature, the joy of interacting with the animals, and gathering friends around the fire pit over good wine and conversation under a starry sky. Much more than a stay, an invitation to live unique moments, create memories, and enjoy the best of life.",
        "Também estamos no": "Also find us on",
        "Texto de exemplo: as crianças passaram o dia entre a piscina e os coelhos.":
          "Sample text: the kids spent the day between the pool and the rabbits.",
        "Texto de exemplo: casa ampla, ventilada, cabe a família toda.":
          "Sample text: a spacious, airy house that fits the whole family.",
        "Texto de exemplo: fogo de chão à noite e praia de manhã.":
          "Sample text: fire pit at night and beach in the morning.",
        "Todas as fotos": "All photos",
        Totó: "Foosball",
        "Piscina com cascata": "Pool with a waterfall",
        "Uma casa ampla e ventilada, pensada para grupos grandes sem perder o aconchego. Veja o que ela oferece.":
          "A spacious, airy villa designed for large groups without losing its cozy feel. See what it offers.",
        "Veja as datas livres": "See available dates",
        "Veja as datas livres e fale com a gente pelo WhatsApp.":
          "Check the available dates and talk to us on WhatsApp.",
        "Ver datas": "See dates",
        "Ver datas livres": "See available dates",
        "Ver no mapa": "View on map",
        "Ver todas as fotos": "See all photos",
        "VER TODAS AS FOTOS": "SEE ALL PHOTOS",
        "Ver mais": "Read more",
        "Ver menos": "Read less",
        "Villa Bosque, voltar ao topo": "Villa Bosque, back to top",
        banheiros: "bathrooms",
        "campo e quadras": "field and courts",
        "churrasqueira / fogo de chão": "grill / fire pit",
        "criação de coelhos": "rabbits",
        "da praia": "from the beach",
        "de área": "of land",
        "hóspedes, até 20 com crianças": "guests, up to 20 with kids",
        hóspedes: "guests",
        "piscina adulto e infantil": "adult and kids' pool",
        "quartos com ar-condicionado": "air-conditioned bedrooms",
        camas: "beds",
        quartos: "bedrooms",
        "sinuca e totó": "pool table and foosball",
        "com crianças pequenas": "with young children",
        noites: "nights",
        "Área de lazer": "Leisure area",
        "Casa Principal, Anexo, área de lazer, esportes e criação de animais":
          "Main House, Annex, leisure area, sports and farm animals",
        "Área gourmet": "Gourmet area",
        "Esportes e parquinho": "Sports and playground",
        Idioma: "Language",
        "Abrir WhatsApp": "Open WhatsApp",
        "Falar no WhatsApp com a Villa Bosque": "Chat with Villa Bosque on WhatsApp",
        "NOME DO HÓSPEDE · CIDADE": "GUEST NAME · CITY",
        Hóspede: "Guest",
        Slackline: "Slackline",
        Natureza: "Nature",
        "Escolha a data de entrada": "Choose your check-in date",
        "Escolha a data de saída": "Choose your check-out date",
        "Enviar datas no WhatsApp": "Send dates via WhatsApp",
      },
      ES: {
        "62 avaliações no Airbnb": "62 reseñas en Airbnb",
        "Site por": "Sitio por",
        "avaliações no Airbnb": "reseñas en Airbnb",
        "Nota 4,97 de 5": "Nota 4,97 de 5",
        "Ver post": "Ver publicación",
        "Abrir post da piscina no Instagram": "Abrir la publicación de la piscina en Instagram",
        "Abrir post do fogo de chão no Instagram": "Abrir la publicación del fogón en Instagram",
        "São Miguel dos Milagres": "São Miguel dos Milagres",
        "Destino imperdível do litoral norte de Alagoas, com piscinas naturais e passeios de jangada.":
          "Destino imperdible del litoral norte de Alagoas, con piscinas naturales y paseos en jangada.",
        "Piscina adulto e infantil vista de cima": "Piscina de adultos y niños vista desde arriba",
        "Sinuca no salão de jogos, à noite": "Billar en la sala de juegos, de noche",
        "Rede no jardim": "Hamaca en el jardín",
        "Coelhos na hora da comida": "Conejos a la hora de comer",
        "Guia do hóspede": "Guía del huésped",
        "Guia do": "Guía del",
        hóspede: "huésped",
        "Fechar guia": "Cerrar guía",
        "Seções do guia": "Secciones de la guía",
        "Regras da casa": "Normas de la casa",
        "Roupa de cama e banho": "Ropa de cama y baño",
        Instruções: "Instrucciones",
        "Estabelecimentos locais": "Comercios locales",
        "Contatos de emergência": "Contactos de emergencia",
        "Antes de ir": "Antes de irte",
        "Querido(a) hóspede, fique atento(a) às regras da nossa hospedagem. Elas foram criadas para que todos aproveitem o espaço com tranquilidade e segurança. Muito obrigado!":
          "Querido(a) huésped, ten en cuenta las normas de nuestro alojamiento. Fueron creadas para que todos disfruten del espacio con tranquilidad y seguridad. ¡Muchas gracias!",
        "Evite som alto": "Evita el sonido alto",
        "Das 22:00 às 8:00.": "De 22:00 a 8:00.",
        Animais: "Animales",
        "Animais de grande porte ou agressivos não são permitidos.":
          "No se permiten animales de gran tamaño o agresivos.",
        "Proibido fumar": "Prohibido fumar",
        "Nos quartos ou em ambientes que possam causar incêndios.":
          "En las habitaciones o en lugares que puedan provocar incendios.",
        "Proibido fazer festas": "Prohibidas las fiestas",
        "Com convidados extras.": "Con invitados extra.",
        "Importante!": "¡Importante!",
        "Caso alguma dessas regras seja descumprida, poderá haver aplicação de multas. Por favor, evite aborrecimentos.":
          "Si alguna de estas normas no se cumple, podrán aplicarse multas. Por favor, evita inconvenientes.",
        "Para sua comodidade, oferecemos roupa de cama e banho.": "Para tu comodidad, ofrecemos ropa de cama y baño.",
        "Estadias de até 7 dias": "Estancias de hasta 7 días",
        "É oferecido um conjunto de roupa de cama e banho, disponível desde o check-in. Se quiser uma troca nesse período, é cobrada uma taxa extra de R$ 100,00.":
          "Se ofrece un juego de ropa de cama y baño, disponible desde el check-in. Si deseas un cambio en ese período, se cobra una tarifa extra de R$ 100,00.",
        "Estadias acima de 7 dias": "Estancias de más de 7 días",
        "Oferecemos a troca das roupas de cama e banho. Combinamos a data e o horário do recolhimento e da entrega das peças novas.":
          "Ofrecemos el cambio de la ropa de cama y baño. Acordamos la fecha y la hora de la recogida y la entrega de las piezas nuevas.",
        Avarias: "Daños",
        "Todas as peças são higienizadas antes do uso. Se forem encontradas avarias (furos, rasgos, manchas etc.), será cobrado o valor da peça avariada.":
          "Todas las piezas se higienizan antes de su uso. Si se encuentran daños (agujeros, rasgaduras, manchas, etc.), se cobrará el valor de la pieza dañada.",
        "Check-in": "Check-in",
        "Check-out": "Check-out",
        "A partir das 13:00. A entrada antes desse horário pode ser combinada previamente, se houver disponibilidade.":
          "A partir de las 13:00. La entrada antes de ese horario puede acordarse previamente, si hay disponibilidad.",
        "Até as 13:00. Um check-out mais tarde pode ser combinado previamente, se a casa não tiver outra entrada no dia seguinte.":
          "Hasta las 13:00. Un check-out más tarde puede acordarse previamente, si la casa no tiene otra entrada al día siguiente.",
        Cancelamentos: "Cancelaciones",
        "A reserva pode ser cancelada até 1 dia antes da entrada. O valor pago não é devolvido: fica como crédito para uma nova reserva, pelo prazo do contrato.":
          "La reserva puede cancelarse hasta 1 día antes de la entrada. El importe pagado no se devuelve: queda como crédito para una nueva reserva, durante el plazo del contrato.",
        Chegada: "Llegada",
        "A chave é entregue pelo caseiro no horário combinado, ou é liberado o self check-in. A portaria do condomínio libera a entrada após receber a lista com o nome de todos os hóspedes.":
          "El casero entrega la llave en el horario acordado, o se habilita el self check-in. La portería del condominio permite la entrada tras recibir la lista con el nombre de todos los huéspedes.",
        "Para compras de alimentos e artigos em geral, recomendamos:":
          "Para comprar alimentos y artículos en general, recomendamos:",
        "Água, carnes, bebidas, carvão, gelo, utensílios e alimentos.":
          "Agua, carnes, bebidas, carbón, hielo, utensilios y alimentos.",
        "Na rua principal da cidade, para o que não der para pedir por delivery.":
          "En la calle principal del pueblo, para lo que no se pueda pedir a domicilio.",
        "O gás é por nossa conta. Se precisar repor durante a estadia, peça pelo número abaixo e nos avise para fazermos o pagamento.":
          "El gas corre por nuestra cuenta. Si necesitas reponerlo durante la estancia, pídelo al número de abajo y avísanos para que hagamos el pago.",
        "Comida e petiscos de qualidade com preço muito bom.": "Comida y aperitivos de calidad a muy buen precio.",
        "· Delivery": "· A domicilio",
        "Separamos alguns números úteis para ter à mão caso algum problema mais grave aconteça.":
          "Reunimos algunos números útiles para tener a mano por si ocurre algún problema más grave.",
        "Polícia Militar": "Policía Militar",
        "Corpo de Bombeiros": "Bomberos",
        Farmácia: "Farmacia",
        "Remédios e itens de higiene pessoal, com entrega.":
          "Medicamentos y artículos de higiene personal, con entrega a domicilio.",
        "Posto de saúde": "Centro de salud",
        "Há um posto de saúde na cidade para atendimento médico.":
          "Hay un centro de salud en el pueblo para atención médica.",
        "Recolha o lixo comum.": "Recoge la basura común.",
        "Evite deixar comida exposta na área externa ou nas panelas.":
          "Evita dejar comida expuesta en el área exterior o en las ollas.",
        "Verifique se não está esquecendo nenhum pertence.": "Verifica que no olvidas ninguna pertenencia.",
        "Feche todas as janelas e portas.": "Cierra todas las ventanas y puertas.",
        "Desligue os ar-condicionados, a bomba da piscina e as lâmpadas.":
          "Apaga los aires acondicionados, la bomba de la piscina y las luces.",
        "Avise-nos se algum dano tiver acontecido.": "Avísanos si se produjo algún daño.",
        "Por favor, envie-nos uma mensagem quando fizer o check-out.":
          "Por favor, envíanos un mensaje cuando hagas el check-out.",
        "Viveiro com coelhos e patos": "Recinto con conejos y patos",
        "Hora de alimentar os coelhos": "Hora de alimentar a los conejos",
        "Criação de coelhos e aves, a parte favorita das crianças": "Conejos y aves, lo favorito de los niños",
        "Viveiro amplo, coberto e telado": "Recinto amplio, cubierto y con malla",
        "Banheiro com barras de apoio": "Baño con barras de apoyo",
        "Banheiro com janela e box de vidro": "Baño con ventana y mampara de vidrio",
        "Bancada em granito e box de vidro": "Encimera de granito y mampara de vidrio",
        "Banheiro com espelho decorativo": "Baño con espejo decorativo",
        "Pia e box de vidro": "Lavabo y mampara de vidrio",
        "Box de vidro e chuveiro elétrico": "Mampara de vidrio y ducha eléctrica",
        "Bancadas em granito": "Encimeras de granito",
        "Campo de futebol": "Cancha de fútbol",
        "Parquinho na sombra": "Parque infantil a la sombra",
        "Jogos de tabuleiro e frescobol": "Juegos de mesa y paletas de playa",
        "Campo de futebol gramado com rede de proteção": "Cancha de fútbol de césped con red de protección",
        "Parquinho, slackline e jogos de tabuleiro": "Parque infantil, slackline y juegos de mesa",
        "Cama de casal e de solteiro": "Cama doble y cama individual",
        "Duas camas de casal": "Dos camas dobles",
        "Duas camas de casal, com TV": "Dos camas dobles, con TV",
        "Cama de casal e duas de solteiro": "Cama doble y dos individuales",
        "Duas camas de casal e uma de solteiro": "Dos camas dobles y una individual",
        "Sala de estar com TV": "Sala de estar con TV",
        "Área interna": "Interior",
        "Área externa": "Exterior",
        "Sala de estar": "Sala de estar",
        "Sala com TV": "Sala con TV",
        "Espaço gourmet com churrasqueira": "Espacio gourmet con parrilla",
        "Pia e bancada do espaço gourmet": "Fregadero y encimera del espacio gourmet",
        "Sala na varanda": "Sala en la terraza",
        Churrasqueira: "Parrilla",
        Cozinha: "Cocina",
        "Quiosque no jardim": "Quiosco en el jardín",
        "Oba! Agora é só enviar.": "¡Bien! Ahora solo envíalo.",
        "Agora escolha a saída.": "Ahora elige la salida.",
        "Psiu! Escolha a data de entrada.": "¡Psst! Elige la fecha de entrada.",
        "Cozinha e Sala de Estar": "Cocina y Sala de Estar",
        Descrição: "Descripción",
        "Redário e rede de descanso no jardim": "Zona de hamacas y red de descanso en el jardín",
        "Fogo de chão para as noites": "Fogón para las noches",
        "Piscina e casa principal": "Piscina y casa principal",
        "Piscina infantil com cascata": "Piscina infantil con cascada",
        "Piscina adulto e infantil": "Piscina para adultos y niños",
        "Piscina e lounge": "Piscina y lounge",
        "Lounge para leitura e descanso": "Lounge para lectura y descanso",
        "Quiosques ao redor da piscina": "Quioscos alrededor de la piscina",
        "Jardim e piscina à noite": "Jardín y piscina de noche",
        "Rede de descanso": "Red de descanso",
        "Foto ampliada": "Foto ampliada",
        "Repetir animação": "Repetir animación",
        "Futebol com a galera": "Fútbol con la pandilla",
        "Brincadeiras na piscina": "Juegos en la piscina",
        "Para os pequenos": "Para los pequeños",
        "Onde as crianças passam o dia": "Donde los niños pasan el día",
        "Piscina rasinha, coelhos para alimentar, parquinho e muito gramado. Espaço de sobra para brincar o dia inteiro.":
          "Piscina poco profunda, conejos para alimentar, parque infantil y mucho césped. Espacio de sobra para jugar todo el día.",
        "Piscina rasinha": "Piscina poco profunda",
        "Hora dos coelhos": "La hora de los conejos",
        "Parquinho e slackline": "Parque infantil y slackline",
        "Futebol no gramado": "Fútbol en el césped",
        "Sinuca e totó": "Billar y futbolín",
        "Soneca no redário": "Siesta en las hamacas",
        "Mergulho em família": "Chapuzón en familia",
        "fotos · ver galeria": "fotos · ver galería",
        "Encontro do mar com": "Encuentro del mar con",
        "o Rio Santo Antônio": "el río Santo Antônio",
        "Praia da Barra de": "Playa de Barra de",
        "Santo Antônio": "Santo Antônio",
        "4 banheiros": "4 baños",
        "4 quartos com ar-condicionado": "4 habitaciones con aire acondicionado",
        "400 m da praia": "a 400 m de la playa",
        "5 estrelas": "5 estrellas",
        "A casa": "La casa",
        "A casa": "La casa",
        "Praia paradisíaca e preservada, com coqueiros ao longo da orla e mar tranquilo. Por não ter estrutura de bar na areia, vale levar cadeiras, guarda-sol e cooler.":
          "Playa paradisíaca y preservada, con cocoteros a lo largo de la orilla y mar tranquilo. Al no contar con bares en la arena, conviene llevar sillas, sombrilla y conservadora.",
        "A praia fica a 400 m. Maceió está a 45 km.": "La playa está a 400 m. Maceió está a 45 km.",
        Abril: "Abril",
        "Abrir no Google Maps": "Abrir en Google Maps",
        "Abrir no Waze": "Abrir en Waze",
        "Abrir post 1 no Instagram": "Abrir publicación 1 en Instagram",
        "Abrir post 2 no Instagram": "Abrir publicación 2 en Instagram",
        "Acessar Airbnb": "Ir a Airbnb",
        "Acompanhe a casa no Instagram.": "Sigue la casa en Instagram.",
        Agenda: "Agenda",
        Agosto: "Agosto",
        "Alta temporada": "Temporada alta",
        "Ar-condicionado": "Aire acondicionado",
        "Até 16 pessoas, ou 20 com crianças pequenas": "Hasta 16 personas, o 20 con niños pequeños",
        "16 adultos, até 20 com crianças.": "16 adultos, hasta 20 con niños.",
        "Banheiro 2": "Baño 2",
        "Banheiro 3": "Baño 3",
        "Banheiro 4": "Baño 4",
        "Banheiro 1": "Baño 1",
        Banheiro: "Baño",
        Banheiros: "Baños",
        "Calendário atualizado com as reservas. Escolha a entrada e a saída e envie pelo WhatsApp.":
          "Calendario actualizado con las reservas. Elige la entrada y la salida y envíalas por WhatsApp.",
        "Campo de futebol": "Cancha de fútbol",
        "Campo e quadras": "Cancha y pistas",
        "2 quartos": "2 habitaciones",
        Sobre: "Acerca",
        "O lugar é aconchegante, equipe super atenciosa e a praia maravilhosa!!!":
          "El lugar es acogedor, el equipo súper atento y la playa maravillosa!!!",
        "A casa de Karyna é perfeita para dias de tranquilidade com a família ou amigos. A casa tem muitas opções de lazer e toda a estrutura. O campinho e a piscina são perfeitos para divertir crianças e adultos. O condomínio é tranquilo e possui outras opções de lazer.":
          "La casa de Karyna es perfecta para días de tranquilidad con la familia o amigos. La casa tiene muchas opciones de ocio y toda la estructura. La canchita y la piscina son perfectas para divertir a niños y adultos. El condominio es tranquilo y cuenta con otras opciones de ocio.",
        "2 banheiros": "2 baños",
        "Cozinha completa": "Cocina completa",
        "Área de Lazer": "Área de Ocio",
        Experiências: "Experiencias",
        "Praia e Rio": "Playa y Río",
        "VER FOTOS": "VER FOTOS",
        "2 quartos, 2 banheiros, sala de estar, cozinha completa e churrasqueira.":
          "2 habitaciones, 2 baños, sala de estar, cocina completa y parrilla.",
        "2 quartos, 2 banheiros, sala de estar e cozinha completa.":
          "2 habitaciones, 2 baños, sala de estar y cocina completa.",
        "Piscina adulto e infantil com cascata, redário, quiosques e jardim.":
          "Piscina para adultos y niños con cascada, hamacas, quioscos y jardín.",
        "4 quartos com ar-condicionado, camas de casal e de solteiro.":
          "4 habitaciones con aire acondicionado, camas matrimoniales e individuales.",
        "4 banheiros com box de vidro, chuveiro elétrico e bancadas em granito.":
          "4 baños con mampara de vidrio, ducha eléctrica y encimeras de granito.",
        "Fogo de chão, criação de coelhos e aves, salão de jogos, campo e parquinho.":
          "Fogón, crianza de conejos y aves, salón de juegos, cancha y parque infantil.",
        "A 400 m da praia paradisíaca da Barra de Santo Antônio e perto do Rio.":
          "A 400 m de la playa paradisíaca de Barra de Santo Antônio y cerca del río.",
        "Casa Principal": "Casa Principal",
        Anexo: "Anexo",
        "Casa maravilhosa, ambientes internos e externos muito acolhedores e tranquilos. Todos os presentes ficaram querendo retornar outras vezes, Karyna está de parabéns por ter um ambiente tão agradável. Assim como o tratamento dela, carismática e prestativa em todos os momentos, o que facilitou cada vez mais a estadia. Estamos todos ansiosos para voltar!":
          "Casa maravillosa, con espacios interiores y exteriores muy acogedores y tranquilos. Todos los presentes quisieron volver otras veces. Felicitaciones a Karyna por un lugar tan agradable, y por su trato carismático y servicial en todo momento, que facilitó aún más la estadía. ¡Estamos todos ansiosos por volver!",
        "A experiência da estadia foi extremamente satisfatória, vivemos dias felizes e de descanso na casa. O espaço é exatamente igual às fotos, muito limpo, organizado e com diversas opções de lazer para tirar as crianças das telas. A piscina é outro ponto forte, sempre com uma temperatura agradável e durante a noite a água fica ainda mais quentinha, parecendo ser aquecida. A anfitriã, Karyna, estava sempre em prontidão para qualquer necessidade que surgisse. Do mesmo modo, o zelador, Antônio, e a cozinheira, Maria, foram cordiais e muito solícitos. O condomínio é tranquilo e arborizado, próximo à praia, entretanto o trecho não nos agradou muito, pois apesar de ser um lugar bonito, por ser próximo ao rio, a água estava um pouco turva e com vegetações, o que não tornou o banho tão convidativo. Entretanto, isso não foi um grande empecilho, pois a casa fica bem próxima a duas outras praias (cerca de 4 km). Enfim, a experiência foi excelente e queremos voltar outras vezes.":
          "La estadía fue sumamente satisfactoria; vivimos días felices y de descanso en la casa. El espacio es exactamente igual a las fotos, muy limpio, ordenado y con muchas opciones de ocio para alejar a los niños de las pantallas. La piscina es otro punto fuerte, siempre a una temperatura agradable, y por la noche el agua queda aún más tibia, como si estuviera climatizada. La anfitriona, Karyna, estuvo siempre atenta a cualquier necesidad. Del mismo modo, el cuidador, Antônio, y la cocinera, Maria, fueron cordiales y muy serviciales. El condominio es tranquilo y arbolado, cerca de la playa, aunque ese tramo no nos gustó tanto: es un lugar bonito, pero al estar cerca del río el agua estaba algo turbia y con vegetación, lo que hizo el baño menos atractivo. Aun así, no fue un gran inconveniente, porque la casa está muy cerca de otras dos playas (unos 4 km). En fin, la experiencia fue excelente y queremos volver otras veces.",
        "Minha experiência com a família foi ótima, recomendo o lugar e voltarei um dia. A casa fica em um ponto estratégico para quem quer explorar a região, pois em cerca de 2 horas de carro você consegue chegar nas melhores praias da região Norte de Maceió. A casa tem uma piscina infantil bem grande, os animais, o playground, então é bem pensada para quem vai em família. O condomínio é super tranquilo e não ouvimos barulhos externos. O caseiro e a responsável pela limpeza foram muito proativos, deram dicas da casa e dos arredores. No geral, a casa fez da experiência algo muito agradável.":
          "Mi experiencia con la familia fue excelente; recomiendo el lugar y volveré algún día. La casa está en un punto estratégico para explorar la región: en unas 2 horas en coche llegas a las mejores playas al norte de Maceió. Tiene una piscina infantil muy grande, los animales y el parque infantil, así que está muy pensada para ir en familia. El condominio es súper tranquilo y no oímos ruidos externos. El casero y la responsable de la limpieza fueron muy proactivos y nos dieron consejos sobre la casa y los alrededores. En general, la casa hizo de la experiencia algo muy agradable.",
        Churrasqueira: "Parrilla",
        "Churrasqueira e fogo de chão": "Parrilla y fogón",
        "Casa de praia com o encanto, o espaço e a liberdade de uma chácara — Condomínio Bosque Rio Mar, Barra de Santo Antônio, Alagoas.":
          "Casa de playa con el encanto, el espacio y la libertad de una quinta — Condomínio Bosque Rio Mar, Barra de Santo Antônio, Alagoas.",
        Coelhos: "Conejos",
        "Coelhos e pássaros": "Conejos y pájaros",
        "Como faço a reserva?": "¿Cómo hago la reserva?",
        "Como é a piscina?": "¿Cómo es la piscina?",
        "Conforto, tranquilidade e espaço de sobra para curtir com a família":
          "Confort, tranquilidad y espacio de sobra para disfrutar en familia",
        "Conheça cada canto da casa.": "Conoce cada rincón de la casa.",
        Contato: "Contacto",
        Cozinha: "Cocina",
        "Cozinha e fogo": "Cocina y fuego",
        "Cozinha equipada": "Cocina equipada",
        Crianças: "Niños",
        "Criação de animais": "Cría de animales",
        "Criação de coelhos e pássaros, a parte favorita das crianças":
          "Cría de conejos y pájaros, lo favorito de los niños",
        Depoimentos: "Opiniones",
        Dezembro: "Diciembre",
        Dúvidas: "Preguntas",
        "Dúvidas comuns.": "Dudas comunes.",
        Entrada: "Entrada",
        "Escolha as datas no calendário e envie o pedido pelo WhatsApp. Confirmamos disponibilidade e valores por lá.":
          "Elige las fechas en el calendario y envía la solicitud por WhatsApp. Allí confirmamos disponibilidad y precios.",
        Esportes: "Deportes",
        "Esportes e parquinhos": "Deportes y juegos infantiles",
        "Falar no WhatsApp": "Hablar por WhatsApp",
        "Falésias coloridas e praia extensa, quase deserta.":
          "Acantilados de colores y una playa extensa, casi desierta.",
        Fechar: "Cerrar",
        "Fechar galeria": "Cerrar galería",
        "Feita para desacelerar.": "Hecha para desacelerar.",
        Fevereiro: "Febrero",
        "Fogo de chão": "Fogón",
        "Foto anterior": "Foto anterior",
        Fotos: "Fotos",
        "Fotos da Villa Bosque": "Fotos de Villa Bosque",
        "Fotos da casa, dos coelhos e dos fins de tarde no litoral norte de Alagoas.":
          "Fotos de la casa, de los conejos y de los atardeceres en el litoral norte de Alagoas.",
        Galeria: "Galería",
        Gramado: "Césped",
        "Guia da região": "Guía de la región",
        "Histórias de quem passou por aqui": "Historias de quienes pasaron por aquí",
        "Hóspede no Airbnb": "Huésped en Airbnb",
        "O check-in é às 12:00 e o check-out às 14:00, mas esses horários podem variar conforme a época do ano e a disponibilidade.":
          "El check-in es a las 12:00 y el check-out a las 14:00, aunque estos horarios pueden variar según la época del año y la disponibilidad.",
        "Pode fazer festa com som alto?": "¿Se pueden hacer fiestas con música alta?",
        "Comemorações familiares são permitidas e o som deve ser ambiente. Evitar som alto principalmente entre 22:00 e 8:00 horas.":
          "Se permiten celebraciones familiares con música ambiental. Evitar música alta principalmente entre las 22:00 y las 8:00 horas.",
        "O que está incluído no pacote?": "¿Qué está incluido en el paquete?",
        "Taxa de limpeza, piscineiro e energia até 50kw/dia. Para estimular o consumo consciente da energia, só cobramos quando ultrapassa essa média estabelecida.":
          "Tarifa de limpieza, mantenimiento de piscina y energía hasta 50 kW/día. Para fomentar el consumo consciente de energía, solo cobramos cuando se supera este promedio establecido.",
        Janeiro: "Enero",
        Julho: "Julio",
        Junho: "Junio",
        Lazer: "Ocio",
        Limpar: "Borrar",
        Localização: "Ubicación",
        "Lugar para a família toda, conforto para cada um.": "Lugar para toda la familia, comodidad para cada uno.",
        Maio: "Mayo",
        Março: "Marzo",
        "Muito espaço para brincar": "Mucho espacio para jugar",
        "Mês anterior": "Mes anterior",
        Navegação: "Navegación",
        Noites: "Noches",
        "Nota de exemplo · avaliações no Airbnb": "Nota de ejemplo · reseñas en Airbnb",
        Novembro: "Noviembre",
        "O encontro do rio com o mar, ótimo para banho tranquilo com as crianças.":
          "El encuentro del río con el mar, ideal para un baño tranquilo con los niños.",
        "O endereço completo e as instruções de acesso ao condomínio são enviados após a confirmação da reserva.":
          "La dirección completa y las instrucciones de acceso al condominio se envían tras confirmar la reserva.",
        Ocupado: "Ocupado",
        "Onde fica a casa": "Dónde está la casa",
        Outubro: "Octubre",
        Parquinho: "Parque infantil",
        "Parquinho infantil": "Parque infantil",
        "Passe pelas categorias e clique em uma delas para ver todas as fotos, da área de lazer aos quartos.":
          "Recorre las categorías y haz clic en una para ver todas sus fotos, del área de ocio a las habitaciones.",
        "Perguntas frequentes": "Preguntas frecuentes",
        "Pets bem-vindos": "Mascotas bienvenidas",
        Piscina: "Piscina",
        "Piscina adulto e infantil privativa": "Piscina privada para adultos y niños",
        "Piscina adulto e infantil privativa, com cascata": "Piscina privada para adultos y niños, con cascada",
        "Piscina privativa com área adulto e área infantil, com cascata, aquecida naturalmente no verão.":
          "Piscina privada con área para adultos y área infantil, con cascada, climatizada naturalmente en el verano.",
        "Piscina adulto e infantil": "Piscina para adultos y niños",
        "Piscina e gramado": "Piscina y césped",
        "Piscina infantil": "Piscina infantil",
        Piscinas: "Piscinas",
        "Posso levar meu pet?": "¿Puedo llevar a mi mascota?",
        "Praia com piscinas naturais no litoral norte de Alagoas":
          "Playa con piscinas naturales en el litoral norte de Alagoas",
        "Praia de Barra de Santo Antônio": "Playa de Barra de Santo Antônio",
        "Praia de Carro Quebrado": "Playa de Carro Quebrado",
        "Próxima foto": "Foto siguiente",
        "Próximo mês": "Mes siguiente",
        Pássaros: "Pájaros",
        Quadras: "Pistas",
        "Quadras de vôlei e basquete": "Pistas de vóley y básquet",
        "Qual a distância até a praia?": "¿A qué distancia está la playa?",
        "Qual o horário de check-in e check-out?": "¿Cuál es el horario de check-in y check-out?",
        "Quantas pessoas a casa comporta?": "¿Cuántas personas caben en la casa?",
        Quarto: "Habitación",
        "Quarto 1": "Habitación 1",
        "Quarto 2": "Habitación 2",
        "Quarto 3": "Habitación 3",
        "Quarto 4": "Habitación 4",
        Quartos: "Habitaciones",
        "Quem já ficou": "Quienes ya se hospedaron",
        "Redes para descansar à sombra, com o vento do litoral":
          "Hamacas para descansar a la sombra, con la brisa del litoral",
        Redário: "Zona de hamacas",
        "Redário com redes à sombra": "Zona de hamacas a la sombra",
        "Rio, mar e piscinas naturais.": "Río, mar y piscinas naturales.",
        Rodapé: "Pie de página",
        "Salão de jogos": "Sala de juegos",
        "Salão de jogos com sinuca e totó": "Sala de juegos con billar y futbolín",
        Saída: "Salida",
        "Seguir no Instagram": "Seguir en Instagram",
        Setembro: "Septiembre",
        "Sim, pets são bem-vindos.": "Sí, las mascotas son bienvenidas.",
        Sinuca: "Billar",
        "Slackline e parquinho infantil": "Slackline y parque infantil",
        "Sua casa para reunir todo mundo": "Tu casa para reunir a todos",
        "Sua estadia": "Tu estadía",
        "Nossa casa de praia reúne o encanto, a amplitude e a liberdade de uma verdadeira chácara. A 400 m da praia e bem próxima do Rio Santo Antônio, são 3 mil m² de área verde, cercados pela natureza e preparados para proporcionar momentos de lazer, diversão e convivência para toda a família. Aqui, cada experiência tem um encanto especial: a conexão com a natureza, a alegria de interagir com os animais e o prazer de reunir os amigos ao redor do fogo de chão, apreciando um bom vinho e boas conversas sob o céu estrelado. Muito mais que uma hospedagem, um convite para viver momentos únicos, criar memórias e desfrutar o melhor da vida.":
          "Nuestra casa de playa reúne el encanto, la amplitud y la libertad de una verdadera quinta. A 400 m de la playa y muy cerca del Río Santo Antônio, son 3.000 m² de área verde, rodeados de naturaleza y preparados para ofrecer momentos de ocio, diversión y convivencia para toda la familia. Aquí, cada experiencia tiene un encanto especial: la conexión con la naturaleza, la alegría de interactuar con los animales y el placer de reunir a los amigos alrededor del fogón, disfrutando de un buen vino y buenas conversaciones bajo el cielo estrellado. Mucho más que un hospedaje, una invitación a vivir momentos únicos, crear recuerdos y disfrutar lo mejor de la vida.",
        "Também estamos no": "También estamos en",
        "Texto de exemplo: as crianças passaram o dia entre a piscina e os coelhos.":
          "Texto de ejemplo: los niños pasaron el día entre la piscina y los conejos.",
        "Texto de exemplo: casa ampla, ventilada, cabe a família toda.":
          "Texto de ejemplo: casa amplia, ventilada, cabe toda la familia.",
        "Texto de exemplo: fogo de chão à noite e praia de manhã.":
          "Texto de ejemplo: fogón por la noche y playa por la mañana.",
        "Todas as fotos": "Todas las fotos",
        Totó: "Futbolín",
        "Piscina com cascata": "Piscina con cascada",
        "Uma casa ampla e ventilada, pensada para grupos grandes sem perder o aconchego. Veja o que ela oferece.":
          "Una quinta amplia y ventilada, pensada para grupos grandes sin perder la calidez. Mira lo que ofrece.",
        "Veja as datas livres": "Mira las fechas libres",
        "Veja as datas livres e fale com a gente pelo WhatsApp.":
          "Mira las fechas libres y habla con nosotros por WhatsApp.",
        "Ver datas": "Ver fechas",
        "Ver datas livres": "Ver fechas libres",
        "Ver no mapa": "Ver en el mapa",
        "Ver todas as fotos": "Ver todas las fotos",
        "VER TODAS AS FOTOS": "VER TODAS LAS FOTOS",
        "Ver mais": "Ver más",
        "Ver menos": "Ver menos",
        "Villa Bosque, voltar ao topo": "Villa Bosque, volver arriba",
        banheiros: "baños",
        "campo e quadras": "cancha y pistas",
        "churrasqueira / fogo de chão": "parrilla / fogón",
        "criação de coelhos": "cría de conejos",
        "da praia": "de la playa",
        "de área": "de terreno",
        "hóspedes, até 20 com crianças": "huéspedes, hasta 20 con niños",
        hóspedes: "huéspedes",
        "piscina adulto e infantil": "piscina adultos y niños",
        "quartos com ar-condicionado": "habitaciones con aire acondicionado",
        camas: "camas",
        quartos: "habitaciones",
        "sinuca e totó": "billar y futbolín",
        "com crianças pequenas": "con niños pequeños",
        noites: "noches",
        "Área de lazer": "Área de ocio",
        "Casa Principal, Anexo, área de lazer, esportes e criação de animais":
          "Casa Principal, Anexo, área de ocio, deportes y cría de animales",
        "Área gourmet": "Área gourmet",
        "Esportes e parquinho": "Deportes y parque infantil",
        Idioma: "Idioma",
        "Abrir WhatsApp": "Abrir WhatsApp",
        "Falar no WhatsApp com a Villa Bosque": "Hablar con Villa Bosque por WhatsApp",
        "NOME DO HÓSPEDE · CIDADE": "NOMBRE DEL HUÉSPED · CIUDAD",
        Hóspede: "Huésped",
        Slackline: "Slackline",
        Natureza: "Naturaleza",
        "Escolha a data de entrada": "Elige la fecha de entrada",
        "Escolha a data de saída": "Elige la fecha de salida",
        "Enviar datas no WhatsApp": "Enviar fechas por WhatsApp",
      },
    };
    this.state.aboutP = 0;
    this.state.gust = 0;
    this.aboutIn = false;
    this.state.lazerIn = false;
    this.state.reviewOpen = -1;
    this.state.rbRun = 0;
    this.rbIn = false;
    this.state.ctaRun = 0;
    this.ctaIn = false;
    this.galSpec = [
      {
        x: 5,
        st: 102,
        w: 21,
        r: 4 / 3,
        src: "/assets/galv-parquinho.webp",
        pos: "center 60%",
        alt: "Parquinho e rede no jardim",
      },
      {
        x: 70,
        st: 124,
        w: 19,
        r: 4 / 3,
        src: "/assets/galv-piscina.webp",
        pos: "center",
        alt: "Piscina vista do espaço gourmet",
      },
      {
        x: 24,
        st: 158,
        w: 18,
        r: 4 / 3,
        src: "/assets/galv-quiosque.webp",
        pos: "center 65%",
        alt: "Varanda e quiosque ao entardecer",
      },
      {
        x: 58,
        st: 184,
        w: 22,
        r: 4 / 3,
        src: "/assets/galv-mangueira.webp",
        pos: "center 70%",
        alt: "Balanço e escorregador sob a mangueira",
      },
      {
        x: 8,
        st: 218,
        w: 19,
        r: 4 / 3,
        src: "/assets/galv-quarto.webp",
        pos: "center",
        alt: "Quarto com duas camas de casal",
      },
      {
        x: 74,
        st: 244,
        w: 20,
        r: 4 / 3,
        src: "/assets/lazer-n04.webp",
        pos: "center 60%",
        alt: "Fogo de chão",
      },
      {
        x: 30,
        st: 278,
        w: 22,
        r: 4 / 3,
        src: "/assets/galv-redenet.webp",
        pos: "center 55%",
        alt: "Rede de descanso ao lado da piscina",
      },
      {
        x: 64,
        st: 308,
        w: 19,
        r: 4 / 3,
        src: "/assets/galv-jogos.webp",
        pos: "center",
        alt: "Salão de jogos",
      },
    ];
    this.galMob = [
      { xPct: 5, wPct: 44, st: 102 },
      { xPct: 54, wPct: 40, st: 124 },
      { xPct: 12, wPct: 46, st: 158 },
      { xPct: 50, wPct: 44, st: 184 },
      { xPct: 4, wPct: 41, st: 218 },
      { xPct: 53, wPct: 42, st: 244 },
      { xPct: 16, wPct: 45, st: 278 },
      { xPct: 52, wPct: 42, st: 306 },
    ];
    this.galLayout = (g, i, mobile) => (mobile ? this.galMob[i] : { xPct: g.x, wPct: g.w, st: g.st });
    this.state.galP = 0;
    const ph = (l) => ({ src: null, label: l });
    const im = (f, l, pos, tag) => ({
      src: "/assets/" + f,
      label: l || "",
      pos: pos || "center",
      tag: tag === "int" ? "Área interna" : tag === "ext" ? "Área externa" : "",
    });
    this.cats = [
      {
        name: "Anexo",
        cover: "anexo-novo-05.jpg",
        desc: "Área gourmet, churrasqueira e sala integrada.",
        items: [
          "Churrasqueira e bancada com banquetas",
          "Cozinha completa com pia dupla e geladeiras",
          "Mesa ampla para refeições e mesa de jogos",
          "Sala de estar com TV e bebedouro",
          "2 suítes",
        ],
        photos: [
          im("anexo-novo-05.jpg", "Área gourmet completa com churrasqueira, bancada, mesa ampla e estar"),
          im("anexo-novo-01.jpg", "Fachada do Anexo de frente para a piscina e quiosques"),
          im("anexo-novo-02.jpg", "Churrasqueira e bancada com banquetas voltadas para a piscina"),
          im("anexo-novo-03.jpg", "Sala de estar integrada com TV, sofá, poltronas e bebedouro"),
          im("anexo-novo-06.jpg", "Estar aconchegante com TV, sofá, poltronas e aparador"),
          im("anexo-novo-07.jpg", "Vista panorâmica da cozinha gourmet, bancada e sala voltadas para a piscina"),
          im("anexo-novo-08.jpg", "Mesa de jogos, mesa de refeições, estar e vista para a piscina"),
        ],
      },
      {
        name: "Casa Principal",
        cover: "casa-principal-01.jpg",
        coverPos: "center 35%",
        desc: "Varanda, sala com TV, cozinha e 2 suítes.",
        items: ["Varanda com rede", "Sala de estar com TV", "Cozinha completa", "2 suítes"],
        photos: [
          im("casa-principal-03.jpg", "Fachada da Casa Principal com varanda e rede no jardim"),
          im("casa-principal-01.jpg", "Alameda de entrada arborizada com vista para a Casa Principal"),
          im("casa-principal-04.jpg", "Vista lateral da Casa Principal ao lado da piscina com cascata"),
          im("casa-principal-02.jpg", "Casa Principal iluminada à noite com varanda e jardim"),
          im("casa-principal-05.jpg", "Sala de estar com TV integrada à cozinha"),
          im("casa-principal-06.jpg", "Sala aconchegante e cozinha completa com área de serviço"),
        ],
      },
      {
        name: "Área de Lazer",
        cover: "lazer-novo-01.jpg",
        desc: "Piscinas, jogos, parquinho e campinho.",
        items: [
          "Piscina adulto e infantil com cascata",
          "Redário e quiosques",
          "Salão de jogos (sinuca e totó)",
          "Campinho de futebol, parquinho e slackline",
        ],
        photos: [
          im("lazer-capa.jpg", "Piscina adulto e infantil com cascata vista de cima"),
          im("lazer-novo-01.jpg", "Piscina adulto e infantil com vista para a casa e o jardim"),
          im("lazer-novo-07.jpg", "Quiosques com mesas ao redor da piscina e gramado"),
          im("lazer-novo-08.jpg", "Jardim arborizado com mesa rústica e vista para a piscina"),
          im("lazer-novo-10.jpg", "Rede de descanso no gramado com piscina e cascata ao fundo"),
          im("lazer-novo-04.jpg", "Piscina com cascata, redário e jardim iluminados à noite"),
          im("lazer-novo-05.jpg", "Redário à sombra das árvores no jardim"),
          im("lazer-novo-09.jpg", "Salão de jogos coberto com mesa de sinuca e totó"),
          im("lazer-novo-02.jpg", "Parquinho infantil e cantinho de descanso à sombra das árvores"),
          im("lazer-novo-03.jpg", "Parquinho com escorregador, balanços e gangorra"),
          im("lazer-novo-06.jpg", "Campinho de futebol gramado e telado com iluminação noturna"),
          im("lazer-novo-11.jpg", "Campinho de futebol gramado para diversão em família"),
          im("lazer-novo-12.jpg", "Slackline no gramado entre os coqueiros"),
          im("lazer-novo-13.jpg", "Diversão no slackline para crianças e adultos"),
          {
            src: "",
            video: "/assets/lazer-vid-01.mp4",
            label: "Vídeo: área de lazer da Villa Bosque",
            pos: "center",
            tag: "",
          },
          {
            src: "",
            video: "/assets/lazer-vid-02.mp4",
            label: "Vídeo: momentos de lazer no jardim e área externa",
            pos: "center",
            tag: "",
          },
        ],
      },
      {
        name: "Quartos",
        cover: "suite-1-anexo.jpg",
        desc: "4 suítes climatizadas com TV.",
        items: ["4 suítes com ar-condicionado", "TV em todos os quartos", "16 adultos, até 20 com crianças"],
        subgroups: [
          {
            name: "Suíte 1 Anexo",
            items: ["Cama queen", "Cama de solteiro", "TV", "Ar-condicionado"],
            photos: [im("suite-1-anexo.jpg", "")],
          },
          {
            name: "Suíte 2 Anexo",
            items: ["2 camas queen", "TV", "Ar-condicionado"],
            photos: [
              im("suite-2-anexo-1.jpg", ""),
              im("suite-2-anexo-2.jpg", ""),
            ],
          },
          {
            name: "Suíte 3 Casa Principal",
            items: ["Cama queen", "2 camas de solteiro", "TV", "Ar-condicionado"],
            photos: [im("suite-3-principal.jpg", "")],
          },
          {
            name: "Suíte 4 Casa Principal",
            items: ["2 camas queen", "1 cama de solteiro", "TV", "Ar-condicionado"],
            photos: [im("suite-4-principal.jpg", "")],
          },
        ],
        photos: [
          im("suite-1-anexo.jpg", "Suíte 1 Anexo — cama queen, cama de solteiro, TV e ar-condicionado"),
          im("suite-2-anexo-1.jpg", "Suíte 2 Anexo — 2 camas queen, TV e ar-condicionado"),
          im("suite-2-anexo-2.jpg", "Suíte 2 Anexo — vista das 2 camas queen e TV"),
          im("suite-3-principal.jpg", "Suíte 3 Casa Principal — cama queen, 2 camas de solteiro, TV e ar-condicionado"),
          im("suite-4-principal.jpg", "Suíte 4 Casa Principal — 2 camas queen, 1 cama de solteiro, TV e ar-condicionado"),
        ],
      },
      {
        name: "Banheiros",
        cover: "banheiro-suite-2.jpg",
        desc: "4 banheiros com box de vidro.",
        items: ["4 banheiros", "Box de vidro e chuveiro elétrico", "Bancadas em granito"],
        subgroups: [
          {
            name: "Banheiro Suíte 1 Anexo",
            items: ["Box de vidro", "Chuveiro elétrico", "Bancada em granito"],
            photos: [im("banheiro-suite-1.jpg", "")],
          },
          {
            name: "Banheiro Suíte 2 Anexo",
            items: ["Box de vidro", "Chuveiro elétrico", "Barras de apoio", "Bancada em granito"],
            photos: [im("banheiro-suite-2.jpg", "")],
          },
          {
            name: "Banheiro Suíte 3 Casa Principal",
            items: ["Box de vidro", "Chuveiro elétrico", "Bancada em granito"],
            photos: [im("banheiro-suite-3.jpg", "")],
          },
          {
            name: "Banheiro Suíte 4 Casa Principal",
            items: ["Box de vidro", "Chuveiro elétrico", "Cuba de apoio", "Bancada em granito"],
            photos: [im("banheiro-suite-4.jpg", "")],
          },
        ],
        photos: [
          im("banheiro-suite-1.jpg", "Banheiro Suíte 1 Anexo"),
          im("banheiro-suite-2.jpg", "Banheiro Suíte 2 Anexo"),
          im("banheiro-suite-3.jpg", "Banheiro Suíte 3 Casa Principal"),
          im("banheiro-suite-4.jpg", "Banheiro Suíte 4 Casa Principal"),
        ],
      },
      {
        name: "Experiências",
        cover: "exp-novo-02.jpg",
        coverPos: "42% 28%",
        desc: "Fogo de chão, animais, natureza e paz.",
        items: [
          "Fogo de chão para noites inesquecíveis",
          "Interação com coelhos e calopsitas",
          "Espaço para meditação e oração em meio ao jardim",
        ],
        photos: [
          im("exp-novo-06.jpg", "Noite ao redor do fogo de chão assando marshmallow em família"),
          im("exp-novo-01.jpg", "Fogo de chão à noite com vinho e boa companhia"),
          im("exp-novo-02.jpg", "Interação das crianças alimentando os coelhos"),
          im("exp-novo-03.jpg", "Coelhos do viveiro da Villa Bosque"),
          im("exp-novo-04.jpg", "Calopsitas no viveiro arborizado"),
          im("exp-novo-05.jpg", "Espaço para meditação e oração"),
          {
            src: "",
            video: "/assets/exp-vid-01.mp4",
            label: "Vídeo: experiências na Villa Bosque",
            pos: "center",
            tag: "",
          },
        ],
      },
      {
        name: "Praia e Rio",
        cover: "praia-rio-01.jpg",
        desc: "Acesso exclusivo à praia e banho de rio.",
        items: [
          "Acesso à praia a 400 m da casa",
          "Praia preservada e tranquila",
          "Banho de rio no Rio Santo Antônio",
        ],
        photos: [
          im("praia-rio-01.jpg", "Rio Santo Antônio com águas calmas e faixa de areia"),
          im("praia-rio-02.jpg", "Praia preservada com ampla faixa de areia e mar tranquilo"),
          im("praia-rio-03.jpg", "Frescobol e lazer à beira-mar na Barra de Santo Antônio"),
          im("praia-rio-04.jpg", "Acesso à praia"),
        ],
      },
    ];
    this.state.catActive = 0;
    this.state.catOpen = false;
    this.state.catZoom = false;
    this.state.catZoom2x = false;
    this.state.catIdx = 0;
    this.state.photoIdx = 0;
    this.onKey = (e) => {
      if (e.key === "Escape") {
        if (this.state.toursOpen) {
          this.setState({ toursOpen: false });
          this.unlockScroll();
          return;
        }
        if (this.state.guideOpen) {
          this.setState({ guideOpen: false });
          this.unlockScroll();
          return;
        }
      }
      if (!this.state.catOpen) return;
      if (e.key === "Escape") {
        if (this.state.catZoom) this.setState({ catZoom: false, catZoom2x: false });
        else this.closeCat();
      } else if (e.key === "ArrowRight") this.stepPhoto(1);
      else if (e.key === "ArrowLeft") this.stepPhoto(-1);
    };
    this.aboutP = 0;
    this.aboutTitleShown = false;
    this.galP = 0;
    this._scDom = null;
    this.getScrollDom = () => {
      if (this._scDom && this._scDom.sobre && this._scDom.sobre.isConnected) return this._scDom;
      const sobre = document.getElementById("sobre");
      const gal = document.getElementById("galeria");
      this._scDom = {
        topo: document.getElementById("topo"),
        sobre,
        lazer: document.getElementById("lazer"),
        accStage: document.querySelector(".vb-acc-stage"),
        gal,
        eyebrow: sobre ? sobre.querySelector("[data-about-eyebrow]") : null,
        words: sobre ? [...sobre.querySelectorAll("[data-about-word]")] : [],
        bodyWords: sobre ? [...sobre.querySelectorAll("[data-about-body]")] : [],
        galLogo: gal ? gal.querySelector("[data-gal-logo]") : null,
        galImgs: gal ? [...gal.querySelectorAll("[data-gal-img]")] : [],
        galBg: gal ? gal.querySelector("[data-gal-bg]") : null,
        galDim: gal ? gal.querySelector("[data-gal-dim]") : null,
        galEnd: gal ? gal.querySelector(".vb-gal-end") : null,
        galTitle: gal ? gal.querySelector("[data-gal-title]") : null,
        galMeta: gal ? gal.querySelector(".vb-gal-meta") : null,
      };
      return this._scDom;
    };
    this.applyAboutP = (p) => {
      const dom = this.getScrollDom();
      const shown = !!this.aboutTitleShown;
      if (dom.eyebrow) dom.eyebrow.style.opacity = shown ? "1" : "0.25";
      const wn = dom.words.length;
      for (let i = 0; i < wn; i++) {
        const rgb = i >= wn - 3 ? "192,100,63" : "43,29,23";
        const st = dom.words[i].style;
        st.color = shown ? `rgba(${rgb},1)` : `rgba(${rgb},0.1)`;
        st.transform = shown ? "translate3d(0,0,0) rotate(0deg)" : "translate3d(0,105%,0) rotate(4deg)";
      }
      const bn = dom.bodyWords.length,
        soft = 5,
        q = (p - 0.08) / 0.84;
      for (let i = 0; i < bn; i++) {
        const k = Math.min(1, Math.max(0, (q * (bn + soft) - i) / soft));
        dom.bodyWords[i].style.color = `rgba(74,58,50,${(0.14 + 0.86 * k).toFixed(3)})`;
      }
    };
    this.applyGalP = (gp) => {
      const dom = this.getScrollDom();
      const vw = window.innerWidth || 1280,
        vh = window.innerHeight || 800,
        ar = vw / vh,
        mobile = vw < 768;
      const q = Math.min(1, gp / 0.775);
      if (dom.galLogo) dom.galLogo.style.opacity = Math.min(1, Math.max(0, 1 - (gp - 0.3) / 0.25)).toFixed(3);
      const modeChanged = this._lastGalMobile !== mobile;
      this._lastGalMobile = mobile;
      for (let i = 0; i < this.galSpec.length; i++) {
        const el = dom.galImgs[i];
        if (!el) continue;
        const g = this.galSpec[i];
        const { xPct, wPct, st } = this.galLayout(g, i, mobile);
        if (modeChanged) {
          el.style.left = xPct + "%";
          el.style.width = wPct + "vw";
        }
        const top = st - q * 465;
        const cy = top + (wPct * g.r * ar) / 2;
        const o = Math.min(1, Math.max(0.35, 1 - ((cy - 55) / 55) * 0.65));
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translate3d(0,${top.toFixed(2)}vh,0)`;
      }
      const cl = (v) => Math.min(1, Math.max(0, v));
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const ty = Math.max(0, 325 - (gp / 0.775) * 465);
      const e = ease(cl((gp - 0.625) / 0.275));
      const sc = 0.34 + 0.66 * e;
      const on = e >= 0.995;
      if (dom.galBg) dom.galBg.style.transform = `translate3d(0,${ty.toFixed(2)}vh,0) scale(${sc.toFixed(4)})`;
      if (dom.galDim) dom.galDim.style.opacity = e.toFixed(3);
      if (dom.galEnd) {
        dom.galEnd.style.opacity = on ? "1" : "0";
        dom.galEnd.style.pointerEvents = on ? "auto" : "none";
      }
      if (dom.galTitle) dom.galTitle.style.transform = on ? "translateX(0)" : "translateX(-60vw)";
      if (dom.galMeta) dom.galMeta.style.transform = on ? "scaleX(1)" : "scaleX(0)";
    };
    this.onScroll = () => {
      const dom = this.getScrollDom();
      const lim = (dom.topo ? dom.topo.offsetHeight : 600) - 80;
      const s = window.scrollY > lim;
      const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let p = 1;
      let titleChanged = false;
      if (dom.sobre && !reduce) {
        const r = dom.sobre.getBoundingClientRect(),
          vh = window.innerHeight;
        const shouldShow = this.aboutTitleShown ? r.top < vh * 0.85 : r.top < vh * 0.55;
        if (shouldShow !== this.aboutTitleShown) {
          this.aboutTitleShown = shouldShow;
          titleChanged = true;
        }
        p = Math.min(1, Math.max(0, (vh * 0.5 - r.top) / Math.max(1, r.height - vh * 0.5)));
      } else if (reduce && !this.aboutTitleShown) {
        this.aboutTitleShown = true;
        titleChanged = true;
      }
      if (titleChanged || Math.abs(p - this.aboutP) > 0.002 || this.aboutP === 0) {
        this.aboutP = p;
        this.applyAboutP(p);
      }
      if (dom.gal) {
        const rg = dom.gal.getBoundingClientRect(),
          vhg = window.innerHeight;
        const gp = Math.min(1, Math.max(0, -rg.top / Math.max(1, rg.height - vhg)));
        if (Math.abs(gp - this.galP) > 0.0015 || this.galP === 0) {
          this.galP = gp;
          this.applyGalP(gp);
        }
      }
      const upd = {};
      if (s !== this.state.scrolled) upd.scrolled = s;
      if (dom.lazer && !this.state.lazerIn && dom.lazer.getBoundingClientRect().top < window.innerHeight * 0.75)
        upd.lazerIn = true;
      if (Object.keys(upd).length) this.setState(upd);
    };
  }
  tr(t) {
    const d = this.I18N[this.state.lang];
    return (d && d[t]) || t;
  }
  applyLang(root, attrOnly) {
    const lang = this.state.lang,
      d = this.I18N[lang];
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang === "EN" ? "en" : lang === "ES" ? "es" : "pt-BR";
    const tm = this.i18nText || (this.i18nText = new WeakMap()),
      am = this.i18nAttr || (this.i18nAttr = new WeakMap());
    const skip = (el) => el && el.closest && el.closest('[translate="no"],script,style');
    const doText = (n) => {
      if (skip(n.parentElement)) return;
      let r = tm.get(n);
      if (!r || n.data !== r.out) {
        r = { pt: n.data };
      }
      const key = r.pt.trim();
      let out = r.pt;
      if (d && key && d[key]) out = r.pt.replace(key, d[key]);
      r.out = out;
      tm.set(n, r);
      if (n.data !== out) n.data = out;
    };
    const doEl = (el) => {
      if (skip(el)) return;
      ["aria-label", "title", "alt", "placeholder"].forEach((a) => {
        if (!el.hasAttribute(a)) return;
        const v = el.getAttribute(a);
        let m = am.get(el);
        if (!m) {
          m = {};
          am.set(el, m);
        }
        let r = m[a];
        if (!r || v !== r.out) r = { pt: v };
        const key = r.pt.trim();
        const out = d && d[key] ? d[key] : r.pt;
        r.out = out;
        m[a] = r;
        if (v !== out) el.setAttribute(a, out);
      });
    };
    const walk = (node) => {
      if (!node) return;
      if (node.nodeType === 3) return doText(node);
      if (node.nodeType !== 1) return;
      doEl(node);
      const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let c;
      while ((c = w.nextNode())) {
        if (c.nodeType === 3) doText(c);
        else doEl(c);
      }
    };
    if (attrOnly) {
      if (root && root.nodeType === 1) doEl(root);
      return;
    }
    walk(root || document.body);
  }
  setupI18n() {
    if (typeof MutationObserver === "undefined" || this.i18nObs) return;
    this.i18nObs = new MutationObserver((muts) => {
      if (this.i18nBusy || this.state.lang === "PT") return;
      this.i18nBusy = true;
      try {
        const lang = this.state.lang;
        const seen = new Set();
        for (const m of muts) {
          if (m.type === "characterData") {
            if (!seen.has(m.target)) {
              seen.add(m.target);
              this.applyLang(m.target);
            }
          } else if (m.type === "attributes") {
            if (!seen.has(m.target)) {
              seen.add(m.target);
              this.applyLang(m.target, true);
            }
          } else
            m.addedNodes.forEach((n) => {
              if (!seen.has(n)) {
                seen.add(n);
                this.applyLang(n);
              }
            });
        }
      } finally {
        this.i18nBusy = false;
      }
    });
    this.i18nObs.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["aria-label", "title", "alt", "placeholder"],
    });
  }
  async playKids(sec) {
    const run = (this.krRun = (this.krRun || 0) + 1);
    const g = sec.querySelector(".kr-ground"),
      pos = sec.querySelector(".kr-pos"),
      dir = sec.querySelector(".kr-dir"),
      hop = sec.querySelector(".kr-hop"),
      hole = sec.querySelector(".kr-hole");
    const ear = sec.querySelector(".kr-ear"),
      earB = sec.querySelector(".kr-earB"),
      head = sec.querySelector(".kr-head");
    clearTimeout(this.kdT);
    sec.classList.remove("kd-done", "kd-go");
    void sec.offsetWidth;
    sec.classList.add("kd-play");
    if (!g || !pos || !pos.animate) {
      sec.classList.add("kd-go");
      this.kdT = setTimeout(() => {
        sec.classList.add("kd-done");
        sec.classList.remove("kd-play", "kd-go");
      }, 1500);
      return;
    }
    const W = () => g.clientWidth,
      H = () => g.clientHeight,
      PW = () => pos.offsetWidth,
      PH = () => pos.offsetHeight;
    const live = () => run === this.krRun;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    let x = 0,
      y = 0,
      face = 1;
    const at = (fx) => fx * W() - PW() / 2;
    const T = (xx, yy) => `translate(${xx.toFixed(1)}px,${yy.toFixed(1)}px)`;
    const set = () => {
      pos.style.transform = T(x, y);
      dir.style.transform = `scaleX(${face})`;
    };
    const move = async (nx, ny, ms, ease) => {
      const a = pos.animate([{ transform: T(x, y) }, { transform: T(nx, ny) }], {
        duration: ms,
        easing: ease || "linear",
        fill: "forwards",
      });
      x = nx;
      y = ny;
      await a.finished;
      set();
      a.cancel();
    };
    const jump = async (nx, h, ms) => {
      const hp = hop.animate(
        [
          { transform: "translateY(0) scale(1)" },
          { offset: 0.14, transform: "translateY(0) scale(1.07,.9)" },
          { offset: 0.5, transform: `translateY(${-h}px) rotate(-12deg) scale(.95,1.06)` },
          { offset: 0.86, transform: "translateY(0) rotate(5deg) scale(1.06,.93)" },
          { transform: "translateY(0) scale(1)" },
        ],
        { duration: ms, easing: "ease-in-out" },
      );
      await Promise.all([move(nx, y, ms, "cubic-bezier(.35,.1,.45,.95)"), hp.finished]);
    };
    const turn = async (f) => {
      if (f === face) return;
      const a = dir.animate(
        [{ transform: `scaleX(${face})` }, { transform: `scaleX(${f * 0.2})` }, { transform: `scaleX(${f})` }],
        { duration: 220, easing: "ease-in-out" },
      );
      face = f;
      await a.finished;
      set();
    };
    const twitch = () => {
      ear.animate(
        [
          { transform: "rotate(0)" },
          { transform: "rotate(-14deg)" },
          { transform: "rotate(4deg)" },
          { transform: "rotate(-10deg)" },
          { transform: "rotate(0)" },
        ],
        { duration: 700, easing: "ease-in-out" },
      );
      earB.animate(
        [
          { transform: "rotate(0)" },
          { transform: "rotate(10deg)" },
          { transform: "rotate(-6deg)" },
          { transform: "rotate(0)" },
        ],
        { duration: 700, delay: 120, easing: "ease-in-out" },
      );
    };
    // 1. chega pelo alto
    x = at(0.16);
    y = -H() - PH();
    face = 1;
    set();
    await wait(250);
    if (!live()) return;
    const land = hop.animate(
      [{ transform: "scale(1)" }, { offset: 0.85, transform: "scale(.96,1.05)" }, { transform: "scale(1.1,.86)" }],
      { duration: 650, easing: "ease-in" },
    );
    await move(x, 0, 650, "cubic-bezier(.5,0,.9,.6)");
    await hop.animate([{ transform: "scale(1.1,.86)" }, { transform: "scale(.97,1.04)" }, { transform: "scale(1)" }], {
      duration: 260,
      easing: "ease-out",
    }).finished;
    land.cancel();
    if (!live()) return;
    // 2. pulinhos de um lado para o outro
    for (const fx of [0.28, 0.4, 0.52, 0.64]) {
      await jump(at(fx), PH() * 0.32, 430);
      if (!live()) return;
      await wait(70);
    }
    await turn(-1);
    for (const fx of [0.56, 0.48]) {
      await jump(at(fx), PH() * 0.3, 420);
      if (!live()) return;
      await wait(70);
    }
    // 3. curioso no centro
    await wait(200);
    twitch();
    await wait(700);
    if (!live()) return;
    head.animate([{ transform: "rotate(0)" }, { transform: "rotate(-8deg)" }, { transform: "rotate(0)" }], {
      duration: 500,
      easing: "ease-in-out",
    });
    await turn(1);
    await wait(550);
    twitch();
    await turn(-1);
    await wait(550);
    await turn(1);
    await wait(300);
    if (!live()) return;
    // 4. o buraco aparece e ele se aproxima
    const hx = 0.72 * W();
    hole.style.left = (hx / W()) * 100 + "%";
    hole.animate(
      [
        { transform: "translate(-50%,-50%) scale(0)" },
        { offset: 0.7, transform: "translate(-50%,-50%) scale(1.08,1)" },
        { transform: "translate(-50%,-50%) scale(1)" },
      ],
      { duration: 450, easing: "ease-out", fill: "forwards" },
    );
    head.animate([{ transform: "rotate(0)" }, { transform: "rotate(10deg)" }, { transform: "rotate(0)" }], {
      duration: 600,
      easing: "ease-in-out",
    });
    await wait(650);
    twitch();
    await wait(300);
    await jump(at(0.6), PH() * 0.26, 420);
    if (!live()) return;
    await wait(120);
    // 5. ultimo pulinho e mergulho
    const dive = hop.animate(
      [
        { transform: "translateY(0) scale(1)" },
        { offset: 0.18, transform: "translateY(0) scale(1.08,.88)" },
        { offset: 0.55, transform: `translateY(${-PH() * 0.45}px) rotate(-6deg) scale(.95,1.05)` },
        { transform: "translateY(0) rotate(30deg) scale(.96,1.04)" },
      ],
      { duration: 520, easing: "ease-in-out", fill: "forwards" },
    );
    await move(hx - PW() / 2, 0, 520, "cubic-bezier(.3,.1,.5,1)");
    await dive.finished;
    await move(x, PH() * 1.15, 320, "cubic-bezier(.5,0,1,1)");
    dive.cancel();
    hop.style.transform = "";
    if (!live()) return;
    // 6. o buraco fica e depois some
    await wait(700);
    await hole.animate(
      [{ transform: "translate(-50%,-50%) scale(1)" }, { transform: "translate(-50%,-50%) scale(0)" }],
      { duration: 380, easing: "ease-in", fill: "forwards" },
    ).finished;
    if (!live()) return;
    sec.classList.add("kd-go");
    this.kdT = setTimeout(() => {
      if (!live()) return;
      sec.classList.add("kd-done");
      sec.classList.remove("kd-play", "kd-go");
    }, 1500);
  }
  setupGuide() {
    if (typeof window === "undefined" || this.cgOn) return;
    const root = document.querySelector(".cg");
    if (!root) return;
    this.cgOn = true;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pos = root.querySelector(".cg-pos"),
      dir = root.querySelector(".cg-dir"),
      hop = root.querySelector(".cg-hop"),
      hole = root.querySelector(".cg-hole");
    const ids = [
      "topo",
      "sobre",
      "quartos",
      "lazer",
      "criancas",
      "galeria",
      "reserva",
      "depoimentos",
      "regiao",
      "localizacao",
      "faq",
      "instagram",
      "chamada",
    ];
    let out = false,
      emerging = false,
      raf = 0,
      up = false,
      lastSY = window.scrollY;
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const op0 = pos.offsetParent || document.body;
    const stk = (el) => {
      for (let n = el && el.parentElement; n && n !== document.body; n = n.parentElement) {
        if (getComputedStyle(n).position === "sticky") return n;
      }
      return null;
    };
    const geo = () => {
      const op = op0;
      const ob = op.getBoundingClientRect();
      const W = op.clientWidth || document.documentElement.clientWidth;
      const w = pos.offsetWidth,
        h = pos.offsetHeight;
      const m = Math.max(14, W * 0.05);
      const ox = ob.left + window.scrollX,
        oy = ob.top + window.scrollY;
      const hero = document.getElementById("topo");
      const P = [];
      if (hero) {
        const r = hero.getBoundingClientRect();
        P.push({ x: m, y: r.bottom + window.scrollY });
      }
      ids.slice(1).forEach((id) => {
        const sec = document.getElementById(id);
        if (!sec) return;
        let t = sec.querySelector("h2, h1");
        if (!t) return;
        const tsv = id === "galeria" && t.children[2] && t.children[2].querySelector("svg");
        if (id === "galeria" && t.children[1]) {
          t = t.children[1];
          P.gal = P.length;
        }
        let r = t.getBoundingClientRect();
        try {
          const rg = document.createRange();
          rg.selectNodeContents(t);
          const rs = [...rg.getClientRects()].filter((q) => q.width > 4 && q.height > 4);
          if (rs.length) {
            const top = Math.min(...rs.map((q) => q.top));
            const line = rs.filter((q) => q.top < top + 8);
            r = {
              left: Math.min(...line.map((q) => q.left)),
              right: Math.max(...line.map((q) => q.right)),
              top,
              bottom: Math.max(...line.map((q) => q.bottom)),
            };
          }
        } catch (e) {}
        const fs = parseFloat(getComputedStyle(t).fontSize) || 40;
        const x = r.right + w * 0.3 - ox;
        P.push({ x: Math.max(4, Math.min(W - w - 4, x)), y: r.bottom + window.scrollY - fs * 0.2, st: stk(t) });
        if (tsv) {
          const q = tsv.getBoundingClientRect();
          const e = P[P.length - 1];
          e.x = q.left + q.width * 0.68 - ox;
          e.vy = q.bottom + window.scrollY;
        }
      });
      const ys = P.map((q) => q.y);
      return { W, w, h, ox, oy, ys, P, L: m, R: W - w - m, vh: window.innerHeight };
    };
    const sx = (k, G) => G.P[k].x;
    const put = (G, x, yFoot) => {
      pos.style.left = x.toFixed(1) + "px";
      pos.style.top = (yFoot - G.h - G.oy).toFixed(1) + "px";
    };
    const place = () => {
      raf = 0;
      if (!out) return;
      const sy = window.scrollY;
      if (sy !== lastSY) {
        up = sy < lastSY;
        lastSY = sy;
      }
      const G = geo();
      const ys = G.ys;
      if (!ys.length) return;
      const probe = window.scrollY + G.vh * 0.6;
      let k = 0;
      for (let q = 0; q < ys.length; q++) {
        if (ys[q] <= probe) k = q;
      }
      const vy = (i) => (G.P[i].vy != null ? G.P[i].vy : ys[i]);
      let x = sx(k, G),
        y = vy(k),
        lift = 0,
        rot = 0,
        scx = 1,
        scy = 1,
        face = k === 0 ? 1 : -1;
      const J = G.vh * 0.6;
      const E = Math.min(G.vh * 0.24, 220);
      const hs0 =
        k === 0
          ? Math.max(ys[1] - J, G.vh * 0.6 + E)
          : k + 1 < ys.length
            ? Math.min(ys[k + 1] - J, ys[k] + G.vh * 0.5)
            : 0;
      const gk = G.P.gal != null ? G.P.gal : -9;
      let hopping = false;
      if (k + 1 < ys.length && probe > hs0 && k !== gk) {
        hopping = true;
        const t = Math.max(0, Math.min(1, (probe - hs0) / (ys[k + 1] - hs0)));
        const x1 = sx(k + 1, G);
        const x0 = x;
        x = x0 + (x1 - x0) * t;
        y = vy(k) + (vy(k + 1) - vy(k)) * t;
        const n = Math.max(2, Math.round(Math.abs(ys[k + 1] - ys[k]) / (G.vh * 0.38)));
        const ph = t * n,
          f = ph - Math.floor(ph);
        const a = Math.sin(Math.PI * f);
        lift = a * Math.min(120, G.vh * 0.14);
        const dx = (x1 - x0) * (up ? -1 : 1);
        face = Math.abs(x1 - x0) < 4 ? face : dx > 0 ? 1 : -1;
        rot = -9 * Math.cos(Math.PI * f);
        scx = 1 - 0.06 * a;
        scy = 1 + 0.09 * a;
        if (f < 0.1 || f > 0.9) {
          const q = f < 0.1 ? 1 - f / 0.1 : (f - 0.9) / 0.1;
          scx = 1 + 0.1 * q;
          scy = 1 - 0.13 * q;
          rot = 0;
        }
      }
      let diveY = 0;
      const last = ys.length - 1;
      if (!emerging) {
        if (k === last) {
          const d0 = ys[last] - G.vh * 0.02,
            d1 = d0 + G.vh * 0.24;
          const u = Math.max(0, Math.min(1, (probe - d0) / (d1 - d0)));
          if (u > 0) {
            const hs = u > 0.82 ? Math.max(0, (1 - u) / 0.18) : 1;
            hole.style.left = (x + G.w / 2 - G.ox).toFixed(1) + "px";
            hole.style.top = (ys[last] - G.oy).toFixed(1) + "px";
            hole.style.transform = `translate(-50%,-50%) scale(${hs.toFixed(3)})`;
            pos.classList.add("clip");
            const v = Math.max(0, Math.min(1, u / 0.6));
            if (v < 0.3) {
              const a = Math.sin((Math.PI * v) / 0.3);
              lift = a * G.h * 0.35;
              scx = 1 - 0.05 * a;
              scy = 1 + 0.06 * a;
            } else {
              diveY = ((v - 0.3) / 0.7) * G.h * 1.15;
            }
          } else {
            pos.classList.remove("clip");
            hole.style.transform = "translate(-50%,-50%) scale(0)";
          }
        } else if ((k === 0 && probe <= hs0) || (k === gk + 1 && probe < ys[k] + E)) {
          const u = Math.max(0, Math.min(1, k === 0 ? window.scrollY / E : (probe - ys[k]) / E));
          const hx = (G.P[k].x + G.w / 2 - G.ox).toFixed(1) + "px",
            hy = (ys[k] - G.oy).toFixed(1) + "px";
          hole.style.left = hx;
          hole.style.top = hy;
          const hs = u <= 0 ? 0 : u < 0.15 ? u / 0.15 : u > 0.8 ? Math.max(0, (1 - u) / 0.2) : 1;
          hole.style.transform = `translate(-50%,-50%) scale(${hs.toFixed(3)})`;
          const r = Math.max(0, Math.min(1, (u - 0.1) / 0.45));
          const er = 1 - Math.pow(1 - r, 3);
          diveY = (1 - er) * G.h * 1.15;
          if (u < 0.6) pos.classList.add("clip");
          else pos.classList.remove("clip");
          if (r > 0.55 && r < 1) {
            const a = Math.sin((Math.PI * (r - 0.55)) / 0.45);
            scx = 1 - 0.05 * a;
            scy = 1 + 0.07 * a;
          }
          if (u > 0.55 && u < 0.8) {
            const a = Math.sin((Math.PI * (u - 0.55)) / 0.25);
            lift = a * G.h * 0.35;
            scx = 1 - 0.05 * a;
            scy = 1 + 0.06 * a;
          } else if (u >= 0.8 && u < 0.9) {
            const q = 1 - Math.abs(u - 0.85) / 0.05;
            scx = 1 + 0.08 * q;
            scy = 1 - 0.1 * q;
          }
        } else {
          pos.classList.remove("clip");
          let hs = 0;
          if (k === last - 1) {
            const t = (probe - hs0) / (ys[last] - hs0);
            if (t > 0.55) {
              hs = Math.min(1, (t - 0.55) / 0.4);
              const lx = G.P[last].x;
              hole.style.left = (lx + G.w / 2 - G.ox).toFixed(1) + "px";
              hole.style.top = (ys[last] - G.oy).toFixed(1) + "px";
            }
          }
          hole.style.transform = `translate(-50%,-50%) scale(${hs.toFixed(3)})`;
        }
      }
      const gimg = document.querySelector(".cg-gal");
      let inGal = false;
      if (gimg && G.P.gal != null && k === G.P.gal && !(k + 1 < ys.length && probe > ys[k + 1] - G.vh * 0.45)) {
        const st = gimg.parentElement.getBoundingClientRect();
        inGal = true;
        gimg.style.display = "block";
        gimg.style.transform = `translate(${(x + G.ox - window.scrollX - st.left).toFixed(1)}px,${(y - window.scrollY - st.top - gimg.offsetHeight).toFixed(1)}px) scaleX(-1)`;
      } else if (gimg) gimg.style.display = "none";
      pos.style.visibility = inGal || k === gk ? "hidden" : "";
      const st = G.P[k].st;
      let fx = false;
      if (st && !hopping && lift === 0 && diveY === 0) {
        const sr = st.getBoundingClientRect();
        const tp = parseFloat(getComputedStyle(st).top) || 0;
        const pr = st.parentElement.getBoundingClientRect();
        fx = Math.abs(sr.top - tp) < 1.5 && pr.bottom > sr.bottom + 1;
      }
      if (fx) {
        pos.style.position = "fixed";
        pos.style.left = (x + G.ox - window.scrollX).toFixed(1) + "px";
        pos.style.top = (y - G.h - window.scrollY).toFixed(1) + "px";
      } else {
        pos.style.position = "";
        put(G, x, y - lift);
      }
      dir.style.transform = `scaleX(${face})`;
      if (!emerging)
        hop.style.transform = `translateY(${diveY.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${scx.toFixed(3)},${scy.toFixed(3)})`;
    };
    const req = () => {
      if (!raf) raf = requestAnimationFrame(place);
    };
    const onS = () => req();
    out = true;
    pos.style.opacity = "1";
    place();
    this.cgScroll = onS;
    this.cgResize = () => {
      if (out) req();
    };
    window.addEventListener("scroll", onS, { passive: true });
    window.addEventListener("resize", this.cgResize);
  }
  setupKids() {
    if (typeof window === "undefined") return;
    const sec = document.getElementById("criancas");
    if (!sec || this.kdObs) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.kbEndSize();
    this.kbRs = () => this.kbEndSize();
    window.addEventListener("resize", this.kbRs);
    const still = reduce || !("IntersectionObserver" in window);
    if (still) sec.classList.add("kd-done");
    if (!still)
      this.kdObs = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting && !sec.classList.contains("kd-play")) {
              this.kdObs.disconnect();
              this.kbPlay();
            }
          });
        },
        { threshold: 0.3 },
      );
    if (this.kdObs) this.kdObs.observe(sec);
    const lb = document.getElementById("kd-lb"),
      track = sec.querySelector(".kd-track");
    if (lb && track && !lb.dataset.kd) {
      lb.dataset.kd = "1";
      const lbImg = lb.querySelector("img"),
        lbCap = lb.querySelector("figcaption");
      const close = () => {
        lb.classList.remove("open");
        sec.classList.remove("kd-lbopen");
      };
      track.addEventListener("click", (e) => {
        const c = e.target.closest(".kd-card");
        if (!c) return;
        const im = c.querySelector("img"),
          cap = c.querySelector("figcaption");
        lbImg.src = im.getAttribute("src");
        lbImg.alt = cap.textContent;
        lbCap.textContent = cap.textContent;
        lb.classList.add("open");
        sec.classList.add("kd-lbopen");
        lb.querySelector(".kd-lb-x").focus();
      });
      lb.addEventListener("click", (e) => {
        if (!e.target.closest(".kd-lb-card")) close();
      });
      this.kdKey = (e) => {
        if (e.key === "Escape" && lb.classList.contains("open")) close();
      };
      document.addEventListener("keydown", this.kdKey);
    }
    if (track && !track.dataset.drag) {
      track.dataset.drag = "1";
      const wrap = sec.querySelector(".kd-wrap");
      let off = 0,
        last = performance.now(),
        drag = false,
        sx = 0,
        so = 0,
        moved = 0,
        vel = 0,
        lx = 0,
        lt = 0,
        hover = false;
      let cachedSetW = track.scrollWidth / 3;
      const updateSetW = () => {
        cachedSetW = track.scrollWidth / 3;
      };
      this.kdResize = updateSetW;
      window.addEventListener("resize", updateSetW);
      let kdVisible = true;
      const wrapOff = () => {
        const w = cachedSetW;
        if (w > 0) {
          while (off <= -w) off += w;
          while (off > 0) off -= w;
        }
      };
      const tick = (t) => {
        if (!kdVisible && !drag) {
          this.kdRaf = 0;
          return;
        }
        const dt = Math.min(0.05, (t - last) / 1000);
        last = t;
        if (!drag) {
          if (!cachedSetW) cachedSetW = track.scrollWidth / 3;
          const auto =
            reduce ||
            hover ||
            sec.classList.contains("kd-lbopen") ||
            (sec.classList.contains("kd-play") && !sec.classList.contains("kd-roll"))
              ? 0
              : cachedSetW / 60;
          if (Math.abs(vel) > 5) {
            off += vel * dt;
            vel *= Math.pow(0.04, dt);
          } else vel = 0;
          off += auto * dt;
        }
        wrapOff();
        track.style.transform = "translate3d(" + off.toFixed(2) + "px,0,0)";
        this.kdRaf = requestAnimationFrame(tick);
      };
      const startKdRaf = () => {
        if (!this.kdRaf) {
          last = performance.now();
          this.kdRaf = requestAnimationFrame(tick);
        }
      };
      if ("IntersectionObserver" in window) {
        this.kdVisObs = new IntersectionObserver(
          (es) => {
            kdVisible = es[0].isIntersecting;
            if (kdVisible) {
              updateSetW();
              startKdRaf();
            }
          },
          { rootMargin: "200px 0px" },
        );
        this.kdVisObs.observe(sec);
      }
      this.kdKick = (v) => {
        vel = v;
        startKdRaf();
      };
      startKdRaf();
      wrap.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") hover = true;
      });
      wrap.addEventListener("pointerleave", () => {
        hover = false;
      });
      wrap.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        drag = true;
        moved = 0;
        sx = lx = e.clientX;
        so = off;
        lt = performance.now();
        vel = 0;
      });
      window.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const dx = e.clientX - sx;
        moved = Math.max(moved, Math.abs(dx));
        if (moved > 5) {
          wrap.classList.add("kd-dragging");
        }
        off = so + dx;
        const now = performance.now();
        const d = now - lt;
        if (d > 0) {
          vel = 0.8 * (((e.clientX - lx) / d) * 1000) + 0.2 * vel;
        }
        lx = e.clientX;
        lt = now;
      });
      const end = () => {
        if (!drag) return;
        drag = false;
        wrap.classList.remove("kd-dragging");
        if (performance.now() - lt > 80) vel = 0;
      };
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
      wrap.addEventListener(
        "click",
        (e) => {
          if (moved > 5) {
            e.stopPropagation();
            e.preventDefault();
            moved = 0;
          }
        },
        true,
      );
    }
    const btn = document.getElementById("kd-replay");
    if (btn && !btn.dataset.kd) {
      btn.dataset.kd = "1";
      btn.addEventListener("click", () => this.kbPlay());
    }
  }
  kbStop() {
    if (this.kbRaf) cancelAnimationFrame(this.kbRaf);
    this.kbRaf = 0;
    const sec = document.getElementById("criancas");
    if (!sec) return;
    const wrap = sec.querySelector(".kd-wrap");
    if (wrap) {
      wrap.style.transform = "";
      wrap.style.clipPath = "";
      wrap.style.visibility = "";
    }
    sec.querySelectorAll(".kd-item").forEach((li) => {
      li.style.transform = "";
      li.style.visibility = "";
    });
    const cg = document.querySelector(".cg");
    if (cg) cg.style.display = "";
    sec.querySelectorAll(".kb-dust").forEach((d) => d.remove());
  }
  kbEndSize() {
    const sec = document.getElementById("criancas");
    if (!sec) return;
    const im = sec.querySelector(".kb-end img");
    if (!im) return;
    const W = sec.offsetWidth || sec.getBoundingClientRect().width,
      H = W < 640 ? Math.max(56, Math.min(76, W * 0.17)) : Math.max(84, Math.min(128, W * 0.085));
    im.style.height = H * 0.78 + "px";
    im.style.left = H * 0.08 + "px";
    return H;
  }
  kbPlay() {
    if (typeof window === "undefined") return;
    const sec = document.getElementById("criancas");
    if (!sec) return;
    const stage = sec.querySelector(".kb");
    if (!stage) return;
    this.kbStop();
    clearTimeout(this.kdT);
    sec.classList.remove("kd-done", "kd-play", "kd-roll");
    void sec.offsetWidth;
    sec.classList.add("kd-play");
    this.kbEndSize();
    const SP = {
      peek: { w: 187, h: 176, s: 1.08, ax: 0.49, mx: 0.5, my: 0.6 },
      stand2: { w: 148, h: 300, s: 1, ax: 0.494, mx: 0.5, my: 0.35 },
      side: { w: 181, h: 272, s: 1.08, ax: 0.54, mx: 0.95, my: 0.47 },
      hop2: { w: 233, h: 251, s: 1.08, ax: 0.52, mx: 0.81, my: 0.42 },
      leap: { w: 314, h: 244, s: 1, ax: 0.54, mx: 0.96, my: 0.53 },
      run: { w: 285, h: 241, s: 1, ax: 0.53, mx: 0.96, my: 0.55 },
    };
    const S = sec.getBoundingClientRect(),
      zs = S.width / (sec.offsetWidth || S.width) || 1,
      W = S.width / zs,
      wrap = sec.querySelector(".kd-wrap"),
      cord = sec.querySelector(".kd-cord");
    const items = [...sec.querySelectorAll(".kd-item")];
    const cordY = (cord.getBoundingClientRect().top - S.top) / zs + 0.75,
      wrapRight = (wrap.getBoundingClientRect().right - S.left) / zs;
    const H = W < 640 ? Math.max(56, Math.min(76, W * 0.17)) : Math.max(84, Math.min(128, W * 0.085)),
      k = H / 300;
    for (const n in SP) {
      const q = SP[n];
      q.W = q.w * q.s * k;
      q.H = q.h * q.s * k;
    }
    const imgs = {};
    stage.querySelectorAll(".kb-i").forEach((im) => {
      const q = SP[im.dataset.k];
      imgs[im.dataset.k] = im;
      im.style.width = q.W + "px";
      im.style.height = q.H + "px";
      im.style.left = -q.ax * q.W + "px";
      im.style.top = -q.H + "px";
      im.style.display = "none";
    });
    const hole = stage.querySelector(".kb-hole"),
      sh = stage.querySelector(".kb-sh"),
      R = stage.querySelector(".kb-r"),
      T = stage.querySelector(".kb-t"),
      str = stage.querySelector(".kb-str"),
      path = str.querySelector("path"),
      knot = str.querySelector("circle");
    const ground = cordY + SP.run.H * (1 - SP.run.my);
    const X0 = W * 0.5,
      X1 = X0 + H * 0.78,
      maxW = SP.leap.W,
      XL = -maxW * 1.25,
      XR = W + maxW * 1.4;
    hole.style.setProperty("--hw", H * 1.25 + "px");
    hole.style.left = X0 + "px";
    hole.style.top = ground + "px";
    sh.style.setProperty("--sw", H * 1.05 + "px");
    // hop plans
    const mk = (xa, xb, len, dur, first) => {
      const n = Math.max(1, Math.ceil(Math.abs(xb - xa) / len));
      const out = [];
      let w = [];
      for (let i = 0; i < n; i++) w.push(i === 0 && first ? first : 1);
      const tot = w.reduce((a, b) => a + b, 0);
      let x = xa;
      for (let i = 0; i < n; i++) {
        const nx = x + ((xb - xa) * w[i]) / tot;
        out.push({ a: x, b: nx, d: i === 0 && first ? dur * 1.35 : dur });
        x = nx;
      }
      return out;
    };
    const hopsL = mk(X1, XL, H * 2.1, 0.34, 0),
      hopsR = mk(XL, XR, H * 2.35, 0.37, 0.55);
    const tL0 = 3.72;
    let tt = tL0;
    hopsL.forEach((h) => {
      h.t = tt;
      tt += h.d;
    });
    const tPause = tt,
      tR0 = tt + 0.42;
    tt = tR0;
    hopsR.forEach((h) => {
      h.t = tt;
      tt += h.d;
    });
    const tExit = tt;
    const tB0 = tExit + 0.5;
    let hopsB = null,
      tBEnd = 1e9,
      Xt = 0,
      Yt = 0;
    const ease = {
      oc: (u) => 1 - Math.pow(1 - u, 3),
      ob: (u) => {
        const c = 1.9;
        return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2);
      },
      io: (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2),
      ib: (u) => {
        const c = 1.7;
        return (c + 1) * u * u * u - c * u * u;
      },
      sin: (u) => -(Math.cos(Math.PI * u) - 1) / 2,
    };
    const cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const hop = (h, t, effort) => {
      const u = cl((t - h.t) / h.d, 0, 1);
      const o = { x: h.a, lift: 0, rot: 0, sx: 1, sy: 1, sp: "run" };
      if (u < 0.16) {
        const w = u / 0.16;
        o.sp = "hop2";
        o.sy = 1 - 0.13 * Math.sin(Math.PI * w * 0.5);
        o.sx = 1 + 0.07 * Math.sin(Math.PI * w * 0.5);
        o.rot = -4 * w;
      } else if (u < 0.8) {
        const v = (u - 0.16) / 0.64;
        o.sp = v < 0.12 ? "hop2" : v > 0.86 ? "run" : "leap";
        o.lift = Math.sin(Math.PI * v) * H * (effort ? 0.5 : 0.72);
        o.x = h.a + (h.b - h.a) * ease.sin(v);
        o.rot = -13 * Math.cos(Math.PI * v);
        o.sx = 1 + 0.07 * Math.sin(Math.PI * v);
        o.sy = 1 - 0.03 * Math.sin(Math.PI * v);
      } else {
        const w = (u - 0.8) / 0.2;
        o.x = h.b;
        o.sp = "run";
        o.sy = 1 - 0.17 * Math.sin(Math.PI * w);
        o.sx = 1 + 0.12 * Math.sin(Math.PI * w);
        o.rot = 5 * (1 - w);
      }
      if (effort) o.rot += 4;
      return o;
    };
    const dust = [];
    const puff = (x, y, n, spd) => {
      for (let i = 0; i < n; i++) {
        const d = document.createElement("div");
        d.className = "kb-dust";
        const r = 2 + Math.random() * 3.2;
        d.style.width = d.style.height = r * 2 + "px";
        d.style.background = Math.random() < 0.5 ? "#4a2c20" : "#6b4330";
        stage.appendChild(d);
        const a = Math.PI * (1.08 + Math.random() * 0.84);
        dust.push({
          el: d,
          x,
          y,
          vx: Math.cos(a) * spd * (0.4 + Math.random()),
          vy: Math.sin(a) * spd * (0.6 + Math.random() * 0.8),
          life: 0,
          max: 0.55 + Math.random() * 0.35,
          r,
        });
      }
    };
    const fired = {};
    const once = (key, f) => {
      if (!fired[key]) {
        fired[key] = 1;
        f();
      }
    };
    let endX = null,
      endV = 0,
      released = false;
    const ang = items.map(() => 0),
      angV = items.map(() => 0);
    wrap.style.visibility = "hidden";
    {
      const wr = wrap.getBoundingClientRect();
      items.forEach((li) => {
        const r = li.getBoundingClientRect();
        if (r.left + r.width / 2 > wr.right - 4) li.style.visibility = "hidden";
      });
    }
    const cgEl = document.querySelector(".cg");
    if (cgEl) cgEl.style.display = "none";
    const t0 = performance.now();
    let last = t0;
    let face = 1,
      prevSp = "";
    const frame = (now) => {
      const t = (now - t0) / 1000,
        dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let st = { x: X0, lift: -999, rot: 0, sx: 1, sy: 1, sp: "peek" };
      let holeS = 0,
        depth = 0,
        show = true;
      face = 1;
      // hole
      if (t < 0.45) holeS = ease.ob(t / 0.45);
      else if (t < 2.12) holeS = 1;
      else if (t < 2.46) holeS = 1 - ease.ib((t - 2.12) / 0.34);
      else holeS = 0;
      if (t < 0.45) {
        show = false;
      } else if (t < 1.45) {
        const u = cl((t - 0.45) / 0.55, 0, 1);
        const r = ease.ob(u);
        st.sp = "peek";
        depth = SP.peek.H * (1 - r * 0.93);
        st.x = X0;
        if (t > 1.0) {
          const w = (t - 1.0) / 0.45;
          st.rot = 7 * Math.sin(Math.PI * 2 * w) * (1 - w * 0.3);
        }
        once("p1", () => puff(X0, ground, 7, 140));
      } else if (t < 1.62) {
        const w = (t - 1.45) / 0.17;
        st.sp = "peek";
        depth = SP.peek.H * (0.07 + 0.14 * ease.io(w));
        st.sy = 1 - 0.08 * w;
        st.sx = 1 + 0.05 * w;
      } else if (t < 2.12) {
        const v = (t - 1.62) / 0.5;
        st.sp = "stand2";
        const base = SP.stand2.H * 0.62 * (1 - v);
        const arc = Math.sin(Math.PI * v) * H * 0.95;
        st.lift = arc - base;
        st.x = X0 + (X1 - X0) * ease.sin(v);
        st.sy = 1 + 0.12 * Math.sin(Math.PI * Math.min(1, v * 1.6));
        st.sx = 1 - 0.06 * Math.sin(Math.PI * Math.min(1, v * 1.6));
        st.rot = 8 * Math.sin(Math.PI * v);
        once("p2", () => puff(X0, ground, 10, 190));
      } else if (t < 2.3) {
        const w = (t - 2.12) / 0.18;
        st.sp = "stand2";
        st.x = X1;
        st.lift = 0;
        st.sy = 1 - 0.2 * Math.sin(Math.PI * w);
        st.sx = 1 + 0.14 * Math.sin(Math.PI * w);
        once("p3", () => puff(X1, ground, 6, 110));
      } else if (t < 2.62) {
        st.sp = "stand2";
        st.x = X1;
        st.lift = 0;
        const w = (t - 2.3) / 0.32;
        st.sy = 1 + 0.02 * Math.sin(Math.PI * 2 * w);
      } else if (t < 3.17) {
        st.sp = "side";
        st.x = X1;
        st.lift = 0;
        face = 1;
        const w = t - 2.62;
        if (w < 0.09) {
          st.sx = 0.84 + 0.16 * (w / 0.09);
        }
        if (w > 0.18 && w < 0.4) st.lift = Math.abs(Math.sin((w - 0.18) * Math.PI * 9)) * 2.2;
        st.rot = -3 * Math.sin((Math.min(1, w / 0.2) * Math.PI) / 2);
      } else if (t < tL0) {
        st.sp = "side";
        st.x = X1;
        st.lift = 0;
        face = -1;
        const w = t - 3.17;
        if (w < 0.09) {
          st.sx = 0.84 + 0.16 * (w / 0.09);
        }
        if (w > 0.16 && w < 0.38) st.lift = Math.abs(Math.sin((w - 0.16) * Math.PI * 9)) * 2.2;
        st.rot = -3 * Math.sin((Math.min(1, w / 0.2) * Math.PI) / 2);
      } else if (t < tPause) {
        const h = hopsL.find((h) => t < h.t + h.d) || hopsL[hopsL.length - 1];
        st = hop(h, t, false);
        face = -1;
      } else if (t < tR0) {
        show = false;
      } else if (t < tExit) {
        const h = hopsR.find((h) => t < h.t + h.d) || hopsR[hopsR.length - 1];
        st = hop(h, t, !released);
        face = 1;
      } else if (true) show = false;
      else {
        if (!hopsB) {
          const sp = sec.querySelector(".kb-end");
          const r = sp.getBoundingClientRect();
          const S2 = sec.getBoundingClientRect();
          Xt = (r.left - S2.left) / zs + H * 0.08 + SP.stand2.ax * SP.stand2.W * 0.78;
          Yt = (r.bottom - S2.top) / zs;
          hopsB = mk(XR, Xt, H * 2.2, 0.36, 0);
          let q = tB0;
          const n = hopsB.length;
          hopsB.forEach((h, i) => {
            h.t = q;
            q += h.d;
            h.ya = ground + (Yt - ground) * ease.io(i / n);
            h.yb = ground + (Yt - ground) * ease.io((i + 1) / n);
          });
          tBEnd = q;
        }
        face = -1;
        if (t < tBEnd) {
          const h = hopsB.find((h) => t < h.t + h.d) || hopsB[hopsB.length - 1];
          st = hop(h, t, false);
          const u = cl((t - h.t) / h.d, 0, 1);
          const v = cl((u - 0.16) / 0.64, 0, 1);
          const pr = u < 0.16 ? 0 : ease.sin(v);
          st.gy = h.ya + (h.yb - h.ya) * pr;
          const i = hopsB.indexOf(h);
          st.k = 1 - 0.22 * ((i + pr) / hopsB.length);
        } else {
          const w = t - tBEnd;
          st = { x: Xt, lift: 0, rot: 0, sx: 1, sy: 1, sp: "side", gy: Yt, k: 0.78 };
          if (w < 0.12) {
            st.sp = "run";
          } else if (w < 0.3) {
            st.sp = "side";
            const z = (w - 0.12) / 0.18;
            st.sx = 0.86 + 0.14 * z;
          } else {
            st.sp = "stand2";
            face = 1;
            const z = Math.min(1, (w - 0.3) / 0.2);
            st.sy = 1 - 0.1 * Math.sin(Math.PI * z);
            st.sx = 1 + 0.07 * Math.sin(Math.PI * z);
          }
        }
      }
      if (st.lift < 0 && depth === 0) depth = -st.lift;
      if (depth > 0) st.lift = -depth;
      // render rabbit
      if (st.sp !== prevSp) {
        if (imgs[prevSp]) imgs[prevSp].style.display = "none";
        imgs[st.sp].style.display = "block";
        prevSp = st.sp;
      }
      R.style.visibility = show ? "visible" : "hidden";
      const gy = st.gy != null ? st.gy : ground;
      const fy = gy - st.lift;
      R.style.transform = `translate(${st.x.toFixed(1)}px,${fy.toFixed(1)}px)`;
      R.style.clipPath = depth > 0 ? `inset(-3000px -3000px ${depth.toFixed(1)}px -3000px)` : "none";
      const kS = st.k || 1;
      T.style.transform = `scaleX(${face}) rotate(${st.rot.toFixed(2)}deg) scale(${(st.sx * kS).toFixed(3)},${(st.sy * kS).toFixed(3)})`;
      hole.style.transform = `translate(-50%,-50%) scale(${Math.max(0, holeS).toFixed(3)},${Math.max(0, holeS).toFixed(3)})`;
      const air = Math.max(0, st.lift);
      const ss = show && depth <= 0 ? Math.max(0.35, 1 - air / (H * 1.4)) : 0;
      sh.style.left = st.x + "px";
      sh.style.top = gy + "px";
      sh.style.transform = `translate(-50%,-50%) scale(${ss.toFixed(3)})`;
      sh.style.opacity = ss.toFixed(2);
      // mouth point
      const q = SP[st.sp];
      const lx = (q.mx - q.ax) * q.W * st.sx * face,
        ly = -(1 - q.my) * q.H * st.sy;
      const ra = ((st.rot * Math.PI) / 180) * face;
      const mX = st.x + lx * Math.cos(ra) - ly * Math.sin(ra),
        mY = fy + lx * Math.sin(ra) + ly * Math.cos(ra);
      // varal pull
      if (t >= tR0) {
        if (endX === null) {
          endX = mX;
          endV = 0;
          wrap.style.visibility = "visible";
        }
        if (!released) {
          const kk = 210,
            c = 2 * Math.sqrt(kk) * 0.62;
          const a = kk * (mX - endX) - c * endV;
          endV += a * dt;
          endX += endV * dt;
          if (endX >= wrapRight) {
            endX = wrapRight;
            released = true;
            endV = Math.max(endV, 0);
            wrap.style.transform = "";
            items.forEach((li) => {
              li.style.visibility = "";
            });
            if (this.kdKick) this.kdKick(Math.min(650, endV));
            sec.classList.add("kd-roll");
          }
        }
        wrap.style.transform = `translate3d(${(endX - wrapRight).toFixed(1)}px,0,0)`;
        const vRef = released ? 0 : endV;
        items.forEach((li, i) => {
          const kk = 38 + (i % 4) * 6,
            c = 2 * Math.sqrt(kk) * 0.16;
          const tgt = cl(vRef * 0.016, -12, 12);
          const a = kk * (tgt - ang[i]) - c * angV[i];
          angV[i] += a * dt;
          ang[i] += angV[i] * dt;
          li.style.transformOrigin = "50% 6px";
          li.style.transform = `rotate(${ang[i].toFixed(2)}deg)`;
        });
        if (!released && show) {
          str.style.display = "block";
          const sag = Math.max(0, 10 - Math.abs(endV) * 0.02);
          const cx = (endX + mX) / 2,
            cy = (cordY + mY) / 2 + sag;
          path.setAttribute(
            "d",
            `M${endX.toFixed(1)} ${cordY.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${mX.toFixed(1)} ${mY.toFixed(1)}`,
          );
          knot.setAttribute("cx", endX.toFixed(1));
          knot.setAttribute("cy", cordY.toFixed(1));
        } else str.style.display = "none";
      }
      // dust
      for (let i = dust.length - 1; i >= 0; i--) {
        const d = dust[i];
        d.life += dt;
        d.vy += 900 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        const o = 1 - d.life / d.max;
        if (o <= 0 || d.y > ground + 8) {
          d.el.remove();
          dust.splice(i, 1);
          continue;
        }
        d.el.style.transform = `translate(${(d.x - d.r).toFixed(1)}px,${(d.y - d.r).toFixed(1)}px)`;
        d.el.style.opacity = o.toFixed(2);
      }
      const settled = ang.every((a, i) => Math.abs(a) < 0.15 && Math.abs(angV[i]) < 0.4);
      if (t > tExit && (settled || t > tExit + 3)) {
        this.kbRaf = 0;
        this.kbStop();
        sec.classList.remove("kd-play", "kd-roll");
        sec.classList.add("kd-done");
        return;
      }
      this.kbRaf = requestAnimationFrame(frame);
    };
    this.kbRaf = requestAnimationFrame(frame);
  }
  setupBunny() {
    if (typeof window === "undefined" || this.bnOn) return;
    const sec = document.getElementById("reserva");
    const bn = sec && sec.querySelector(".bn");
    if (!bn) return;
    this.bnOn = true;
    const pup = bn.querySelector(".bn-pupils"),
      head = bn.querySelector(".bn-head");
    const look = (x, y) => {
      const r = bn.getBoundingClientRect();
      const cx = r.left + r.width / 2,
        cy = r.top + r.height * 0.45;
      const dx = x - cx,
        dy = y - cy,
        d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 220);
      pup.style.transform =
        "translate(" + ((dx / d) * 2.6 * k).toFixed(2) + "px," + ((dy / d) * 2.6 * k).toFixed(2) + "px)";
      head.style.transform = "rotate(" + Math.max(-8, Math.min(8, dx / 60)).toFixed(1) + "deg)";
    };
    sec.addEventListener("pointermove", (e) => look(e.clientX, e.clientY));
    sec.addEventListener("pointerleave", () => {
      pup.style.transform = "";
      head.style.transform = "";
    });
    const hop = (big) => {
      bn.classList.remove("hop", "hop2");
      void bn.offsetWidth;
      bn.classList.add(big ? "hop2" : "hop");
      clearTimeout(this.bnT);
      this.bnT = setTimeout(() => bn.classList.remove("hop", "hop2"), 950);
    };
    bn.querySelector(".bn-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      hop(false);
    });
    const card = bn.parentElement;
    card.addEventListener("click", (e) => {
      if (e.target.closest(".bn")) return;
      if (!e.target.closest('[style*="aspect-ratio"]')) return;
      setTimeout(() => {
        const ready = !!sec.querySelector('a.shine[href*="wa.me"]');
        hop(ready);
      }, 30);
    });
  }
  setupSmooth() {
    if (typeof window === "undefined" || this.smOn) return;
    this.smOn = true;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.smClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!id) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        return;
      }
      if (!el) return;
      e.preventDefault();
      const off = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      window.scrollTo({
        top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - off),
        behavior: reduce ? "auto" : "smooth",
      });
    };
    document.addEventListener("click", this.smClick);
  }
  setupNavSpy() {
    if (typeof window === "undefined" || this.nsOn) return;
    this.nsOn = true;
    const map = {
      sobre: "#sobre",
      lazer: "#lazer",
      localizacao: "#localizacao",
      reserva: "#reserva",
      faq: "#faq",
    };
    const ids = [
      "topo",
      "sobre",
      "quartos",
      "lazer",
      "criancas",
      "galeria",
      "reserva",
      "depoimentos",
      "regiao",
      "localizacao",
      "faq",
      "instagram",
      "chamada",
    ];
    let raf = 0;
    const run = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let cur = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) {
          cur = map[id] || "";
        }
      }
      document.querySelectorAll("header nav a").forEach((a) => {
        const on = !!cur && a.getAttribute("href") === cur;
        a.classList.toggle("on", on);
        if (on) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    this.nsRun = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    window.addEventListener("scroll", this.nsRun, { passive: true });
    window.addEventListener("resize", this.nsRun);
    this.nsObs = new MutationObserver(() => this.nsRun());
    const h = document.querySelector("header");
    if (h) this.nsObs.observe(h, { childList: true, subtree: true });
    run();
  }
  setupGalCarousel() {
    if (typeof window === "undefined" || this.glcOn) return;
    const sec = document.getElementById("lazer");
    const wrap = sec && sec.querySelector(".glc-wrap");
    const track = sec && sec.querySelector(".glc-track");
    if (!sec || !wrap || !track) return;
    this.glcOn = true;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let off = 0,
      last = performance.now(),
      activeId = null,
      drag = false,
      locked = null,
      sx = 0,
      sy = 0,
      so = 0,
      moved = 0,
      vel = 0,
      lx = 0,
      lt = 0,
      hover = false,
      pauseUntil = 0,
      visible = true;
    let cachedW = 0,
      wrapW = 0,
      bgs = [],
      cardMetrics = [];
    const updateW = () => {
      wrapW = wrap.clientWidth || window.innerWidth;
      const cards = [...track.querySelectorAll(".glc-card")];
      const perSet = Math.floor(cards.length / 3);
      cachedW =
        perSet > 0 && cards[perSet]
          ? cards[perSet].offsetLeft - cards[0].offsetLeft
          : track.scrollWidth / 3;
      bgs = cards.map((c) => c.querySelector(".glc-bg"));
      cardMetrics = cards.map((c) => ({ l: c.offsetLeft, hw: c.offsetWidth / 2 }));
    };
    updateW();
    setTimeout(updateW, 300);
    this.glcResize = updateW;
    window.addEventListener("resize", updateW);
    const wrapOff = () => {
      if (cachedW > 0) {
        while (off <= -cachedW) off += cachedW;
        while (off > 0) off -= cachedW;
      }
    };
    const updateParallax = () => {
      const vc = wrapW * 0.5;
      const span = Math.max(240, wrapW * 0.72);
      for (let i = 0; i < bgs.length; i++) {
        const bg = bgs[i];
        if (!bg) continue;
        const m = cardMetrics[i];
        if (!m || !m.hw) continue;
        const cx = m.l + off + m.hw;
        if (cx < -m.hw * 3 || cx > wrapW + m.hw * 3) continue;
        const norm = Math.max(-1, Math.min(1, (cx - vc) / span));
        bg.style.transform = "translate3d(" + (-norm * 10).toFixed(2) + "%,0,0) scale(1.36)";
      }
    };
    const tick = (t) => {
      if (!visible && !drag) {
        this.glcRaf = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (t - last) / 1000));
      last = t;
      if (!cachedW) updateW();
      if (!drag) {
        if (Math.abs(vel) > 8) {
          off += vel * dt;
          vel *= Math.pow(0.08, dt);
        } else {
          vel = 0;
          const speed = reduce || hover || this.state.catOpen || t < pauseUntil ? 0 : -60;
          off += speed * dt;
        }
      }
      wrapOff();
      track.style.transform = "translate3d(" + off.toFixed(2) + "px,0,0)";
      if (!reduce) updateParallax();
      this.glcRaf = requestAnimationFrame(tick);
    };
    const startRaf = () => {
      if (!this.glcRaf) {
        last = performance.now();
        this.glcRaf = requestAnimationFrame(tick);
      }
    };
    if ("IntersectionObserver" in window) {
      this.glcVisObs = new IntersectionObserver(
        (es) => {
          visible = es[0].isIntersecting;
          if (visible) {
            updateW();
            startRaf();
          }
        },
        { rootMargin: "200px 0px" },
      );
      this.glcVisObs.observe(sec);
    }
    wrap.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") hover = true;
    });
    wrap.addEventListener("pointerleave", () => {
      hover = false;
    });
    wrap.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (activeId !== null) return;
      activeId = e.pointerId;
      drag = false;
      locked = null;
      moved = 0;
      sx = lx = e.clientX;
      sy = e.clientY;
      so = off;
      lt = performance.now();
      vel = 0;
    });
    this.glcMove = (e) => {
      if (e.pointerId !== activeId) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (!locked) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          activeId = null;
          drag = false;
          locked = "y";
          wrap.classList.remove("glc-dragging");
          return;
        }
        locked = "x";
        drag = true;
        wrap.classList.add("glc-dragging");
        startRaf();
      }
      if (!drag) return;
      moved = Math.max(moved, Math.abs(dx));
      off = so + dx;
      const now = performance.now();
      const d = now - lt;
      if (d >= 6) {
        const inst = Math.max(-1400, Math.min(1400, ((e.clientX - lx) / d) * 1000));
        vel = 0.65 * inst + 0.35 * vel;
        lx = e.clientX;
        lt = now;
      }
    };
    this.glcUp = (e) => {
      if (e && e.pointerId !== undefined && e.pointerId !== activeId) return;
      const wasDragging = drag;
      activeId = null;
      drag = false;
      locked = null;
      wrap.classList.remove("glc-dragging");
      if (wasDragging) {
        if (performance.now() - lt > 80) vel = 0;
        pauseUntil = performance.now() + 650;
      }
    };
    window.addEventListener("pointermove", this.glcMove, { passive: true });
    window.addEventListener("pointerup", this.glcUp);
    window.addEventListener("pointercancel", this.glcUp);
    window.addEventListener("blur", this.glcUp);
    wrap.addEventListener(
      "click",
      (e) => {
        if (moved > 8) {
          e.preventDefault();
          e.stopPropagation();
          moved = 0;
        }
      },
      true,
    );
    startRaf();
  }
  setupMap() {
    if (typeof window === "undefined" || this._map) return;
    const el = document.getElementById("vb-gmap");
    if (!el) return;
    const pos = [-9.420595, -35.5119049];
    const map = L.map(el, {
      center: pos,
      zoom: 16,
      scrollWheelZoom: false,
      attributionControl: false,
    });
    L.tileLayer("https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
      maxZoom: 20,
      subdomains: ["mt0", "mt1", "mt2", "mt3"],
    }).addTo(map);
    const icon = L.divIcon({
      className: "vb-map-pin",
      iconSize: [0, 0],
      iconAnchor: [0, 0],
      html: `<div style="position:relative;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center;pointer-events:auto;cursor:pointer">
        <div style="display:inline-flex;align-items:center;gap:8px;background:#7a2a21;color:#fbf3ea;padding:7px 14px;border-radius:999px;box-shadow:0 10px 24px rgba(43,29,23,.32);margin-bottom:6px;white-space:nowrap">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 20V11" stroke="#e3b48f" stroke-width="2" stroke-linecap="round"/><path d="M12 3C7.5 8 7.5 13 12 13C16.5 13 16.5 8 12 3Z" fill="#e3b48f"/></svg>
          <span style="font-family:'IM Fell English',serif;font-size:17px;line-height:1">Villa Bosque</span>
        </div>
        <svg width="36" height="44" viewBox="0 0 36 44" style="display:block;filter:drop-shadow(0 6px 10px rgba(43,29,23,.35))">
          <ellipse cx="18" cy="40" rx="10" ry="3.5" fill="#7a2a21" opacity=".28">
            <animate attributeName="rx" values="6;14;6" dur="2.2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values=".4;0;.4" dur="2.2s" repeatCount="indefinite"/>
          </ellipse>
          <path d="M18 39 C11 29 4 23 4 15 a14 14 0 0 1 28 0 C32 23 25 29 18 39z" fill="#7a2a21" stroke="#fbf3ea" stroke-width="2"/>
          <path d="M18 22 V15" stroke="#e3b48f" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M18 7 C13 11.5 13 16 18 16 C23 16 23 11.5 18 7z" fill="#e3b48f"/>
        </svg>
      </div>`,
    });
    const marker = L.marker(pos, { icon }).addTo(map);
    marker.on("click", () => {
      map.setView(pos, Math.max(map.getZoom(), 17), { animate: true });
    });
    this._map = map;
  }
  async loadAirbnbCalendar() {
    if (typeof window === "undefined") return;
    try {
      const res = await fetch("/api/ical", { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.booked)) {
        const nextBooked = new Set(data.booked);
        this.booked = nextBooked;
        this.setState((s) => {
          const invalidStart = s.start && nextBooked.has(s.start);
          const invalidEnd = s.end && nextBooked.has(s.end);
          return {
            calLoading: false,
            calSynced: true,
            calRev: (s.calRev || 0) + 1,
            ...(invalidStart || invalidEnd ? { start: null, end: null } : {}),
          };
        });
        return;
      }
    } catch {
      // mantém estado atual caso haja falha temporária de rede
    }
    this.setState({ calLoading: false });
  }
  scrollRevTo(idx) {
    const track = document.querySelector(".vb-rev-track");
    if (!track) return;
    const cards = [...track.querySelectorAll(".vb-rev-card")];
    if (!cards.length) return;
    const clamped = Math.max(0, Math.min(cards.length - 1, idx));
    const card = cards[clamped];
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({ left: Math.max(0, card.offsetLeft - padLeft), behavior: "smooth" });
    this.setState({ revIdx: clamped });
  }
  onRevScroll(e) {
    const track = e.currentTarget;
    const cards = [...track.querySelectorAll(".vb-rev-card")];
    if (!cards.length) return;
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const sl = track.scrollLeft + padLeft;
    let best = 0,
      bestDist = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - sl);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    if (best !== this.state.revIdx) this.setState({ revIdx: best });
  }
  componentDidMount() {
    this.loadAirbnbCalendar();
    this._icalTimer = setInterval(() => this.loadAirbnbCalendar(), 5 * 60 * 1000);
    setTimeout(() => this.setupReveal(), 60);
    setTimeout(() => this.setupNavSpy(), 130);
    this.setupSmooth();
    setTimeout(() => this.setupKids(), 70);
    setTimeout(() => this.setupGalCarousel(), 80);
    setTimeout(() => this.setupMap(), 90);
    this.setupI18n();
    setTimeout(() => this.applyLang(), 80);
    window.addEventListener("keydown", this.onKey);
    window.addEventListener("resize", this.onResize);
    window.addEventListener(
      "scroll",
      (this.onScrollRaf =
        this.onScrollRaf ||
        (() => {
          if (this.scRaf) return;
          this.scRaf = requestAnimationFrame(() => {
            this.scRaf = 0;
            this.onScroll();
          });
        })),
      { passive: true },
    );
    this.onResize();
    this.onScroll();
  }
  componentWillUnmount() {
    if (this.nsRun) {
      window.removeEventListener("scroll", this.nsRun);
      window.removeEventListener("resize", this.nsRun);
      if (this.nsObs) this.nsObs.disconnect();
    }
    if (this.cgScroll) {
      window.removeEventListener("scroll", this.cgScroll);
      window.removeEventListener("resize", this.cgResize);
    }
    if (this.smClick) document.removeEventListener("click", this.smClick);
    if (this.kdResize) window.removeEventListener("resize", this.kdResize);
    if (this.kdVisObs) this.kdVisObs.disconnect();
    if (this.kdRaf) cancelAnimationFrame(this.kdRaf);
    if (this.kdKey) document.removeEventListener("keydown", this.kdKey);
    if (this.kdObs) this.kdObs.disconnect();
    clearTimeout(this.kdT);
    if (this.glcResize) window.removeEventListener("resize", this.glcResize);
    if (this.glcMove) window.removeEventListener("pointermove", this.glcMove);
    if (this.glcUp) {
      window.removeEventListener("pointerup", this.glcUp);
      window.removeEventListener("pointercancel", this.glcUp);
      window.removeEventListener("blur", this.glcUp);
    }
    if (this._icalTimer) clearInterval(this._icalTimer);
    if (this.glcVisObs) this.glcVisObs.disconnect();
    if (this.glcRaf) cancelAnimationFrame(this.glcRaf);
    if (this._map) {
      this._map.remove();
      this._map = null;
    }
    if (this.rvObs) this.rvObs.disconnect();
    if (this.i18nObs) this.i18nObs.disconnect();
    window.removeEventListener("keydown", this.onKey);
    document.body.style.overflow = "";
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("scroll", this.onScrollRaf);
  }
  cascade(list) {
    const on = this.state.lazerIn;
    return list.map((g, i) => ({
      ...g,
      o: on ? 1 : 0,
      tf: on ? "none" : "translateY(48px)",
      clip: on ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
      delay: (i * 0.22).toFixed(2) + "s",
    }));
  }
  setupReveal() {
    if (typeof window === "undefined" || !("IntersectionObserver" in window) || this.rvObs) return;
    const skip = ["topo", "sobre", "galeria", "criancas"];
    const roots = [...document.querySelectorAll("section")].filter((x) => !skip.includes(x.id));
    const obs = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    this.rvObs = obs;
    const mark = (el, i) => {
      if (
        !el ||
        el.nodeType !== 1 ||
        el.tagName === "svg" ||
        el.tagName === "SC-IF" ||
        el.tagName === "SC-FOR" ||
        el.classList.contains("glc-wrap") ||
        el.classList.contains("glc-track")
      )
        return;
      const st = el.getAttribute("style") || "";
      if (/opacity|transform/.test(st)) return;
      el.classList.add("rv");
      if (i > 0) el.classList.add("rv-d" + Math.min(8, i));
      obs.observe(el);
    };
    const kids = (el) =>
      [...el.children].flatMap((c) => (c.tagName === "SC-FOR" || c.tagName === "SC-IF" ? [...c.children] : [c]));
    roots.forEach((sec) => {
      const inners = [...sec.children].filter(
        (c) => c.tagName === "DIV" && !(c.getAttribute("style") || "").includes("position:absolute"),
      );
      inners.forEach((inner) => {
        kids(inner).forEach((item, idx) => {
          const k = kids(item);
          if (["DIV", "DL", "NAV"].includes(item.tagName) && k.length >= 2 && k.length <= 14)
            k.forEach((c, j) => mark(c, j));
          else mark(item, 0);
        });
      });
    });
  }
  lockScroll() {
    if (typeof window === "undefined") return;
    this._savedY = window.scrollY;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }
  unlockScroll() {
    if (typeof window === "undefined") return;
    const y = typeof this._savedY === "number" ? this._savedY : null;
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    if (y !== null) {
      window.scrollTo(0, y);
      requestAnimationFrame(() => {
        if (Math.abs(window.scrollY - y) > 4) window.scrollTo(0, y);
      });
    }
  }
  openCat(i) {
    this.lockScroll();
    this.setState({ catOpen: true, catZoom: false, catZoom2x: false, catIdx: i, subIdx: 0, photoIdx: 0, catActive: i });
  }
  closeCat() {
    this.setState({ catOpen: false, catZoom: false, catZoom2x: false });
    this.unlockScroll();
  }
  getCat(i) {
    if (i === -1) {
      if (!this.allCat) {
        const seen = new Set(),
          photos = [];
        this.cats.forEach((c) =>
          c.photos.forEach((ph) => {
            const key = ph.video || ph.src;
            if (key && !seen.has(key)) {
              seen.add(key);
              photos.push(ph);
            }
          }),
        );
        this.allCat = {
          name: "Todas as fotos",
          items: [
            "Anexo",
            "Casa Principal",
            "Área de Lazer",
            "Quartos",
            "Banheiros",
            "Experiências",
            "Praia e Rio",
          ],
          photos,
        };
      }
      return this.allCat;
    }
    return this.cats[i];
  }
  getActivePhotos(cat, subIdx) {
    if (cat && Array.isArray(cat.subgroups) && cat.subgroups.length > 0) {
      const sg = cat.subgroups[subIdx || 0] || cat.subgroups[0];
      return sg.photos;
    }
    return cat ? cat.photos : [];
  }
  stepCat(d) {
    const n = this.cats.length;
    this.setState((s) => ({
      catIdx: s.catIdx === -1 ? (d > 0 ? 0 : n - 1) : (s.catIdx + d + n) % n,
      subIdx: 0,
      photoIdx: 0,
    }));
  }
  stepPhoto(d) {
    const cat = this.getCat(this.state.catIdx);
    if (cat && Array.isArray(cat.subgroups) && cat.subgroups.length > 0) {
      this.setState((s) => {
        const sgs = cat.subgroups;
        const si = s.subIdx || 0;
        const curLen = sgs[si].photos.length;
        const nextPi = s.photoIdx + d;
        if (nextPi >= curLen) {
          const nextSi = (si + 1) % sgs.length;
          return { subIdx: nextSi, photoIdx: 0 };
        }
        if (nextPi < 0) {
          const prevSi = (si - 1 + sgs.length) % sgs.length;
          return { subIdx: prevSi, photoIdx: sgs[prevSi].photos.length - 1 };
        }
        return { photoIdx: nextPi };
      });
      return;
    }
    const n = cat.photos.length;
    this.setState((s) => ({ photoIdx: (s.photoIdx + d + n) % n }));
  }
  photoBg(ph) {
    return ph && ph.src
      ? `url('${ph.src}') ${ph.pos || "center"} / cover no-repeat`
      : "repeating-linear-gradient(135deg,#e6d8c5 0 10px,#dfcfb9 10px 20px)";
  }
  key(d) {
    return (
      d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0")
    );
  }
  parse(k) {
    const [y, m, d] = k.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  fmt(k, long) {
    if (!k) return "—";
    const d = this.parse(k);
    const loc = this.state.lang === "EN" ? "en-US" : this.state.lang === "ES" ? "es-ES" : "pt-BR";
    return long
      ? d.toLocaleDateString(loc)
      : d.toLocaleDateString(loc, { day: "2-digit", month: "short" }).replace(".", "");
  }
  pick(k) {
    const { start, end } = this.state;
    if (!start || end || k <= start) return this.setState({ start: k, end: null });
    let d = this.parse(start);
    while (this.key(d) < k) {
      d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
      if (this.booked.has(this.key(d)) && this.key(d) < k) return this.setState({ start: k, end: null });
    }
    this.setState({ end: k });
  }
  months() {
    const n = this.props.calendarMonths ?? 2;
    const { start, end, offset } = this.state,
      t = this.today,
      todayK = this.key(t);
    const names = [
      "Janeiro",
      "Fevereiro",
      "Março",
      "Abril",
      "Maio",
      "Junho",
      "Julho",
      "Agosto",
      "Setembro",
      "Outubro",
      "Novembro",
      "Dezembro",
    ];
    const out = [];
    for (let i = 0; i < n; i++) {
      const first = new Date(t.getFullYear(), t.getMonth() + offset + i, 1);
      const y = first.getFullYear(),
        m = first.getMonth(),
        dim = new Date(y, m + 1, 0).getDate();
      const title = `${this.tr(names[m])} ${y}`;
      const high = [11, 0, 1, 6].includes(m);
      const cells = [];
      for (let b = 0; b < first.getDay(); b++)
        cells.push({
          label: "",
          bg: "transparent",
          color: "inherit",
          deco: "none",
          cursor: "default",
          radius: "0",
          weight: 400,
          click: null,
          ring: "none",
        });
      for (let d = 1; d <= dim; d++) {
        const k = this.key(new Date(y, m, d));
        const past = k < todayK,
          bk = this.booked.has(k);
        const isEnd = k === start || k === end,
          inR = start && end && k > start && k < end;
        let c = {
          label: d,
          bg: "transparent",
          color: "#2b1d17",
          deco: "none",
          cursor: "pointer",
          radius: "6px",
          weight: 500,
          click: () => this.pick(k),
          ring: "none",
        };
        if (past) c = { ...c, color: "#b9a998", cursor: "default", click: null, weight: 400 };
        else if (bk)
          c = {
            ...c,
            bg: "#e8dccb",
            color: "#8f7d6d",
            deco: "line-through",
            cursor: "not-allowed",
            click: null,
            weight: 400,
          };
        if (isEnd)
          c = {
            ...c,
            bg: "#7a2a21",
            color: "#fbf3ea",
            weight: 600,
            radius: "50%",
            ring: "0 0 0 3px rgba(122,42,33,.18)",
          };
        else if (inR) c = { ...c, bg: "#efcdb5", color: "#5e2a22", weight: 600 };
        cells.push(c);
      }
      out.push({ title, cells, high });
    }
    return out;
  }
  renderVals() {
    const { start, end, lang, faq, wide, offset, scrolled } = this.state;
    const onHero = !scrolled;
    const nights = start && end ? Math.round((this.parse(end) - this.parse(start)) / 864e5) : "—";
    const msg =
      lang === "EN"
        ? `Hello! I'd like to check Villa Bosque from ${this.fmt(start, true)} to ${this.fmt(end, true)} (${nights} nights).`
        : lang === "ES"
          ? `¡Hola! Me gustaría consultar Villa Bosque del ${this.fmt(start, true)} al ${this.fmt(end, true)} (${nights} noches).`
          : `Olá! Gostaria de consultar a Villa Bosque de ${this.fmt(start, true)} a ${this.fmt(end, true)} (${nights} noites).`;
    const faqData = [
      [
        "Como faço a reserva?",
        "Escolha as datas no calendário e envie o pedido pelo WhatsApp. Confirmamos disponibilidade e valores por lá.",
      ],
      ["Quantas pessoas a casa comporta?", "16 adultos, até 20 com crianças."],
      ["Posso levar meu pet?", "Sim, pets são bem-vindos."],
      ["Qual a distância até a praia?", "A praia fica a 400 m. Maceió está a 45 km."],
      ["Como é a piscina?", "Piscina privativa com área adulto e área infantil, com cascata, aquecida naturalmente no verão."],
      [
        "Qual o horário de check-in e check-out?",
        "O check-in é às 12:00 e o check-out às 14:00, mas esses horários podem variar conforme a época do ano e a disponibilidade.",
      ],
      [
        "Pode fazer festa com som alto?",
        "Comemorações familiares são permitidas e o som deve ser ambiente. Evitar som alto principalmente entre 22:00 e 8:00 horas.",
      ],
      [
        "O que está incluído no pacote?",
        "Taxa de limpeza, piscineiro e energia até 50kw/dia. Para estimular o consumo consciente da energia, só cobramos quando ultrapassa essa média estabelecida.",
      ],
    ];
    const gN = [
      "Regras da casa",
      "Roupa de cama e banho",
      "Instruções",
      "Estabelecimentos locais",
      "Contatos de emergência",
      "Antes de ir",
    ];
    const gT = this.state.guideTab || 0;
    const gdV = {
      toursOpen: !!this.state.toursOpen,
      openTours: () => {
        this.lockScroll();
        this.setState({ toursOpen: true });
      },
      closeTours: () => {
        this.setState({ toursOpen: false });
        this.unlockScroll();
      },
      guideOpen: !!this.state.guideOpen,
      openGuide: () => {
        this.lockScroll();
        this.setState({ guideOpen: true });
      },
      closeGuide: () => {
        this.setState({ guideOpen: false });
        this.unlockScroll();
      },
      gdTabs: gN.map((l, i) => ({
        label: this.tr(l),
        sel: i === gT ? "true" : "false",
        pick: () => this.setState({ guideTab: i }),
        css:
          "background:" +
          (i === gT ? "#ece3d6" : "transparent") +
          ";border:0;border-left:3px solid " +
          (i === gT ? "#7a2a21" : "transparent") +
          ";padding:13px 22px;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:" +
          (i === gT ? "#7a2a21" : "#4a3a32") +
          ";cursor:pointer;min-height:44px",
      })),
    };
    gN.forEach((l, i) => {
      gdV["gdT" + i] = i === gT;
    });
    return {
      ...gdV,
      wide,
      leafZ: "auto",
      leaves: this.leafSpec.map((lf, i) => {
        const dur = 9 + (i % 3) * 1.6;
        return {
          s: lf.s,
          c: lf.c,
          z: lf.z,
          y: lf.y + "vh",
          amp: (lf.amp * 0.6).toFixed(1) + "vh",
          dur: dur.toFixed(1) + "s",
          bob: (1.8 + (i % 4) * 0.4).toFixed(1) + "s",
          f: (1.4 + (i % 3) * 0.35).toFixed(2) + "s",
          delay: (-(lf.d * 2 * dur)).toFixed(2) + "s",
        };
      }),
      aboutTitle: this.tr(this.aboutTitle),
      aboutBody: this.tr(this.aboutBody),
      weekdays:
        lang === "EN"
          ? ["S", "M", "T", "W", "T", "F", "S"]
          : lang === "ES"
            ? ["D", "L", "M", "X", "J", "V", "S"]
            : ["D", "S", "T", "Q", "Q", "S", "S"],
      aboutEyebrowO: this.aboutTitleShown ? "1" : "0.25",
      aboutWords: this.tr(this.aboutTitle)
        .split(" ")
        .map((t, i, arr) => {
          const n = arr.length;
          const accent = i >= n - 3;
          const rgb = accent ? "192,100,63" : "43,29,23";
          const shown = !!this.aboutTitleShown;
          return {
            t,
            delay: `${i * 35}ms`,
            color: shown ? `rgba(${rgb},1)` : `rgba(${rgb},0.1)`,
            tf: shown ? "translate3d(0,0,0) rotate(0deg)" : "translate3d(0,105%,0) rotate(4deg)",
          };
        }),
      aboutBodyWords: this.tr(this.aboutBody)
        .split(" ")
        .map((t, i, arr) => {
          const n = arr.length,
            soft = 5;
          const q = ((this.aboutP || 0) - 0.08) / 0.84;
          const k = Math.min(1, Math.max(0, (q * (n + soft) - i) / soft));
          return { t, color: `rgba(74,58,50,${(0.14 + 0.86 * k).toFixed(3)})` };
        }),
      navBg: onHero ? "transparent" : "rgba(243,236,226,.94)",
      navBorder: onHero ? "transparent" : "rgba(122,42,33,.12)",
      navBlur: onHero ? "none" : "blur(8px)",
      navLogo: onHero ? "#fbf3ea" : "#7a2a21",
      navEar: onHero ? "#e3b48f" : "#c0643f",
      navLink: onHero ? "#fbf3ea" : "#4a3a32",
      langs: ["PT", "EN", "ES"].map((c) => ({
        code: c,
        color: c === lang ? (onHero ? "#fbf3ea" : "#7a2a21") : onHero ? "#e6d6c6" : "#7d6d60",
        line: c === lang ? (onHero ? "#e3b48f" : "#c0643f") : "transparent",
        click: () => {
          this._scDom = null;
          this.setState({ lang: c });
          setTimeout(() => {
            this.applyLang();
            this.applyAboutP(this.aboutP || 0);
          }, 0);
          setTimeout(() => this.applyLang(), 120);
        },
      })),
      startLabel: this.fmt(start),
      endLabel: this.fmt(end),
      nights,
      ready: !!(start && end),
      notReady: !(start && end),
      hasStart: !!start,
      bunnyMsg: this.tr(
        start && end
          ? "Oba! Agora é só enviar."
          : start
            ? "Agora escolha a saída."
            : "Psiu! Escolha a data de entrada.",
      ),
      ctaLabel: !start ? "Escolha a data de entrada" : !end ? "Escolha a data de saída" : "Enviar datas no WhatsApp",
      clearDates: () => this.setState({ start: null, end: null }),
      waLink: "https://wa.me/5582988259470?text=" + encodeURIComponent(msg),
      waContact:
        "https://wa.me/5582988259470?text=" +
        encodeURIComponent(
          lang === "EN"
            ? "Hello! I'd like to know more about Villa Bosque."
            : lang === "ES"
              ? "¡Hola! Me gustaría saber más sobre Villa Bosque."
              : "Olá! Gostaria de saber mais sobre a Villa Bosque.",
        ),
      months: this.months(),
      prevMonth: () => this.setState((s) => ({ offset: Math.max(0, s.offset - 1) })),
      nextMonth: () => this.setState((s) => ({ offset: Math.min(11, s.offset + 1) })),
      prevColor: offset === 0 ? "#d9c9b4" : "#7a2a21",
      showTestimonials: this.props.showTestimonials ?? true,
      accDir: wide ? "row" : "column",
      accH: wide ? "clamp(460px,62vh,640px)" : "640px",
      galImgs: (() => {
        const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
        const ar = typeof window !== "undefined" && window.innerHeight ? vw / window.innerHeight : 1.6;
        const mobile = vw < 768;
        const q = Math.min(1, (this.galP || 0) / 0.775);
        return this.galSpec.map((g, i) => {
          const { xPct, wPct, st } = this.galLayout(g, i, mobile);
          const top = st - q * 465;
          const hvh = wPct * g.r * ar;
          const cy = top + hvh / 2;
          const o = Math.min(1, Math.max(0.35, 1 - ((cy - 55) / 55) * 0.65));
          return {
            x: xPct + "%",
            w: wPct + "vw",
            ratio: `1/${g.r}`,
            src: g.src,
            pos: g.pos,
            alt: g.alt,
            z: 0,
            o: o.toFixed(3),
            tf: `translate3d(0,${top.toFixed(2)}vh,0)`,
          };
        });
      })(),
      galLogoO: Math.min(1, Math.max(0, 1 - ((this.galP || 0) - 0.3) / 0.25)).toFixed(3),
      gf: (() => {
        const p = this.galP || 0;
        const cl = (v) => Math.min(1, Math.max(0, v));
        const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        const s0 = 0.34;
        const ty = Math.max(0, 325 - (p / 0.775) * 465);
        const e = ease(cl((p - 0.625) / 0.275));
        const sc = s0 + (1 - s0) * e;
        const on = e >= 0.995;
        return {
          tf: `translate3d(0,${ty.toFixed(2)}vh,0) scale(${sc.toFixed(4)})`,
          dim: e.toFixed(3),
          textO: on ? 1 : 0,
          pe: on ? "auto" : "none",
          titleTf: on ? "translateX(0)" : "translateX(-60vw)",
          nextTf: "none",
          lineTf: on ? "scaleX(1)" : "scaleX(0)",
        };
      })(),
      reviews: [
        {
          q: "Casa maravilhosa, ambientes internos e externos muito acolhedores e tranquilos. Todos os presentes ficaram querendo retornar outras vezes, Karyna está de parabéns por ter um ambiente tão agradável. Assim como o tratamento dela, carismática e prestativa em todos os momentos, o que facilitou cada vez mais a estadia. Estamos todos ansiosos para voltar!",
          who: "Cecília",
        },
        {
          q: "O lugar é aconchegante, equipe super atenciosa e a praia maravilhosa!!!",
          who: "Aline",
        },
        {
          q: "A casa de Karyna é perfeita para dias de tranquilidade com a família ou amigos. A casa tem muitas opções de lazer e toda a estrutura. O campinho e a piscina são perfeitos para divertir crianças e adultos. O condomínio é tranquilo e possui outras opções de lazer.",
          who: "Marcio",
        },
      ].map((r, i) => {
        const open = this.state.reviewOpen === i;
        const long = r.q.length > 260;
        return {
          ...r,
          initial: r.who.charAt(0),
          long,
          clamp: open ? "unset" : "7",
          more: open ? "Ver menos" : "Ver mais",
          toggle: () => this.setState({ reviewOpen: open ? -1 : i }),
        };
      }),
      revIdx: this.state.revIdx || 0,
      onRevScroll: (e) => this.onRevScroll(e),
      scrollRevTo: (idx) => this.scrollRevTo(idx),
      rb: (() => {
        const g = this.state.rbRun;
        if (!g) return { move: "none", hole: "none", cover: "none", squash: "none" };
        const n = g % 2 ? "A" : "B";
        const d = "6s";
        return {
          move: `rbMove${n} ${d} ease-in-out forwards`,
          hole: `rbHole${n} ${d} ease-out forwards`,
          cover: `rbCover${n} ${d} linear forwards`,
          squash: `rbSquash${n} ${d} linear forwards`,
        };
      })(),
      ctaRb: (() => {
        const g = this.state.ctaRun;
        if (!g) return { move: "none", squash: "none" };
        const n = g % 2 ? "A" : "B";
        return { move: `ctaMove${n} 2.6s ease-in-out forwards`, squash: `ctaSq${n} 2.6s linear forwards` };
      })(),
      cats: this.cats.map((c, i) => ({
        name: c.name,
        desc: c.desc || "",
        count: c.photos.length,
        bg: c.cover
          ? `url('/assets/${c.cover}') ${c.coverPos || "center"} / cover no-repeat`
          : "repeating-linear-gradient(135deg,#8c3a30 0 12px,#85342a 12px 24px)",
        open: () => this.openCat(i),
      })),
      catOpen: this.state.catOpen,
      catZoom: this.state.catZoom,
      catZoom2x: this.state.catZoom2x,
      openZoom: () => {
        const c = this.getCat(this.state.catIdx),
          phs = this.getActivePhotos(c, this.state.subIdx),
          pi = Math.min(this.state.photoIdx, phs.length - 1),
          ph = phs[pi];
        if (ph && ph.src && !ph.video) this.setState({ catZoom: true, catZoom2x: false });
      },
      closeZoom: () => this.setState({ catZoom: false, catZoom2x: false }),
      toggleZoom2x: (e) => {
        e && e.stopPropagation();
        this.setState((s) => ({ catZoom2x: !s.catZoom2x }));
      },
      closeCat: () => this.closeCat(),
      prevCat: () => this.stepCat(-1),
      nextCat: () => this.stepCat(1),
      prevPhoto: (e) => {
        e && e.stopPropagation();
        this.setState({ catZoom2x: false });
        this.stepPhoto(-1);
      },
      nextPhoto: (e) => {
        e && e.stopPropagation();
        this.setState({ catZoom2x: false });
        this.stepPhoto(1);
      },
      openAll: () => {
        this.lockScroll();
        this.setState({ catOpen: true, catZoom: false, catZoom2x: false, catIdx: -1, subIdx: 0, photoIdx: 0 });
      },
      cat: (() => {
        const n = this.cats.length,
          i = this.state.catIdx,
          c = this.getCat(i),
          hasSub = Array.isArray(c.subgroups) && c.subgroups.length > 0,
          si = hasSub ? Math.min(this.state.subIdx || 0, c.subgroups.length - 1) : 0,
          activeGroup = hasSub ? c.subgroups[si] : c,
          phs = activeGroup.photos,
          pi = Math.min(this.state.photoIdx, phs.length - 1),
          ph = phs[pi];
        const all = i === -1;
        const pad2 = (x) => String(x).padStart(2, "0");
        const tabPrefix =
          !hasSub && c.name === "Banheiros"
            ? { EN: "Bathroom", ES: "Baño" }[this.state.lang] || "Banheiro"
            : "";
        return {
          idx: i,
          name: c.name,
          items: activeGroup.items || c.items,
          tabs: hasSub
            ? c.subgroups.map((sg, j) => ({
                idx: j,
                name: sg.name,
                active: j === si,
                pick: () => this.setState({ subIdx: j, photoIdx: 0, catZoom: false, catZoom2x: false }),
              }))
            : tabPrefix
              ? phs.map((_, j) => ({
                  idx: j,
                  name: `${tabPrefix} ${j + 1}`,
                  active: j === pi,
                  pick: () => this.setState({ photoIdx: j, catZoom: false, catZoom2x: false }),
                }))
              : [],
          pos: all
            ? { EN: "all", ES: "todas" }[this.state.lang] || "todas"
            : `${i + 1} ${{ EN: "of", ES: "de" }[this.state.lang] || "de"} ${n}`,
          prevName: all ? this.cats[n - 1].name : this.cats[(i - 1 + n) % n].name,
          nextName: all ? this.cats[0].name : this.cats[(i + 1) % n].name,
          mainSrc: ph && ph.src ? ph.src : "",
          mainBg:
            ph && ph.src
              ? `url('${ph.src}') center / contain no-repeat, linear-gradient(rgba(43,29,23,.82),rgba(43,29,23,.82)), url('${ph.src}') center / cover no-repeat`
              : this.photoBg(ph),
          mainEmpty: !ph.src,
          isVideo: !!ph.video,
          mainVideo: ph.video || "",
          mainPoster: ph.video ? ph.src : "",
          mainLabel: ph.label || "",
          mainCap: !!ph.src && !!ph.label && !ph.video,
          mainTag: this.tr(ph.tag || ""),
          hasTag: !!ph.src && !!ph.tag,
          counter: `${pad2(pi + 1)} / ${pad2(phs.length)}`,
          thumbs: phs.map((t, j) => ({
            n: j + 1,
            vid: !!t.video,
            vidSrc: t.video || "",
            hasPoster: !!t.src,
            bg: t.src ? this.photoBg(t) : "#24100c",
            active: j === pi,
            ring: j === pi ? "2px solid #e3b48f" : "2px solid transparent",
            o: j === pi ? 1 : 0.55,
            pick: () => this.setState({ photoIdx: j }),
          })),
        };
      })(),
      lazer: this.cascade([
        {
          title: "Piscinas",
          photo: "piscina adulto e infantil",
          items: ["Piscina adulto e infantil privativa", "Piscina com cascata"],
          bg: "#f3ece2",
          fg: "#2b1d17",
        },
        {
          title: "Esportes",
          photo: "campo e quadras",
          items: ["Campo de futebol", "Quadras de vôlei e basquete", "Slackline"],
          bg: "#f3ece2",
          fg: "#2b1d17",
        },
        {
          title: "Crianças",
          photo: "parquinho",
          items: ["Parquinho infantil", "Muito espaço para brincar"],
          bg: "#f3ece2",
          fg: "#2b1d17",
        },
        {
          title: "Redário",
          photo: "redes",
          items: ["Redes para descansar à sombra, com o vento do litoral"],
          bg: "#f3ece2",
          fg: "#2b1d17",
        },
        {
          title: "Cozinha e fogo",
          photo: "churrasqueira / fogo de chão",
          items: ["Cozinha equipada", "Churrasqueira", "Fogo de chão"],
          bg: "#f3ece2",
          fg: "#2b1d17",
        },
        { title: "Salão de jogos", photo: "sinuca e totó", items: ["Sinuca", "Totó"], bg: "#f3ece2", fg: "#2b1d17" },
        {
          title: "Coelhos e pássaros",
          photo: "criação de coelhos",
          items: ["Criação de coelhos e pássaros, a parte favorita das crianças"],
          bg: "#7a2a21",
          fg: "#f6eee4",
        },
      ]),
      capacity: [
        { n: "4", label: "quartos com ar-condicionado" },
        { n: "4", label: "banheiros" },
        { n: "16", label: "hóspedes" },
        { n: "20", label: "com crianças pequenas" },
      ],
      rooms: ["Quarto 1", "Quarto 2", "Quarto 3", "Quarto 4"],
      gallery: [
        ["Redário", "4/5"],
        ["Coelhos", "1/1"],
        ["Campo de futebol", "4/3"],
        ["Fogo de chão", "4/5"],
        ["Salão de jogos", "4/3"],
        ["Quarto", "1/1"],
      ].map(([label, ratio]) => ({ label, ratio })),
      guide: [
        {
          n: "01",
          img: "/assets/guia-praia-barra-hq.webp",
          pos: "15% center",
          title: "Praia de Barra de Santo Antônio",
          photo: "Praia de Barra de Santo Antônio",
          text: "Praia paradisíaca e preservada, com coqueiros ao longo da orla e mar tranquilo. Por não ter estrutura de bar na areia, vale levar cadeiras, guarda-sol e cooler.",
        },
        {
          n: "02",
          img: "/assets/guia-rio-2.webp",
          pos: "22% center",
          title: "Rio Santo Antônio",
          photo: "Rio Santo Antônio",
          text: "O encontro do rio com o mar, ótimo para banho tranquilo com as crianças.",
        },
        {
          n: "03",
          img: "/assets/guia-carro-quebrado-2-hq.webp",
          pos: "28% center",
          title: "Praia de Carro Quebrado",
          photo: "Carro Quebrado",
          text: "Falésias coloridas e praia extensa, quase deserta.",
        },
        {
          n: "04",
          img: "/assets/guia-milagres.jpg",
          pos: "center",
          title: "São Miguel dos Milagres",
          photo: "São Miguel dos Milagres",
          text: "Destino imperdível do litoral norte de Alagoas, com piscinas naturais e passeios de jangada.",
        },
      ],
      testimonials: [
        {
          q: "Texto de exemplo: as crianças passaram o dia entre a piscina e os coelhos.",
          who: "NOME DO HÓSPEDE · CIDADE",
        },
        { q: "Texto de exemplo: casa ampla, ventilada, cabe a família toda.", who: "NOME DO HÓSPEDE · CIDADE" },
        { q: "Texto de exemplo: fogo de chão à noite e praia de manhã.", who: "NOME DO HÓSPEDE · CIDADE" },
      ],
      faq: faqData.map(([q, a], i) => ({
        q,
        a,
        open: faq === i,
        sign: faq === i ? "–" : "+",
        toggle: () => this.setState({ faq: faq === i ? -1 : i }),
      })),
    };
  }
}

export const defaultProps = { showTestimonials: true, calendarMonths: 2 };

export function template(v) {
  return (
    <>
      <div style={__css("min-height:100vh;background:#f3ece2")}>
        <header
          style={__css(
            `position:fixed;top:0;left:0;right:0;z-index:20;background:${v.navBg ?? ""};backdrop-filter:${v.navBlur ?? ""};-webkit-backdrop-filter:${v.navBlur ?? ""};border-bottom:1px solid ${v.navBorder ?? ""};transition:background-color .25s,border-color .25s`,
          )}
        >
          <div
            className={"vb-hd-in"}
            style={__css(
              "max-width:1240px;margin:0 auto;padding:12px 24px;display:flex;align-items:center;justify-content:space-between;gap:20px",
            )}
          >
            <a
              href={"#topo"}
              aria-label={"Villa Bosque, voltar ao topo"}
              style={__css(
                `text-decoration:none;color:${v.navLogo ?? ""};display:flex;flex-direction:column;align-items:center;line-height:1;flex:none`,
              )}
            >
              <span
                aria-hidden={"true"}
                className={"vb-logo-sub"}
                style={__css("font:300 10px 'Montserrat',sans-serif;letter-spacing:.5em;padding-left:.5em")}
              >
                {"VILLA"}
              </span>
              <span
                aria-hidden={"true"}
                className={"vb-logo-main"}
                style={__css(
                  "font-family:'IM Fell English',serif;font-size:32px;line-height:.95;letter-spacing:-.03em;margin-top:2px",
                )}
              >
                {"Bosque"}
              </span>
            </a>
            {v.wide ? (
              <>
                <nav style={__css("display:flex;gap:30px;font-size:14px;white-space:nowrap")}>
                  <a href={"#sobre"} style={__css(`color:${v.navLink ?? ""};text-decoration:none`)}>
                    {"Sobre"}
                  </a>
                  <a href={"#lazer"} style={__css(`color:${v.navLink ?? ""};text-decoration:none`)}>
                    {"Galeria"}
                  </a>
                  <a href={"#reserva"} style={__css(`color:${v.navLink ?? ""};text-decoration:none`)}>
                    {"Reserva"}
                  </a>
                  <a href={"#localizacao"} style={__css(`color:${v.navLink ?? ""};text-decoration:none`)}>
                    {"Localização"}
                  </a>
                  <a href={"#faq"} style={__css(`color:${v.navLink ?? ""};text-decoration:none`)}>
                    {"Dúvidas"}
                  </a>
                </nav>
              </>
            ) : null}
            <div className={"vb-hd-act"} style={__css("display:flex;align-items:center;gap:14px;flex:none;white-space:nowrap")}>
              <div className={"vb-langs"} style={__css("display:flex;gap:2px;font:700 11px 'Courier Prime',monospace")}>
                {(Array.isArray(v.langs) ? v.langs : []).map((l, $index) => (
                  <React.Fragment key={$index}>
                    <span
                      onClick={l.click}
                      style={__css(
                        `padding:5px 6px;cursor:pointer;color:${l.color ?? ""};border-bottom:1.5px solid ${l.line ?? ""}`,
                      )}
                    >
                      {__t(l.code)}
                    </span>
                  </React.Fragment>
                ))}
              </div>
              <a
                className={"shine vb-hd-cta"}
                href={"#reserva"}
                style={__css(
                  "background:#7a2a21;color:#f6eee4;font-size:13px;font-weight:600;padding:10px 18px;border-radius:0;text-decoration:none",
                )}
              >
                {"Ver datas"}
              </a>
            </div>
          </div>
        </header>
        <section
          id={"topo"}
          style={__css(
            "position:relative;min-height:100vh;min-height:100svh;display:flex;align-items:center;justify-content:center;background:#5e4a3a url('/assets/hero-chacara-2.webp') center 60%/cover no-repeat",
          )}
        >
          <div
            style={__css("position:absolute;inset:0;background:linear-gradient(rgba(36,20,14,.58),rgba(36,20,14,.66))")}
          />
          <div
            className={"vb-hero-in"}
            style={__css(
              "position:relative;width:100%;max-width:1000px;margin:0 auto;padding:clamp(64px,9vw,112px) 24px;display:flex;flex-direction:column;align-items:center;text-align:center",
            )}
          >
            <span
              aria-hidden={"true"}
              style={__css(
                "font:300 clamp(14px,2vw,26px) 'Montserrat',sans-serif;letter-spacing:.5em;padding-left:.5em;color:#fbf3ea;line-height:1",
              )}
            >
              {"VILLA"}
            </span>
            <h1
              aria-label={"Villa Bosque"}
              className={"vb-hero-h1"}
              style={__css(
                "margin:clamp(2px,.6vw,8px) 0 0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(84px,15vw,192px);line-height:.95;letter-spacing:-.03em;color:#fbf3ea;display:flex;align-items:baseline",
              )}
            >
              {"Bosque"}
            </h1>
            <div style={__css("margin-top:clamp(8px,1.2vw,16px)")}>
              <svg
                aria-hidden={"true"}
                viewBox={"0 0 100 30"}
                style={__css("display:block;width:clamp(90px,11vw,160px);height:auto")}
              >
                <path d={"M4 30 H96"} stroke={"#8a9a5b"} strokeWidth={"1.2"} opacity={".6"} />
                <path d={"M38 30 L38 22.3"} stroke={"#8a9a5b"} strokeWidth={"1.6"} strokeLinecap={"round"} />
                <path d={"M38 8 C31 16.8 31 23.4 38 23.4 C45 23.4 45 16.8 38 8z"} fill={"#8a9a5b"} />
                <path
                  d={"M50 30 L50 20.200000000000003"}
                  stroke={"#8a9a5b"}
                  strokeWidth={"1.6"}
                  strokeLinecap={"round"}
                />
                <path d={"M50 2 C43 13.2 43 21.6 50 21.6 C57 21.6 57 13.2 50 2z"} fill={"#8a9a5b"} />
                <path d={"M62 30 L62 23.0"} stroke={"#8a9a5b"} strokeWidth={"1.6"} strokeLinecap={"round"} />
                <path d={"M62 10 C55 18.0 55 24.0 62 24.0 C69 24.0 69 18.0 62 10z"} fill={"#8a9a5b"} />
              </svg>
            </div>
            <span
              className={"vb-hero-loc"}
              style={__css(
                "margin-top:clamp(20px,2.6vw,32px);font:300 clamp(13px,1.5vw,18px) 'Montserrat',sans-serif;letter-spacing:.32em;padding-left:.32em;color:#fbf3ea",
              )}
            >
              {"BARRA DE SANTO ANTÔNIO · ALAGOAS"}
            </span>
            <div
              className={"vb-hero-btns"}
              style={__css(
                "margin-top:clamp(28px,3.4vw,44px);display:flex;flex-wrap:wrap;justify-content:center;gap:14px",
              )}
            >
              <a
                className={"shine"}
                href={v.waContact}
                target={"_blank"}
                style={__css(
                  "background:#7a2a21;color:#f6eee4;font-family:'Montserrat',sans-serif;font-weight:400;font-size:16px;padding:16px 34px;border-radius:0;text-decoration:none",
                )}
              >
                {"Falar no WhatsApp"}
              </a>
              <a
                className={"shine"}
                href={"#reserva"}
                style={__css(
                  "border:1px solid rgba(251,243,234,.75);color:#fbf3ea;font-family:'Montserrat',sans-serif;font-weight:400;font-size:16px;padding:16px 34px;border-radius:0;text-decoration:none",
                )}
              >
                {"Ver datas livres"}
              </a>
            </div>
          </div>
        </section>
        <section id={"sobre"} style={__css("scroll-margin-top:0;position:relative;height:198vh")}>
          <div className={"vb-sobre-sticky"} style={__css("position:sticky;top:0;height:100vh;display:flex;align-items:center;overflow:hidden")}>
            <div
              aria-hidden={"true"}
              style={__css(`position:absolute;inset:0;pointer-events:none;z-index:${v.leafZ ?? ""}`)}
            >
              {(Array.isArray(v.leaves) ? v.leaves : []).map((lf, $index) => (
                <React.Fragment key={$index}>
                  <div
                    className={"leaf-anim"}
                    style={__css(
                      `position:absolute;left:0;top:${lf.y ?? ""};width:${lf.s ?? ""}px;height:${lf.s ?? ""}px;z-index:${lf.z ?? ""};transform:translateX(-14vw);will-change:transform;animation:leafX ${lf.dur ?? ""} linear ${lf.delay ?? ""} infinite`,
                    )}
                  >
                    <div
                      className={"leaf-anim"}
                      style={__css(
                        `width:100%;height:100%;--amp:${lf.amp ?? ""};will-change:transform;animation:leafBob ${lf.bob ?? ""} ease-in-out ${lf.delay ?? ""} infinite alternate`,
                      )}
                    >
                      <div
                        className={"leaf-anim"}
                        style={__css(
                          `width:100%;height:100%;will-change:transform;animation:leafSway ${lf.f ?? ""} ease-in-out ${lf.delay ?? ""} infinite alternate`,
                        )}
                      >
                        <svg viewBox={"0 0 24 24"} width={"100%"} height={"100%"}>
                          <path
                            d={"M12 1.5C6 5 3.5 11 5.5 21.5 13.5 19.5 19 13.5 18.5 7 18.2 3.8 15.5 1.8 12 1.5z"}
                            fill={lf.c}
                          />
                          <path
                            d={"M6 21C9 14 12 9 16 4.5"}
                            fill={"none"}
                            stroke={"rgba(255,255,255,.35)"}
                            strokeWidth={"1"}
                            strokeLinecap={"round"}
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div
              className={"vb-sobre-in"}
              style={__css(
                "position:relative;z-index:1;max-width:1240px;width:100%;margin:0 auto;padding:clamp(72px,9vh,96px) 24px 32px",
              )}
            >
              <div className={"vb-sobre-stack"} style={__css("display:flex;flex-direction:column;gap:clamp(22px,3.2vh,44px)")}>
                <span
                  data-about-eyebrow={"1"}
                  style={__css(
                    `font:700 13px 'Courier Prime',monospace;letter-spacing:.2em;text-transform:uppercase;color:#8a4f37;opacity:${v.aboutEyebrowO ?? ""};transition:opacity .4s ease-out`,
                  )}
                >
                  {"A casa"}
                </span>
                <h2
                  translate={"no"}
                  aria-label={v.aboutTitle}
                  className={"vb-sobre-h2"}
                  style={__css(
                    "margin:0;max-width:1080px;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(34px,4.8vw,74px);line-height:1.04;letter-spacing:-.01em",
                  )}
                >
                  {(Array.isArray(v.aboutWords) ? v.aboutWords : []).map((w, $index) => (
                    <React.Fragment key={$index}>
                      <span
                        aria-hidden={"true"}
                        style={__css(
                          "display:inline-block;overflow:hidden;vertical-align:top;padding:.06em 0 .1em;margin:-.06em 0 -.1em",
                        )}
                      >
                        <span
                          data-about-word={$index}
                          style={__css(
                            `display:inline-block;color:${w.color ?? ""};transform:${w.tf ?? ""};will-change:transform;transition:transform .8s cubic-bezier(.16,1,.3,1) ${w.delay ?? "0ms"},color .6s ease-out ${w.delay ?? "0ms"}`,
                          )}
                        >
                          {__t(w.t)}
                        </span>
                      </span>{" "}
                    </React.Fragment>
                  ))}
                </h2>
                <p
                  translate={"no"}
                  aria-label={v.aboutBody}
                  className={"vb-sobre-p"}
                  style={__css(
                    "margin:clamp(14px,2.2vh,28px) 0 0;align-self:flex-end;max-width:960px;font-family:'Courier Prime',monospace;font-size:clamp(15px,1.35vw,19px);line-height:1.58;text-wrap:pretty",
                  )}
                >
                  {(Array.isArray(v.aboutBodyWords) ? v.aboutBodyWords : []).map((w, $index) => (
                    <React.Fragment key={$index}>
                      <span aria-hidden={"true"} data-about-body={$index} style={__css(`color:${w.color ?? ""}`)}>
                        {__t(w.t)}{" "}
                      </span>
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          id={"quartos"}
          style={__css("scroll-margin-top:70px;position:relative;z-index:3;overflow-x:clip;overflow-y:visible")}
        >
          <svg
            className={"nat-sway"}
            aria-hidden={"true"}
            viewBox={"0 0 300 400"}
            style={__css(
              "position:absolute;left:-20px;top:clamp(-150px,-11vw,-70px);width:clamp(180px,26vw,380px);height:auto;pointer-events:none;overflow:visible",
            )}
          >
            <g
              style={__css(
                "transform-box:view-box;transform-origin:-6px -6px;animation:palmA 5.0s ease-in-out 0s infinite alternate",
              )}
            >
              <path d={"M8.6 -7.0Q26.3 9.4 43.3 34.6Q32.6 4.2 8.6 -7.0z"} fill={"#6b7a4a"} />
              <path d={"M8.6 -7.0Q28.4 -14.5 41.5 -7.7Q28.3 -22.7 8.6 -7.0z"} fill={"#4d5a3c"} />
              <path d={"M19.5 -7.3Q38.3 11.0 56.1 39.1Q44.6 6.0 19.5 -7.3z"} fill={"#4d5a3c"} />
              <path d={"M19.5 -7.3Q41.3 -14.9 56.0 -6.5Q41.5 -22.9 19.5 -7.3z"} fill={"#6b7a4a"} />
              <path d={"M30.4 -7.1Q50.1 13.0 68.5 43.9Q56.4 8.3 30.4 -7.1z"} fill={"#6b7a4a"} />
              <path d={"M30.4 -7.1Q54.1 -14.7 70.2 -4.8Q54.5 -22.5 30.4 -7.1z"} fill={"#4d5a3c"} />
              <path d={"M41.3 -6.5Q61.6 15.3 80.4 48.8Q67.9 10.9 41.3 -6.5z"} fill={"#4d5a3c"} />
              <path d={"M41.3 -6.5Q66.7 -13.8 84.2 -2.4Q67.4 -21.5 41.3 -6.5z"} fill={"#6b7a4a"} />
              <path d={"M52.2 -5.5Q72.8 18.0 91.8 53.7Q79.1 13.8 52.2 -5.5z"} fill={"#6b7a4a"} />
              <path d={"M52.2 -5.5Q79.1 -12.3 97.8 0.5Q80.0 -19.8 52.2 -5.5z"} fill={"#4d5a3c"} />
              <path d={"M63.1 -4.0Q83.7 20.9 102.6 58.5Q90.0 16.9 63.1 -4.0z"} fill={"#4d5a3c"} />
              <path d={"M63.1 -4.0Q91.2 -10.2 110.9 4.0Q92.4 -17.5 63.1 -4.0z"} fill={"#6b7a4a"} />
              <path d={"M74.1 -2.2Q94.3 24.0 113.0 63.1Q100.5 20.3 74.1 -2.2z"} fill={"#6b7a4a"} />
              <path d={"M74.1 -2.2Q103.0 -7.5 123.5 7.8Q104.5 -14.6 74.1 -2.2z"} fill={"#4d5a3c"} />
              <path d={"M85.0 0.1Q104.7 27.3 122.9 67.4Q110.9 23.8 85.0 0.1z"} fill={"#4d5a3c"} />
              <path d={"M85.0 0.1Q114.6 -4.2 135.6 12.1Q116.2 -11.1 85.0 0.1z"} fill={"#6b7a4a"} />
              <path d={"M96.0 2.9Q114.8 30.6 132.4 71.4Q120.9 27.4 96.0 2.9z"} fill={"#6b7a4a"} />
              <path d={"M96.0 2.9Q125.8 -0.5 147.1 16.7Q127.6 -7.2 96.0 2.9z"} fill={"#4d5a3c"} />
              <path d={"M107.0 6.0Q124.7 34.2 141.6 75.0Q130.8 31.1 107.0 6.0z"} fill={"#4d5a3c"} />
              <path d={"M107.0 6.0Q136.6 3.7 158.0 21.5Q138.6 -2.8 107.0 6.0z"} fill={"#6b7a4a"} />
              <path d={"M117.9 9.6Q134.5 37.8 150.5 78.3Q140.5 34.9 117.9 9.6z"} fill={"#6b7a4a"} />
              <path d={"M117.9 9.6Q147.2 8.4 168.4 26.5Q149.3 2.1 117.9 9.6z"} fill={"#4d5a3c"} />
              <path d={"M128.9 13.6Q144.1 41.5 159.1 81.3Q150.0 38.8 128.9 13.6z"} fill={"#4d5a3c"} />
              <path d={"M128.9 13.6Q157.4 13.4 178.2 31.6Q159.6 7.3 128.9 13.6z"} fill={"#6b7a4a"} />
              <path d={"M139.9 18.0Q153.6 45.3 167.6 83.9Q159.5 42.8 139.9 18.0z"} fill={"#6b7a4a"} />
              <path d={"M139.9 18.0Q167.3 18.8 187.4 36.9Q169.6 12.9 139.9 18.0z"} fill={"#4d5a3c"} />
              <path d={"M151.0 22.9Q163.1 49.2 176.0 86.2Q168.9 47.0 151.0 22.9z"} fill={"#4d5a3c"} />
              <path d={"M151.0 22.9Q176.9 24.5 196.3 42.2Q179.4 18.9 151.0 22.9z"} fill={"#6b7a4a"} />
              <path d={"M162.0 28.2Q172.6 53.3 184.4 88.4Q178.2 51.2 162.0 28.2z"} fill={"#6b7a4a"} />
              <path d={"M162.0 28.2Q186.4 30.6 204.7 47.7Q188.9 25.1 162.0 28.2z"} fill={"#4d5a3c"} />
              <path d={"M173.0 33.9Q182.1 57.6 192.8 90.5Q187.7 55.7 173.0 33.9z"} fill={"#4d5a3c"} />
              <path d={"M173.0 33.9Q195.6 36.9 212.8 53.2Q198.2 31.7 173.0 33.9z"} fill={"#6b7a4a"} />
              <path d={"M184.1 40.0Q191.7 62.2 201.3 92.5Q197.1 60.4 184.1 40.0z"} fill={"#6b7a4a"} />
              <path d={"M184.1 40.0Q204.7 43.6 220.7 58.8Q207.3 38.5 184.1 40.0z"} fill={"#4d5a3c"} />
              <path d={"M195.1 46.6Q201.4 67.0 210.0 94.7Q206.7 65.3 195.1 46.6z"} fill={"#4d5a3c"} />
              <path d={"M195.1 46.6Q213.8 50.5 228.4 64.6Q216.4 45.7 195.1 46.6z"} fill={"#6b7a4a"} />
              <path d={"M206.2 53.6Q211.2 72.1 218.8 97.1Q216.3 70.6 206.2 53.6z"} fill={"#6b7a4a"} />
              <path d={"M206.2 53.6Q222.8 57.8 236.0 70.6Q225.4 53.1 206.2 53.6z"} fill={"#4d5a3c"} />
              <path d={"M217.3 61.0Q221.1 77.6 227.8 99.8Q226.1 76.2 217.3 61.0z"} fill={"#4d5a3c"} />
              <path d={"M217.3 61.0Q231.8 65.3 243.7 76.7Q234.4 60.8 217.3 61.0z"} fill={"#6b7a4a"} />
              <path d={"M228.4 68.9Q231.1 83.5 237.0 102.9Q236.0 82.2 228.4 68.9z"} fill={"#6b7a4a"} />
              <path d={"M228.4 68.9Q240.8 73.1 251.4 83.1Q243.5 68.8 228.4 68.9z"} fill={"#4d5a3c"} />
              <path d={"M239.5 77.1Q241.7 91.2 247.2 109.9Q246.5 90.0 239.5 77.1z"} fill={"#4d5a3c"} />
              <path d={"M239.5 77.1Q251.3 81.5 261.4 91.3Q254.0 77.4 239.5 77.1z"} fill={"#6b7a4a"} />
              <path d={"M250.6 85.8Q252.5 99.5 257.7 117.9Q257.2 98.5 250.6 85.8z"} fill={"#6b7a4a"} />
              <path d={"M250.6 85.8Q262.0 90.4 271.9 100.1Q264.7 86.4 250.6 85.8z"} fill={"#4d5a3c"} />
              <path d={"M261.7 94.9Q263.3 108.3 268.2 126.2Q267.8 107.4 261.7 94.9z"} fill={"#4d5a3c"} />
              <path d={"M261.7 94.9Q272.8 99.6 282.4 109.3Q275.4 95.8 261.7 94.9z"} fill={"#6b7a4a"} />
              <path d={"M272.9 104.5Q274.2 117.6 278.7 135.0Q278.5 116.7 272.9 104.5z"} fill={"#6b7a4a"} />
              <path d={"M272.9 104.5Q283.6 109.3 292.9 118.9Q286.2 105.6 272.9 104.5z"} fill={"#4d5a3c"} />
              <path d={"M284.0 114.5Q285.1 127.2 289.3 144.2Q289.3 126.4 284.0 114.5z"} fill={"#4d5a3c"} />
              <path d={"M284.0 114.5Q294.3 119.3 303.4 128.8Q296.9 115.9 284.0 114.5z"} fill={"#6b7a4a"} />
              <path
                d={"M-6 -6Q140 -20 290 120"}
                fill={"none"}
                stroke={"#4a5532"}
                strokeWidth={"2.4"}
                strokeLinecap={"round"}
              />
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:-6px -6px;animation:palmB 4.2s ease-in-out -1.2s infinite alternate",
              )}
            >
              <path d={"M5.5 0.9Q11.3 24.2 21.6 55.3Q19.1 21.9 5.5 0.9z"} fill={"#8a9a5b"} />
              <path d={"M5.5 0.9Q26.0 6.6 42.9 21.8Q29.9 -0.6 5.5 0.9z"} fill={"#5b6b3e"} />
              <path d={"M14.7 7.0Q20.5 32.5 30.8 66.8Q28.2 30.4 14.7 7.0z"} fill={"#5b6b3e"} />
              <path d={"M14.7 7.0Q37.0 13.7 55.3 31.3Q41.1 6.8 14.7 7.0z"} fill={"#8a9a5b"} />
              <path d={"M23.7 13.6Q29.3 41.0 39.4 78.1Q37.0 39.2 23.7 13.6z"} fill={"#8a9a5b"} />
              <path d={"M23.7 13.6Q47.7 21.3 67.1 41.2Q51.9 14.7 23.7 13.6z"} fill={"#5b6b3e"} />
              <path d={"M32.7 20.5Q37.9 49.7 47.7 89.3Q45.4 48.1 32.7 20.5z"} fill={"#5b6b3e"} />
              <path d={"M32.7 20.5Q57.9 29.4 78.3 51.4Q62.2 23.0 32.7 20.5z"} fill={"#8a9a5b"} />
              <path d={"M41.5 28.0Q46.2 58.6 55.5 100.1Q53.6 57.1 41.5 28.0z"} fill={"#8a9a5b"} />
              <path d={"M41.5 28.0Q67.7 37.9 88.8 61.8Q72.1 31.8 41.5 28.0z"} fill={"#5b6b3e"} />
              <path d={"M50.2 35.8Q54.2 67.4 62.9 110.5Q61.5 66.2 50.2 35.8z"} fill={"#5b6b3e"} />
              <path d={"M50.2 35.8Q77.0 46.9 98.6 72.3Q81.4 41.0 50.2 35.8z"} fill={"#8a9a5b"} />
              <path d={"M58.8 44.1Q62.0 76.4 70.1 120.4Q69.1 75.3 58.8 44.1z"} fill={"#8a9a5b"} />
              <path d={"M58.8 44.1Q85.8 56.1 107.6 82.8Q90.3 50.5 58.8 44.1z"} fill={"#5b6b3e"} />
              <path d={"M67.3 52.8Q69.7 85.3 77.1 129.7Q76.6 84.4 67.3 52.8z"} fill={"#5b6b3e"} />
              <path d={"M67.3 52.8Q94.2 65.7 115.8 93.2Q98.6 60.3 67.3 52.8z"} fill={"#8a9a5b"} />
              <path d={"M75.6 62.0Q77.1 94.3 83.8 138.5Q83.9 93.6 75.6 62.0z"} fill={"#8a9a5b"} />
              <path d={"M75.6 62.0Q102.0 75.6 123.4 103.5Q106.5 70.4 75.6 62.0z"} fill={"#5b6b3e"} />
              <path d={"M83.9 71.6Q84.5 103.3 90.5 146.8Q91.1 102.7 83.9 71.6z"} fill={"#5b6b3e"} />
              <path d={"M83.9 71.6Q109.4 85.7 130.2 113.7Q113.9 80.7 83.9 71.6z"} fill={"#8a9a5b"} />
              <path d={"M92.0 81.6Q91.8 112.4 97.0 154.6Q98.2 112.0 92.0 81.6z"} fill={"#8a9a5b"} />
              <path d={"M92.0 81.6Q116.4 96.0 136.4 123.7Q120.9 91.3 92.0 81.6z"} fill={"#5b6b3e"} />
              <path d={"M100.0 92.1Q99.0 121.6 103.6 162.0Q105.3 121.2 100.0 92.1z"} fill={"#5b6b3e"} />
              <path d={"M100.0 92.1Q123.0 106.5 142.1 133.5Q127.4 102.0 100.0 92.1z"} fill={"#8a9a5b"} />
              <path d={"M107.9 103.0Q106.2 130.9 110.2 169.2Q112.3 130.7 107.9 103.0z"} fill={"#8a9a5b"} />
              <path d={"M107.9 103.0Q129.3 117.3 147.2 143.2Q133.7 113.0 107.9 103.0z"} fill={"#5b6b3e"} />
              <path d={"M115.6 114.4Q113.3 140.4 116.8 176.2Q119.3 140.2 115.6 114.4z"} fill={"#5b6b3e"} />
              <path d={"M115.6 114.4Q135.3 128.3 152.0 152.8Q139.6 124.2 115.6 114.4z"} fill={"#8a9a5b"} />
              <path d={"M123.3 126.2Q120.5 150.1 123.4 183.1Q126.3 150.1 123.3 126.2z"} fill={"#8a9a5b"} />
              <path d={"M123.3 126.2Q141.0 139.6 156.4 162.4Q145.3 135.6 123.3 126.2z"} fill={"#5b6b3e"} />
              <path d={"M130.8 138.4Q127.6 160.1 130.2 190.2Q133.3 160.2 130.8 138.4z"} fill={"#5b6b3e"} />
              <path d={"M130.8 138.4Q146.5 151.1 160.6 172.0Q150.8 147.3 130.8 138.4z"} fill={"#8a9a5b"} />
              <path d={"M138.2 151.1Q134.7 170.5 137.0 197.5Q140.2 170.6 138.2 151.1z"} fill={"#8a9a5b"} />
              <path d={"M138.2 151.1Q152.0 162.9 164.6 181.8Q156.1 159.3 138.2 151.1z"} fill={"#5b6b3e"} />
              <path d={"M145.5 164.2Q141.9 181.2 143.9 205.1Q147.2 181.5 145.5 164.2z"} fill={"#5b6b3e"} />
              <path d={"M145.5 164.2Q157.3 175.0 168.5 191.8Q161.3 171.6 145.5 164.2z"} fill={"#8a9a5b"} />
              <path d={"M152.7 177.7Q149.0 192.5 150.8 213.3Q154.1 192.8 152.7 177.7z"} fill={"#8a9a5b"} />
              <path d={"M152.7 177.7Q162.5 187.5 172.4 202.1Q166.5 184.3 152.7 177.7z"} fill={"#5b6b3e"} />
              <path d={"M159.7 191.7Q156.0 205.1 157.6 223.9Q161.0 205.4 159.7 191.7z"} fill={"#5b6b3e"} />
              <path d={"M159.7 191.7Q168.4 200.9 177.5 214.2Q172.3 197.8 159.7 191.7z"} fill={"#8a9a5b"} />
              <path d={"M166.7 206.2Q162.8 219.0 164.3 237.4Q167.6 219.4 166.7 206.2z"} fill={"#8a9a5b"} />
              <path d={"M166.7 206.2Q175.0 215.2 183.7 228.3Q178.8 212.3 166.7 206.2z"} fill={"#5b6b3e"} />
              <path d={"M173.5 221.0Q169.6 233.5 170.8 251.3Q174.2 233.9 173.5 221.0z"} fill={"#5b6b3e"} />
              <path d={"M173.5 221.0Q181.4 230.0 189.8 242.8Q185.1 227.2 173.5 221.0z"} fill={"#8a9a5b"} />
              <path d={"M180.2 236.3Q176.2 248.3 177.3 265.6Q180.7 248.8 180.2 236.3z"} fill={"#8a9a5b"} />
              <path d={"M180.2 236.3Q187.8 245.1 195.8 257.7Q191.4 242.5 180.2 236.3z"} fill={"#5b6b3e"} />
              <path d={"M186.8 252.1Q182.8 263.6 183.7 280.4Q187.0 264.1 186.8 252.1z"} fill={"#5b6b3e"} />
              <path d={"M186.8 252.1Q194.0 260.7 201.8 273.0Q197.5 258.2 186.8 252.1z"} fill={"#8a9a5b"} />
              <path
                d={"M-6 -6Q110 60 190 260"}
                fill={"none"}
                stroke={"#4a5532"}
                strokeWidth={"2.4"}
                strokeLinecap={"round"}
              />
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:-6px -6px;animation:palmA 5.6s ease-in-out -2.1s infinite alternate",
              )}
            >
              <path d={"M11.5 -10.1Q26.4 0.6 40.9 17.4Q32.0 -5.3 11.5 -10.1z"} fill={"#4d5a3c"} />
              <path d={"M11.5 -10.1Q25.7 -17.7 33.8 -14.9Q24.0 -25.7 11.5 -10.1z"} fill={"#5b6b3e"} />
              <path d={"M28.6 -13.7Q45.1 -1.7 60.7 17.6Q50.6 -7.4 28.6 -13.7z"} fill={"#5b6b3e"} />
              <path d={"M28.6 -13.7Q44.4 -22.1 53.7 -18.2Q43.0 -30.0 28.6 -13.7z"} fill={"#4d5a3c"} />
              <path d={"M45.5 -16.7Q63.3 -3.6 79.8 18.0Q68.9 -9.1 45.5 -16.7z"} fill={"#4d5a3c"} />
              <path d={"M45.5 -16.7Q62.8 -25.8 73.4 -20.9Q61.6 -33.5 45.5 -16.7z"} fill={"#5b6b3e"} />
              <path d={"M62.3 -19.3Q81.1 -5.0 98.2 18.5Q86.6 -10.3 62.3 -19.3z"} fill={"#5b6b3e"} />
              <path d={"M62.3 -19.3Q80.9 -28.7 92.5 -22.9Q80.0 -36.2 62.3 -19.3z"} fill={"#4d5a3c"} />
              <path d={"M78.9 -21.3Q98.3 -6.1 115.8 19.0Q103.8 -11.1 78.9 -21.3z"} fill={"#4d5a3c"} />
              <path d={"M78.9 -21.3Q98.6 -30.8 111.1 -24.1Q97.9 -38.2 78.9 -21.3z"} fill={"#5b6b3e"} />
              <path d={"M95.5 -22.9Q115.0 -6.9 132.5 19.3Q120.4 -11.6 95.5 -22.9z"} fill={"#5b6b3e"} />
              <path d={"M95.5 -22.9Q115.8 -32.1 129.0 -24.8Q115.4 -39.3 95.5 -22.9z"} fill={"#4d5a3c"} />
              <path d={"M111.9 -24.0Q131.1 -7.4 148.4 19.4Q136.5 -11.9 111.9 -24.0z"} fill={"#4d5a3c"} />
              <path d={"M111.9 -24.0Q132.6 -32.7 146.2 -24.8Q132.4 -39.7 111.9 -24.0z"} fill={"#5b6b3e"} />
              <path d={"M128.2 -24.5Q146.8 -7.7 163.5 19.3Q152.0 -11.9 128.2 -24.5z"} fill={"#5b6b3e"} />
              <path d={"M128.2 -24.5Q148.9 -32.6 162.7 -24.4Q148.9 -39.3 128.2 -24.5z"} fill={"#4d5a3c"} />
              <path d={"M144.4 -24.6Q161.9 -7.7 177.9 18.8Q167.1 -11.7 144.4 -24.6z"} fill={"#4d5a3c"} />
              <path d={"M144.4 -24.6Q164.7 -31.7 178.4 -23.4Q164.9 -38.3 144.4 -24.6z"} fill={"#5b6b3e"} />
              <path d={"M160.4 -24.1Q176.6 -7.5 191.6 18.1Q181.7 -11.3 160.4 -24.1z"} fill={"#5b6b3e"} />
              <path d={"M160.4 -24.1Q180.0 -30.3 193.4 -22.0Q180.4 -36.6 160.4 -24.1z"} fill={"#4d5a3c"} />
              <path d={"M176.3 -23.2Q190.9 -7.1 204.8 17.2Q195.9 -10.7 176.3 -23.2z"} fill={"#4d5a3c"} />
              <path d={"M176.3 -23.2Q194.8 -28.3 207.6 -20.2Q195.4 -34.4 176.3 -23.2z"} fill={"#5b6b3e"} />
              <path d={"M192.1 -21.8Q205.0 -6.5 217.6 16.1Q209.9 -9.8 192.1 -21.8z"} fill={"#5b6b3e"} />
              <path d={"M192.1 -21.8Q209.3 -25.7 221.3 -18.1Q210.0 -31.6 192.1 -21.8z"} fill={"#4d5a3c"} />
              <path d={"M207.8 -19.8Q218.8 -5.6 230.2 14.9Q223.6 -8.7 207.8 -19.8z"} fill={"#4d5a3c"} />
              <path d={"M207.8 -19.8Q223.3 -22.7 234.4 -15.7Q224.2 -28.3 207.8 -19.8z"} fill={"#5b6b3e"} />
              <path d={"M223.3 -17.4Q232.5 -4.4 242.5 13.9Q237.2 -7.3 223.3 -17.4z"} fill={"#5b6b3e"} />
              <path d={"M223.3 -17.4Q237.1 -19.2 247.2 -13.0Q238.1 -24.7 223.3 -17.4z"} fill={"#4d5a3c"} />
              <path d={"M238.8 -14.5Q246.1 -2.8 254.8 13.1Q250.7 -5.5 238.8 -14.5z"} fill={"#4d5a3c"} />
              <path d={"M238.8 -14.5Q250.7 -15.4 259.6 -10.0Q251.8 -20.6 238.8 -14.5z"} fill={"#5b6b3e"} />
              <path d={"M254.1 -11.1Q259.7 -0.9 267.1 12.6Q264.1 -3.3 254.1 -11.1z"} fill={"#5b6b3e"} />
              <path d={"M254.1 -11.1Q264.1 -11.2 271.8 -6.7Q265.3 -16.1 254.1 -11.1z"} fill={"#4d5a3c"} />
              <path d={"M269.2 -7.1Q274.0 2.5 280.8 15.0Q278.4 0.2 269.2 -7.1z"} fill={"#4d5a3c"} />
              <path d={"M269.2 -7.1Q278.5 -6.8 285.7 -2.6Q279.8 -11.6 269.2 -7.1z"} fill={"#5b6b3e"} />
              <path d={"M284.3 -2.7Q288.7 6.7 295.1 19.0Q292.9 4.6 284.3 -2.7z"} fill={"#5b6b3e"} />
              <path d={"M284.3 -2.7Q293.2 -2.1 300.3 2.2Q294.6 -6.6 284.3 -2.7z"} fill={"#4d5a3c"} />
              <path d={"M299.2 2.2Q303.2 11.4 309.2 23.5Q307.2 9.5 299.2 2.2z"} fill={"#4d5a3c"} />
              <path d={"M299.2 2.2Q307.8 3.0 314.8 7.5Q309.3 -1.2 299.2 2.2z"} fill={"#5b6b3e"} />
              <path d={"M314.0 7.6Q317.6 16.7 323.2 28.4Q321.5 14.9 314.0 7.6z"} fill={"#5b6b3e"} />
              <path d={"M314.0 7.6Q322.3 8.7 329.1 13.2Q323.8 4.6 314.0 7.6z"} fill={"#4d5a3c"} />
              <path
                d={"M-6 -6Q170 -50 320 10"}
                fill={"none"}
                stroke={"#4a5532"}
                strokeWidth={"2.4"}
                strokeLinecap={"round"}
              />
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:-6px -6px;animation:palmB 4.8s ease-in-out -0.6s infinite alternate",
              )}
            >
              <path d={"M-0.5 5.9Q-7.5 27.2 -5.3 57.7Q0.7 27.9 -0.5 5.9z"} fill={"#5b6b3e"} />
              <path d={"M-0.5 5.9Q12.9 21.4 27.3 43.3Q19.5 16.5 -0.5 5.9z"} fill={"#6b7a4a"} />
              <path d={"M4.2 16.9Q-3.6 40.1 -2.1 73.5Q4.4 41.0 4.2 16.9z"} fill={"#6b7a4a"} />
              <path d={"M4.2 16.9Q18.8 34.0 34.0 58.7Q25.3 29.3 4.2 16.9z"} fill={"#5b6b3e"} />
              <path d={"M8.6 28.3Q0.1 53.1 0.8 89.0Q7.8 54.1 8.6 28.3z"} fill={"#5b6b3e"} />
              <path d={"M8.6 28.3Q24.3 47.0 40.1 74.2Q30.8 42.5 8.6 28.3z"} fill={"#6b7a4a"} />
              <path d={"M12.9 40.2Q3.6 66.3 3.6 104.2Q11.1 67.4 12.9 40.2z"} fill={"#6b7a4a"} />
              <path d={"M12.9 40.2Q29.4 60.2 45.6 89.6Q35.7 56.0 12.9 40.2z"} fill={"#5b6b3e"} />
              <path d={"M17.1 52.6Q7.0 79.6 6.4 118.9Q14.3 80.7 17.1 52.6z"} fill={"#5b6b3e"} />
              <path d={"M17.1 52.6Q33.9 73.7 50.4 104.8Q40.2 69.7 17.1 52.6z"} fill={"#6b7a4a"} />
              <path d={"M21.0 65.4Q10.3 92.8 9.1 133.1Q17.4 94.1 21.0 65.4z"} fill={"#6b7a4a"} />
              <path d={"M21.0 65.4Q38.0 87.3 54.5 119.6Q44.2 83.5 21.0 65.4z"} fill={"#5b6b3e"} />
              <path d={"M24.8 78.6Q13.5 106.2 11.8 146.7Q20.4 107.5 24.8 78.6z"} fill={"#5b6b3e"} />
              <path d={"M24.8 78.6Q41.7 101.1 58.0 134.1Q47.7 97.5 24.8 78.6z"} fill={"#6b7a4a"} />
              <path d={"M28.4 92.3Q16.7 119.5 14.5 159.9Q23.4 120.9 28.4 92.3z"} fill={"#6b7a4a"} />
              <path d={"M28.4 92.3Q44.8 115.0 60.8 148.3Q50.8 111.5 28.4 92.3z"} fill={"#5b6b3e"} />
              <path d={"M31.8 106.4Q19.9 133.0 17.4 172.5Q26.4 134.4 31.8 106.4z"} fill={"#5b6b3e"} />
              <path d={"M31.8 106.4Q47.6 129.0 63.0 162.0Q53.4 125.7 31.8 106.4z"} fill={"#6b7a4a"} />
              <path d={"M35.0 121.0Q23.0 146.5 20.3 184.7Q29.4 148.0 35.0 121.0z"} fill={"#6b7a4a"} />
              <path d={"M35.0 121.0Q49.9 143.2 64.7 175.3Q55.6 140.0 35.0 121.0z"} fill={"#5b6b3e"} />
              <path d={"M38.0 136.0Q26.2 160.2 23.4 196.5Q32.3 161.7 38.0 136.0z"} fill={"#5b6b3e"} />
              <path d={"M38.0 136.0Q51.9 157.5 65.8 188.3Q57.5 154.5 38.0 136.0z"} fill={"#6b7a4a"} />
              <path d={"M40.9 151.5Q29.3 174.0 26.5 208.1Q35.3 175.5 40.9 151.5z"} fill={"#6b7a4a"} />
              <path d={"M40.9 151.5Q53.6 171.9 66.5 201.1Q59.0 169.1 40.9 151.5z"} fill={"#5b6b3e"} />
              <path d={"M43.6 167.4Q32.4 188.1 29.8 219.7Q38.2 189.6 43.6 167.4z"} fill={"#5b6b3e"} />
              <path d={"M43.6 167.4Q54.9 186.6 66.9 213.7Q60.2 183.9 43.6 167.4z"} fill={"#6b7a4a"} />
              <path d={"M46.1 183.8Q35.5 202.4 33.0 231.2Q41.0 204.0 46.1 183.8z"} fill={"#6b7a4a"} />
              <path d={"M46.1 183.8Q56.0 201.5 67.0 226.3Q61.2 199.0 46.1 183.8z"} fill={"#5b6b3e"} />
              <path d={"M48.4 200.6Q38.5 217.2 36.3 243.0Q43.8 218.7 48.4 200.6z"} fill={"#5b6b3e"} />
              <path d={"M48.4 200.6Q56.9 216.7 66.8 239.0Q62.0 214.3 48.4 200.6z"} fill={"#6b7a4a"} />
              <path d={"M50.5 217.9Q41.4 232.3 39.6 255.1Q46.6 233.8 50.5 217.9z"} fill={"#6b7a4a"} />
              <path d={"M50.5 217.9Q57.7 232.3 66.5 251.9Q62.6 230.0 50.5 217.9z"} fill={"#5b6b3e"} />
              <path d={"M52.5 235.6Q44.2 247.9 42.8 267.7Q49.1 249.4 52.5 235.6z"} fill={"#5b6b3e"} />
              <path d={"M52.5 235.6Q58.3 248.3 66.1 265.2Q63.0 246.1 52.5 235.6z"} fill={"#6b7a4a"} />
              <path d={"M54.3 253.7Q46.7 264.1 45.7 281.1Q51.5 265.6 54.3 253.7z"} fill={"#6b7a4a"} />
              <path d={"M54.3 253.7Q58.9 264.8 65.8 279.3Q63.5 262.7 54.3 253.7z"} fill={"#5b6b3e"} />
              <path d={"M55.9 272.3Q48.5 282.3 47.4 298.8Q53.1 283.8 55.9 272.3z"} fill={"#5b6b3e"} />
              <path d={"M55.9 272.3Q60.2 283.1 66.8 297.2Q64.7 281.1 55.9 272.3z"} fill={"#6b7a4a"} />
              <path d={"M57.3 291.4Q50.1 301.0 48.9 316.9Q54.5 302.4 57.3 291.4z"} fill={"#6b7a4a"} />
              <path d={"M57.3 291.4Q61.4 301.9 67.7 315.6Q65.7 300.0 57.3 291.4z"} fill={"#5b6b3e"} />
              <path d={"M58.5 310.9Q51.5 320.1 50.3 335.4Q55.7 321.5 58.5 310.9z"} fill={"#5b6b3e"} />
              <path d={"M58.5 310.9Q62.4 321.0 68.5 334.4Q66.5 319.3 58.5 310.9z"} fill={"#6b7a4a"} />
              <path d={"M59.6 330.8Q52.7 339.7 51.5 354.5Q56.7 341.1 59.6 330.8z"} fill={"#6b7a4a"} />
              <path d={"M59.6 330.8Q63.3 340.7 69.0 353.6Q67.2 339.0 59.6 330.8z"} fill={"#5b6b3e"} />
              <path
                d={"M-6 -6Q50 110 60 340"}
                fill={"none"}
                stroke={"#4a5532"}
                strokeWidth={"2.4"}
                strokeLinecap={"round"}
              />
            </g>
          </svg>
          <svg
            className={"nat-sway"}
            aria-hidden={"true"}
            viewBox={"0 0 300 400"}
            style={__css(
              "position:absolute;right:-20px;bottom:clamp(-150px,-11vw,-70px);width:clamp(180px,26vw,380px);height:auto;pointer-events:none;overflow:visible",
            )}
          >
            <g
              style={__css(
                "transform-box:view-box;transform-origin:306px 406px;animation:palmA 5.2s ease-in-out -0.8s infinite alternate",
              )}
            >
              <path d={"M290.4 398.6Q279.3 376.9 268.7 387.1Q275.5 384.1 290.4 398.6z"} fill={"#6b7a4a"} />
              <path d={"M290.4 398.6Q264.4 400.1 250.8 425.4Q269.0 406.9 290.4 398.6z"} fill={"#4d5a3c"} />
              <path d={"M278.9 393.3Q266.3 370.4 254.9 381.2Q262.7 377.6 278.9 393.3z"} fill={"#4d5a3c"} />
              <path d={"M278.9 393.3Q251.0 395.7 236.2 422.9Q255.6 402.3 278.9 393.3z"} fill={"#6b7a4a"} />
              <path d={"M267.4 388.3Q253.5 364.3 241.3 375.7Q250.0 371.4 267.4 388.3z"} fill={"#6b7a4a"} />
              <path d={"M267.4 388.3Q237.9 391.5 222.0 420.5Q242.4 397.9 267.4 388.3z"} fill={"#4d5a3c"} />
              <path d={"M256.0 383.4Q240.7 358.6 227.9 370.6Q237.5 365.7 256.0 383.4z"} fill={"#4d5a3c"} />
              <path d={"M256.0 383.4Q225.0 387.5 208.2 418.0Q229.6 393.7 256.0 383.4z"} fill={"#6b7a4a"} />
              <path d={"M244.6 378.8Q228.2 353.4 214.7 365.8Q225.2 360.4 244.6 378.8z"} fill={"#6b7a4a"} />
              <path d={"M244.6 378.8Q212.5 383.7 194.9 415.6Q217.0 389.8 244.6 378.8z"} fill={"#4d5a3c"} />
              <path d={"M233.3 374.4Q215.8 348.6 201.8 361.5Q213.0 355.5 233.3 374.4z"} fill={"#4d5a3c"} />
              <path d={"M233.3 374.4Q200.4 380.0 182.2 413.0Q204.9 385.9 233.3 374.4z"} fill={"#6b7a4a"} />
              <path d={"M222.0 370.1Q203.7 344.3 189.3 357.5Q201.1 351.1 222.0 370.1z"} fill={"#6b7a4a"} />
              <path d={"M222.0 370.1Q188.6 376.5 170.0 410.3Q193.0 382.3 222.0 370.1z"} fill={"#4d5a3c"} />
              <path d={"M210.7 366.1Q191.8 340.5 177.1 353.9Q189.3 347.1 210.7 366.1z"} fill={"#4d5a3c"} />
              <path d={"M210.7 366.1Q177.2 373.2 158.5 407.5Q181.6 378.8 210.7 366.1z"} fill={"#6b7a4a"} />
              <path d={"M199.5 362.3Q180.1 337.1 165.3 350.6Q177.8 343.6 199.5 362.3z"} fill={"#6b7a4a"} />
              <path d={"M199.5 362.3Q166.1 370.0 147.5 404.5Q170.5 375.3 199.5 362.3z"} fill={"#4d5a3c"} />
              <path d={"M188.3 358.8Q168.7 334.1 153.9 347.7Q166.6 340.6 188.3 358.8z"} fill={"#4d5a3c"} />
              <path d={"M188.3 358.8Q155.5 366.8 137.2 401.2Q159.8 372.1 188.3 358.8z"} fill={"#6b7a4a"} />
              <path d={"M177.2 355.4Q157.5 331.6 142.8 345.2Q155.6 337.9 177.2 355.4z"} fill={"#6b7a4a"} />
              <path d={"M177.2 355.4Q145.1 363.8 127.3 397.8Q149.4 368.9 177.2 355.4z"} fill={"#4d5a3c"} />
              <path d={"M166.1 352.2Q146.6 329.4 132.2 342.9Q144.9 335.7 166.1 352.2z"} fill={"#4d5a3c"} />
              <path d={"M166.1 352.2Q135.1 360.9 118.0 394.1Q139.4 365.7 166.1 352.2z"} fill={"#6b7a4a"} />
              <path d={"M155.1 349.3Q136.0 327.7 121.9 340.8Q134.4 333.8 155.1 349.3z"} fill={"#6b7a4a"} />
              <path d={"M155.1 349.3Q125.4 358.0 109.2 390.2Q129.6 362.7 155.1 349.3z"} fill={"#4d5a3c"} />
              <path d={"M144.1 346.5Q125.6 326.3 112.1 339.1Q124.2 332.3 144.1 346.5z"} fill={"#4d5a3c"} />
              <path d={"M144.1 346.5Q116.0 355.2 100.7 386.1Q120.2 359.8 144.1 346.5z"} fill={"#6b7a4a"} />
              <path d={"M133.1 344.0Q115.4 325.2 102.5 337.5Q114.1 331.0 133.1 344.0z"} fill={"#6b7a4a"} />
              <path d={"M133.1 344.0Q106.8 352.5 92.7 381.9Q110.9 356.9 133.1 344.0z"} fill={"#4d5a3c"} />
              <path d={"M122.2 341.7Q105.4 324.3 93.3 336.2Q104.3 330.1 122.2 341.7z"} fill={"#4d5a3c"} />
              <path d={"M122.2 341.7Q97.8 349.9 84.9 377.6Q101.8 354.2 122.2 341.7z"} fill={"#6b7a4a"} />
              <path d={"M111.4 339.6Q95.6 323.7 84.3 335.0Q94.7 329.4 111.4 339.6z"} fill={"#6b7a4a"} />
              <path d={"M111.4 339.6Q88.9 347.4 77.3 373.2Q92.9 351.5 111.4 339.6z"} fill={"#4d5a3c"} />
              <path d={"M100.5 337.7Q86.0 323.4 75.6 333.9Q85.2 328.8 100.5 337.7z"} fill={"#4d5a3c"} />
              <path d={"M100.5 337.7Q80.1 345.0 69.8 368.7Q84.1 348.9 100.5 337.7z"} fill={"#6b7a4a"} />
              <path d={"M89.8 336.0Q76.5 323.2 67.0 333.1Q75.8 328.5 89.8 336.0z"} fill={"#6b7a4a"} />
              <path d={"M89.8 336.0Q71.4 342.8 62.4 364.3Q75.3 346.5 89.8 336.0z"} fill={"#4d5a3c"} />
              <path d={"M79.0 334.5Q67.1 323.2 58.6 332.3Q66.5 328.4 79.0 334.5z"} fill={"#4d5a3c"} />
              <path d={"M79.0 334.5Q62.7 340.6 55.0 360.1Q66.5 344.2 79.0 334.5z"} fill={"#6b7a4a"} />
              <path d={"M68.4 333.2Q57.7 323.3 50.2 331.6Q57.3 328.3 68.4 333.2z"} fill={"#6b7a4a"} />
              <path d={"M68.4 333.2Q54.0 338.7 47.6 355.9Q57.8 342.1 68.4 333.2z"} fill={"#4d5a3c"} />
              <path d={"M57.7 332.2Q47.3 322.8 40.2 331.0Q47.0 327.7 57.7 332.2z"} fill={"#4d5a3c"} />
              <path d={"M57.7 332.2Q44.1 337.6 38.1 354.2Q47.8 340.9 57.7 332.2z"} fill={"#6b7a4a"} />
              <path d={"M47.1 331.3Q36.8 322.4 29.8 330.5Q36.6 327.2 47.1 331.3z"} fill={"#6b7a4a"} />
              <path d={"M47.1 331.3Q34.0 336.9 28.2 353.2Q37.6 340.0 47.1 331.3z"} fill={"#4d5a3c"} />
              <path d={"M36.6 330.7Q26.4 322.3 19.5 330.2Q26.3 326.9 36.6 330.7z"} fill={"#4d5a3c"} />
              <path d={"M36.6 330.7Q23.9 336.3 18.4 352.3Q27.4 339.3 36.6 330.7z"} fill={"#6b7a4a"} />
              <path d={"M26.1 330.2Q16.0 322.3 9.2 330.1Q15.9 326.7 26.1 330.2z"} fill={"#6b7a4a"} />
              <path d={"M26.1 330.2Q13.8 336.0 8.6 351.6Q17.3 338.8 26.1 330.2z"} fill={"#4d5a3c"} />
              <path d={"M15.6 330.0Q5.6 322.5 -1.0 330.2Q5.7 326.8 15.6 330.0z"} fill={"#4d5a3c"} />
              <path d={"M15.6 330.0Q3.9 335.8 -1.2 351.1Q7.2 338.5 15.6 330.0z"} fill={"#6b7a4a"} />
              <path
                d={"M306 406Q150 330 10 330"}
                fill={"none"}
                stroke={"#4a5532"}
                strokeWidth={"2.4"}
                strokeLinecap={"round"}
              />
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:306px 406px;animation:palmB 4.4s ease-in-out -1.7s infinite alternate",
              )}
            >
              <path d={"M291.5 390.7Q290.5 368.8 283.7 374.7Q283.1 372.4 291.5 390.7z"} fill={"#8a9a5b"} />
              <path d={"M291.5 390.7Q268.5 383.2 255.2 402.2Q270.9 391.0 291.5 390.7z"} fill={"#5b6b3e"} />
              <path d={"M279.8 378.7Q278.0 355.1 270.9 361.4Q270.9 358.8 279.8 378.7z"} fill={"#5b6b3e"} />
              <path d={"M279.8 378.7Q254.8 371.3 240.2 391.7Q257.3 378.9 279.8 378.7z"} fill={"#8a9a5b"} />
              <path d={"M268.2 367.2Q265.6 342.0 258.2 348.7Q258.7 345.8 268.2 367.2z"} fill={"#8a9a5b"} />
              <path d={"M268.2 367.2Q241.5 359.9 225.7 381.6Q244.0 367.3 268.2 367.2z"} fill={"#5b6b3e"} />
              <path d={"M256.7 356.0Q253.3 329.6 245.5 336.7Q246.7 333.4 256.7 356.0z"} fill={"#5b6b3e"} />
              <path d={"M256.7 356.0Q228.5 349.0 211.7 371.8Q231.0 356.2 256.7 356.0z"} fill={"#8a9a5b"} />
              <path d={"M245.3 345.1Q241.1 317.8 233.0 325.2Q234.7 321.7 245.3 345.1z"} fill={"#8a9a5b"} />
              <path d={"M245.3 345.1Q215.8 338.5 198.3 362.3Q218.4 345.5 245.3 345.1z"} fill={"#5b6b3e"} />
              <path d={"M234.0 334.7Q229.1 306.7 220.7 314.4Q222.9 310.7 234.0 334.7z"} fill={"#5b6b3e"} />
              <path d={"M234.0 334.7Q203.6 328.5 185.5 353.0Q206.2 335.3 234.0 334.7z"} fill={"#8a9a5b"} />
              <path d={"M222.8 324.6Q217.2 296.3 208.5 304.2Q211.3 300.4 222.8 324.6z"} fill={"#8a9a5b"} />
              <path d={"M222.8 324.6Q191.9 318.9 173.4 344.0Q194.5 325.6 222.8 324.6z"} fill={"#5b6b3e"} />
              <path d={"M211.6 315.0Q205.4 286.6 196.5 294.7Q199.8 290.8 211.6 315.0z"} fill={"#5b6b3e"} />
              <path d={"M211.6 315.0Q180.5 309.8 162.0 335.1Q183.2 316.2 211.6 315.0z"} fill={"#8a9a5b"} />
              <path d={"M200.6 305.7Q193.8 277.7 184.8 285.8Q188.5 281.9 200.6 305.7z"} fill={"#8a9a5b"} />
              <path d={"M200.6 305.7Q169.6 301.1 151.2 326.5Q172.3 307.4 200.6 305.7z"} fill={"#5b6b3e"} />
              <path d={"M189.6 296.7Q182.4 269.4 173.4 277.5Q177.3 273.7 189.6 296.7z"} fill={"#5b6b3e"} />
              <path d={"M189.6 296.7Q159.2 292.8 141.1 318.0Q161.8 298.9 189.6 296.7z"} fill={"#8a9a5b"} />
              <path d={"M178.7 288.2Q171.2 261.8 162.2 269.9Q166.4 266.2 178.7 288.2z"} fill={"#8a9a5b"} />
              <path d={"M178.7 288.2Q149.1 284.8 131.7 309.6Q151.8 290.7 178.7 288.2z"} fill={"#5b6b3e"} />
              <path d={"M167.9 280.0Q160.2 254.9 151.3 262.8Q155.7 259.2 167.9 280.0z"} fill={"#5b6b3e"} />
              <path d={"M167.9 280.0Q139.5 277.3 122.8 301.3Q142.2 283.0 167.9 280.0z"} fill={"#8a9a5b"} />
              <path d={"M157.2 272.2Q149.5 248.5 140.8 256.3Q145.2 252.9 157.2 272.2z"} fill={"#8a9a5b"} />
              <path d={"M157.2 272.2Q130.2 270.1 114.5 293.2Q132.9 275.6 157.2 272.2z"} fill={"#5b6b3e"} />
              <path d={"M146.5 264.8Q138.9 242.7 130.5 250.3Q134.9 247.1 146.5 264.8z"} fill={"#5b6b3e"} />
              <path d={"M146.5 264.8Q121.3 263.2 106.7 285.2Q124.0 268.6 146.5 264.8z"} fill={"#8a9a5b"} />
              <path d={"M136.0 257.8Q128.5 237.4 120.5 244.7Q124.8 241.9 136.0 257.8z"} fill={"#8a9a5b"} />
              <path d={"M136.0 257.8Q112.6 256.7 99.2 277.4Q115.3 261.8 136.0 257.8z"} fill={"#5b6b3e"} />
              <path d={"M125.5 251.2Q118.4 232.6 110.7 239.6Q114.9 237.1 125.5 251.2z"} fill={"#5b6b3e"} />
              <path d={"M125.5 251.2Q104.1 250.4 92.1 269.7Q106.8 255.4 125.5 251.2z"} fill={"#8a9a5b"} />
              <path d={"M115.1 244.9Q108.4 228.3 101.3 234.8Q105.2 232.7 115.1 244.9z"} fill={"#8a9a5b"} />
              <path d={"M115.1 244.9Q95.8 244.5 85.2 262.2Q98.5 249.3 115.1 244.9z"} fill={"#5b6b3e"} />
              <path d={"M104.8 239.0Q98.6 224.2 92.0 230.4Q95.7 228.6 104.8 239.0z"} fill={"#5b6b3e"} />
              <path d={"M104.8 239.0Q87.6 238.9 78.4 254.9Q90.3 243.4 104.8 239.0z"} fill={"#8a9a5b"} />
              <path d={"M94.6 233.5Q89.0 220.6 83.0 226.3Q86.3 224.9 94.6 233.5z"} fill={"#8a9a5b"} />
              <path d={"M94.6 233.5Q79.5 233.5 71.7 247.9Q82.2 237.9 94.6 233.5z"} fill={"#5b6b3e"} />
              <path d={"M84.5 228.4Q79.1 216.6 73.5 222.1Q76.6 221.0 84.5 228.4z"} fill={"#5b6b3e"} />
              <path d={"M84.5 228.4Q70.7 228.6 63.7 242.0Q73.4 232.8 84.5 228.4z"} fill={"#8a9a5b"} />
              <path d={"M74.4 223.6Q68.8 212.4 63.3 217.9Q66.6 216.6 74.4 223.6z"} fill={"#8a9a5b"} />
              <path d={"M74.4 223.6Q61.0 224.2 54.4 237.4Q63.7 228.2 74.4 223.6z"} fill={"#5b6b3e"} />
              <path d={"M64.5 219.2Q58.7 208.5 53.2 214.0Q56.7 212.7 64.5 219.2z"} fill={"#5b6b3e"} />
              <path d={"M64.5 219.2Q51.5 220.2 45.1 233.2Q54.2 224.0 64.5 219.2z"} fill={"#8a9a5b"} />
              <path d={"M54.6 215.3Q48.6 205.0 43.2 210.5Q46.9 209.1 54.6 215.3z"} fill={"#8a9a5b"} />
              <path d={"M54.6 215.3Q42.0 216.6 35.9 229.3Q44.7 220.1 54.6 215.3z"} fill={"#5b6b3e"} />
              <path d={"M44.8 211.6Q38.6 201.9 33.3 207.4Q37.2 205.9 44.8 211.6z"} fill={"#5b6b3e"} />
              <path d={"M44.8 211.6Q32.7 213.3 26.8 225.8Q35.3 216.7 44.8 211.6z"} fill={"#8a9a5b"} />
              <path
                d={"M306 406Q160 250 40 210"}
                fill={"none"}
                stroke={"#4a5532"}
                strokeWidth={"2.4"}
                strokeLinecap={"round"}
              />
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:306px 406px;animation:palmA 5.8s ease-in-out -2.6s infinite alternate",
              )}
            >
              <path d={"M288.5 403.6Q274.5 389.2 264.4 400.9Q273.6 397.3 288.5 403.6z"} fill={"#4d5a3c"} />
              <path d={"M288.5 403.6Q268.5 410.1 260.1 433.7Q274.4 415.7 288.5 403.6z"} fill={"#5b6b3e"} />
              <path d={"M271.4 401.5Q255.6 386.4 244.5 399.0Q254.9 394.4 271.4 401.5z"} fill={"#5b6b3e"} />
              <path d={"M271.4 401.5Q249.9 409.4 240.4 435.3Q255.7 414.8 271.4 401.5z"} fill={"#4d5a3c"} />
              <path d={"M254.5 399.8Q237.1 384.2 225.0 397.6Q236.5 391.9 254.5 399.8z"} fill={"#4d5a3c"} />
              <path d={"M254.5 399.8Q231.7 409.0 221.3 436.9Q237.5 414.2 254.5 399.8z"} fill={"#5b6b3e"} />
              <path d={"M237.7 398.3Q218.9 382.5 206.0 396.6Q218.5 390.1 237.7 398.3z"} fill={"#5b6b3e"} />
              <path d={"M237.7 398.3Q213.9 408.8 202.8 438.3Q219.6 413.7 237.7 398.3z"} fill={"#4d5a3c"} />
              <path d={"M221.1 397.2Q201.1 381.4 187.7 396.1Q200.9 388.7 221.1 397.2z"} fill={"#4d5a3c"} />
              <path d={"M221.1 397.2Q196.7 408.7 185.2 439.4Q202.3 413.4 221.1 397.2z"} fill={"#5b6b3e"} />
              <path d={"M204.5 396.4Q183.9 380.8 170.0 395.9Q183.8 388.0 204.5 396.4z"} fill={"#5b6b3e"} />
              <path d={"M204.5 396.4Q180.0 408.6 168.3 440.1Q185.5 413.2 204.5 396.4z"} fill={"#4d5a3c"} />
              <path d={"M188.1 395.9Q167.1 380.8 153.1 396.1Q167.1 387.8 188.1 395.9z"} fill={"#4d5a3c"} />
              <path d={"M188.1 395.9Q163.9 408.7 152.2 440.4Q169.3 413.1 188.1 395.9z"} fill={"#5b6b3e"} />
              <path d={"M171.8 395.8Q150.8 381.3 136.9 396.6Q150.9 388.1 171.8 395.8z"} fill={"#5b6b3e"} />
              <path d={"M171.8 395.8Q148.2 408.8 136.9 440.2Q153.5 413.0 171.8 395.8z"} fill={"#4d5a3c"} />
              <path d={"M155.6 395.9Q135.0 382.4 121.5 397.4Q135.3 388.9 155.6 395.9z"} fill={"#4d5a3c"} />
              <path d={"M155.6 395.9Q133.0 409.0 122.3 439.6Q138.2 412.9 155.6 395.9z"} fill={"#5b6b3e"} />
              <path d={"M139.6 396.4Q119.7 383.8 106.7 398.4Q120.1 390.2 139.6 396.4z"} fill={"#5b6b3e"} />
              <path d={"M139.6 396.4Q118.3 409.2 108.3 438.5Q123.4 412.9 139.6 396.4z"} fill={"#4d5a3c"} />
              <path d={"M123.7 397.2Q104.8 385.7 92.6 399.7Q105.3 391.8 123.7 397.2z"} fill={"#4d5a3c"} />
              <path d={"M123.7 397.2Q103.9 409.4 94.8 437.1Q108.9 413.0 123.7 397.2z"} fill={"#5b6b3e"} />
              <path d={"M107.9 398.3Q90.3 388.0 79.1 401.1Q90.9 393.9 107.9 398.3z"} fill={"#5b6b3e"} />
              <path d={"M107.9 398.3Q89.8 409.8 81.8 435.4Q94.7 413.2 107.9 398.3z"} fill={"#4d5a3c"} />
              <path d={"M92.2 399.7Q76.2 390.5 66.0 402.8Q76.8 396.2 92.2 399.7z"} fill={"#4d5a3c"} />
              <path d={"M92.2 399.7Q76.0 410.2 69.1 433.6Q80.7 413.5 92.2 399.7z"} fill={"#5b6b3e"} />
              <path d={"M76.7 401.4Q62.3 393.4 53.4 404.7Q63.1 398.9 76.7 401.4z"} fill={"#5b6b3e"} />
              <path d={"M76.7 401.4Q62.4 410.9 56.7 431.7Q67.0 413.9 76.7 401.4z"} fill={"#4d5a3c"} />
              <path d={"M61.2 403.4Q48.6 396.6 40.9 406.7Q49.5 401.8 61.2 403.4z"} fill={"#4d5a3c"} />
              <path d={"M61.2 403.4Q48.8 411.7 44.3 430.0Q53.3 414.6 61.2 403.4z"} fill={"#5b6b3e"} />
              <path d={"M45.9 405.8Q35.1 399.9 28.7 408.9Q36.0 404.9 45.9 405.8z"} fill={"#5b6b3e"} />
              <path d={"M45.9 405.8Q35.4 412.8 31.9 428.5Q39.7 415.5 45.9 405.8z"} fill={"#4d5a3c"} />
              <path d={"M30.8 408.5Q20.7 403.2 14.8 411.7Q21.7 408.0 30.8 408.5z"} fill={"#4d5a3c"} />
              <path d={"M30.8 408.5Q21.1 415.1 18.1 429.6Q25.3 417.6 30.8 408.5z"} fill={"#5b6b3e"} />
              <path d={"M15.7 411.5Q5.9 406.6 0.2 414.9Q6.9 411.2 15.7 411.5z"} fill={"#5b6b3e"} />
              <path d={"M15.7 411.5Q6.5 418.0 3.8 432.1Q10.6 420.4 15.7 411.5z"} fill={"#4d5a3c"} />
              <path d={"M0.8 414.8Q-8.8 410.3 -14.3 418.4Q-7.7 414.7 0.8 414.8z"} fill={"#4d5a3c"} />
              <path d={"M0.8 414.8Q-7.9 421.3 -10.5 434.9Q-4.0 423.5 0.8 414.8z"} fill={"#5b6b3e"} />
              <path d={"M-14.0 418.4Q-23.3 414.3 -28.6 422.2Q-22.2 418.5 -14.0 418.4z"} fill={"#5b6b3e"} />
              <path d={"M-14.0 418.4Q-22.2 424.9 -24.6 438.0Q-18.5 426.9 -14.0 418.4z"} fill={"#4d5a3c"} />
              <path
                d={"M306 406Q130 380 -20 420"}
                fill={"none"}
                stroke={"#4a5532"}
                strokeWidth={"2.4"}
                strokeLinecap={"round"}
              />
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:306px 406px;animation:palmB 4.6s ease-in-out -0.3s infinite alternate",
              )}
            >
              <path d={"M298.4 388.5Q305.2 371.5 303.2 373.7Q297.4 369.0 298.4 388.5z"} fill={"#5b6b3e"} />
              <path d={"M298.4 388.5Q281.8 374.8 270.6 388.1Q281.6 382.9 298.4 388.5z"} fill={"#6b7a4a"} />
              <path d={"M291.6 373.3Q298.5 354.4 296.7 357.1Q290.9 352.1 291.6 373.3z"} fill={"#6b7a4a"} />
              <path d={"M291.6 373.3Q273.3 358.8 261.0 373.0Q273.2 366.8 291.6 373.3z"} fill={"#5b6b3e"} />
              <path d={"M284.9 358.3Q291.7 337.8 290.1 340.8Q284.2 335.6 284.9 358.3z"} fill={"#5b6b3e"} />
              <path d={"M284.9 358.3Q265.0 343.2 251.8 358.2Q265.0 351.0 284.9 358.3z"} fill={"#6b7a4a"} />
              <path d={"M278.1 343.5Q284.9 321.7 283.3 325.0Q277.5 319.6 278.1 343.5z"} fill={"#6b7a4a"} />
              <path d={"M278.1 343.5Q257.0 328.0 243.0 343.6Q257.0 335.7 278.1 343.5z"} fill={"#5b6b3e"} />
              <path d={"M271.3 328.9Q278.0 306.1 276.4 309.6Q270.8 304.2 271.3 328.9z"} fill={"#5b6b3e"} />
              <path d={"M271.3 328.9Q249.2 313.2 234.6 329.3Q249.3 320.7 271.3 328.9z"} fill={"#6b7a4a"} />
              <path d={"M264.4 314.6Q271.0 291.0 269.4 294.7Q263.9 289.3 264.4 314.6z"} fill={"#6b7a4a"} />
              <path d={"M264.4 314.6Q241.7 298.8 226.7 315.2Q241.8 306.1 264.4 314.6z"} fill={"#5b6b3e"} />
              <path d={"M257.6 300.5Q263.9 276.5 262.3 280.4Q257.0 274.9 257.6 300.5z"} fill={"#5b6b3e"} />
              <path d={"M257.6 300.5Q234.5 284.8 219.3 301.4Q234.7 291.9 257.6 300.5z"} fill={"#6b7a4a"} />
              <path d={"M250.8 286.5Q256.8 262.6 255.1 266.5Q250.0 261.2 250.8 286.5z"} fill={"#6b7a4a"} />
              <path d={"M250.8 286.5Q227.7 271.2 212.4 287.7Q227.9 278.1 250.8 286.5z"} fill={"#5b6b3e"} />
              <path d={"M243.9 272.8Q249.6 249.3 247.9 253.1Q243.0 248.0 243.9 272.8z"} fill={"#5b6b3e"} />
              <path d={"M243.9 272.8Q221.1 258.0 206.1 274.3Q221.3 264.7 243.9 272.8z"} fill={"#6b7a4a"} />
              <path d={"M237.0 259.4Q242.3 236.5 240.5 240.3Q235.9 235.4 237.0 259.4z"} fill={"#6b7a4a"} />
              <path d={"M237.0 259.4Q214.8 245.1 200.3 261.0Q215.1 251.7 237.0 259.4z"} fill={"#5b6b3e"} />
              <path d={"M230.1 246.1Q235.1 224.3 233.2 227.9Q228.8 223.2 230.1 246.1z"} fill={"#5b6b3e"} />
              <path d={"M230.1 246.1Q208.8 232.7 194.9 248.0Q209.2 239.0 230.1 246.1z"} fill={"#6b7a4a"} />
              <path d={"M223.2 233.1Q227.8 212.5 225.8 215.9Q221.7 211.6 223.2 233.1z"} fill={"#6b7a4a"} />
              <path d={"M223.2 233.1Q203.1 220.5 189.9 235.1Q203.4 226.6 223.2 233.1z"} fill={"#5b6b3e"} />
              <path d={"M216.3 220.3Q220.5 201.2 218.4 204.4Q214.6 200.4 216.3 220.3z"} fill={"#5b6b3e"} />
              <path d={"M216.3 220.3Q197.5 208.6 185.3 222.4Q197.9 214.6 216.3 220.3z"} fill={"#6b7a4a"} />
              <path d={"M209.3 207.7Q213.2 190.2 211.0 193.1Q207.4 189.6 209.3 207.7z"} fill={"#6b7a4a"} />
              <path d={"M209.3 207.7Q192.1 197.0 181.0 209.8Q192.5 202.8 209.3 207.7z"} fill={"#5b6b3e"} />
              <path d={"M202.4 195.3Q205.9 179.6 203.6 182.3Q200.3 179.1 202.4 195.3z"} fill={"#5b6b3e"} />
              <path d={"M202.4 195.3Q186.8 185.7 176.8 197.5Q187.3 191.2 202.4 195.3z"} fill={"#6b7a4a"} />
              <path d={"M195.4 183.1Q198.6 169.3 196.2 171.6Q193.2 168.9 195.4 183.1z"} fill={"#6b7a4a"} />
              <path d={"M195.4 183.1Q181.6 174.5 172.8 185.2Q182.1 179.9 195.4 183.1z"} fill={"#5b6b3e"} />
              <path d={"M188.4 171.2Q191.3 159.2 188.9 161.2Q186.1 158.9 188.4 171.2z"} fill={"#5b6b3e"} />
              <path d={"M188.4 171.2Q176.3 163.6 168.7 173.2Q176.9 168.8 188.4 171.2z"} fill={"#6b7a4a"} />
              <path d={"M181.4 159.5Q184.1 149.1 181.7 151.0Q179.0 149.0 181.4 159.5z"} fill={"#6b7a4a"} />
              <path d={"M181.4 159.5Q171.0 152.8 164.5 161.4Q171.5 157.8 181.4 159.5z"} fill={"#5b6b3e"} />
              <path d={"M174.4 148.0Q176.8 137.9 174.5 139.7Q172.0 137.9 174.4 148.0z"} fill={"#5b6b3e"} />
              <path d={"M174.4 148.0Q164.2 141.6 157.9 150.0Q164.8 146.4 174.4 148.0z"} fill={"#6b7a4a"} />
              <path d={"M167.3 136.7Q169.6 126.9 167.2 128.7Q164.9 127.0 167.3 136.7z"} fill={"#6b7a4a"} />
              <path d={"M167.3 136.7Q157.4 130.7 151.3 138.8Q158.0 135.3 167.3 136.7z"} fill={"#5b6b3e"} />
              <path d={"M160.3 125.7Q162.4 116.1 160.0 117.9Q157.9 116.3 160.3 125.7z"} fill={"#5b6b3e"} />
              <path d={"M160.3 125.7Q150.6 119.9 144.7 127.8Q151.2 124.3 160.3 125.7z"} fill={"#6b7a4a"} />
              <path d={"M153.2 114.8Q155.1 105.6 152.8 107.4Q150.8 105.8 153.2 114.8z"} fill={"#6b7a4a"} />
              <path d={"M153.2 114.8Q143.8 109.4 138.1 117.0Q144.5 113.6 153.2 114.8z"} fill={"#5b6b3e"} />
              <path
                d={"M306 406Q230 230 150 110"}
                fill={"none"}
                stroke={"#4a5532"}
                strokeWidth={"2.4"}
                strokeLinecap={"round"}
              />
            </g>
          </svg>
          <div
            style={__css(
              "position:relative;z-index:1;max-width:1240px;margin:0 auto;padding:clamp(96px,12vw,160px) 24px;display:flex;flex-direction:column;align-items:center;gap:clamp(56px,7vw,96px)",
            )}
          >
            <div
              style={__css(
                "display:flex;flex-direction:column;align-items:center;gap:22px;text-align:center;max-width:820px",
              )}
            >
              <span
                style={__css(
                  "font:700 13px 'Courier Prime',monospace;letter-spacing:.3em;padding-left:.3em;text-transform:uppercase;color:#7a2a21",
                )}
              >
                {"Descrição"}
              </span>
              <h2
                style={__css(
                  "position:relative;margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(38px,5.4vw,72px);line-height:1.02;letter-spacing:-.02em;color:#2b1d17;text-wrap:balance",
                )}
              >
                {"Lugar para a família toda, conforto para cada um."}
              </h2>
              <p
                style={__css("margin:0;font-size:17px;line-height:1.65;color:#4a3a32;max-width:600px;text-wrap:pretty")}
              >
                {
                  "Uma casa ampla e ventilada, pensada para grupos grandes sem perder o aconchego. Veja o que ela oferece."
                }
              </p>
            </div>
            <div
              className={"vb-stats"}
              style={__css(
                "width:100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:32px",
              )}
            >
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;border-top:1px solid rgba(122,42,33,.22);padding:clamp(28px,3vw,40px) 8px 0;text-align:center",
                )}
              >
                <svg
                  style={__css("display:block;flex:none")}
                  aria-hidden={"true"}
                  width={"24"}
                  height={"24"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#c0643f"}
                  strokeWidth={"1.6"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path d={"M3 19V6"} />
                  <path d={"M3 15h18v4"} />
                  <path d={"M21 15v-3a3 3 0 0 0-3-3h-7v6"} />
                  <circle cx={"7"} cy={"11.5"} r={"1.8"} />
                </svg>
                <span
                  style={__css(
                    "font-family:'IM Fell English',serif;font-size:clamp(40px,3.6vw,56px);line-height:1;height:1em;letter-spacing:-.02em;color:#7a2a21;white-space:nowrap;display:flex;align-items:flex-end;justify-content:center",
                  )}
                >
                  {"4"}
                </span>
                <span style={__css("font-size:14px;line-height:1.45;color:#4a3a32;max-width:16ch;text-wrap:balance")}>
                  {"quartos com ar-condicionado"}
                </span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;border-top:1px solid rgba(122,42,33,.22);padding:clamp(28px,3vw,40px) 8px 0;text-align:center",
                )}
              >
                <svg
                  style={__css("display:block;flex:none")}
                  aria-hidden={"true"}
                  width={"24"}
                  height={"24"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#c0643f"}
                  strokeWidth={"1.6"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path d={"M2 18v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6"} />
                  <path d={"M2 15h20"} />
                  <path d={"M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"} />
                  <path d={"M9 10V8.5h6V10"} />
                  <path d={"M2 18v2M22 18v2"} />
                </svg>
                <span
                  style={__css(
                    "font-family:'IM Fell English',serif;font-size:clamp(40px,3.6vw,56px);line-height:1;height:1em;letter-spacing:-.02em;color:#7a2a21;white-space:nowrap;display:flex;align-items:flex-end;justify-content:center",
                  )}
                >
                  {"11"}
                </span>
                <span style={__css("font-size:14px;line-height:1.45;color:#4a3a32;max-width:16ch;text-wrap:balance")}>
                  {"camas"}
                </span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;border-top:1px solid rgba(122,42,33,.22);padding:clamp(28px,3vw,40px) 8px 0;text-align:center",
                )}
              >
                <svg
                  style={__css("display:block;flex:none")}
                  aria-hidden={"true"}
                  width={"24"}
                  height={"24"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#c0643f"}
                  strokeWidth={"1.6"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path d={"M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"} />
                  <path d={"M6 12V6a2 2 0 0 1 4 0"} />
                  <path d={"M7 19l-1 2M17 19l1 2"} />
                </svg>
                <span
                  style={__css(
                    "font-family:'IM Fell English',serif;font-size:clamp(40px,3.6vw,56px);line-height:1;height:1em;letter-spacing:-.02em;color:#7a2a21;white-space:nowrap;display:flex;align-items:flex-end;justify-content:center",
                  )}
                >
                  {"4"}
                </span>
                <span style={__css("font-size:14px;line-height:1.45;color:#4a3a32;max-width:16ch;text-wrap:balance")}>
                  {"banheiros"}
                </span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;border-top:1px solid rgba(122,42,33,.22);padding:clamp(28px,3vw,40px) 8px 0;text-align:center",
                )}
              >
                <svg
                  style={__css("display:block;flex:none")}
                  aria-hidden={"true"}
                  width={"24"}
                  height={"24"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#c0643f"}
                  strokeWidth={"1.6"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <circle cx={"9"} cy={"8"} r={"3.2"} />
                  <path d={"M3 20a6 6 0 0 1 12 0"} />
                  <path d={"M16 5a3 3 0 0 1 0 6"} />
                  <path d={"M18 14.5a5 5 0 0 1 3 5.5"} />
                </svg>
                <span
                  style={__css(
                    "font-family:'IM Fell English',serif;font-size:clamp(40px,3.6vw,56px);line-height:1;height:1em;letter-spacing:-.02em;color:#7a2a21;white-space:nowrap;display:flex;align-items:flex-end;justify-content:center",
                  )}
                >
                  {"16"}
                </span>
                <span style={__css("font-size:14px;line-height:1.45;color:#4a3a32;max-width:16ch;text-wrap:balance")}>
                  {"hóspedes, até 20 com crianças"}
                </span>
              </div>
            </div>
            <div
              className={"vb-amenities"}
              style={__css(
                "width:100%;border-top:1px solid rgba(122,42,33,.22);padding-top:clamp(48px,6vw,72px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:clamp(36px,4vw,56px) 24px",
              )}
            >
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path d={"M8 3.5v10M15 3.5v10M8 6.5h7M8 10h7"} />
                  <path d={"M2 16.5c2.5 1.8 4.5 1.8 7 0s4.5-1.8 7 0 4.5 1.8 6 0"} />
                  <path d={"M2 20.5c2.5 1.8 4.5 1.8 7 0s4.5-1.8 7 0 4.5 1.8 6 0"} />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>{"Piscina adulto e infantil"}</span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path d={"M3 4v16M21 4v16"} />
                  <path d={"M3 8c3 7.5 15 7.5 18 0"} />
                  <path d={"M3 8c3 4 15 4 18 0"} />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>{"Redário"}</span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path d={"M2 10h20"} />
                  <path d={"M4 10v3a6 6 0 0 0 6 6h4a6 6 0 0 0 6-6v-3"} />
                  <path d={"M9 7c0-1.2 1.2-1.2 1.2-2.6M14 7c0-1.2 1.2-1.2 1.2-2.6"} />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>{"Cozinha equipada"}</span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path
                    d={
                      "M12 2.5c1 3.5 5.5 5.2 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.4 1.2-3.6 2.3-4.6 0 2.1 1 3.2 2.2 3.2 0-3.3-1.3-5.6 1-9.1z"
                    }
                  />
                  <path d={"M5 21.5h14"} />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>
                  {"Churrasqueira e fogo de chão"}
                </span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path d={"M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5"} />
                  <path d={"M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2"} />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>{"Ar-condicionado"}</span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <circle cx={"9.5"} cy={"14.5"} r={"6.5"} />
                  <circle cx={"9.5"} cy={"14.5"} r={"2.4"} />
                  <path d={"M14.5 9.5L21 3"} />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>{"Salão de jogos"}</span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <circle cx={"12"} cy={"12"} r={"9"} />
                  <path d={"M12 7.5l4 2.9-1.5 4.7h-5l-1.5-4.7z"} />
                  <path d={"M12 7.5V3M16 10.4l4.3-1.4M14.5 15.1l2.7 3.7M9.5 15.1l-2.7 3.7M8 10.4L3.7 9"} />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>{"Campo e quadras"}</span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <circle cx={"6"} cy={"10"} r={"1.8"} />
                  <circle cx={"10"} cy={"6.2"} r={"1.8"} />
                  <circle cx={"14"} cy={"6.2"} r={"1.8"} />
                  <circle cx={"18"} cy={"10"} r={"1.8"} />
                  <path
                    d={
                      "M12 11.5c-2.8 0-5 3.4-5 5.6 0 1.7 1.4 2.4 2.8 2.1 1-.2 1.5-.6 2.2-.6s1.2.4 2.2.6c1.4.3 2.8-.4 2.8-2.1 0-2.2-2.2-5.6-5-5.6z"
                    }
                  />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>{"Pets bem-vindos"}</span>
              </div>
              <div
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path d={"M9.6 8.6C8.4 5.6 8 2.8 9.2 2.4c1.3-.4 2.1 2.6 2.3 5.8"} />
                  <path d={"M12.6 8.2c.6-3 1.8-5.6 3-5 1.2.6.4 3.4-1.1 6.1"} />
                  <circle cx={"11.6"} cy={"11.4"} r={"3.2"} />
                  <path d={"M9.4 13.8C6.8 15 5.6 17.2 6 20.5h10.6c1.4 0 2.4-1 2.4-2.3 0-2.6-2.3-4.4-5-4.6"} />
                  <path d={"M19 17.4a1.3 1.3 0 1 0 1.4 1.6"} />
                  <circle cx={"12.6"} cy={"11"} r={".35"} fill={"#7a2a21"} />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>{"Criação de animais"}</span>
              </div>
              <div
                className={"vb-amenity-wifi"}
                style={__css(
                  "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:8px",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"34"}
                  height={"34"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.4"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                >
                  <path d={"M2.5 9.5a14 14 0 0 1 19 0"} />
                  <path d={"M6 13a9 9 0 0 1 12 0"} />
                  <path d={"M9.5 16.5a4.2 4.2 0 0 1 5 0"} />
                  <circle cx={"12"} cy={"19.5"} r={".7"} fill={"#7a2a21"} />
                </svg>
                <span style={__css("font-size:16px;line-height:1.4;color:#2b1d17")}>{"Wifi"}</span>
              </div>
            </div>
            <button
              type={"button"}
              className={"shine gd-open"}
              onClick={v.openGuide}
              style={__css(
                "margin-top:clamp(8px,2vw,24px);display:inline-flex;align-items:center;gap:12px;background:transparent;border:1px solid rgba(122,42,33,.55);color:#7a2a21;padding:15px 26px;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;border-radius:0",
              )}
            >
              <svg
                aria-hidden={"true"}
                width={"18"}
                height={"18"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
              >
                <path d={"M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"} />
                <path d={"M4 21.5V4.5"} />
                <path d={"M9 7h7M9 11h5"} />
              </svg>
              {"Guia do hóspede"}
            </button>
          </div>
        </section>
        <section id={"lazer"} style={__css("background:#7a2a21;color:#f3ece2;scroll-margin-top:70px;overflow:hidden")}>
          <div
            style={__css(
              "max-width:1240px;margin:0 auto;padding:clamp(80px,10vw,136px) 24px 0;display:flex;flex-direction:column;gap:24px",
            )}
          >
            <div style={__css("display:flex;flex-direction:column;gap:20px;max-width:720px")}>
              <span
                style={__css(
                  "font:700 13px 'Courier Prime',monospace;letter-spacing:.18em;text-transform:uppercase;color:#e3b48f",
                )}
              >
                {"Galeria"}
              </span>
              <h2
                style={__css(
                  "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(40px,6vw,76px);line-height:1;letter-spacing:-.02em;color:#f6eee4",
                )}
              >
                {"Conheça cada canto da casa."}
              </h2>
            </div>
          </div>
          <div className={"glc-wrap"}>
            <div className={"glc-track"}>
              {[0, 1, 2].map((dup) => (
                <React.Fragment key={dup}>
                  {(Array.isArray(v.cats) ? v.cats : []).map((c, $index) => (
                    <button
                      key={`${dup}-${$index}`}
                      type={"button"}
                      aria-hidden={dup > 0 ? "true" : undefined}
                      tabIndex={dup > 0 ? -1 : undefined}
                      aria-label={`Ver fotos: ${c.name ?? ""}`}
                      onClick={c.open}
                      className={"glc-card"}
                    >
                      <span className={"glc-bg-wrap"}>
                        <span className={"glc-bg"} style={__css(`background:${c.bg ?? ""}`)} />
                      </span>
                      <span className={"glc-scrim"} aria-hidden={"true"} />
                      <span className={"glc-info"}>
                        <span className={"glc-title"}>{__t(c.name)}</span>
                        <span className={"glc-desc"}>
                          <span style={__css("color:#e3b48f;margin-right:4px")}>{"•"}</span>
                          {__t(c.desc)}
                        </span>
                        <span className={"glc-cta"}>
                          <svg
                            aria-hidden={"true"}
                            width={"13"}
                            height={"13"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"2"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                          >
                            <path d={"M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"} />
                          </svg>
                          {"VER FOTOS"}
                        </span>
                      </span>
                    </button>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>
          <div
            style={__css(
              "max-width:1240px;margin:0 auto;padding:0 24px clamp(72px,9vw,120px);display:flex;justify-content:center",
            )}
          >
            <button
              type={"button"}
              className={"vb-all-btn"}
              onClick={v.openAll}
              style={__css(
                "display:inline-flex;align-items:center;gap:16px;background:none;border:0;border-bottom:1px solid rgba(251,243,234,.55);padding:0 2px 12px;cursor:pointer;color:#fbf3ea;font:500 15px 'Montserrat',sans-serif;letter-spacing:.2em;text-transform:uppercase",
              )}
            >
              <svg
                aria-hidden={"true"}
                width={"20"}
                height={"20"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
              >
                <rect x={"4"} y={"4"} width={"6.5"} height={"6.5"} rx={"1"} />
                <rect x={"13.5"} y={"4"} width={"6.5"} height={"6.5"} rx={"1"} />
                <rect x={"4"} y={"13.5"} width={"6.5"} height={"6.5"} rx={"1"} />
                <rect x={"13.5"} y={"13.5"} width={"6.5"} height={"6.5"} rx={"1"} />
              </svg>
              {"Ver todas as fotos"}
              <span aria-hidden={"true"} style={__css("font-size:20px;letter-spacing:0")}>
                {"→"}
              </span>
            </button>
          </div>
        </section>
        <section
          id={"criancas"}
          aria-labelledby={"kd-title"}
          style={__css(
            "background:#7a2a21;color:#fbf3ea;border-top:1px solid rgba(251,243,234,.18);scroll-margin-top:70px;overflow:hidden;position:relative;padding:clamp(80px,9vw,128px) 0 clamp(90px,10vw,140px)",
          )}
        >
          <button type={"button"} id={"kd-replay"} className={"kd-replay"} aria-label={"Repetir animação"}>
            <svg
              aria-hidden={"true"}
              width={"16"}
              height={"16"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.8"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
            >
              <path d={"M3 12a9 9 0 1 0 3-6.7"} />
              <path d={"M3 4v5h5"} />
            </svg>
            {"Repetir animação"}
          </button>
          <div id={"kd-lb"} className={"kd-lb"} role={"dialog"} aria-modal={"true"} aria-label={"Foto ampliada"}>
            <button type={"button"} className={"kd-lb-x"} aria-label={"Fechar"}>
              {"×"}
            </button>
            <figure className={"kd-lb-card"}>
              <img alt={""} />
              <figcaption />
            </figure>
          </div>
          <div className={"kb"} aria-hidden={"true"}>
            <div className={"kb-hole"} />
            <div className={"kb-sh"} />
            <svg className={"kb-str"} width={"100%"} height={"100%"}>
              <path d={""} fill={"none"} stroke={"#e3b48f"} strokeWidth={"1.6"} strokeLinecap={"round"} />
              <circle r={"2.6"} fill={"#c0643f"} />
            </svg>
            <div className={"kb-r"}>
              <div className={"kb-t"}>
                <img className={"kb-i"} data-k={"peek"} src={"/assets/kb-peek.webp"} alt={""} draggable={"false"} />
                <img className={"kb-i"} data-k={"stand2"} src={"/assets/kb-stand2.webp"} alt={""} draggable={"false"} />
                <img className={"kb-i"} data-k={"side"} src={"/assets/kb-side.webp"} alt={""} draggable={"false"} />
                <img className={"kb-i"} data-k={"hop2"} src={"/assets/kb-hop2.webp"} alt={""} draggable={"false"} />
                <img className={"kb-i"} data-k={"leap"} src={"/assets/kb-leap.webp"} alt={""} draggable={"false"} />
                <img className={"kb-i"} data-k={"run"} src={"/assets/kb-run.webp"} alt={""} draggable={"false"} />
              </div>
            </div>
          </div>
          <div
            className={"kd-drop kd-d1"}
            style={__css(
              "max-width:1200px;margin:0 auto;padding:0 clamp(20px,4vw,48px);display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px 40px",
            )}
          >
            <div>
              <div
                style={__css(
                  "font:500 12px 'Montserrat',sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#e3b48f;margin-bottom:16px",
                )}
              >
                {"Para os pequenos"}
              </div>
              <h2
                id={"kd-title"}
                style={__css(
                  "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(38px,5vw,68px);line-height:1.02;letter-spacing:-.02em;color:#fbf3ea;max-width:16ch;text-wrap:balance",
                )}
              >
                {"Onde as crianças passam o dia"}
              </h2>
            </div>
          </div>
          <div className={"kd-wrap kd-drop kd-d2"}>
            <div className={"kd-cord"} aria-hidden={"true"} />
            <ul className={"kd-track"}>
              <li className={"kd-item"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:-3deg;--d:1.8s;--dl:-0.00s")}>
                  <img src={"/assets/cat-animais-hq.webp"} alt={"Hora dos coelhos"} loading={"lazy"} />
                  <figcaption>{"Hora dos coelhos"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:2.5deg;--d:2.3s;--dl:-0.37s")}>
                  <img src={"/assets/cat-esportes.webp"} alt={"Futebol com a galera"} loading={"lazy"} />
                  <figcaption>{"Futebol com a galera"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:-1.5deg;--d:2.8s;--dl:-0.74s")}>
                  <img src={"/assets/hero-piscina.webp"} alt={"Brincadeiras na piscina"} loading={"lazy"} />
                  <figcaption>{"Brincadeiras na piscina"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:3deg;--d:1.8s;--dl:-1.11s")}>
                  <img src={"/assets/kd-salao-jogos.webp"} alt={"Salão de jogos"} loading={"lazy"} />
                  <figcaption>{"Salão de jogos"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:-2.5deg;--d:2.3s;--dl:-1.48s")}>
                  <img src={"/assets/kd-parquinho-2.webp"} alt={"Parquinho"} loading={"lazy"} />
                  <figcaption>{"Parquinho"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:2deg;--d:2.8s;--dl:-1.85s")}>
                  <img src={"/assets/kd-slackline.webp"} alt={"Slackline"} loading={"lazy"} />
                  <figcaption>{"Slackline"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:-3deg;--d:1.8s;--dl:-0.00s")}>
                  <img src={"/assets/cat-animais-hq.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Hora dos coelhos"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:2.5deg;--d:2.3s;--dl:-0.37s")}>
                  <img src={"/assets/cat-esportes.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Futebol com a galera"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:-1.5deg;--d:2.8s;--dl:-0.74s")}>
                  <img src={"/assets/hero-piscina.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Brincadeiras na piscina"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:3deg;--d:1.8s;--dl:-1.11s")}>
                  <img src={"/assets/kd-salao-jogos.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Salão de jogos"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:-2.5deg;--d:2.3s;--dl:-1.48s")}>
                  <img src={"/assets/kd-parquinho-2.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Parquinho"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:2deg;--d:2.8s;--dl:-1.85s")}>
                  <img src={"/assets/kd-slackline.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Slackline"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:-3deg;--d:1.8s;--dl:-0.00s")}>
                  <img src={"/assets/cat-animais-hq.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Hora dos coelhos"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:2.5deg;--d:2.3s;--dl:-0.37s")}>
                  <img src={"/assets/cat-esportes.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Futebol com a galera"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:-1.5deg;--d:2.8s;--dl:-0.74s")}>
                  <img src={"/assets/hero-piscina.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Brincadeiras na piscina"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:3deg;--d:1.8s;--dl:-1.11s")}>
                  <img src={"/assets/kd-salao-jogos.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Salão de jogos"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:-2.5deg;--d:2.3s;--dl:-1.48s")}>
                  <img src={"/assets/kd-parquinho-2.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Parquinho"}</figcaption>
                </figure>
              </li>
              <li className={"kd-item"} aria-hidden={"true"}>
                <span className={"kd-pin"} aria-hidden={"true"} />
                <figure className={"kd-card"} style={__css("--r:2deg;--d:2.8s;--dl:-1.85s")}>
                  <img src={"/assets/kd-slackline.webp"} alt={""} loading={"lazy"} />
                  <figcaption>{"Slackline"}</figcaption>
                </figure>
              </li>
            </ul>
          </div>
        </section>
        <section id={"galeria"} style={__css("background:#ece3d6;scroll-margin-top:0;position:relative;height:420vh")}>
          <div className={"vb-gal-sticky"} style={__css("position:sticky;top:0;height:100vh;overflow:hidden")}>
            <div
              data-gal-logo={"1"}
              style={__css(
                `position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center;padding:0 24px;z-index:7;pointer-events:none;opacity:${v.galLogoO ?? ""}`,
              )}
            >
              <h2
                aria-label={"Fotos da Villa Bosque"}
                style={__css(
                  "margin:0;display:flex;flex-direction:column;align-items:center;font-weight:400;color:#7a2a21",
                )}
              >
                <span
                  aria-hidden={"true"}
                  style={__css(
                    "font:300 clamp(14px,1.8vw,24px) 'Montserrat',sans-serif;letter-spacing:.5em;padding-left:.5em;line-height:1",
                  )}
                >
                  {"VILLA"}
                </span>
                <span
                  aria-hidden={"true"}
                  className={"vb-gal-logo-main"}
                  style={__css(
                    "margin-top:clamp(2px,.5vw,8px);font-family:'IM Fell English',serif;font-size:clamp(84px,13vw,180px);line-height:.95;letter-spacing:-.03em",
                  )}
                >
                  {"Bosque"}
                </span>
                <span aria-hidden={"true"} style={__css("margin-top:clamp(8px,1.2vw,16px)")}>
                  <svg
                    aria-hidden={"true"}
                    viewBox={"0 0 100 30"}
                    style={__css("display:block;width:clamp(90px,11vw,160px);height:auto")}
                  >
                    <path d={"M4 30 H96"} stroke={"#4d5a3c"} strokeWidth={"1.2"} opacity={".6"} />
                    <path d={"M38 30 L38 22.3"} stroke={"#4d5a3c"} strokeWidth={"1.6"} strokeLinecap={"round"} />
                    <path d={"M38 8 C31 16.8 31 23.4 38 23.4 C45 23.4 45 16.8 38 8z"} fill={"#4d5a3c"} />
                    <path
                      d={"M50 30 L50 20.200000000000003"}
                      stroke={"#4d5a3c"}
                      strokeWidth={"1.6"}
                      strokeLinecap={"round"}
                    />
                    <path d={"M50 2 C43 13.2 43 21.6 50 21.6 C57 21.6 57 13.2 50 2z"} fill={"#4d5a3c"} />
                    <path d={"M62 30 L62 23.0"} stroke={"#4d5a3c"} strokeWidth={"1.6"} strokeLinecap={"round"} />
                    <path d={"M62 10 C55 18.0 55 24.0 62 24.0 C69 24.0 69 18.0 62 10z"} fill={"#4d5a3c"} />
                  </svg>
                </span>
              </h2>
            </div>
            {(Array.isArray(v.galImgs) ? v.galImgs : []).map((gi, $index) => (
              <React.Fragment key={$index}>
                <div
                  role={"img"}
                  data-gal-img={$index}
                  aria-label={gi.alt}
                  style={__css(
                    `position:absolute;top:0;left:${gi.x ?? ""};width:${gi.w ?? ""};aspect-ratio:${gi.ratio ?? ""};z-index:${gi.z ?? ""};opacity:${gi.o ?? ""};background:#d9ccb8 url('${gi.src ?? ""}') ${gi.pos ?? ""}/cover no-repeat;transform:${gi.tf ?? ""};will-change:transform,opacity`,
                  )}
                />
              </React.Fragment>
            ))}
            <div
              role={"img"}
              data-gal-bg={"1"}
              aria-label={"Vista aérea da Barra de Santo Antônio e do encontro do mar com o rio"}
              style={__css(
                `position:absolute;inset:0;z-index:4;background:#2b4a52 url('/assets/destaque-praia-aerea.jpg') center/cover no-repeat;transform:${v.gf.tf ?? ""};transform-origin:center;will-change:transform`,
              )}
            />
            <div
              data-gal-dim={"1"}
              style={__css(
                `position:absolute;inset:0;z-index:5;background:linear-gradient(rgba(24,12,8,.35),rgba(24,12,8,.6));opacity:${v.gf.dim ?? ""};pointer-events:none`,
              )}
            />
            <div
              className={"vb-gal-end"}
              style={__css(
                `position:absolute;inset:0;z-index:6;opacity:${v.gf.textO ?? ""};pointer-events:${v.gf.pe ?? ""};overflow:hidden;color:#fbf3ea;transition:opacity .6s ease-out`,
              )}
            >
              <span
                className={"vb-gal-eyebrow"}
                style={__css(
                  "position:absolute;left:clamp(20px,4vw,64px);top:clamp(96px,14vh,140px);font:300 13px 'Montserrat',sans-serif;letter-spacing:.32em;text-transform:uppercase",
                )}
              >
                {"Villa Bosque"}
              </span>
              <div
                className={"vb-gal-headline"}
                style={__css(
                  "position:absolute;left:0;right:0;top:50%;transform:translateY(-60%);display:flex;align-items:baseline;gap:clamp(32px,5vw,80px);white-space:nowrap;padding-left:clamp(20px,4vw,64px)",
                )}
              >
                <h3
                  data-gal-title={"1"}
                  style={__css(
                    `margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(52px,8.4vw,150px);line-height:1;letter-spacing:-.02em;transform:${v.gf.titleTf ?? ""};transition:transform 1.3s cubic-bezier(.16,1,.3,1)`,
                  )}
                >
                  {"Feita para desacelerar."}
                </h3>
              </div>
              <div
                className={"vb-gal-meta"}
                style={__css(
                  `position:absolute;left:clamp(20px,4vw,64px);right:clamp(20px,4vw,64px);top:calc(50% + clamp(56px,7vw,110px));display:flex;justify-content:space-between;gap:16px;border-top:1px solid rgba(251,243,234,.35);padding-top:12px;font:300 12px 'Montserrat',sans-serif;letter-spacing:.24em;text-transform:uppercase;transform:${v.gf.lineTf ?? ""};transform-origin:left;opacity:.9;transition:transform 1.2s cubic-bezier(.65,0,.35,1) .35s`,
                )}
              >
                <span>{"Barra de Santo Antônio, AL"}</span>
                <span>{"400 m da praia"}</span>
              </div>
              <a
                className={"vb-gal-cta"}
                href={"#reserva"}
                style={__css(
                  "position:absolute;right:clamp(20px,4vw,64px);bottom:clamp(28px,6vh,64px);border:1px solid rgba(251,243,234,.75);color:#fbf3ea;font:400 14px 'Montserrat',sans-serif;letter-spacing:.18em;text-transform:uppercase;padding:14px 26px;text-decoration:none",
                )}
              >
                {"Ver datas livres"}
              </a>
            </div>
          </div>
        </section>
        <section
          id={"reserva"}
          style={__css("background:#ece3d6;scroll-margin-top:70px;position:relative;overflow:hidden")}
        >
          <svg
            className={"bosque"}
            aria-hidden={"true"}
            viewBox={"0 0 300 400"}
            style={__css(
              "position:absolute;right:-24px;top:-10px;width:clamp(150px,22vw,320px);height:auto;pointer-events:none;overflow:visible",
            )}
          >
            <g
              style={__css(
                "transform-box:view-box;transform-origin:305px -10px;animation:bosqueA 5.0s ease-in-out 0s infinite alternate",
              )}
            >
              <path
                d={"M305 -10C230 40 170 140 150 300"}
                fill={"none"}
                stroke={"#4d5a3c"}
                strokeWidth={"3"}
                strokeLinecap={"round"}
              />
              <g transform={"translate(287.3 3.0) rotate(273.3) scale(1.38)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(287.3 3.0) rotate(189.3) scale(1.63)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(269.9 18.2) rotate(268.3) scale(1.55)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(269.9 18.2) rotate(184.3) scale(1.32)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(253.2 35.6) rotate(263.5) scale(1.26)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(253.2 35.6) rotate(179.5) scale(1.48)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(237.4 55.1) rotate(258.8) scale(1.41)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(237.4 55.1) rotate(174.8) scale(1.20)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(222.5 76.6) rotate(254.4) scale(1.13)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(222.5 76.6) rotate(170.4) scale(1.33)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(208.6 100.4) rotate(250.2) scale(1.26)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(208.6 100.4) rotate(166.2) scale(1.07)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(195.9 126.4) rotate(246.3) scale(1.01)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(195.9 126.4) rotate(162.3) scale(1.19)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(184.3 154.6) rotate(242.5) scale(1.11)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(184.3 154.6) rotate(158.5) scale(0.95)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(173.9 185.1) rotate(239.0) scale(0.88)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(173.9 185.1) rotate(155.0) scale(1.04)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(164.9 217.9) rotate(235.8) scale(0.97)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(164.9 217.9) rotate(151.8) scale(0.82)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(157.3 253.0) rotate(232.7) scale(0.76)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(157.3 253.0) rotate(148.7) scale(0.89)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(151.2 290.5) rotate(229.8) scale(0.82)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(151.2 290.5) rotate(145.8) scale(0.70)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(150.0 300.0) rotate(187.1) scale(0.80)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
              </g>
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:305px 20px;animation:bosqueB 4.2s ease-in-out -1.1s infinite alternate",
              )}
            >
              <path
                d={"M305 20C220 60 120 70 30 130"}
                fill={"none"}
                stroke={"#4d5a3c"}
                strokeWidth={"3"}
                strokeLinecap={"round"}
              />
              <g transform={"translate(284.3 29.1) rotate(292.7) scale(1.14)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(284.3 29.1) rotate(202.7) scale(1.34)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(254.4 40.3) rotate(295.7) scale(1.27)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(254.4 40.3) rotate(205.7) scale(1.08)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(223.7 50.5) rotate(297.4) scale(1.01)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(223.7 50.5) rotate(207.4) scale(1.19)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(192.5 60.2) rotate(297.8) scale(1.11)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(192.5 60.2) rotate(207.8) scale(0.94)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(160.9 70.2) rotate(296.9) scale(0.87)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(160.9 70.2) rotate(206.9) scale(1.03)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(129.2 81.2) rotate(294.9) scale(0.95)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(129.2 81.2) rotate(204.9) scale(0.81)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(97.6 93.7) rotate(291.7) scale(0.74)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(97.6 93.7) rotate(201.7) scale(0.87)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(66.2 108.6) rotate(287.4) scale(0.79)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(66.2 108.6) rotate(197.4) scale(0.67)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(35.4 126.5) rotate(282.3) scale(0.61)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(35.4 126.5) rotate(192.3) scale(0.71)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(30.0 130.0) rotate(236.3) scale(0.70)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
              </g>
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:305px 90px;animation:bosqueB 4.6s ease-in-out -2.0s infinite alternate",
              )}
            >
              <path
                d={"M305 90C250 140 230 220 250 330"}
                fill={"none"}
                stroke={"#4d5a3c"}
                strokeWidth={"3"}
                strokeLinecap={"round"}
              />
              <g transform={"translate(292.5 102.6) rotate(267.0) scale(0.98)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(292.5 102.6) rotate(177.0) scale(1.15)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(275.2 125.2) rotate(257.7) scale(1.07)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(275.2 125.2) rotate(167.7) scale(0.91)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(261.5 150.8) rotate(248.7) scale(0.85)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(261.5 150.8) rotate(158.7) scale(1.00)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(251.4 179.4) rotate(240.3) scale(0.92)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(251.4 179.4) rotate(150.3) scale(0.78)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(245.1 210.9) rotate(232.7) scale(0.72)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(245.1 210.9) rotate(142.7) scale(0.84)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(242.5 245.5) rotate(226.1) scale(0.77)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(242.5 245.5) rotate(136.1) scale(0.65)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(243.7 283.0) rotate(220.3) scale(0.59)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(243.7 283.0) rotate(130.3) scale(0.69)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(248.8 323.4) rotate(215.4) scale(0.61)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(248.8 323.4) rotate(125.4) scale(0.52)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(250.0 330.0) rotate(169.7) scale(0.60)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
              </g>
            </g>
          </svg>
          <svg
            className={"bosque"}
            aria-hidden={"true"}
            viewBox={"0 0 300 400"}
            style={__css(
              "position:absolute;left:-24px;bottom:-10px;width:clamp(150px,22vw,320px);height:auto;pointer-events:none;overflow:visible",
            )}
          >
            <g
              style={__css(
                "transform-box:view-box;transform-origin:-5px 410px;animation:bosqueA 5.2s ease-in-out -0.7s infinite alternate",
              )}
            >
              <path
                d={"M-5 410C60 330 90 230 70 90"}
                fill={"none"}
                stroke={"#4d5a3c"}
                strokeWidth={"3"}
                strokeLinecap={"round"}
              />
              <g transform={"translate(9.9 390.4) rotate(77.4) scale(1.38)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(9.9 390.4) rotate(-6.6) scale(1.63)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(23.7 369.5) rotate(73.5) scale(1.55)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(23.7 369.5) rotate(-10.5) scale(1.32)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(36.1 347.7) rotate(69.4) scale(1.26)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(36.1 347.7) rotate(-14.6) scale(1.48)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(46.8 324.8) rotate(65.1) scale(1.41)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(46.8 324.8) rotate(-18.9) scale(1.20)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(56.0 301.0) rotate(60.8) scale(1.13)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(56.0 301.0) rotate(-23.2) scale(1.33)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(63.5 275.9) rotate(56.6) scale(1.26)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(63.5 275.9) rotate(-27.4) scale(1.07)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(69.3 249.7) rotate(52.4) scale(1.01)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(69.3 249.7) rotate(-31.6) scale(1.19)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(73.4 222.2) rotate(48.4) scale(1.11)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(73.4 222.2) rotate(-35.6) scale(0.95)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(75.6 193.4) rotate(44.6) scale(0.88)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(75.6 193.4) rotate(-39.4) scale(1.04)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(76.1 163.2) rotate(41.0) scale(0.97)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(76.1 163.2) rotate(-43.0) scale(0.82)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(74.6 131.5) rotate(37.7) scale(0.76)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(74.6 131.5) rotate(-46.3) scale(0.89)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(71.1 98.4) rotate(34.6) scale(0.82)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#5b6b3e"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(71.1 98.4) rotate(-49.4) scale(0.70)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(70.0 90.0) rotate(-8.1) scale(0.80)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
              </g>
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:-5px 380px;animation:bosqueB 4.4s ease-in-out -1.6s infinite alternate",
              )}
            >
              <path
                d={"M-5 380C80 360 170 330 260 250"}
                fill={"none"}
                stroke={"#4d5a3c"}
                strokeWidth={"3"}
                strokeLinecap={"round"}
              />
              <g transform={"translate(15.5 375.0) rotate(120.7) scale(1.14)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(15.5 375.0) rotate(30.7) scale(1.34)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(44.6 367.1) rotate(118.7) scale(1.27)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(44.6 367.1) rotate(28.7) scale(1.08)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(74.0 357.8) rotate(116.2) scale(1.01)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(74.0 357.8) rotate(26.2) scale(1.19)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(103.7 346.8) rotate(113.2) scale(1.11)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(103.7 346.8) rotate(23.2) scale(0.94)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(133.6 333.8) rotate(109.8) scale(0.87)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(133.6 333.8) rotate(19.8) scale(1.03)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(163.7 318.5) rotate(106.1) scale(0.95)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(163.7 318.5) rotate(16.1) scale(0.81)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(193.9 300.4) rotate(102.2) scale(0.74)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(193.9 300.4) rotate(12.2) scale(0.87)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(224.2 279.3) rotate(98.1) scale(0.79)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#4d5a3c"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(224.2 279.3) rotate(8.1) scale(0.67)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(254.6 254.7) rotate(94.1) scale(0.61)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#c0643f"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(254.6 254.7) rotate(4.1) scale(0.71)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(260.0 250.0) rotate(48.4) scale(0.70)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
              </g>
            </g>
            <g
              style={__css(
                "transform-box:view-box;transform-origin:20px 410px;animation:bosqueB 4.8s ease-in-out -0.3s infinite alternate",
              )}
            >
              <path
                d={"M20 410C110 380 150 330 160 250"}
                fill={"none"}
                stroke={"#4d5a3c"}
                strokeWidth={"3"}
                strokeLinecap={"round"}
              />
              <g transform={"translate(40.7 402.4) rotate(113.0) scale(0.98)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(40.7 402.4) rotate(23.0) scale(1.15)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(70.0 388.5) rotate(106.0) scale(1.07)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(70.0 388.5) rotate(16.0) scale(0.91)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(94.7 372.5) rotate(97.7) scale(0.85)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(94.7 372.5) rotate(7.7) scale(1.00)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(115.2 354.1) rotate(88.2) scale(0.92)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(115.2 354.1) rotate(-1.8) scale(0.78)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(131.7 333.2) rotate(78.3) scale(0.72)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(131.7 333.2) rotate(-11.7) scale(0.84)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(144.3 309.8) rotate(68.7) scale(0.77)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(144.3 309.8) rotate(-21.3) scale(0.65)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(153.5 283.7) rotate(60.2) scale(0.59)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(153.5 283.7) rotate(-29.8) scale(0.69)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(159.4 254.8) rotate(53.1) scale(0.61)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#8a9a5b"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(159.4 254.8) rotate(-36.9) scale(0.52)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
                <path d={"M0 -2L0 -30"} stroke={"rgba(255,255,255,.28)"} strokeWidth={"1"} />
              </g>
              <g transform={"translate(160.0 250.0) rotate(7.1) scale(0.60)"}>
                <path d={"M0 0C-6 -8 -7 -20 0 -34C7 -20 6 -8 0 0z"} fill={"#6b7a4a"} />
              </g>
            </g>
          </svg>
          <div
            style={__css(
              "position:relative;z-index:1;max-width:1120px;margin:0 auto;padding:clamp(96px,12vw,150px) 24px;display:flex;flex-direction:column;align-items:center;gap:clamp(36px,4vw,52px)",
            )}
          >
            <div
              style={__css(
                "display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;max-width:560px",
              )}
            >
              <span
                style={__css(
                  "font:700 11px 'Courier Prime',monospace;letter-spacing:.16em;text-transform:uppercase;color:#8a4f37;letter-spacing:.3em;padding-left:.3em;color:#7a2a21",
                )}
              >
                {"Agenda"}
              </span>
              <h2
                style={__css(
                  "position:relative;margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(38px,4.6vw,60px);line-height:1.02;letter-spacing:-.02em;color:#2b1d17",
                )}
              >
                {"Veja as datas livres"}
              </h2>
              <p style={__css("margin:0;font-size:16px;line-height:1.6;color:#4a3a32;text-wrap:pretty")}>
                {"Calendário atualizado com as reservas. Escolha a entrada e a saída e envie pelo WhatsApp."}
              </p>
            </div>
            <div
              className={"vb-cal-card"}
              style={__css(
                "position:relative;width:100%;background:#fbf6ef;border:1px solid rgba(122,42,33,.12);padding:clamp(20px,3vw,40px) clamp(16px,3vw,40px) clamp(20px,2.4vw,28px);box-shadow:0 20px 50px rgba(43,29,23,.06)",
              )}
            >
              <button
                type={"button"}
                className={"vb-cal-prev"}
                aria-label={"Mês anterior"}
                onClick={v.prevMonth}
                style={__css(
                  `position:absolute;left:clamp(16px,3vw,40px);top:clamp(20px,3vw,40px);width:40px;height:40px;border-radius:0;border:1px solid #d9c9b4;background:none;display:flex;align-items:center;justify-content:center;cursor:pointer;color:${v.prevColor ?? ""};font-size:18px`,
                )}
              >
                {"←"}
              </button>
              <button
                type={"button"}
                className={"vb-cal-next"}
                aria-label={"Próximo mês"}
                onClick={v.nextMonth}
                style={__css(
                  "position:absolute;right:clamp(16px,3vw,40px);top:clamp(20px,3vw,40px);width:40px;height:40px;border-radius:0;border:0;background:#7a2a21;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fbf3ea;font-size:18px",
                )}
              >
                {"→"}
              </button>
              <div
                style={__css(
                  "display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:28px clamp(28px,5vw,72px)",
                )}
              >
                {(Array.isArray(v.months) ? v.months : []).map((m, $index) => (
                  <React.Fragment key={$index}>
                    <div style={__css("display:flex;flex-direction:column;gap:14px")}>
                      <div
                        className={"vb-cal-head"}
                        style={__css("display:flex;flex-direction:column;align-items:center;gap:6px;min-height:58px")}
                      >
                        <div
                          className={"vb-cal-title"}
                          style={__css(
                            "font-family:'IM Fell English',serif;font-size:26px;line-height:1.1;color:#2b1d17",
                          )}
                        >
                          {__t(m.title)}
                        </div>
                        {m.high ? (
                          <>
                            <span
                              style={__css(
                                "display:inline-flex;align-items:center;gap:6px;font:700 10px 'Courier Prime',monospace;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21;background:#f3dccb;padding:3px 10px",
                              )}
                            >
                              <span style={__css("width:5px;height:5px;border-radius:50%;background:#c0643f")} />
                              {"Alta temporada"}
                            </span>
                          </>
                        ) : null}
                      </div>
                      <div
                        style={__css(
                          "display:grid;grid-template-columns:repeat(7,1fr);font:700 11px 'Courier Prime',monospace;letter-spacing:.06em;color:#8a4f37;text-align:center",
                        )}
                      >
                        {(Array.isArray(v.weekdays) ? v.weekdays : []).map((wd, $index) => (
                          <React.Fragment key={$index}>
                            <span>{__t(wd)}</span>
                          </React.Fragment>
                        ))}
                      </div>
                      <div className={"vb-cal-days"} style={__css("display:grid;grid-template-columns:repeat(7,1fr);gap:6px")}>
                        {(Array.isArray(m.cells) ? m.cells : []).map((c, $index) => (
                          <React.Fragment key={$index}>
                            <div
                              onClick={c.click}
                              style={__css(
                                `aspect-ratio:1;max-height:46px;display:flex;align-items:center;justify-content:center;font:${c.weight ?? ""} 14px 'Montserrat',sans-serif;border-radius:${c.radius ?? ""};background:${c.bg ?? ""};color:${c.color ?? ""};text-decoration:${c.deco ?? ""};cursor:${c.cursor ?? ""};box-shadow:${c.ring ?? ""};transition:background .25s,color .25s,border-radius .25s`,
                              )}
                            >
                              {__t(c.label)}
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <div
                className={"vb-cal-foot"}
                style={__css(
                  "margin-top:clamp(24px,3vw,36px);border-top:1px solid rgba(122,42,33,.14);padding-top:20px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px 28px",
                )}
              >
                <div className={"vb-cal-summary"} style={__css("display:flex;gap:clamp(20px,3vw,40px)")}>
                  <div style={__css("display:flex;flex-direction:column;gap:4px")}>
                    <span
                      style={__css(
                        "font:700 11px 'Courier Prime',monospace;letter-spacing:.16em;text-transform:uppercase;color:#8a4f37",
                      )}
                    >
                      {"Entrada"}
                    </span>
                    <span style={__css("font-family:'IM Fell English',serif;font-size:22px;color:#2b1d17")}>
                      {__t(v.startLabel)}
                    </span>
                  </div>
                  <div style={__css("display:flex;flex-direction:column;gap:4px")}>
                    <span
                      style={__css(
                        "font:700 11px 'Courier Prime',monospace;letter-spacing:.16em;text-transform:uppercase;color:#8a4f37",
                      )}
                    >
                      {"Saída"}
                    </span>
                    <span style={__css("font-family:'IM Fell English',serif;font-size:22px;color:#2b1d17")}>
                      {__t(v.endLabel)}
                    </span>
                  </div>
                  <div style={__css("display:flex;flex-direction:column;gap:4px")}>
                    <span
                      style={__css(
                        "font:700 11px 'Courier Prime',monospace;letter-spacing:.16em;text-transform:uppercase;color:#8a4f37",
                      )}
                    >
                      {"Noites"}
                    </span>
                    <span style={__css("font-family:'IM Fell English',serif;font-size:22px;color:#2b1d17")}>
                      {__t(v.nights)}
                    </span>
                  </div>
                </div>
                <div className={"vb-cal-actions"} style={__css("display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px")}>
                  <span style={__css("display:flex;align-items:center;gap:6px;font-size:13px;color:#4a3a32")}>
                    <span style={__css("width:12px;height:12px;border-radius:3px;background:#e8dccb")} />
                    {"Ocupado"}
                  </span>
                  <span style={__css("display:flex;align-items:center;gap:6px;font-size:13px;color:#4a3a32")}>
                    <span style={__css("width:12px;height:12px;border-radius:3px;background:#efcdb5")} />
                    {"Sua estadia"}
                  </span>
                  {v.hasStart ? (
                    <>
                      <button
                        type={"button"}
                        onClick={v.clearDates}
                        style={__css(
                          "background:none;border:0;padding:0;cursor:pointer;font-size:13px;color:#8a4f37;text-decoration:underline",
                        )}
                      >
                        {"Limpar"}
                      </button>
                    </>
                  ) : null}
                  {v.ready ? (
                    <>
                      <a
                        className={"shine vb-cal-cta"}
                        href={v.waLink}
                        target={"_blank"}
                        style={__css(
                          "display:inline-flex;align-items:center;gap:10px;background:#7a2a21;color:#fbf3ea;font:400 14px 'Montserrat',sans-serif;padding:13px 22px;border-radius:0;text-decoration:none",
                        )}
                      >
                        <span style={__css("width:6px;height:6px;border-radius:50%;background:#e3b48f")} />
                        {__t(v.ctaLabel)}
                      </a>
                    </>
                  ) : null}
                  {v.notReady ? (
                    <>
                      <span
                        className={"vb-cal-cta"}
                        aria-live={"polite"}
                        style={__css(
                          "display:inline-flex;align-items:center;gap:10px;background:#7a2a21;color:#fbf3ea;font:400 14px 'Montserrat',sans-serif;padding:13px 22px",
                        )}
                      >
                        <span style={__css("width:6px;height:6px;border-radius:50%;background:#e3b48f")} />
                        {__t(v.ctaLabel)}
                      </span>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id={"depoimentos"} style={__css("background:#f3ece2;scroll-margin-top:70px")}>
          <div
            style={__css(
              "max-width:1240px;margin:0 auto;padding:clamp(96px,12vw,150px) 24px;display:flex;flex-direction:column;gap:clamp(20px,2.4vw,28px)",
            )}
          >
            <div style={__css("display:flex;flex-direction:column;gap:14px")}>
              <span
                style={__css(
                  "font:700 13px 'Courier Prime',monospace;letter-spacing:.3em;text-transform:uppercase;color:#7a2a21",
                )}
              >
                {"Quem já ficou"}
              </span>
              <h2
                className={"vb-rev-h2"}
                style={__css(
                  "position:relative;margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(38px,5vw,68px);line-height:1.02;letter-spacing:-.02em;color:#2b1d17;padding-right:30px",
                )}
              >
                {"Histórias de quem passou por aqui"}
              </h2>
            </div>
            <div
              className={"vb-rev-track"}
              onScroll={v.onRevScroll}
              style={__css("display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px")}
            >
              {(Array.isArray(v.reviews) ? v.reviews : []).map((rv, $index) => (
                <React.Fragment key={$index}>
                  <figure
                    className={"vb-rev-card"}
                    style={__css(
                      "margin:0;background:#fbf6ef;border:1px solid rgba(122,42,33,.1);padding:clamp(24px,2.6vw,36px);display:flex;flex-direction:column;gap:18px",
                    )}
                  >
                    <div style={__css("display:flex;justify-content:space-between;align-items:center")}>
                      <span aria-label={"5 estrelas"} style={__css("color:#c0643f;font-size:15px;letter-spacing:3px")}>
                        {"★★★★★"}
                      </span>
                      <span style={__css("font:400 13px 'Montserrat',sans-serif;color:#6e5a4c")}>{"Airbnb"}</span>
                    </div>
                    <blockquote
                      className={"vb-rev-quote"}
                      style={__css(
                        `margin:0;font-size:16px;line-height:1.75;color:#2b1d17;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:${rv.clamp ?? ""};overflow:hidden;min-height:12.25em`,
                      )}
                    >
                      {"“"}
                      {__t(rv.q)}
                      {"”"}
                    </blockquote>
                    {rv.long ? (
                      <>
                        <button
                          type={"button"}
                          onClick={rv.toggle}
                          style={__css(
                            "align-self:flex-start;background:none;border:0;padding:0;cursor:pointer;font:600 14px 'Montserrat',sans-serif;color:#7a2a21",
                          )}
                        >
                          {__t(rv.more)}
                        </button>
                      </>
                    ) : null}
                    <figcaption
                      style={__css(
                        "margin-top:auto;border-top:1px solid rgba(122,42,33,.14);padding-top:20px;display:flex;align-items:center;gap:14px",
                      )}
                    >
                      <span
                        aria-hidden={"true"}
                        style={__css(
                          "width:52px;height:52px;border-radius:50%;background:#e3b48f;color:#7a2a21;display:flex;align-items:center;justify-content:center;font-family:'IM Fell English',serif;font-size:22px;flex:none",
                        )}
                      >
                        {__t(rv.initial)}
                      </span>
                      <span style={__css("display:flex;flex-direction:column;gap:2px")}>
                        <span style={__css("font-family:'IM Fell English',serif;font-size:20px;color:#2b1d17")}>
                          {__t(rv.who)}
                        </span>
                        <span style={__css("font-size:13px;color:#6e5a4c")}>{"Hóspede no Airbnb"}</span>
                      </span>
                    </figcaption>
                  </figure>
                </React.Fragment>
              ))}
            </div>
            <div className={"vb-rev-nav"} aria-label={"Navegar depoimentos"}>
              <button
                type={"button"}
                aria-label={"Depoimento anterior"}
                className={"vb-rev-arrow"}
                disabled={v.revIdx <= 0}
                onClick={() => v.scrollRevTo(v.revIdx - 1)}
              >
                {"←"}
              </button>
              <div className={"vb-rev-dots"}>
                {(Array.isArray(v.reviews) ? v.reviews : []).map((_, $index) => (
                  <button
                    key={$index}
                    type={"button"}
                    aria-label={`Depoimento ${$index + 1}`}
                    aria-current={v.revIdx === $index ? "true" : undefined}
                    className={`vb-rev-dot${v.revIdx === $index ? " is-active" : ""}`}
                    onClick={() => v.scrollRevTo($index)}
                  />
                ))}
              </div>
              <button
                type={"button"}
                aria-label={"Próximo depoimento"}
                className={"vb-rev-arrow"}
                disabled={v.revIdx >= (Array.isArray(v.reviews) ? v.reviews.length - 1 : 0)}
                onClick={() => v.scrollRevTo(v.revIdx + 1)}
              >
                {"→"}
              </button>
            </div>
          </div>
        </section>
        <section id={"regiao"} style={__css("background:#ece3d6;scroll-margin-top:70px")}>
          <div
            style={__css(
              "max-width:1240px;margin:0 auto;padding:clamp(96px,12vw,160px) 24px;display:flex;flex-direction:column;gap:clamp(48px,6vw,72px)",
            )}
          >
            <div style={__css("display:flex;flex-direction:column;gap:24px")}>
              <span
                style={__css(
                  "font:700 13px 'Courier Prime',monospace;letter-spacing:.18em;text-transform:uppercase;color:#8a4f37",
                )}
              >
                {"Guia da região"}
              </span>
              <div style={__css("display:flex;flex-wrap:wrap;align-items:center;gap:clamp(16px,3vw,48px)")}>
                <h2
                  style={__css(
                    "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(36px,4.6vw,60px);line-height:1.04;letter-spacing:-.02em;color:#2b1d17",
                  )}
                >
                  {"Rio, mar e piscinas naturais."}
                </h2>
                <svg
                  aria-hidden={"true"}
                  className={"jangada"}
                  viewBox={"0 0 120 56"}
                  style={__css("width:clamp(70px,7vw,110px);height:auto;flex:none;overflow:visible")}
                >
                  <g
                    style={__css(
                      "transform-box:view-box;transform-origin:60px 44px;animation:boatBob 3.4s ease-in-out infinite",
                    )}
                  >
                    <path d={"M55 8 V40"} stroke={"#7a2a21"} strokeWidth={"2.2"} strokeLinecap={"round"} />
                    <path d={"M57 10 V38 L84 37 C79 26 70 16 57 10z"} fill={"#7a2a21"} />
                    <path d={"M38 41 H82 Q84 44 81 46.5 H39 Q36 44 38 41z"} fill={"#7a2a21"} />
                  </g>
                  <path
                    d={"M4 50 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0"}
                    fill={"none"}
                    stroke={"#7a2a21"}
                    strokeWidth={"1.6"}
                    strokeLinecap={"round"}
                  />
                </svg>
              </div>
            </div>
            <div
              style={__css(
                "display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:48px 28px",
              )}
            >
              {(Array.isArray(v.guide) ? v.guide : []).map((g, $index) => (
                <React.Fragment key={$index}>
                  <div style={__css("display:flex;flex-direction:column;gap:16px")}>
                    <div
                      role={"img"}
                      aria-label={g.title}
                      style={__css(
                        `aspect-ratio:4/5;background:#e6d8c5 url('${g.img ?? ""}') ${g.pos ?? ""}/cover no-repeat`,
                      )}
                    />
                    <div
                      style={__css(
                        "display:flex;align-items:baseline;gap:14px;border-top:1px solid rgba(43,29,23,.2);padding-top:14px",
                      )}
                    >
                      <span style={__css("font:700 13px 'Courier Prime',monospace;letter-spacing:.14em;color:#8a4f37")}>
                        {__t(g.n)}
                      </span>
                      <h3
                        style={__css(
                          "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:26px;color:#2b1d17",
                        )}
                      >
                        {__t(g.title)}
                      </h3>
                    </div>
                    <p style={__css("margin:0;font-size:16px;line-height:1.65;color:#4a3a32")}>{__t(g.text)}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <button
              type={"button"}
              className={"shine gd-open"}
              onClick={v.openTours}
              style={__css(
                "align-self:center;margin-top:clamp(4px,1.5vw,16px);display:inline-flex;align-items:center;gap:12px;background:transparent;border:1px solid rgba(122,42,33,.55);color:#7a2a21;padding:15px 28px;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;border-radius:999px",
              )}
            >
              <svg
                aria-hidden={"true"}
                width={"18"}
                height={"18"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
              >
                <circle cx={"12"} cy={"12"} r={"9"} />
                <polygon points={"16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"} />
              </svg>
              {"Agendar passeios"}
            </button>
          </div>
        </section>
        <section id={"localizacao"} style={__css("background:#f3ece2;scroll-margin-top:70px")}>
          <div
            style={__css(
              "max-width:1240px;margin:0 auto;padding:clamp(96px,12vw,150px) 24px;display:flex;flex-direction:column;gap:clamp(32px,4vw,48px)",
            )}
          >
            <div
              style={__css(
                "display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px 40px",
              )}
            >
              <div style={__css("display:flex;flex-direction:column;gap:14px")}>
                <span
                  style={__css(
                    "font:700 13px 'Courier Prime',monospace;letter-spacing:.3em;text-transform:uppercase;color:#7a2a21",
                  )}
                >
                  {"Localização"}
                </span>
                <h2
                  className={"vb-loc-h2"}
                  style={__css(
                    "position:relative;margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(38px,5vw,68px);line-height:1.02;letter-spacing:-.02em;color:#2b1d17;padding-right:30px",
                  )}
                >
                  {"Onde fica a casa"}
                </h2>
              </div>
              <div style={__css("display:flex;align-items:flex-start;gap:12px")}>
                <svg
                  aria-hidden={"true"}
                  width={"24"}
                  height={"24"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"#7a2a21"}
                  strokeWidth={"1.6"}
                >
                  <path d={"M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"} />
                  <circle cx={"12"} cy={"9.5"} r={"2.5"} />
                </svg>
                <div style={__css("display:flex;flex-direction:column;gap:4px")}>
                  <span
                    style={__css("font-family:'IM Fell English',serif;font-size:24px;line-height:1.15;color:#2b1d17")}
                  >
                    {"Condomínio Bosque Rio Mar"}
                  </span>
                  <span style={__css("font-size:15px;color:#6e5a4c")}>{"Barra de Santo Antônio, Alagoas"}</span>
                </div>
              </div>
            </div>
            <div
              className={"vb-map-box"}
              style={__css(
                "position:relative;aspect-ratio:2/1;min-height:360px;border:1px solid rgba(122,42,33,.14);overflow:hidden;background:#efe5d6",
              )}
            >
              <div id={"vb-gmap"} style={__css("width:100%;height:100%;z-index:1")} />
              <a
                className={"vb-map-btn"}
                href={
                  "https://www.google.com/maps/place/Condom%C3%ADnio+Bosque+Rio+Mar+408/@-9.4206605,-35.5118513,19.79z/data=!4m15!1m8!3m7!1s0x70119d9ebd1e557:0xefcf7b6fadba4baf!2sR.+Ybiara,+Barra+de+Santo+Ant%C3%B4nio+-+AL,+57925-000!3b1!8m2!3d-9.4209175!4d-35.5082459!16s%2Fg%2F1ymsfkrj0!3m5!1s0x70119b9d27ae099:0x218426d7b9432e0c!8m2!3d-9.420595!4d-35.5119049!16s%2Fg%2F11b6hmbvr7?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D"
                }
                target={"_blank"}
                style={__css(
                  "position:absolute;right:16px;bottom:16px;z-index:450;display:inline-flex;align-items:center;gap:8px;background:#fbf6ef;border:1px solid rgba(122,42,33,.2);color:#7a2a21;font:500 12px 'Montserrat',sans-serif;letter-spacing:.18em;text-transform:uppercase;padding:10px 16px;text-decoration:none",
                )}
              >
                {"Ver no mapa "}
                <span aria-hidden={"true"}>{"↗"}</span>
              </a>
            </div>
            <div
              style={__css(
                "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px 40px",
              )}
            >
              <p style={__css("margin:0;max-width:560px;font-size:16px;line-height:1.65;color:#4a3a32")}>
                {
                  "O endereço completo e as instruções de acesso ao condomínio são enviados após a confirmação da reserva."
                }
              </p>
              <div className={"vb-loc-btns"} style={__css("display:flex;flex-wrap:wrap;gap:12px")}>
                <a
                  className={"shine"}
                  href={
                    "https://www.google.com/maps/place/Condom%C3%ADnio+Bosque+Rio+Mar+408/@-9.4206605,-35.5118513,19.79z/data=!4m15!1m8!3m7!1s0x70119d9ebd1e557:0xefcf7b6fadba4baf!2sR.+Ybiara,+Barra+de+Santo+Ant%C3%B4nio+-+AL,+57925-000!3b1!8m2!3d-9.4209175!4d-35.5082459!16s%2Fg%2F1ymsfkrj0!3m5!1s0x70119b9d27ae099:0x218426d7b9432e0c!8m2!3d-9.420595!4d-35.5119049!16s%2Fg%2F11b6hmbvr7?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D"
                  }
                  target={"_blank"}
                  style={__css(
                    "display:inline-flex;align-items:center;background:#7a2a21;color:#fbf3ea;font:400 15px 'Montserrat',sans-serif;padding:15px 26px;border-radius:0;text-decoration:none",
                  )}
                >
                  {"Abrir no Google Maps"}
                </a>
                <a
                  className={"shine"}
                  href={
                    "https://www.waze.com/pt-PT/live-map/directions/br/al/condominio-bosque-rio-mar-408?to=place.ChIJmeB60rkZAQcRDC5DudcmhCE"
                  }
                  target={"_blank"}
                  style={__css(
                    "display:inline-flex;align-items:center;border:1px solid #7a2a21;color:#7a2a21;font:400 15px 'Montserrat',sans-serif;padding:14px 26px;border-radius:0;text-decoration:none",
                  )}
                >
                  {"Abrir no Waze"}
                </a>
              </div>
            </div>
          </div>
        </section>
        <section
          id={"faq"}
          style={__css("background:#ece3d6;scroll-margin-top:70px;position:relative;overflow:hidden")}
        >
          <div
            style={__css(
              "max-width:1240px;margin:0 auto;padding:clamp(96px,12vw,160px) 24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:40px clamp(48px,7vw,96px);align-items:start",
            )}
          >
            <div style={__css("display:flex;flex-direction:column;gap:24px")}>
              <span
                style={__css(
                  "font:700 13px 'Courier Prime',monospace;letter-spacing:.18em;text-transform:uppercase;color:#8a4f37",
                )}
              >
                {"Perguntas frequentes"}
              </span>
              <h2
                style={__css(
                  "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(36px,4.6vw,60px);line-height:1.04;letter-spacing:-.02em;color:#2b1d17",
                )}
              >
                {"Dúvidas comuns."}
              </h2>
            </div>
            <div
              style={__css(
                "display:flex;flex-direction:column;border-top:1px solid rgba(43,29,23,.2);grid-column:span 1",
              )}
            >
              {(Array.isArray(v.faq) ? v.faq : []).map((f, $index) => (
                <React.Fragment key={$index}>
                  <div style={__css("border-bottom:1px solid rgba(43,29,23,.2)")}>
                    <button
                      type={"button"}
                      className={"vb-faq-btn"}
                      onClick={f.toggle}
                      style={__css(
                        "width:100%;background:none;border:0;font:inherit;color:#2b1d17;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:22px 0;cursor:pointer;font-size:19px;font-weight:600",
                      )}
                    >
                      {__t(f.q)}
                      <span style={__css("color:#8a4f37;font-size:22px;font-weight:400;flex:none")}>{__t(f.sign)}</span>
                    </button>
                    {f.open ? (
                      <>
                        <p
                          style={__css("margin:0 0 22px;font-size:16px;line-height:1.65;color:#4a3a32;max-width:620px")}
                        >
                          {__t(f.a)}
                        </p>
                      </>
                    ) : null}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
        <section id={"instagram"} style={__css("background:#f3ece2;color:#2b1d17")}>
          <div
            style={__css(
              "max-width:1240px;margin:0 auto;padding:clamp(96px,12vw,150px) 24px;display:flex;flex-wrap:wrap;align-items:center;gap:clamp(40px,6vw,96px)",
            )}
          >
            <div style={__css("flex:1 1 320px;display:flex;flex-direction:column;gap:22px;max-width:460px")}>
              <span
                style={__css(
                  "display:inline-flex;align-items:center;gap:10px;font:700 13px 'Courier Prime',monospace;letter-spacing:.3em;text-transform:uppercase;color:#7a2a21",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"18"}
                  height={"18"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.6"}
                >
                  <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"5"} />
                  <circle cx={"12"} cy={"12"} r={"4.2"} />
                  <circle cx={"17.3"} cy={"6.7"} r={".9"} fill={"currentColor"} stroke={"none"} />
                </svg>
                {"Instagram"}
              </span>
              <h2
                style={__css(
                  "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(38px,4.8vw,64px);line-height:1.02;letter-spacing:-.02em;color:#2b1d17;text-wrap:balance",
                )}
              >
                {"Acompanhe a casa no Instagram."}
              </h2>
              <p style={__css("margin:0;font-size:17px;line-height:1.65;color:#4a3a32")}>
                {"Fotos da casa, dos coelhos e dos fins de tarde no litoral norte de Alagoas."}
              </p>
              <a
                className={"shine vb-ig-btn"}
                href={"https://www.instagram.com/casadepraia_maceio/"}
                target={"_blank"}
                rel={"noopener"}
                style={__css(
                  "align-self:flex-start;margin-top:6px;display:inline-flex;align-items:center;gap:10px;background:#7a2a21;color:#fbf3ea;font:400 16px 'Montserrat',sans-serif;padding:16px 30px;border-radius:0;text-decoration:none",
                )}
              >
                <svg
                  aria-hidden={"true"}
                  width={"18"}
                  height={"18"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.6"}
                >
                  <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"5"} />
                  <circle cx={"12"} cy={"12"} r={"4.2"} />
                  <circle cx={"17.3"} cy={"6.7"} r={".9"} fill={"currentColor"} stroke={"none"} />
                </svg>
                {"Seguir no Instagram"}
              </a>
            </div>
            <div className={"vb-ig-grid"} style={__css("flex:1.4 1 420px;display:flex;flex-wrap:wrap;gap:18px")}>
              <a
                href={"https://www.instagram.com/reels/C6eKGIBL545/"}
                target={"_blank"}
                rel={"noopener"}
                aria-label={"Abrir reel da Villa Bosque no Instagram"}
                style={__css(
                  "flex:1 1 220px;min-width:0;display:flex;flex-direction:column;gap:12px;color:#fbf3ea;text-decoration:none",
                )}
              >
                <div style={__css("position:relative;aspect-ratio:4/5;background:#2b1d17;overflow:hidden")}>
                  <video
                    src={"/assets/ig-reel-1.mp4"}
                    autoPlay={true}
                    muted={true}
                    loop={true}
                    playsInline={true}
                    style={__css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block")}
                  />
                  <span
                    style={__css(
                      "position:absolute;right:12px;top:12px;color:#fbf3ea;filter:drop-shadow(0 1px 3px rgba(0,0,0,.4))",
                    )}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"22"}
                      height={"22"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.6"}
                    >
                      <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"5"} />
                      <circle cx={"12"} cy={"12"} r={"4.2"} />
                      <circle cx={"17.3"} cy={"6.7"} r={".9"} fill={"currentColor"} stroke={"none"} />
                    </svg>
                  </span>
                </div>
                <span
                  className={"ig-more"}
                  style={__css(
                    "display:inline-flex;align-items:center;gap:8px;align-self:flex-start;font:700 12px 'Courier Prime',monospace;letter-spacing:.2em;text-transform:uppercase;color:#7a2a21",
                  )}
                >
                  {"Ver post "}
                  <svg
                    aria-hidden={"true"}
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                  >
                    <path d={"M7 17 17 7M9 7h8v8"} />
                  </svg>
                </span>
              </a>
              <a
                href={"https://www.instagram.com/p/Da-1N3GBku9/"}
                target={"_blank"}
                rel={"noopener"}
                aria-label={"Abrir post da piscina no Instagram"}
                style={__css(
                  "flex:1 1 220px;min-width:0;display:flex;flex-direction:column;gap:12px;color:#fbf3ea;text-decoration:none",
                )}
              >
                <div
                  style={__css(
                    "position:relative;aspect-ratio:4/5;background:#e3d7c6 url('/assets/ig-post-1-hq.webp') center/cover no-repeat",
                  )}
                >
                  <span
                    style={__css(
                      "position:absolute;right:12px;top:12px;color:#fbf3ea;filter:drop-shadow(0 1px 3px rgba(0,0,0,.4))",
                    )}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"22"}
                      height={"22"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.6"}
                    >
                      <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"5"} />
                      <circle cx={"12"} cy={"12"} r={"4.2"} />
                      <circle cx={"17.3"} cy={"6.7"} r={".9"} fill={"currentColor"} stroke={"none"} />
                    </svg>
                  </span>
                </div>
                <span
                  className={"ig-more"}
                  style={__css(
                    "display:inline-flex;align-items:center;gap:8px;align-self:flex-start;font:700 12px 'Courier Prime',monospace;letter-spacing:.2em;text-transform:uppercase;color:#7a2a21",
                  )}
                >
                  {"Ver post "}
                  <svg
                    aria-hidden={"true"}
                    width={"12"}
                    height={"12"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                  >
                    <path d={"M7 17 17 7M9 7h8v8"} />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </section>
        <section id={"chamada"} style={__css("background:#7a2a21;color:#fbf3ea")}>
          <div
            style={__css(
              "max-width:1000px;margin:0 auto;padding:clamp(64px,7vw,96px) 24px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:clamp(16px,1.8vw,22px)",
            )}
          >
            <svg
              aria-hidden={"true"}
              viewBox={"18 0 64 31"}
              style={__css("display:block;width:clamp(72px,7vw,96px);height:auto")}
            >
              <path d={"M22 30 H78"} stroke={"#e3b48f"} strokeWidth={"1.4"} opacity={".7"} />
              <path d={"M38 30 L38 22.3"} stroke={"#e3b48f"} strokeWidth={"1.8"} strokeLinecap={"round"} />
              <path d={"M38 8 C31 16.8 31 23.4 38 23.4 C45 23.4 45 16.8 38 8z"} fill={"#e3b48f"} />
              <path
                d={"M50 30 L50 20.200000000000003"}
                stroke={"#e3b48f"}
                strokeWidth={"1.8"}
                strokeLinecap={"round"}
              />
              <path d={"M50 2 C43 13.2 43 21.6 50 21.6 C57 21.6 57 13.2 50 2z"} fill={"#e3b48f"} />
              <path d={"M62 30 L62 23.0"} stroke={"#e3b48f"} strokeWidth={"1.8"} strokeLinecap={"round"} />
              <path d={"M62 10 C55 18.0 55 24.0 62 24.0 C69 24.0 69 18.0 62 10z"} fill={"#e3b48f"} />
            </svg>
            <h2
              style={__css(
                "margin:0;max-width:780px;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(36px,4.6vw,64px);line-height:1.02;letter-spacing:-.02em;color:#fbf3ea;text-wrap:balance",
              )}
            >
              {"Sua casa para reunir todo mundo"}
            </h2>
            <p style={__css("margin:0;max-width:520px;font-size:17px;line-height:1.6;color:#e3d7b8;text-wrap:pretty")}>
              {"Veja as datas livres e fale com a gente pelo WhatsApp."}
            </p>
            <div className={"vb-cta-btns"} style={__css("margin-top:6px;display:flex;flex-wrap:wrap;justify-content:center;gap:14px")}>
              <a
                className={"shine"}
                href={v.waContact}
                target={"_blank"}
                style={__css(
                  "display:inline-flex;align-items:center;background:#e3b48f;color:#2b1d17;font:500 16px 'Montserrat',sans-serif;padding:17px 34px;border-radius:0;text-decoration:none",
                )}
              >
                {"Falar no WhatsApp"}
              </a>
              <a
                className={"shine"}
                href={"#reserva"}
                style={__css(
                  "display:inline-flex;align-items:center;border:1px solid rgba(251,243,234,.6);color:#fbf3ea;font:500 16px 'Montserrat',sans-serif;padding:16px 34px;border-radius:0;text-decoration:none",
                )}
              >
                {"Ver datas livres"}
              </a>
            </div>
          </div>
        </section>
        <footer style={__css("background:#2b1d17;color:#f3d9c4")}>
          <div
            style={__css(
              "max-width:1240px;margin:0 auto;padding:clamp(56px,7vw,88px) 24px 36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:40px 48px;align-items:start",
            )}
          >
            <div style={__css("display:flex;flex-direction:column;gap:18px")}>
              <div
                role={"img"}
                aria-label={"Villa Bosque"}
                style={__css("display:flex;flex-direction:column;align-items:flex-start;line-height:1;color:#fbf3ea")}
              >
                <span aria-hidden={"true"} style={__css("font:300 11px 'Montserrat',sans-serif;letter-spacing:.5em")}>
                  {"VILLA"}
                </span>
                <span
                  aria-hidden={"true"}
                  style={__css(
                    "font-family:'IM Fell English',serif;font-size:48px;line-height:.95;letter-spacing:-.03em;margin-top:4px",
                  )}
                >
                  {"Bosque"}
                </span>
                <span aria-hidden={"true"} style={__css("margin-top:8px")}>
                  <svg
                    aria-hidden={"true"}
                    viewBox={"0 0 100 30"}
                    style={__css("display:block;width:64px;height:auto")}
                  >
                    <path d={"M4 30 H96"} stroke={"#8a9a5b"} strokeWidth={"1.2"} opacity={".6"} />
                    <path d={"M38 30 L38 22.3"} stroke={"#8a9a5b"} strokeWidth={"1.6"} strokeLinecap={"round"} />
                    <path d={"M38 8 C31 16.8 31 23.4 38 23.4 C45 23.4 45 16.8 38 8z"} fill={"#8a9a5b"} />
                    <path
                      d={"M50 30 L50 20.200000000000003"}
                      stroke={"#8a9a5b"}
                      strokeWidth={"1.6"}
                      strokeLinecap={"round"}
                    />
                    <path d={"M50 2 C43 13.2 43 21.6 50 21.6 C57 21.6 57 13.2 50 2z"} fill={"#8a9a5b"} />
                    <path d={"M62 30 L62 23.0"} stroke={"#8a9a5b"} strokeWidth={"1.6"} strokeLinecap={"round"} />
                    <path d={"M62 10 C55 18.0 55 24.0 62 24.0 C69 24.0 69 18.0 62 10z"} fill={"#8a9a5b"} />
                  </svg>
                </span>
              </div>
              <p style={__css("margin:0;font-size:15px;line-height:1.6;color:#f3d9c4;max-width:300px")}>
                {"Casa de praia com o encanto, o espaço e a liberdade de uma chácara — Condomínio Bosque Rio Mar, Barra de Santo Antônio, Alagoas."}
              </p>
              <div style={__css("display:flex;gap:12px;margin-top:4px")}>
                <a
                  href={v.waContact}
                  target={"_blank"}
                  aria-label={"WhatsApp"}
                  style={__css(
                    "width:54px;height:54px;border-radius:50%;border:1px solid rgba(243,217,196,.45);display:flex;align-items:center;justify-content:center;color:#fbf3ea;text-decoration:none",
                  )}
                >
                  <svg aria-hidden={"true"} width={"20"} height={"20"} viewBox={"0 0 24 24"}>
                    <path
                      d={"M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2z"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.6"}
                      strokeLinejoin={"round"}
                    />
                    <path
                      d={
                        "M9.1 7.9c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.2-.7-.7-1.2-1.5-1.4-1.7-.1-.3 0-.4.1-.5l.4-.4.3-.4c.1-.2 0-.3 0-.5l-.9-2z"
                      }
                      fill={"currentColor"}
                    />
                  </svg>
                </a>
                <a
                  href={"https://www.instagram.com/casadepraia_maceio/"}
                  target={"_blank"}
                  rel={"noopener"}
                  aria-label={"Instagram"}
                  style={__css(
                    "width:54px;height:54px;border-radius:50%;border:1px solid rgba(243,217,196,.45);display:flex;align-items:center;justify-content:center;color:#fbf3ea;text-decoration:none",
                  )}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"20"}
                    height={"20"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.6"}
                  >
                    <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"5"} />
                    <circle cx={"12"} cy={"12"} r={"4.2"} />
                    <circle cx={"17.3"} cy={"6.7"} r={".9"} fill={"currentColor"} stroke={"none"} />
                  </svg>
                </a>
              </div>
            </div>
            <div style={__css("display:flex;flex-direction:column;gap:10px")}>
              <span
                style={__css(
                  "font:500 12px 'Montserrat',sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#e3b48f;margin-bottom:14px",
                )}
              >
                {"Contato"}
              </span>
              <a
                href={v.waContact}
                target={"_blank"}
                style={__css(
                  "color:#fbf3ea;font-size:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(251,243,234,.45)",
                )}
              >
                {"WhatsApp (82) 98825-9470"}
              </a>
              <a
                href={"https://www.instagram.com/casadepraia_maceio/"}
                target={"_blank"}
                rel={"noopener"}
                style={__css(
                  "color:#fbf3ea;font-size:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(251,243,234,.45)",
                )}
              >
                {"Instagram @casadepraia_maceio"}
              </a>
            </div>
            <div style={__css("display:flex;flex-direction:column;gap:10px")}>
              <span
                style={__css(
                  "font:500 12px 'Montserrat',sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#e3b48f;margin-bottom:14px",
                )}
              >
                {"Também estamos no"}
              </span>
              <a
                href={"https://www.instagram.com/casadepraia_maceio/"}
                target={"_blank"}
                rel={"noopener"}
                style={__css(
                  "color:#fbf3ea;font-size:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(251,243,234,.45)",
                )}
              >
                {"Instagram"}
              </a>
            </div>
            <nav aria-label={"Rodapé"} style={__css("display:flex;flex-direction:column;gap:10px")}>
              <span
                style={__css(
                  "font:500 12px 'Montserrat',sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#e3b48f;margin-bottom:14px",
                )}
              >
                {"Navegação"}
              </span>
              <a
                href={"#lazer"}
                style={__css(
                  "color:#fbf3ea;font-size:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(251,243,234,.45)",
                )}
              >
                {"Galeria"}
              </a>
              <a
                href={"#quartos"}
                style={__css(
                  "color:#fbf3ea;font-size:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(251,243,234,.45)",
                )}
              >
                {"A casa"}
              </a>
              <a
                href={"#reserva"}
                style={__css(
                  "color:#fbf3ea;font-size:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(251,243,234,.45)",
                )}
              >
                {"Agenda"}
              </a>
              <a
                href={"#localizacao"}
                style={__css(
                  "color:#fbf3ea;font-size:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(251,243,234,.45)",
                )}
              >
                {"Localização"}
              </a>
              <a
                href={"#faq"}
                style={__css(
                  "color:#fbf3ea;font-size:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(251,243,234,.45)",
                )}
              >
                {"Perguntas frequentes"}
              </a>
            </nav>
          </div>
          <div
            className={"vb-ft-bottom"}
            style={__css(
              "max-width:1240px;margin:0 auto;padding:22px 24px 30px;border-top:1px solid rgba(243,217,196,.2);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px 28px;font:400 12px 'Montserrat',sans-serif;letter-spacing:.08em;color:#e3b48f",
            )}
          >
            <span>{"© 2026 Villa Bosque · Barra de Santo Antônio, Alagoas"}</span>
            <span className={"lott-credit"} style={__css("display:inline-flex;align-items:center;gap:10px")}>
              <span aria-hidden={"true"} style={__css("width:18px;height:1px;background:rgba(227,180,143,.5)")} />
              {"Site por "}
              <strong style={__css("font-weight:500;color:#fbf3ea;letter-spacing:.1em")}>
                {"LOTT Digital Solutions"}
              </strong>
            </span>
          </div>
        </footer>
        {v.catOpen ? (
          <div
            role={"dialog"}
            aria-modal={"true"}
            aria-label={`Fotos: ${v.cat.name ?? ""}`}
            className={"vblb-overlay"}
            onClick={v.closeCat}
          >
            <div className={"vblb-shell"} onClick={(e) => e.stopPropagation()}>
              <div className={"vblb-head"}>
                <span className={"vblb-counter"}>{__t(v.cat.counter)}</span>
                <span className={"vblb-catname"}>{__t(v.cat.name)}</span>
                {v.cat.mainLabel ? <span className={"vblb-caption"}>{__t(v.cat.mainLabel)}</span> : null}
              </div>

              {Array.isArray(v.cat.tabs) && v.cat.tabs.length > 0 ? (
                <div className={"vblb-tabs"} role={"tablist"} aria-label={v.cat.name || "Opções"}>
                  {v.cat.tabs.map((tb) => (
                    <button
                      key={tb.idx}
                      type={"button"}
                      role={"tab"}
                      aria-selected={tb.active ? "true" : "false"}
                      onClick={tb.pick}
                      className={`vblb-tab${tb.active ? " is-active" : ""}`}
                    >
                      {__t(tb.name)}
                    </button>
                  ))}
                </div>
              ) : null}

              {Array.isArray(v.cat.items) && v.cat.items.length > 0 ? (
                <div className={"vblb-items"}>
                  {v.cat.items.map((it, $index) => (
                    <span key={$index} className={"vblb-item"}>
                      <span className={"vblb-dot"} aria-hidden={"true"}>
                        {"•"}
                      </span>
                      {__t(it)}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className={"vblb-thumbs"}>
                {(Array.isArray(v.cat.thumbs) ? v.cat.thumbs : []).map((t, $index) => (
                  <button
                    key={$index}
                    type={"button"}
                    aria-label={`Foto ${t.n ?? ""}`}
                    onClick={t.pick}
                    className={`vblb-thumb${t.active ? " is-active" : ""}`}
                    style={__css(`background:${t.bg ?? ""}`)}
                  >
                    {t.vid && !t.hasPoster ? (
                      <video
                        src={`${t.vidSrc}#t=0.5`}
                        muted={true}
                        playsInline={true}
                        preload={"metadata"}
                        style={__css("position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;border-radius:2px")}
                      />
                    ) : null}
                    {t.vid ? (
                      <span aria-hidden={"true"} className={"vblb-thumb-play"}>
                        <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"#fbf3ea"}>
                          <path d={"M7 4.5v15l13-7.5z"} />
                        </svg>
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>

              <div className={"vblb-stage"}>
                {v.cat.isVideo ? (
                  <video
                    key={v.cat.mainVideo}
                    src={v.cat.mainVideo}
                    poster={v.cat.mainPoster || undefined}
                    autoPlay={true}
                    muted={true}
                    loop={true}
                    playsInline={true}
                    controls={true}
                    onVolumeChange={(e) => {
                      if (!e.currentTarget.muted || e.currentTarget.volume > 0) {
                        e.currentTarget.muted = true;
                        e.currentTarget.volume = 0;
                      }
                    }}
                    className={"vblb-media"}
                  />
                ) : v.cat.mainSrc ? (
                  <div
                    className={"vblb-img-wrap"}
                    onClick={v.openZoom}
                    role={"button"}
                    tabIndex={0}
                    aria-label={"Ampliar foto"}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        v.openZoom();
                      }
                    }}
                  >
                    <img
                      src={v.cat.mainSrc}
                      alt={v.cat.mainLabel || v.cat.name || ""}
                      className={"vblb-media"}
                    />
                    <span className={"vblb-zoom-hint"} aria-hidden={"true"}>
                      <svg
                        width={"13"}
                        height={"13"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"2"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                      >
                        <circle cx={"11"} cy={"11"} r={"7"} />
                        <path d={"M21 21l-4.35-4.35M11 8v6M8 11h6"} />
                      </svg>
                      {"Ampliar"}
                    </span>
                  </div>
                ) : (
                  <div className={"vblb-empty"}>
                    {__t(v.cat.mainLabel)}
                    {" · foto em breve"}
                  </div>
                )}
              </div>

              <div className={"vblb-actions"}>
                <button type={"button"} onClick={v.prevPhoto} className={"vblb-btn"}>
                  {"Anterior"}
                </button>
                <button type={"button"} onClick={v.closeCat} className={"vblb-btn is-primary"}>
                  {"Fechar"}
                </button>
                <button type={"button"} onClick={v.nextPhoto} className={"vblb-btn"}>
                  {"Próxima"}
                </button>
              </div>
            </div>
          </div>
        ) : null}
        {v.catOpen && v.catZoom && v.cat.mainSrc && !v.cat.isVideo ? (
          <div
            role={"dialog"}
            aria-modal={"true"}
            aria-label={"Foto ampliada"}
            onClick={v.closeZoom}
            style={__css(
              "position:fixed;inset:0;z-index:80;background:rgba(20,10,7,.96);display:flex;align-items:center;justify-content:center;padding:clamp(12px,3vw,36px);overflow:auto;animation:catFade .25s ease-out",
            )}
          >
            <button
              type={"button"}
              aria-label={"Fechar ampliação"}
              onClick={v.closeZoom}
              style={__css(
                "position:fixed;top:clamp(12px,2vw,24px);right:clamp(12px,2vw,24px);z-index:82;width:44px;height:44px;border:1px solid rgba(251,243,234,.55);background:rgba(20,10,7,.7);color:#fbf3ea;font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center",
              )}
            >
              {"×"}
            </button>
            <button
              type={"button"}
              aria-label={"Foto anterior"}
              onClick={v.prevPhoto}
              style={__css(
                "position:fixed;left:clamp(10px,2vw,24px);top:50%;transform:translateY(-50%);z-index:82;width:44px;height:44px;border:0;background:rgba(243,236,226,.9);color:#2b1d17;font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center",
              )}
            >
              {"‹"}
            </button>
            <button
              type={"button"}
              aria-label={"Próxima foto"}
              onClick={v.nextPhoto}
              style={__css(
                "position:fixed;right:clamp(10px,2vw,24px);top:50%;transform:translateY(-50%);z-index:82;width:44px;height:44px;border:0;background:rgba(243,236,226,.9);color:#2b1d17;font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center",
              )}
            >
              {"›"}
            </button>
            <img
              src={v.cat.mainSrc}
              alt={v.cat.mainLabel || v.cat.name || ""}
              onClick={v.toggleZoom2x}
              style={__css(
                v.catZoom2x
                  ? "display:block;width:min(180vw,1600px);max-width:none;height:auto;cursor:zoom-out;box-shadow:0 24px 64px rgba(0,0,0,.55);transition:width .25s ease"
                  : "display:block;max-width:94vw;max-height:86svh;width:auto;height:auto;object-fit:contain;cursor:zoom-in;box-shadow:0 24px 64px rgba(0,0,0,.55);transition:transform .25s ease",
              )}
            />
            <div
              style={__css(
                "position:fixed;left:50%;bottom:clamp(12px,2.5vw,24px);transform:translateX(-50%);z-index:82;display:inline-flex;align-items:center;gap:12px;background:rgba(20,10,7,.78);color:#fbf3ea;padding:7px 14px;font:700 12px 'Courier Prime',monospace;letter-spacing:.1em;max-width:90vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none",
              )}
            >
              {v.cat.mainLabel ? <span>{__t(v.cat.mainLabel)}</span> : null}
              <span style={__css("opacity:.75")}>{__t(v.cat.counter)}</span>
            </div>
          </div>
        ) : null}
        {v.guideOpen ? (
          <>
            <div
              className={"gd-wrap"}
              style={__css(
                "position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:clamp(12px,3vw,40px)",
              )}
            >
              <button
                type={"button"}
                aria-label={"Fechar guia"}
                onClick={v.closeGuide}
                style={__css(
                  "position:absolute;inset:0;background:rgba(43,29,23,.62);border:0;padding:0;cursor:pointer;backdrop-filter:blur(3px)",
                )}
              />
              <div
                role={"dialog"}
                aria-modal={"true"}
                aria-labelledby={"gd-title"}
                className={"gd-card"}
                style={__css(
                  "position:relative;width:min(960px,100%);max-height:min(720px,calc(100vh - 48px));display:flex;flex-direction:column;background:#f3ece2;box-shadow:0 30px 80px rgba(20,8,6,.35);overflow:hidden",
                )}
              >
                <div
                  style={__css(
                    "display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px clamp(18px,3vw,32px);border-bottom:1px solid rgba(122,42,33,.2)",
                  )}
                >
                  <div style={__css("display:flex;flex-direction:column;gap:4px")}>
                    <span
                      style={__css(
                        "font-family:'Courier Prime',monospace;font-size:12px;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:#7a2a21",
                      )}
                    >
                      {"Villa Bosque"}
                    </span>
                    <h2
                      id={"gd-title"}
                      style={__css(
                        "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(28px,3.4vw,40px);line-height:1;color:#2b1d17",
                      )}
                    >
                      {"Guia do "}
                      <em style={__css("color:#c0643f")}>{"hóspede"}</em>
                    </h2>
                  </div>
                  <button
                    type={"button"}
                    aria-label={"Fechar"}
                    onClick={v.closeGuide}
                    style={__css(
                      "width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;background:transparent;border:1px solid rgba(122,42,33,.35);color:#7a2a21;cursor:pointer;border-radius:0",
                    )}
                  >
                    <svg
                      aria-hidden={"true"}
                      width={"18"}
                      height={"18"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                    >
                      <path d={"M6 6l12 12M18 6L6 18"} />
                    </svg>
                  </button>
                </div>
                <div className={"gd-body"} style={__css("display:flex;min-height:0;flex:1")}>
                  <div
                    className={"gd-tabs"}
                    role={"tablist"}
                    aria-label={"Seções do guia"}
                    style={__css(
                      "flex:none;width:250px;display:flex;flex-direction:column;padding:14px 0;border-right:1px solid rgba(122,42,33,.2);overflow:auto",
                    )}
                  >
                    {(Array.isArray(v.gdTabs) ? v.gdTabs : []).map((t, $index) => (
                      <React.Fragment key={$index}>
                        <button
                          type={"button"}
                          role={"tab"}
                          aria-selected={t.sel}
                          onClick={t.pick}
                          style={__css(`text-align:left;${t.css ?? ""}`)}
                        >
                          {__t(t.label)}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  <div
                    className={"gd-pane"}
                    style={__css("flex:1;min-width:0;overflow:auto;padding:26px clamp(18px,3.4vw,40px) 34px")}
                  >
                    {v.gdT0 ? (
                      <>
                        <div style={__css("display:flex;flex-direction:column;gap:14px")}>
                          <p
                            style={__css(
                              "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                            )}
                          >
                            {
                              "Querido(a) hóspede, fique atento(a) às regras da nossa hospedagem. Elas foram criadas para que todos aproveitem o espaço com tranquilidade e segurança. Muito obrigado!"
                            }
                          </p>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Evite som alto"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Das 22:00 às 8:00."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Animais"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Animais de grande porte ou agressivos não são permitidos."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Proibido fumar"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Nos quartos ou em ambientes que possam causar incêndios."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Proibido fazer festas"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Com convidados extras."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "background:#7a2a21;padding:18px 22px;display:flex;flex-direction:column;gap:6px",
                            )}
                          >
                            <span
                              style={__css(
                                "font-family:'IM Fell English',serif;font-style:italic;font-size:24px;color:#e3b48f",
                              )}
                            >
                              {"Importante!"}
                            </span>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:14.5px;line-height:1.6;color:#fbf3ea",
                              )}
                            >
                              {
                                "Caso alguma dessas regras seja descumprida, poderá haver aplicação de multas. Por favor, evite aborrecimentos."
                              }
                            </p>
                          </div>
                        </div>
                      </>
                    ) : null}
                    {v.gdT1 ? (
                      <>
                        <div style={__css("display:flex;flex-direction:column;gap:14px")}>
                          <p
                            style={__css(
                              "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                            )}
                          >
                            {"Para sua comodidade, oferecemos roupa de cama e banho."}
                          </p>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Estadias de até 7 dias"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {
                                "É oferecido um conjunto de roupa de cama e banho, disponível desde o check-in. Se quiser uma troca nesse período, é cobrada uma taxa extra de R$ 100,00."
                              }
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Estadias acima de 7 dias"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {
                                "Oferecemos a troca das roupas de cama e banho. Combinamos a data e o horário do recolhimento e da entrega das peças novas."
                              }
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Avarias"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {
                                "Todas as peças são higienizadas antes do uso. Se forem encontradas avarias (furos, rasgos, manchas etc.), será cobrado o valor da peça avariada."
                              }
                            </p>
                          </div>
                        </div>
                      </>
                    ) : null}
                    {v.gdT2 ? (
                      <>
                        <div style={__css("display:flex;flex-direction:column;gap:14px")}>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Check-in"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {
                                "A partir das 13:00. A entrada antes desse horário pode ser combinada previamente, se houver disponibilidade."
                              }
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Check-out"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {
                                "Até as 13:00. Um check-out mais tarde pode ser combinado previamente, se a casa não tiver outra entrada no dia seguinte."
                              }
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Cancelamentos"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {
                                "A reserva pode ser cancelada até 1 dia antes da entrada. O valor pago não é devolvido: fica como crédito para uma nova reserva, pelo prazo do contrato."
                              }
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Chegada"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {
                                "A chave é entregue pelo caseiro no horário combinado, ou é liberado o self check-in. A portaria do condomínio libera a entrada após receber a lista com o nome de todos os hóspedes."
                              }
                            </p>
                          </div>
                        </div>
                      </>
                    ) : null}
                    {v.gdT3 ? (
                      <>
                        <div style={__css("display:flex;flex-direction:column;gap:14px")}>
                          <p
                            style={__css(
                              "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                            )}
                          >
                            {"Para compras de alimentos e artigos em geral, recomendamos:"}
                          </p>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Mercadinho da Cleide"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Água, carnes, bebidas, carvão, gelo, utensílios e alimentos."}
                            </p>
                            <div style={__css("display:flex;flex-wrap:wrap;gap:6px 18px")}>
                              {"WhatsApp "}
                              <a
                                href={"tel:+5582993879975"}
                                style={__css(
                                  "color:#7a2a21;font-family:'Courier Prime',monospace;font-size:14px;text-decoration:underline;text-underline-offset:3px",
                                )}
                              >
                                {"82 99387-9975"}
                              </a>
                              {" · Delivery "}
                              <a
                                href={"tel:+5582993287720"}
                                style={__css(
                                  "color:#7a2a21;font-family:'Courier Prime',monospace;font-size:14px;text-decoration:underline;text-underline-offset:3px",
                                )}
                              >
                                {"82 99328-7720"}
                              </a>
                            </div>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Supermercado Verdejante"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Na rua principal da cidade, para o que não der para pedir por delivery."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Fábio Gás"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {
                                "O gás é por nossa conta. Se precisar repor durante a estadia, peça pelo número abaixo e nos avise para fazermos o pagamento."
                              }
                            </p>
                            <div>
                              <a
                                href={"tel:+5582991344505"}
                                style={__css(
                                  "color:#7a2a21;font-family:'Courier Prime',monospace;font-size:14px;text-decoration:underline;text-underline-offset:3px",
                                )}
                              >
                                {"82 99134-4505"}
                              </a>
                            </div>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Galeto Mineiro"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Comida e petiscos de qualidade com preço muito bom."}
                            </p>
                            <div>
                              {"Delivery "}
                              <a
                                href={"tel:+5582991281515"}
                                style={__css(
                                  "color:#7a2a21;font-family:'Courier Prime',monospace;font-size:14px;text-decoration:underline;text-underline-offset:3px",
                                )}
                              >
                                {"82 99128-1515"}
                              </a>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : null}
                    {v.gdT4 ? (
                      <>
                        <div style={__css("display:flex;flex-direction:column;gap:14px")}>
                          <p
                            style={__css(
                              "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                            )}
                          >
                            {"Separamos alguns números úteis para ter à mão caso algum problema mais grave aconteça."}
                          </p>
                          <div
                            style={__css(
                              "display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:14px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <span
                              style={__css(
                                "font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#2b1d17",
                              )}
                            >
                              {"Polícia Militar"}
                            </span>
                            <span
                              style={__css(
                                "font-family:'IM Fell English',serif;font-size:28px;line-height:1;color:#7a2a21",
                              )}
                            >
                              {"190"}
                            </span>
                          </div>
                          <div
                            style={__css(
                              "display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:14px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <span
                              style={__css(
                                "font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#2b1d17",
                              )}
                            >
                              {"SAMU"}
                            </span>
                            <span
                              style={__css(
                                "font-family:'IM Fell English',serif;font-size:28px;line-height:1;color:#7a2a21",
                              )}
                            >
                              {"192"}
                            </span>
                          </div>
                          <div
                            style={__css(
                              "display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:14px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <span
                              style={__css(
                                "font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#2b1d17",
                              )}
                            >
                              {"Corpo de Bombeiros"}
                            </span>
                            <span
                              style={__css(
                                "font-family:'IM Fell English',serif;font-size:28px;line-height:1;color:#7a2a21",
                              )}
                            >
                              {"193"}
                            </span>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:6px;padding:14px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Farmácia"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Remédios e itens de higiene pessoal, com entrega."}
                            </p>
                            <div>
                              <a
                                href={"tel:+5582991761755"}
                                style={__css(
                                  "color:#7a2a21;font-family:'Courier Prime',monospace;font-size:14px;text-decoration:underline;text-underline-offset:3px",
                                )}
                              >
                                {"82 99176-1755"}
                              </a>
                            </div>
                          </div>
                          <div
                            style={__css(
                              "display:flex;flex-direction:column;gap:8px;padding-top:18px;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <h3
                              style={__css(
                                "margin:0;font-family:'Courier Prime',monospace;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a2a21",
                              )}
                            >
                              {"Posto de saúde"}
                            </h3>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Há um posto de saúde na cidade para atendimento médico."}
                            </p>
                          </div>
                        </div>
                      </>
                    ) : null}
                    {v.gdT5 ? (
                      <>
                        <div style={__css("display:flex;flex-direction:column;gap:14px")}>
                          <div
                            style={__css(
                              "display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <svg
                              aria-hidden={"true"}
                              width={"20"}
                              height={"20"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"#c0643f"}
                              strokeWidth={"2"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              style={__css("flex:none;margin-top:2px")}
                            >
                              <path d={"M4 12.5l5 5L20 6"} />
                            </svg>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Recolha o lixo comum."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <svg
                              aria-hidden={"true"}
                              width={"20"}
                              height={"20"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"#c0643f"}
                              strokeWidth={"2"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              style={__css("flex:none;margin-top:2px")}
                            >
                              <path d={"M4 12.5l5 5L20 6"} />
                            </svg>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Evite deixar comida exposta na área externa ou nas panelas."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <svg
                              aria-hidden={"true"}
                              width={"20"}
                              height={"20"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"#c0643f"}
                              strokeWidth={"2"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              style={__css("flex:none;margin-top:2px")}
                            >
                              <path d={"M4 12.5l5 5L20 6"} />
                            </svg>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Verifique se não está esquecendo nenhum pertence."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <svg
                              aria-hidden={"true"}
                              width={"20"}
                              height={"20"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"#c0643f"}
                              strokeWidth={"2"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              style={__css("flex:none;margin-top:2px")}
                            >
                              <path d={"M4 12.5l5 5L20 6"} />
                            </svg>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Feche todas as janelas e portas."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <svg
                              aria-hidden={"true"}
                              width={"20"}
                              height={"20"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"#c0643f"}
                              strokeWidth={"2"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              style={__css("flex:none;margin-top:2px")}
                            >
                              <path d={"M4 12.5l5 5L20 6"} />
                            </svg>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Desligue os ar-condicionados, a bomba da piscina e as lâmpadas."}
                            </p>
                          </div>
                          <div
                            style={__css(
                              "display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid rgba(122,42,33,.18)",
                            )}
                          >
                            <svg
                              aria-hidden={"true"}
                              width={"20"}
                              height={"20"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              stroke={"#c0643f"}
                              strokeWidth={"2"}
                              strokeLinecap={"round"}
                              strokeLinejoin={"round"}
                              style={__css("flex:none;margin-top:2px")}
                            >
                              <path d={"M4 12.5l5 5L20 6"} />
                            </svg>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Avise-nos se algum dano tiver acontecido."}
                            </p>
                          </div>
                          <div style={__css("background:#ece3d6;padding:16px 20px")}>
                            <p
                              style={__css(
                                "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                              )}
                            >
                              {"Por favor, envie-nos uma mensagem quando fizer o check-out."}
                            </p>
                          </div>
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : null}
        {v.toursOpen ? (
          <div
            className={"gd-wrap"}
            style={__css(
              "position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:clamp(12px,3vw,40px)",
            )}
          >
            <button
              type={"button"}
              aria-label={"Fechar passeios"}
              onClick={v.closeTours}
              style={__css(
                "position:absolute;inset:0;background:rgba(43,29,23,.62);border:0;padding:0;cursor:pointer;backdrop-filter:blur(3px)",
              )}
            />
            <div
              role={"dialog"}
              aria-modal={"true"}
              aria-labelledby={"tr-title"}
              className={"gd-card"}
              style={__css(
                "position:relative;width:min(760px,100%);max-height:min(720px,calc(100svh - 32px));display:flex;flex-direction:column;background:#f3ece2;box-shadow:0 30px 80px rgba(20,8,6,.35);overflow:hidden",
              )}
            >
              <div
                style={__css(
                  "display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px clamp(18px,3vw,32px);border-bottom:1px solid rgba(122,42,33,.2)",
                )}
              >
                <div style={__css("display:flex;flex-direction:column;gap:4px")}>
                  <span
                    style={__css(
                      "font-family:'Courier Prime',monospace;font-size:12px;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:#7a2a21",
                    )}
                  >
                    {"Guia da região"}
                  </span>
                  <h2
                    id={"tr-title"}
                    style={__css(
                      "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(28px,3.4vw,40px);line-height:1;color:#2b1d17",
                    )}
                  >
                    {"Agendar "}
                    <em style={__css("color:#c0643f")}>{"passeios"}</em>
                  </h2>
                </div>
                <button
                  type={"button"}
                  aria-label={"Fechar"}
                  onClick={v.closeTours}
                  style={__css(
                    "width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;background:transparent;border:1px solid rgba(122,42,33,.35);color:#7a2a21;cursor:pointer;border-radius:999px",
                  )}
                >
                  <svg
                    aria-hidden={"true"}
                    width={"18"}
                    height={"18"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                  >
                    <path d={"M6 6l12 12M18 6L6 18"} />
                  </svg>
                </button>
              </div>
              <div
                style={__css(
                  "flex:1;min-height:0;overflow:auto;padding:24px clamp(18px,3.4vw,36px) 32px;display:flex;flex-direction:column;gap:24px",
                )}
              >
                <div
                  style={__css(
                    "background:#fbf6ef;border:1px solid rgba(122,42,33,.14);padding:clamp(18px,2.6vw,26px);display:flex;flex-direction:column;gap:12px",
                  )}
                >
                  <span
                    style={__css(
                      "font-family:'Courier Prime',monospace;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#8a4f37",
                    )}
                  >
                    {"Passeio de jangada · Piscinas naturais"}
                  </span>
                  <h3
                    style={__css(
                      "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(24px,3vw,32px);line-height:1.1;color:#2b1d17",
                    )}
                  >
                    {"São Miguel dos Milagres · Nico"}
                  </h3>
                  <p
                    style={__css(
                      "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                    )}
                  >
                    {
                      "Destino imperdível para você que vem conhecer o litoral norte de Alagoas. Simplesmente espetacular! Passeio de jangada para conhecer as piscinas naturais com o Nico."
                    }
                  </p>
                  <div style={__css("display:flex;flex-wrap:wrap;gap:10px;margin-top:4px")}>
                    <a
                      className={"shine"}
                      href={"https://wa.me/5582994197209"}
                      target={"_blank"}
                      rel={"noopener"}
                      style={__css(
                        "display:inline-flex;align-items:center;gap:8px;background:#7a2a21;color:#fbf3ea;font:500 13.5px 'Montserrat',sans-serif;padding:11px 20px;border-radius:999px;text-decoration:none",
                      )}
                    >
                      {"WhatsApp (82) 99419-7209"}
                    </a>
                    <a
                      href={"https://www.instagram.com/jnpasseio/"}
                      target={"_blank"}
                      rel={"noopener"}
                      style={__css(
                        "display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(122,42,33,.45);color:#7a2a21;font:500 13.5px 'Montserrat',sans-serif;padding:10px 18px;border-radius:999px;text-decoration:none",
                      )}
                    >
                      {"@jnpasseio"}
                    </a>
                  </div>
                </div>
                <div
                  style={__css(
                    "background:#fbf6ef;border:1px solid rgba(122,42,33,.14);padding:clamp(18px,2.6vw,26px);display:flex;flex-direction:column;gap:12px",
                  )}
                >
                  <span
                    style={__css(
                      "font-family:'Courier Prime',monospace;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#8a4f37",
                    )}
                  >
                    {"Guia de Turismo · Carlos José · Cadastur 02.495182.43-6"}
                  </span>
                  <h3
                    style={__css(
                      "margin:0;font-family:'IM Fell English',serif;font-weight:400;font-size:clamp(24px,3vw,32px);line-height:1.1;color:#2b1d17",
                    )}
                  >
                    {"Litoral Norte ao Sul · Junior"}
                  </h3>
                  <p
                    style={__css(
                      "margin:0;font-family:'Montserrat',sans-serif;font-size:15px;line-height:1.65;color:#4a3a32",
                    )}
                  >
                    {
                      "Para os visitantes que querem conhecer o melhor das praias do litoral norte ao sul, recomendamos falar com o Junior, o melhor guia da região. Ele é a pessoa que vai te proporcionar os melhores passeios e experiências da sua viagem."
                    }
                  </p>
                  <div style={__css("display:flex;flex-wrap:wrap;gap:10px;margin-top:4px")}>
                    <a
                      className={"shine"}
                      href={"https://wa.me/5582991945643"}
                      target={"_blank"}
                      rel={"noopener"}
                      style={__css(
                        "display:inline-flex;align-items:center;gap:8px;background:#7a2a21;color:#fbf3ea;font:500 13.5px 'Montserrat',sans-serif;padding:11px 20px;border-radius:999px;text-decoration:none",
                      )}
                    >
                      {"WhatsApp (82) 99194-5643"}
                    </a>
                    <a
                      href={"https://www.instagram.com/hdpasseio/"}
                      target={"_blank"}
                      rel={"noopener"}
                      style={__css(
                        "display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(122,42,33,.45);color:#7a2a21;font:500 13.5px 'Montserrat',sans-serif;padding:10px 18px;border-radius:999px;text-decoration:none",
                      )}
                    >
                      {"@hdpasseio"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
        <a
          className={"vb-wa-fab"}
          href={v.waContact}
          target={"_blank"}
          aria-label={"Falar no WhatsApp"}
          style={__css(
            "position:fixed;right:24px;bottom:24px;z-index:30;width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(46,60,40,.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1.5px solid rgba(255,255,255,.55);box-shadow:0 8px 24px rgba(0,0,0,.22);text-decoration:none",
          )}
        >
          <svg aria-hidden={"true"} width={"28"} height={"28"} viewBox={"0 0 24 24"}>
            <path
              d={"M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2z"}
              fill={"none"}
              stroke={"#fff"}
              strokeWidth={"1.7"}
              strokeLinejoin={"round"}
            />
            <path
              d={
                "M9.1 7.9c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.2-.7-.7-1.2-1.5-1.4-1.7-.1-.3 0-.4.1-.5l.4-.4.3-.4c.1-.2 0-.3 0-.5l-.9-2z"
              }
              fill={"#fff"}
            />
          </svg>
        </a>
      </div>
    </>
  );
}

export default Component;
