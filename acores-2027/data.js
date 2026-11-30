/* Dados da viagem (gerado a partir do guia, 30 nov 2026) */
window.TRIP=(()=>{
const island=[[-25.855,37.855],[-25.82,37.905],[-25.76,37.905],[-25.70,37.87],[-25.62,37.84],[-25.55,37.825],[-25.48,37.83],[-25.40,37.845],[-25.30,37.862],[-25.20,37.857],[-25.135,37.83],[-25.128,37.79],[-25.17,37.752],[-25.24,37.738],[-25.31,37.712],[-25.40,37.714],[-25.47,37.708],[-25.56,37.738],[-25.65,37.733],[-25.70,37.74],[-25.76,37.778],[-25.83,37.80],[-25.865,37.83]];
const days=[
 {n:1,tr:{c:'PRC48SMI',n:'Vinhas de São Caetano',u:'https://trails.visitazores.com/pt-pt/trilhos-dos-a%C3%A7ores/sao-miguel/vinhas-de-sao-caetano',info:'Circular · 3,4 km · 1h30 · fácil',start:'Mata do Café, Livramento',q:'Mata do Café Livramento',inc:0,note:'Se o voo chegar a horas: fazer às 16:45 em vez do passeio pelo centro (15 min do hotel). Sol põe-se às 18:35.'},d:'Sáb 20',t:'Chegada e centro histórico de Ponta Delgada',sleep:'Canadiano Urban Nature Hotel',to:'Canadiano Urban Nature Hotel Ponta Delgada',from:'Aeroporto João Paulo II',s:[['14:05','Voo S4125 Lisboa → Ponta Delgada','Chegada 15:35 (hora dos Açores, menos 1 h que Lisboa)','Aeroporto João Paulo II'],['16:15','Levantar o carro e check-in no Canadiano','10 min do aeroporto','Canadiano Urban Nature Hotel Ponta Delgada'],['17:15','Portas da Cidade e Igreja Matriz','Centro histórico a pé, calçada preta e branca','Portas da Cidade Ponta Delgada'],['18:20','Pôr do sol na marina e Forte de São Brás','Sol põe-se por volta das 18:35','Forte de São Brás Ponta Delgada'],['20:00','Jantar no centro','Ficam a pé do hotel','Ponta Delgada']]},
 {n:2,tr:{c:'PRC44SMI',n:'Pico da Praia',u:'https://trails.visitazores.com/pt-pt/trilhos-dos-acores/sao-miguel/pico-da-praia-0',info:'Circular · 8,9 km · 2h30 · médio',start:'Ribeira da Praia, Água de Pau',q:'Praia Água de Pau',inc:0,closed:1,note:'Está FECHADO no site oficial (28 nov). Voltar a ver em fevereiro; se continuar fechado, fazer Vinhas de São Caetano de manhã depois da gruta, se não foi feito no dia 1.'},d:'Dom 21',t:'Gruta, Vila Franca e Caloura',sleep:'DoubleTree by Hilton Lagoa',to:'DoubleTree by Hilton Lagoa Azores',r:['Gruta do Carvão Ponta Delgada','Miradouro da Ermida de Nossa Senhora da Paz'],s:[['10:30','Gruta do Carvão','Tubo de lava, visita guiada curta (marcar antes); 10 min do hotel','Gruta do Carvão Ponta Delgada'],['12:30','Almoço na Caloura','Peixe no Bar Caloura, junto às piscinas; 25 min','Bar Caloura'],['14:30','Vila Franca do Campo','Primeira capital da ilha; vista para o ilhéu','Vila Franca do Campo'],['15:30','Ermida de Nossa Senhora da Paz','Escadório com azulejos e miradouro sobre Vila Franca','Miradouro da Ermida de Nossa Senhora da Paz'],['16:30','Piscinas naturais da Caloura','Pôr do sol no porto de pesca','Piscina de Caloura'],['18:00','Check-in no DoubleTree, Lagoa','Spa, piscina interior e bar no rooftop; 15 min da Caloura','DoubleTree by Hilton Lagoa Azores']]},
 {n:3,tr:{c:'PR02SMI',n:'Lagoa do Fogo',u:'https://trails.visitazores.com/pt-pt/trilhos-dos-acores/sao-miguel/lagoa-do-fogo',info:'Ida e volta · 10,2 km · 4h · médio',start:'Parque Escutista dos Lagos',q:'Parque Escutista dos Lagos',inc:0,note:'Só num dia limpo. Substitui a Lagoa do Fogo de carro e a Lagoa do Congro (sair às 9:45 da Cerâmica, almoço tardio em Furnas).'},d:'Seg 22',t:'Cerâmica, Lagoa do Fogo e Furnas',sleep:'Terra Nostra Garden Hotel',hot:1,to:'Terra Nostra Garden Hotel Furnas',r:['Cerâmica Vieira Lagoa Açores','Miradouro da Lagoa do Fogo','Lagoa do Congro'],s:[['09:00','Cerâmica Vieira, Lagoa','Fábrica de louça de 1862, ainda da mesma família; na Lagoa, a poucos minutos do hotel','Cerâmica Vieira Lagoa Açores'],['10:15','Lagoa do Fogo','Subir por Água de Pau; ir de manhã, antes do nevoeiro','Miradouro da Lagoa do Fogo'],['12:00','Lagoa do Congro','Lagoa escondida na floresta, trilho de 45 min','Lagoa do Congro'],['13:30','Almoço em Furnas','20 min do Congro','Furnas Açores'],['14:45','Caldeiras da vila e bolos lêvedos da Glória Moniz','Nascentes a ferver no centro de Furnas; ver fazer os bolos na chapa, ~1 € cada','Bolos Lêvedos Glória Moniz Furnas'],['15:30','Check-in no Terra Nostra e tanque de água amarela','Hóspedes entram no parque sem bilhete; tanque a 35–40 °C','Parque Terra Nostra'],['16:30','Jardim do Parque Terra Nostra','Fetos gigantes, camélias e jacuzzis termais','Parque Terra Nostra'],['17:45','Miradouro do Pico do Ferro','Vista sobre a Lagoa das Furnas ao fim da tarde, 10 min do hotel','Miradouro do Pico do Ferro'],['21:00','Poça da Dona Beija','Banho quente com as poças iluminadas; máx. 1h30. Ou ficar no tanque do hotel','Poça da Dona Beija']]},
 {n:4,tr:{c:'PRC06SMI',n:'Lagoa das Furnas',u:'https://trails.visitazores.com/pt-pt/trilhos-dos-acores/sao-miguel/lagoa-das-furnas',info:'Circular · 9,4 km · 3h · fácil',start:'Estacionamento à entrada de Furnas, Largo das Três Bicas',q:'Largo das Três Bicas Furnas',inc:1,note:'Já está no plano da manhã (9:15–12:00), acaba a tempo das panelas do cozido.'},d:'Ter 23',t:'Furnas, cozido e costa leste',sleep:'The Lince Nordeste',to:'The Lince Nordeste',r:['Capela de Nossa Senhora das Vitórias Furnas','Restaurante Tony\'s Furnas','Miradouro da Ponta da Madrugada','Miradouro da Ponta do Sossego'],s:[['08:00','Banho no tanque antes do pequeno-almoço','Parque quase vazio antes de abrir ao público; check-out até às 11:00','Parque Terra Nostra'],['09:15','Trilho PRC06SMI Lagoa das Furnas','Circular, 9,4 km, ~3h, fácil. Passa pela Capela de Nossa Senhora das Vitórias e pela margem da lagoa','Capela de Nossa Senhora das Vitórias Furnas'],['12:00','Fumarolas da Lagoa das Furnas','No fim do trilho: ver abrir as panelas do cozido enterradas na terra','Caldeiras da Lagoa das Furnas'],['13:00','Almoço: cozido das Furnas','Reservar mesa, por exemplo no Tony’s','Restaurante Tony\'s Furnas'],['15:00','Povoação','Vila das sete lombas, 15 min de Furnas','Povoação Açores'],['16:00','Miradouro da Ponta da Madrugada','Miradouro sobre a costa leste','Miradouro da Ponta da Madrugada'],['16:45','Miradouro da Ponta do Sossego','Jardim-miradouro sobre o mar, 10 min depois','Miradouro da Ponta do Sossego'],['17:30','Vila do Nordeste e Ponte dos Sete Arcos','Passeio curto antes de jantar','Ponte dos Sete Arcos Nordeste'],['18:15','Check-in no The Lince','Piscina interior e jantar no hotel ou na vila','The Lince Nordeste']]},
 {n:5,tr:{c:'PRC29SMI',n:'Caldeiras da Ribeira Grande – Salto do Cabrito',u:'https://trails.visitazores.com/pt-pt/trilhos-dos-a%C3%A7ores/s%C3%A3o-miguel/caldeiras-da-ribeira-grande-salto-do-cabrito',info:'Circular · 8,6 km · 3h · médio',start:'Caldeiras da Ribeira Grande',q:'Caldeiras da Ribeira Grande',inc:0,note:'O dia já é cheio (canyoning). Se o canyoning for cancelado pelo tempo, fazer este de manhã.'},d:'Qua 24',t:'Canyoning, chá e Ribeira Grande',sleep:'Areal de Santa Bárbara Sea View',to:'Areal de Santa Bárbara Sea View Ribeira Grande',r:['Chá Gorreana','Caldeira Velha','Fábrica de Licores Mulher de Capote Ribeira Grande'],s:[['09:00','Canyoning na Ribeira dos Caldeirões','Nível 1, 2–4 h; 20 min do Lince. Hora exata depende da empresa','Parque Natural da Ribeira dos Caldeirões'],['12:30','Almoço nos Caldeirões','Café do parque, hambúrguer em bolo lêvedo; moinhos de água','Parque Natural da Ribeira dos Caldeirões'],['13:30','Chá Gorreana','Fábrica de chá de 1883 e plantação, visita grátis; aberto até às 18:00','Chá Gorreana'],['14:30','Fábrica de Chá Porto Formoso','Mais pequena, visita guiada e prova, sala de chá sobre a baía; no inverno até às 17:00','Fábrica de Chá Porto Formoso'],['15:15','Caldeira Velha','Poças férreas quentes com cascata; no inverno fecha às 17:00, marcar a hora online','Caldeira Velha'],['16:50','Licores Mulher de Capote','Visita guiada e prova; seg–sex até às 18:00','Fábrica de Licores Mulher de Capote Ribeira Grande'],['17:25','Arquipélago – Centro de Artes','Antiga fábrica de tabaco e álcool; confirmar horário no site','Arquipélago Centro de Artes Contemporâneas Ribeira Grande'],['18:15','Check-in e pôr do sol na praia de Santa Bárbara','Praia de surf da Ribeira Grande','Praia de Santa Bárbara Ribeira Grande']]},
 {n:6,tr:{c:'PR03SMI',n:'Vista do Rei',u:'https://trails.visitazores.com/en/trails-azores/sao-miguel/vista-do-rei',info:'Linear · 7,5 km · 2h · fácil',start:'Miradouro da Vista do Rei',q:'Miradouro da Vista do Rei',inc:0,note:'Linear: o carro fica no início. Fazer só uma parte (até à Lagoa Rasa e volta, ~1h) se o dia estiver limpo.'},d:'Qui 25',t:'Costa norte e Sete Cidades',sleep:'Ponta Delgada (por reservar)',to:'Ponta Delgada Açores',r:['Miradouro de Santa Iria','Miradouro da Vista do Rei','Miradouro da Boca do Inferno','Igreja de São Nicolau Sete Cidades'],s:[['09:30','Miradouro de Santa Iria','Falésias da costa norte, 15 min da Ribeira Grande','Miradouro de Santa Iria'],['10:30','Miradouro da Vista do Rei','A vista clássica da Lagoa Verde e da Lagoa Azul; 40 min de Santa Iria','Miradouro da Vista do Rei'],['11:15','Miradouro da Boca do Inferno','10 min a pé desde o estacionamento; a melhor vista da cratera','Miradouro da Boca do Inferno'],['12:30','Aldeia de Sete Cidades e almoço','Igreja de São Nicolau e a ponte entre as duas lagoas','Igreja de São Nicolau Sete Cidades'],['14:30','Miradouro do Cerrado das Freiras','Vista da Lagoa Azul de perto','Miradouro do Cerrado das Freiras'],['15:15','Lagoa do Canário e Miradouro da Grota do Inferno','Curto passeio na floresta até ao miradouro, 30 min','Miradouro da Grota do Inferno'],['17:00','Check-in em Ponta Delgada','30 min de Sete Cidades','Ponta Delgada Açores'],['19:30','Jantar no centro','Portas da Cidade e marina à noite','Portas da Cidade Ponta Delgada']]},
 {n:7,tr:{c:'PR04SMI',n:'Mata do Canário',u:'https://trails.visitazores.com/pt-pt/trilhos-dos-acores/sao-miguel/mata-do-canario',info:'Linear · 11,7 km · 3h · médio',start:'Mata do Canário (cumeeira de Sete Cidades)',q:'Mata do Canário Sete Cidades',inc:0,note:'Se o dia 25 tiver nevoeiro em Sete Cidades: voltar de manhã e fazer um troço de ida e volta (1h) a partir da Mata do Canário antes dos Mosteiros.'},d:'Sex 26',t:'Mosteiros, Ferraria e SENSI',sleep:'SENSI Azores Nature & SPA',to:'SENSI Azores Nature and SPA Ginetes',r:['Praia dos Mosteiros','Ponta da Ferraria','Miradouro do Escalvado'],s:[['09:30','Manhã em Ponta Delgada','Mercado da Graça (abre às 7:00 à sexta) ou Jardim António Borges','Mercado da Graça Ponta Delgada'],['11:30','Mosteiros','Ilhéus, piscinas naturais e praia de areia preta; 40 min de Ponta Delgada','Praia dos Mosteiros'],['13:00','Almoço nos Mosteiros','Peixe fresco à beira-mar','Mosteiros Açores'],['15:00','Ponta da Ferraria','Nascente quente no mar; ir na maré baixa (ver a tábua de marés)','Ponta da Ferraria'],['16:30','Check-in no SENSI e spa','5 min da Ferraria','SENSI Azores Nature and SPA Ginetes'],['18:15','Pôr do sol no Miradouro do Escalvado','Falésias da costa oeste, a 5 min do hotel','Miradouro do Escalvado']]},
 {n:8,tr:{c:'PR04SMI',n:'Mata do Canário',u:'https://trails.visitazores.com/pt-pt/trilhos-dos-acores/sao-miguel/mata-do-canario',info:'Linear · 11,7 km · 3h · médio',start:'Mata do Canário (cumeeira de Sete Cidades)',q:'Mata do Canário Sete Cidades',inc:0,note:'Dia de voo: só faz sentido trocar o mercado e o jardim por um troço curto de ida e volta (1h) a partir da Mata do Canário, 30 min do Mercure.'},d:'Sáb 27',t:'Ponta Delgada e regresso',sleep:'Casa',to:'Aeroporto João Paulo II',r:['Mercado da Graça Ponta Delgada','Jardim António Borges','Plantação Ananases A Arruda'],s:[['09:45','Sair do SENSI','30 min até Ponta Delgada','SENSI Azores Nature and SPA Ginetes'],['10:15','Mercado da Graça','Ao sábado só abre até às 14:00; ananás, queijos, maracujá','Mercado da Graça Ponta Delgada'],['11:30','Jardim António Borges','Jardim romântico com grutas e árvores gigantes','Jardim António Borges'],['13:00','Almoço em Ponta Delgada','Último bife à regional','Ponta Delgada'],['14:45','Estufas de ananás da Arruda','Fajã de Baixo, visita grátis com prova','Plantação Ananases A Arruda'],['16:00','Lembranças e gasolina','Chá, licores e queijo para trazer','Ponta Delgada'],['18:00','Entregar o carro','Voo S4128 às 20:00, chegada a Lisboa às 23:15','Aeroporto João Paulo II']]}
];
const H={
 mer:{n:'Mercure Ponta Delgada Azores',w:'Ponta Delgada',in:'15:00',out:'12:00',q:'Mercure Ponta Delgada Azores',r:'Booking · 7 noites · 551,35 €, cobrado pelo Booking',x:'Quarto Duplo Clássico com pequeno-almoço. Spa grátis para hóspedes: piscina interior aquecida, sauna e banho turco. Touca obrigatória; das 18h às 21h só adultos.'}
};
const plan={
1:{ci:'mer',a:'Chegada',e:[
 ['14:05','Voo S4125 Lisboa → Ponta Delgada','Check-in online abre 36 h antes. Chegada às 15:35, hora dos Açores (menos 1 h que Lisboa).','Aeroporto João Paulo II','fly',{end:'15:35',b:'checkin'}],
 ['16:00','Levantar o carro na Ilha Verde (balcão no terminal)','Renault Twingo ou semelhante. A Filipa conduz: levar a carta dela e o cartão de débito físico com PIN para a caução de 1 200 €. Recusar o seguro extra ao balcão. Fotografar o carro antes de sair.','Aeroporto João Paulo II','car'],
 ['16:20','Check-in no Mercure','Check-in a partir das 15:00. Fica no centro, a pé de tudo.','Mercure Ponta Delgada Azores','ci',{drv:10}],
 ['17:00','Portas da Cidade e Igreja Matriz','Centro histórico a pé, calçada preta e branca.','Portas da Cidade Ponta Delgada','walk',{end:'18:15'}],
 ['18:20','Pôr do sol na marina e Forte de São Brás','O sol põe-se por volta das 18:30.','Forte de São Brás Ponta Delgada','sun'],
 ['20:00','Jantar no centro','Sábado à noite: reservar mesa ao chegar, por exemplo A Tasca ou Taberna Açor.','Ponta Delgada','eat',{bt:'Reservar mesa'}]]},
2:{st:'mer',a:'Vila Franca',e:[
 ['08:30','Pequeno-almoço no Mercure','','Mercure Ponta Delgada Azores','bf'],
 ['10:15','Sair do Mercure','','Mercure Ponta Delgada Azores','car'],
 ['10:30','Gruta do Carvão','Visita curta, 11 € por pessoa. Chegar 10 min antes.','Gruta do Carvão Ponta Delgada','museum',{drv:10,end:'11:30',b:'gruta'}],
 ['12:30','Almoço na Caloura','Peixe no Bar Caloura, junto às piscinas. Ao domingo enche, chegar cedo.','Bar Caloura','eat',{drv:25}],
 ['14:30','Vila Franca do Campo','Primeira capital da ilha, vista para o ilhéu.','Vila Franca do Campo','see',{drv:10}],
 ['15:30','Ermida de Nossa Senhora da Paz','Escadório com azulejos e miradouro sobre Vila Franca.','Miradouro da Ermida de Nossa Senhora da Paz','see',{drv:5}],
 ['16:15','Piscinas naturais da Caloura','Porto de pesca e rochas vulcânicas.','Piscina de Caloura','swim',{drv:15}],
 ['17:15','Regresso ao Mercure','Pela via rápida.','Mercure Ponta Delgada Azores','car',{drv:25}],
 ['17:45','Spa do Mercure: piscina interior, sauna e banho turco','Grátis para hóspedes. Touca obrigatória; das 18h às 21h só adultos.','Mercure Ponta Delgada Azores','spa',{end:'19:15'}],
 ['20:00','Jantar no centro de Ponta Delgada','A pé do hotel.','Ponta Delgada','eat']]},
3:{st:'mer',a:'Furnas',e:[
 ['08:00','Pequeno-almoço no Mercure','','Mercure Ponta Delgada Azores','bf'],
 ['08:40','Sair do Mercure','','Mercure Ponta Delgada Azores','car'],
 ['09:00','Cerâmica Vieira, Lagoa','Fábrica de louça de 1862, entrada livre (seg–sex 8:00–12:00).','Cerâmica Vieira Lagoa Açores','museum',{drv:15,end:'09:45'}],
 ['10:15','Lagoa do Fogo','Subir por Água de Pau. Ir de manhã, antes do nevoeiro.','Miradouro da Lagoa do Fogo','see',{drv:25}],
 ['12:00','Lagoa do Congro','Lagoa escondida na floresta, 45 min a pé ida e volta.','Lagoa do Congro','walk',{drv:30}],
 ['13:30','Almoço em Furnas','','Furnas Açores','eat',{drv:20}],
 ['14:30','Caldeiras da vila e bolos lêvedos','Nascentes a ferver no centro; bolos da Glória Moniz, ~1 € cada.','Bolos Lêvedos Glória Moniz Furnas','see'],
 ['15:00','Parque Terra Nostra e tanque de água amarela','Bilhete à entrada (confirmar preço). Aberto ao público até às 16:30. Levar fato de banho velho e toalha: a água ferrosa mancha.','Parque Terra Nostra','swim',{drv:5,end:'16:30'}],
 ['17:00','Miradouro do Pico do Ferro','Vista sobre a Lagoa das Furnas ao fim da tarde.','Miradouro do Pico do Ferro','sun',{drv:10}],
 ['18:00','Poça da Dona Beija','Poças quentes iluminadas, ~12 €, paga-se à entrada. Máximo 1h30.','Poça da Dona Beija','swim',{drv:10,end:'19:15'}],
 ['19:30','Jantar em Furnas','','Furnas Açores','eat',{drv:5}],
 ['21:00','Regresso ao Mercure','Estrada com curvas: devagar à noite.','Mercure Ponta Delgada Azores','car',{drv:45}]]},
4:{st:'mer',a:'Nordeste',e:[
 ['07:45','Pequeno-almoço no Mercure','','Mercure Ponta Delgada Azores','bf'],
 ['08:20','Sair do Mercure','','Mercure Ponta Delgada Azores','car'],
 ['09:15','Trilho PRC06SMI Lagoa das Furnas','Circular, 9,4 km, cerca de 3 h, fácil. Passa pela Capela de Nossa Senhora das Vitórias.','Largo das Três Bicas Furnas','walk',{drv:45,end:'12:00'}],
 ['12:00','Fumarolas da Lagoa das Furnas','Por volta das 12:30 tiram as panelas do cozido da terra.','Caldeiras da Lagoa das Furnas','see'],
 ['13:00','Almoço: cozido das Furnas','Reservar mesa na véspera, por exemplo no Tony’s.','Restaurante Tony\'s Furnas','eat',{drv:5,bt:'Reservar mesa'}],
 ['15:00','Povoação','Vila das sete lombas.','Povoação Açores','see',{drv:15}],
 ['16:00','Miradouro da Ponta da Madrugada','Costa leste, falésias verdes.','Miradouro da Ponta da Madrugada','see',{drv:20}],
 ['16:45','Miradouro da Ponta do Sossego','Jardim-miradouro sobre o mar.','Miradouro da Ponta do Sossego','see',{drv:10}],
 ['17:30','Vila do Nordeste e Ponte dos Sete Arcos','Passeio curto. No inverno há pouco aberto à noite no Nordeste: jantar a caminho ou em Ponta Delgada.','Ponte dos Sete Arcos Nordeste','walk',{drv:15}],
 ['18:15','Regresso ao Mercure','O dia mais longe da base: cerca de 1h15 pela via rápida do norte.','Mercure Ponta Delgada Azores','car',{drv:75}],
 ['20:00','Jantar no centro de Ponta Delgada','','Ponta Delgada','eat']]},
5:{st:'mer',a:'Ribeira Grande',e:[
 ['07:30','Pequeno-almoço no Mercure','Levar roupa seca e toalha no carro.','Mercure Ponta Delgada Azores','bf'],
 ['08:00','Sair do Mercure','','Mercure Ponta Delgada Azores','car'],
 ['09:00','Canyoning na Ribeira dos Caldeirões','Nível 1, 2–4 h. A hora exata depende da empresa escolhida.','Parque Natural da Ribeira dos Caldeirões','act',{drv:60,end:'12:15',b:'canyon'}],
 ['12:30','Almoço nos Caldeirões','Café do parque: hambúrguer em bolo lêvedo, moinhos de água.','Parque Natural da Ribeira dos Caldeirões','eat'],
 ['13:30','Chá Gorreana','Fábrica de 1883 e plantação, visita e prova grátis.','Chá Gorreana','museum',{drv:25}],
 ['14:30','Fábrica de Chá Porto Formoso','Visita guiada e sala de chá sobre a baía; no inverno até às 17:00.','Fábrica de Chá Porto Formoso','museum',{drv:10}],
 ['15:15','Caldeira Velha','Poças férreas quentes com cascata. Fecha às 17:00, bilhete com hora marcada.','Caldeira Velha','swim',{drv:20,end:'16:30',b:'termas'}],
 ['16:50','Licores Mulher de Capote','Visita guiada e prova; seg–sex até às 18:00.','Fábrica de Licores Mulher de Capote Ribeira Grande','museum',{drv:10}],
 ['17:25','Arquipélago, Centro de Artes','Antiga fábrica de tabaco e álcool; confirmar horário no site.','Arquipélago Centro de Artes Contemporâneas Ribeira Grande','museum',{drv:5}],
 ['18:15','Pôr do sol na praia de Santa Bárbara','Praia de surf da Ribeira Grande.','Praia de Santa Bárbara Ribeira Grande','sun',{drv:5}],
 ['19:00','Jantar na Ribeira Grande','Centro e ponte dos Oito Arcos.','Ribeira Grande Açores','eat',{drv:5}],
 ['20:30','Regresso ao Mercure','','Mercure Ponta Delgada Azores','car',{drv:25}]]},
6:{st:'mer',a:'Sete Cidades',e:[
 ['08:30','Pequeno-almoço no Mercure','','Mercure Ponta Delgada Azores','bf'],
 ['09:15','Sair do Mercure','','Mercure Ponta Delgada Azores','car'],
 ['09:45','Miradouro de Santa Iria','Falésias da costa norte.','Miradouro de Santa Iria','see',{drv:25}],
 ['11:00','Miradouro da Vista do Rei','A vista clássica da Lagoa Verde e da Lagoa Azul. Se houver nevoeiro, ir primeiro a Sete Cidades e voltar.','Miradouro da Vista do Rei','see',{drv:40}],
 ['11:45','Miradouro da Boca do Inferno','10 min a pé desde o estacionamento; a melhor vista da cratera.','Miradouro da Boca do Inferno','walk',{drv:5}],
 ['12:45','Aldeia de Sete Cidades e almoço','Igreja de São Nicolau e a ponte entre as duas lagoas.','Igreja de São Nicolau Sete Cidades','eat',{drv:15}],
 ['14:30','Miradouro do Cerrado das Freiras','Vista da Lagoa Azul de perto.','Miradouro do Cerrado das Freiras','see',{drv:10}],
 ['15:15','Lagoa do Canário e Grota do Inferno','Passeio curto na floresta até ao miradouro, 30 min.','Miradouro da Grota do Inferno','walk',{drv:10}],
 ['16:45','Regresso ao Mercure','','Mercure Ponta Delgada Azores','car',{drv:30}],
 ['17:15','Spa do Mercure','Piscina interior, sauna e banho turco depois do dia de miradouros.','Mercure Ponta Delgada Azores','spa',{end:'18:45'}],
 ['19:30','Jantar no centro','Portas da Cidade e marina à noite.','Portas da Cidade Ponta Delgada','eat']]},
7:{st:'mer',a:'Mosteiros',e:[
 ['08:30','Pequeno-almoço no Mercure','','Mercure Ponta Delgada Azores','bf'],
 ['09:30','Mercado da Graça','Abre às 7:00 à sexta. Ananás, maracujá, queijos. A pé do hotel.','Mercado da Graça Ponta Delgada','shop'],
 ['11:30','Mosteiros','Ilhéus, piscinas naturais e praia de areia preta.','Praia dos Mosteiros','see',{drv:40}],
 ['13:00','Almoço nos Mosteiros','Peixe fresco à beira-mar.','Mosteiros Açores','eat'],
 ['14:30','Miradouro do Escalvado','Falésias da costa oeste.','Miradouro do Escalvado','see',{drv:10}],
 ['15:00','Ponta da Ferraria','Nascente quente no mar: ir com maré baixa (ver a tábua de marés na véspera).','Ponta da Ferraria','swim',{drv:10,end:'16:15'}],
 ['16:45','Regresso ao Mercure','','Mercure Ponta Delgada Azores','car',{drv:30}],
 ['17:15','Spa do Mercure','Última tarde de spa.','Mercure Ponta Delgada Azores','spa',{end:'18:30'}],
 ['20:00','Último jantar no centro','Reservar mesa.','Ponta Delgada','eat',{bt:'Reservar mesa'}]]},
8:{co:'mer',a:'Voo',e:[
 ['08:30','Pequeno-almoço no Mercure','','Mercure Ponta Delgada Azores','bf'],
 ['09:15','Último banho no spa do Mercure','Confirmar na receção a hora de abertura.','Mercure Ponta Delgada Azores','spa',{end:'10:15'}],
 ['11:00','Check-out do Mercure','Até às 12:00. Malas no carro: não deixar nada à vista.','Mercure Ponta Delgada Azores','co'],
 ['11:15','Mercado da Graça','Ao sábado só abre até às 14:00.','Mercado da Graça Ponta Delgada','shop'],
 ['12:00','Jardim António Borges','Jardim romântico com grutas e árvores gigantes.','Jardim António Borges','walk'],
 ['13:00','Almoço em Ponta Delgada','Último bife à regional.','Ponta Delgada','eat'],
 ['14:15','Estufas de ananás da Arruda','Fajã de Baixo, visita grátis com prova.','Plantação Ananases A Arruda','museum',{drv:10}],
 ['15:15','Lembranças e gasolina','Chá, licores e queijo. Pôr gasolina até ao nível com que foi levantado.','Ponta Delgada','shop',{drv:10}],
 ['16:00','Entregar o carro na Ilha Verde, no aeroporto','16:00 é o limite, sem tolerância. Contar 15 min para a vistoria. A caução volta na entrega.','Aeroporto João Paulo II','car',{drv:10}],
 ['20:00','Voo S4128 Ponta Delgada → Lisboa','Despachar malas até 40 min antes. Chegada a Lisboa às 23:15.','Aeroporto João Paulo II','fly',{end:'23:15'}]]}
};
const tasks=[
 {g:'Já feito',sub:'',items:[
  {id:'voos',fixed:1,t:'Voos S4125 (20/02 14:05) e S4128 (27/02 20:00)',d:'Comprados, 2 adultos, 245,80 €.',l:[['Azores Airlines','https://www.azoresairlines.pt/pt-pt']]},
  {id:'hmer',fixed:1,t:'20→27 Mercure Ponta Delgada, 7 noites, 551,35 €',d:'Booking, Quarto Duplo Clássico com pequeno-almoço e spa incluídos. O Booking cobra no cartão; cancelamento grátis até 19 fev.',l:[['Minhas reservas','https://secure.booking.com/mytrips.html']]},
  {id:'carro',fixed:1,t:'Carro Ilha Verde, 20/02 16:00 → 27/02 16:00, 93,74 € pagos',d:'Renault Twingo ou semelhante com Proteção Total do Booking (Zurich). A Filipa conduz. Caução de 1 200 € num cartão de débito físico com PIN, devolvida na entrega. Entrega às 16:00 sem tolerância.',l:[['Minhas reservas','https://secure.booking.com/mytrips.html']]}
 ]},
 {g:'Cancelar as reservas antigas',sub:'Todas grátis até à data indicada',items:[
  {id:'cx1',t:'Canadiano 20→21 (69,80 €)',d:'Grátis até 17 fev.',l:[['Minhas reservas','https://secure.booking.com/mytrips.html']]},
  {id:'cx2',t:'DoubleTree Lagoa 21→22 (111 €)',d:'Grátis até 16 fev.',l:[['Minhas reservas','https://secure.booking.com/mytrips.html']]},
  {id:'cx3',t:'Terra Nostra 22→23, reserva direta (151 €)',d:'Feita no site da Bensaude, não no Booking. Grátis até 15 fev: cancelar pelo email de confirmação ou no site.',l:[['Site oficial','https://www.bensaudehotels.com/en/terranostragardenhotel']]},
  {id:'cx4',t:'Terra Nostra 23→24 no Booking (169 €)',d:'Grátis até 9 fev.',l:[['Minhas reservas','https://secure.booking.com/mytrips.html']]},
  {id:'cx5',t:'The Lince Nordeste 23→24 (107,50 €)',d:'Grátis até 18 fev.',l:[['Minhas reservas','https://secure.booking.com/mytrips.html']]},
  {id:'cx6',t:'Areal de Santa Bárbara 24→25 (54 €)',d:'Grátis até 9 fev. O Booking cobra esta reserva no cartão: cancelar antes de ser cobrada.',l:[['Minhas reservas','https://secure.booking.com/mytrips.html']]},
  {id:'cx7',t:'SENSI 26→27 (158 €)',d:'Grátis até 11 fev. O Booking cobra esta reserva no cartão: cancelar antes de ser cobrada.',l:[['Minhas reservas','https://secure.booking.com/mytrips.html']]}
 ]},
 {g:'Em janeiro',sub:'2 a 3 semanas antes',items:[
  {id:'canyon',t:'Canyoning Ribeira dos Caldeirões, quarta 24/02 de manhã',d:'Nível 1, desde ~71 USD por pessoa. Fica a 1 h do Mercure.',l:[['Civitatis','https://www.civitatis.com/es/achada/descenso-canones-ribeira-caldeiroes/'],['Nível 1 (Expedia)','https://www.expedia.co.uk/things-to-do/sao-miguel-level-1-canyoning-in-ribeira-dos-caldeiroes.a51782803.activity-details']]},
  {id:'gruta',t:'Gruta do Carvão, domingo 21/02 às 10:30',d:'Visita curta, 11 € por pessoa.',l:[['Reservar visita','https://grutadocarvao.pt/pt/reservations?tour_type=short']]}
 ]},
 {g:'Semana da viagem',sub:'',items:[
  {id:'tempo',t:'Ver a previsão e reordenar os dias',d:'Com base fixa é fácil trocar dias: miradouros e canyoning nos dias limpos.'},
  {id:'termas',t:'Bilhete da Caldeira Velha para quarta 24/02 ~15:15',d:'10 € com banho. Dona Beija e Parque Terra Nostra pagam-se à entrada.',l:[['Comprar bilhete','https://parquesnaturais.azores.gov.pt/bilheteira/caldeiravelha/?lang=en']]},
  {id:'checkin',t:'Check-in online dos voos',d:'E levar impermeável, botas de trilho, touca para a piscina do Mercure e fato de banho velho.',l:[['Azores Airlines','https://www.azoresairlines.pt/pt-pt']]}
 ]}
];
const extras=[['Caldeira Velha (2 × 10 €)',20,0],['Parque Terra Nostra (2 pessoas, estimativa, confirmar)',30,0],['Poça da Dona Beija (2 × ~12 €)',24,0],['Gruta do Carvão (2 × 11 €)',22,0],['Arquipélago, centro de artes (2 × ~3 €)',6,0],['Ponta da Ferraria (piscina natural)',0,0],['Carro Ilha Verde 7 dias (Twingo), Proteção Total · Booking',93.74,93.74],['Gasolina, volta à ilha (estimativa)',40,0],['Canyoning (2 × ~70 €, estimativa)',140,0]];

const flights={out:{c:'S4125',d:'Sáb 20 fev',t:'Lisboa 14:05 → Ponta Delgada 15:35'},back:{c:'S4128',d:'Sáb 27 fev',t:'Ponta Delgada 20:00 → Lisboa 23:15'},price:245.80};
const hotel={n:'Mercure Ponta Delgada Azores',p:551.35,nights:7,room:'Quarto Duplo Clássico',free:'19 fev'};
const car={n:'Ilha Verde · Renault Twingo ou semelhante',p:93.74,deposit:1200};
days.forEach(d=>{const p=plan[d.n];d.s=p.e;d.co=p.co;d.ci=p.ci;d.st=p.st;d.a=p.a;if(d.n<8){d.sleep='Mercure Ponta Delgada';d.to='Mercure Ponta Delgada Azores'}});
days[6].t='Mosteiros e Ponta da Ferraria';
return {island,days,H,tasks,extras,flights,hotel,car};
})();
