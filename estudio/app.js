/* ===== Estado ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,k=>'&#'+k.charCodeAt(0)+';');
const uid=()=>Math.random().toString(36).slice(2,9);
const PESSOA={tipo:'humano',cabelo:'curto',corCabelo:'#4a2f1c',pele:'#dba883',olhos:'#4a3020',barba:false,oculos:false,batom:false,crianca:false,roupa:'#3a6ea8',roupa2:'#2a3344',capa:'',curativo:false,especie:'cachorro',simbolo:'nenhum',voz:'cadu',tom:0,ritmo:1.05,efeito:'normal'};
const PRONTOS={pessoa:['Pessoa comum',{}],heroi:['Herói',{barba:true,corCabelo:'#8a5a32',olhos:'#3a6ea8',roupa:'#274f8f',roupa2:'#1b3463',simbolo:'estrela',tom:-1.5}],guerreiro:['Guerreiro',{cabelo:'longo',corCabelo:'#d9b25c',barba:true,olhos:'#3a6ea8',roupa:'#3c4654',roupa2:'#2b2f38',capa:'#a3202a',voz:'faber',tom:-3,ritmo:1.1,efeito:'eco'}],espia:['Espiã',{cabelo:'tranca',corCabelo:'#e8cf86',pele:'#e6b795',olhos:'#4c7a56',batom:true,roupa:'#30363f',roupa2:'#20242a',tom:4,ritmo:1.12}],mulher:['Mulher',{cabelo:'longo',corCabelo:'#3a2016',batom:true,roupa:'#a84a6a',roupa2:'#33304a',tom:4,ritmo:1.1}],vilao:['Vilão mascarado',{tipo:'mascara',olhos:'#40ff80',roupa:'#2f6b45',roupa2:'#5e6a74',capa:'#1f5234',voz:'jeff',tom:-2.5,ritmo:1.25,efeito:'metal'}],piloto:['Piloto de capacete',{tipo:'capacete',pele:'#dca781',olhos:'#5a4030',roupa:'#9c2430',roupa2:'#25282e',voz:'jeff',tom:1.5}],robo:['Robô',{tipo:'robo',olhos:'#50e0ff',roupa:'#7c8894',roupa2:'#4c5864',voz:'faber',tom:1,efeito:'robo'}],crianca:['Criança',{crianca:true,cabelo:'cacheado',roupa:'#e8a030',roupa2:'#3a5a8a',voz:'jeff',tom:6,ritmo:1.1}],cientista:['Cientista',{oculos:true,cabelo:'cacheado',corCabelo:'#8a8a90',roupa:'#e8edf0',roupa2:'#39424e',simbolo:'gravata',voz:'jeff'}],ancora:['Apresentador',{roupa:'#1e2a48',roupa2:'#1a2030',simbolo:'gravata',voz:'faber'}],cachorro:['Cachorro',{tipo:'animal',especie:'cachorro',corCabelo:'#b9834a',voz:'jeff',tom:1}],gato:['Gato',{tipo:'animal',especie:'gato',corCabelo:'#8a8f9c',olhos:'#6ab04a',voz:'cadu',tom:4}],coelho:['Coelho',{tipo:'animal',especie:'coelho',corCabelo:'#d8d2c8',olhos:'#7a3a3a',voz:'cadu',tom:6}],urso:['Urso',{tipo:'animal',especie:'urso',corCabelo:'#6e4a30',voz:'faber',tom:-3}],leao:['Leão',{tipo:'animal',especie:'leao',corCabelo:'#d9a04a',voz:'faber',tom:-3.5}],macaco:['Macaco',{tipo:'animal',especie:'macaco',corCabelo:'#6a4630',voz:'jeff',tom:3}],raposa:['Raposa',{tipo:'animal',especie:'raposa',corCabelo:'#d8702c',voz:'cadu',tom:3}],passaro:['Pássaro',{tipo:'animal',especie:'passaro',corCabelo:'#3a90d0',voz:'jeff',tom:6}],lagarto:['Lagarto',{tipo:'animal',especie:'lagarto',corCabelo:'#5a9a4a',olhos:'#d8a020',voz:'jeff',tom:-1}]};
const PRESET=k=>({...PESSOA,...PRONTOS[k][1]});
const EXEMPLO=[['As duas Terras',`CENA: espaço
NARRADOR: Restavam duas Terras. E elas estavam caindo uma sobre a outra.

CENA: ruínas da cidade
NARRADOR: Na história que você conhece, foi aqui que os heróis perderam. Esta é a outra história.

CENA: castelo mágico
DESTINO: Dois mundos. Um só trono.
DESTINO: Tragam-me o filho do Capitão!`],['O plano',`CENA: ruínas da cidade
STEVE: Ele não quer salvar ninguém. Quer mandar no que sobrar.
YELENA: Ótimo. Eu já estava de mau humor.
SCOTT: Aquele canhão só quebra por dentro. Eu entro. E desta vez, eu volto.
(SCOTT corre)
(explosão)
SCOTT: Eu falei que voltava!`],['A batalha',`CENA: castelo mágico
DESTINO: Eu perdi a minha família por sua causa, Rogers!
STEVE: Eu sei. Mas a sua dor não lhe dá o direito de apagar o mundo.

CENA: ruínas da cidade com tempestade
STEVE: Vingadores, avante!
(todos correm)
THOR: Pelo amanhã!
(raios)
(STEVE luta com DESTINO)`],['O amanhecer',`CENA: cidade ao amanhecer
DESTINO: Por que me poupar?
STEVE: Porque alguém precisava parar de perder.
NARRADOR: E, pela primeira vez em muito tempo, o sol nasceu nas duas Terras.
(todos comemoram)`]];
const FERIDA=[['Na gente',`CENA: parque de dia
MENINO: Ai! Caí e cortei o joelho!
DOUTORA: Calma, seu corpo já começou a trabalhar. Olha só por dentro.

MOSTRA: pele saudável
NARRADOR: A pele tem camadas. Por fora, a epiderme protege. Logo abaixo, a derme guarda os vasos de sangue.

MOSTRA: corte na pele
NARRADOR: Quando algo corta a pele, essa barreira se abre e pequenos vasos se rompem.

MOSTRA: sangramento
NARRADOR: O sangue sai e ajuda a lavar a sujeira. Os vasos se apertam para perder menos sangue.

MOSTRA: coágulo
NARRADOR: Em poucos minutos, as plaquetas grudam umas nas outras. Uma rede de fibrina segura tudo, seca e vira a casquinha.

MOSTRA: inflamação
NARRADOR: Nos primeiros dias, as células de defesa chegam para comer bactérias e restos. Por isso o local fica vermelho, quente e inchado.

MOSTRA: reconstrução da pele
NARRADOR: Depois, o corpo fabrica tecido novo e vasos novos. A pele cresce das bordas para o meio, por baixo da casquinha.

MOSTRA: cicatriz
NARRADOR: A casquinha cai. Se o corte foi fundo, fica uma cicatriz, que ainda se fortalece durante meses.`],['Nos animais',`CENA: jardim de dia
CACHORRO: Cortei a pata! Será que comigo é igual?
DOUTORA: É bem parecido. Cachorros e gatos também formam coágulo, inflamam e refazem a pele.

MOSTRA: inflamação
NARRADOR: As mesmas células de defesa entram em ação para limpar a ferida.

MOSTRA: nada
CACHORRO: Então posso lamber bastante?
DOUTORA: Melhor não. Lamber demais irrita, leva bactérias e atrasa a cura. Por isso existe o colar protetor.

CENA: deserto
LAGARTO: Eu faço diferente. Se perco a cauda, cresce outra no lugar!
NARRADOR: A cauda nova do lagarto não é idêntica. Por dentro, ela tem cartilagem no lugar dos ossos.`],['Como cuidar',`CENA: casa
DOUTORA: Cuidar bem ajuda o corpo a curar mais rápido.

MOSTRA: lista: Lavar as mãos | Lavar com água e sabão | Apertar com pano limpo | Cobrir com curativo | Não arrancar a casquinha
NARRADOR: Lave as mãos e a ferida, aperte com um pano limpo se sangrar, e cubra. E nada de arrancar a casquinha!

MOSTRA: bactérias
NARRADOR: Procure atendimento se o corte for fundo, não parar de sangrar, tiver pus, febre ou vermelhidão que aumenta. Pergunte também sobre a vacina do tétano.

MOSTRA: nada
DOUTORA: E bicho machucado vai ao veterinário. Remédio de gente pode fazer mal a ele.
(todos comemoram)`]];
const CORACAO=[['',`CENA: escola
PROFESSORA: Coloque a mão no peito. Sentiu? É o seu coração trabalhando.
MOSTRA: coração
NARRADOR: O coração é um músculo do tamanho aproximado de um punho fechado. Ele bate cerca de cem mil vezes por dia.
MOSTRA: vaso sanguíneo
NARRADOR: A cada batida, empurra o sangue pelos vasos. Os glóbulos vermelhos levam oxigênio para o corpo todo.
MOSTRA: pulmões
NARRADOR: O sangue passa pelos pulmões, pega oxigênio novo e volta ao coração.
MOSTRA: nada
PROFESSORA: E tudo isso acontece sem você precisar pensar!`]];
const PLANTA=[['',`CENA: fazenda de dia
VOVÔ: Quer ver uma mágica que leva dias, em poucos segundos?
MOSTRA: planta nascendo
NARRADOR: Com água, a semente incha e se abre. Primeiro sai a raiz, que segura a planta e busca água.
NARRADOR: Depois o caule sobe em direção à luz, e as folhas começam a produzir alimento com a luz do sol.
MOSTRA: ciclo da água
NARRADOR: A chuva que rega a terra evapora, vira nuvem e cai de novo.
MOSTRA: nada
(todos comemoram)`]];
const ESPACO=[['',`CENA: espaço
ROBÔ: Bem-vindo a bordo! Hoje vamos visitar a nossa vizinhança.
MOSTRA: sistema solar
NARRADOR: Oito planetas giram em volta do Sol. A Terra é o terceiro e leva um ano para dar uma volta completa.
MOSTRA: lista: Mercúrio | Vênus | Terra | Marte | Júpiter e Saturno | Urano e Netuno
NARRADOR: Os quatro primeiros são rochosos. Os quatro últimos são gigantes.`]];
const TREINO=[['',`CENA: quarto
LEO (animado): Vou fazer flexão todo dia, por trinta dias!
(LEO faz flexão)
LEO (cansado): Dia um. Fiz cinco. Não sinto meus braços.
(10 dias depois)
(LEO faz prancha)
NARRADOR: Os músculos sofrem pequenos danos no treino. No descanso, o corpo repara e os deixa mais fortes.
(LEO triste)
LEO (triste): Hoje eu quase desisti.
(30 dias depois)
CENA: academia
(LEO na barra)
LEO (feliz): Consegui! O segredo era não parar.`]];
const ACAD=[['',`CENA: academia
NARRADOR: Existem dois tipos de pessoa na academia.
(TIAGO e BRUNA na polia)
TIAGO (brava): Quinze gritos para uma placa só!
BRUNA: Eu só respiro e faço direito.
(susto TIAGO)
NARRADOR: Técnica boa vale mais que barulho.`]];
const REFLEXAO=[['',`CENA: casa de noite
NARRADOR: Tem gente que passa anos parada na frente da mesma porta.
CAIO (triste): E se não tiver nada do outro lado?
(CAIO senta triste)
NARRADOR: O medo faz a porta parecer trancada.
CAIO (pensando): E se ela sempre esteve aberta?
(CAIO abre a porta)
NARRADOR: Às vezes, a chave é só dar mais um passo.`]];
const MONSTRO=[['O segredo',`CENA: escola
NINA: Oi! Você é novo aqui na cidade?
DAVI (medo): Sou. E eu tenho um segredo.
(DAVI vira monstro)
NINA (medo): Você é um monstro?
DAVI (triste): O único desta cidade. Ninguém pode saber.`],['A escolha',`CENA: cidade de noite
NARRADOR: Naquela noite, algo atacou a cidade.
(explosão)
NINA (medo): Davi, socorro!
(DAVI vira monstro)
(DAVI luta)
NINA (feliz): Você me salvou. Seu segredo está guardado comigo.`]];
const pz=(k,o)=>({...PRESET(k),...o});
const COBRA=[['A picada',`CENA: floresta de dia
O homem caminha pela mata e não vê a jararaca no chão.
A cobra se sente ameaçada e pica a perna dele.
As presas perfuram a pele e injetam o veneno.
O veneno se espalha pelo corpo, indo da perna até o coração.`],['O corpo reage',`CENA: floresta de tarde
Primeiro, o local incha, fica vermelho e dói muito.
Depois aparecem manchas roxas e bolhas na pele.
O veneno da jararaca atrapalha o sangue, que não coagula direito e pode sangrar.
Os rins ficam em perigo, porque filtram esse sangue.
A pessoa pode ter tontura, náusea e pressão baixa.
Já o veneno da cascavel e o da coral verdadeira atacam os nervos, e os músculos param de receber o sinal.`],['O que fazer',`CENA: casa
Lave o local com água e sabão, e deixe a pessoa deitada e calma.
Não corte, não chupe e não amarre a perna.
Ligue 192 ou vá direto para o hospital.
O soro antiofídico neutraliza o veneno. Quanto mais cedo, melhor.`]];
const cil=(gas,vela,extra)=>`<svg viewBox="0 0 400 480"><g data-rotulo="Cilindro"><path d="M90 60h220v270H90z" fill="#c9d6ea" stroke="#14121c" stroke-width="6" stroke-linejoin="round"/><path d="M122 92h156v238H122z" fill="#eef4ff" stroke="#14121c" stroke-width="5"/></g><g data-anim="${gas[1]}"><path d="M126 96h148v70H126z" fill="${gas[0]}"/>${gas[2]||''}</g><g data-anim="gira"><circle cx="200" cy="410" r="54" fill="#7d8db0" stroke="#14121c" stroke-width="6"/><circle cx="200" cy="410" r="16" fill="#eef4ff" stroke="#14121c" stroke-width="5"/><circle cx="200" cy="374" r="11" fill="#ffc93c" stroke="#14121c" stroke-width="4"/></g><g data-anim="bombeia" data-rotulo="Pistão"><path d="M190 230h20v150h-20z" fill="#8796b5" stroke="#14121c" stroke-width="5"/><rect x="126" y="182" width="148" height="66" rx="10" fill="#5f7bd6" stroke="#14121c" stroke-width="6"/><path d="M130 204h140M130 222h140" stroke="#14121c" stroke-width="4"/></g><g ${vela?'data-anim="pisca"':''} data-rotulo="Vela"><path d="M188 28h24v52h-24z" fill="#ffffff" stroke="#14121c" stroke-width="5"/><path d="M194 80h12v18h-12z" fill="#ffc93c" stroke="#14121c" stroke-width="4"/></g>${extra}</svg>`;
const MOTOR=[['',`CENA: rua de dia
DESENHO mistura: ${cil(['#9fe3ff','pisca','<g fill="#3aa0ff" stroke="#14121c" stroke-width="2"><circle cx="150" cy="118" r="7"/><circle cx="186" cy="140" r="7"/><circle cx="224" cy="116" r="7"/><circle cx="254" cy="146" r="7"/></g>'],0,'<g data-anim="entra" data-rotulo="Ar e combustível"><path d="M10 96h70V76l36 32-36 32v-20H10z" fill="#4fc3ff" stroke="#14121c" stroke-width="5" stroke-linejoin="round"/></g>')}
DESENHO explosão: ${cil(['#ffd24a','treme'],1,'<g data-anim="pulsa" data-tempo="0.6" data-rotulo="Explosão"><path d="M200 84l18 30 34-12-10 32 32 14-34 10 6 26-46-18-46 18 6-26-34-10 32-14-10-32 34 12z" fill="#ff6a1a" stroke="#14121c" stroke-width="5" stroke-linejoin="round"/><circle cx="200" cy="138" r="20" fill="#ffe45a"/></g>')}
DESENHO carro: <svg viewBox="0 0 440 260"><g><path d="M10 226h420" stroke="#14121c" stroke-width="8" stroke-linecap="round"/></g><g data-anim="treme" data-rotulo="Motor"><path d="M40 190v-48q2-18 24-22l58-10 46-52q8-8 20-8h90q14 0 22 12l34 52 44 10q22 6 22 28v38z" fill="#ff4d5e" stroke="#14121c" stroke-width="7" stroke-linejoin="round"/><path d="M150 112l34-40h36v40zM234 72h42l26 40h-68z" fill="#bfe9ff" stroke="#14121c" stroke-width="6" stroke-linejoin="round"/></g><g data-anim="gira" data-rotulo="Roda"><circle cx="118" cy="192" r="34" fill="#2b2f45" stroke="#14121c" stroke-width="6"/><circle cx="118" cy="192" r="14" fill="#e8eefc"/><path d="M118 162v60M88 192h60" stroke="#e8eefc" stroke-width="6"/></g><g data-anim="gira"><circle cx="330" cy="192" r="34" fill="#2b2f45" stroke="#14121c" stroke-width="6"/><circle cx="330" cy="192" r="14" fill="#e8eefc"/><path d="M330 162v60M300 192h60" stroke="#e8eefc" stroke-width="6"/></g></svg>
MOSTRA: mistura
Dentro do motor, o cilindro puxa ar e combustível.
O pistão sobe e aperta essa mistura.
MOSTRA: explosão
A vela solta uma faísca, a mistura explode e empurra o pistão para baixo.
MOSTRA: carro
Esse sobe e desce vira giro, e o giro chega até as rodas.
MOSTRA: combustível > explosão > movimento
É assim que o combustível vira movimento.`]];
const MODELOS={motor:['Como o motor move o carro','Desenhos próprios no roteiro, vertical, 1 parte','contorno','9:16',MOTOR,()=>({NARRADOR:pz('pessoa',{voz:'jeff',tom:0,ritmo:1.05})})],cobra:['Picada de cobra: como o corpo reage','Situação explicada, vertical, 3 partes','contorno','9:16',COBRA,()=>({NARRADOR:pz('pessoa',{voz:'faber',tom:-1,ritmo:1.05})})],treino:['30 dias de flexão','Treino, vertical, 1 parte','contorno','9:16',TREINO,()=>({LEO:pz('pessoa',{corCabelo:'#17151f',pele:'#dcc0b4',roupa:'#dfe3ee',roupa2:'#2c2c44',voz:'jeff',tom:1})})],academia:['Dois tipos na academia','Humor, vertical, 1 parte','boneco','9:16',ACAD,()=>({TIAGO:pz('pessoa',{roupa:'#e0503a',voz:'jeff',tom:-1}),BRUNA:pz('mulher',{roupa:'#3f86f0',corCabelo:'#e8c060'})})],reflexao:['A porta','Reflexão, vertical, 1 parte','traco','9:16',REFLEXAO,()=>({CAIO:pz('pessoa',{voz:'cadu',tom:0})})],monstro:['O único monstro da cidade','História, vertical, 2 partes','contorno','9:16',MONSTRO,()=>({NINA:pz('mulher',{corCabelo:'#e8b040',roupa:'#2f86b0',crianca:true,tom:5}),DAVI:pz('pessoa',{corCabelo:'#17151f',roupa:'#7a3ab0',crianca:true,voz:'jeff',tom:3})})],ferida:['Como uma ferida se forma e se cura','Em gente e em animais, vertical, 3 partes','contorno','9:16',FERIDA,()=>({MENINO:{...PRESET('crianca'),curativo:false},DOUTORA:{...PRESET('mulher'),roupa:'#e8edf0',oculos:true},CACHORRO:{...PRESET('cachorro'),curativo:true},LAGARTO:PRESET('lagarto')})],coracao:['Como o coração funciona','Corpo humano, 1 parte','educativo','16:9',CORACAO,()=>({})],planta:['Como nasce uma planta','Natureza, vertical, 1 parte','infantil','9:16',PLANTA,()=>({VOVÔ:{...PESSOA,cabelo:'curto',corCabelo:'#c8c8cc',oculos:true,roupa:'#7a8a4a',voz:'faber'}})],espaco:['Viagem pelo sistema solar','Astronomia, 1 parte','neon','16:9',ESPACO,()=>({})],acao:['O último amanhecer','Filme de heróis, 4 partes','cinema','16:9',EXEMPLO,()=>exemplo().pers]};
function doModelo(k){const[t,,e,f,ps,pe]=MODELOS[k],p=vazio();p.titulo=t;p.estilo=e;p.formato=f;p.partes=ps.map(([nome,texto])=>({id:uid(),nome,tipo:'roteiro',texto}));p.pers=pe();return p}
const vazio=()=>({titulo:'Meu filme',formato:'16:9',estilo:'cinema',musica:'auto',volMusica:.6,musicaPropria:null,abertura:true,encerramento:true,legendas:true,autoIlus:true,partes:[{id:uid(),nome:'',tipo:'roteiro',texto:''}],pers:{},imagens:{},gravacoes:{}});
function exemplo(){const p=vazio();p.titulo='O último amanhecer';p.partes=EXEMPLO.map(([nome,texto])=>({id:uid(),nome,tipo:'roteiro',texto}));p.pers={STEVE:PRESET('heroi'),THOR:PRESET('guerreiro'),YELENA:PRESET('espia'),SCOTT:PRESET('piloto'),DESTINO:PRESET('vilao')};return p}
let P=doModelo('ferida'),ATUAL=0;const IMGS={};
/* armazenamento local */
const mem={};let dbp=null;
const db=()=>dbp||(dbp=new Promise(r=>{try{const q=indexedDB.open('estudio-de-videos',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}}));
async function ler(k){const d=await db();if(!d)return mem[k];return new Promise(r=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(undefined)})}
async function guardar(k,v){const d=await db();if(!d){mem[k]=v;return true}return new Promise(r=>{try{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>r(true);t.onerror=t.onabort=()=>r(false)}catch(e){r(false)}})}
let salvT;function salvar(){clearTimeout(salvT);$('#salvo').textContent='Salvando…';salvT=setTimeout(async()=>{$('#salvo').textContent=await guardar('projeto',P)?'Salvo neste navegador':'Sem espaço para salvar: baixe o projeto'},500)}
/* ===== Roteiro ===== */
const NARR=/^(narrador|narradora|narração|narracao|voz|off)$/i;
function pers(n){n=n.toUpperCase();if(P.pers[n]){P.pers[n].nome=n;return P.pers[n]}
 const h=[...n].reduce((a,k)=>(a*31+k.charCodeAt(0))>>>0,7),e=(a,s=0)=>a[(h>>>s)%a.length];let q;
 if(NARR.test(n))q={...PESSOA,voz:'faber',tom:-1,ritmo:1.1};else if(/CACHORR|C[ÃA]O\b|CADEL|\bREX\b/.test(n))q=PRESET('cachorro');else if(/\bGAT/.test(n))q=PRESET('gato');else if(/COELH/.test(n))q=PRESET('coelho');else if(/\bURS/.test(n))q=PRESET('urso');else if(/LE[ÃA]O|\bLEOA/.test(n))q=PRESET('leao');else if(/MACAC/.test(n))q=PRESET('macaco');else if(/RAPOS/.test(n))q=PRESET('raposa');else if(/P[ÁA]SSAR|PAPAGAI|ARARA|CORUJA|GALINHA/.test(n))q=PRESET('passaro');else if(/LAGART|JACAR|IGUANA/.test(n))q=PRESET('lagarto');else if(/ROB[ÔO]|ANDROID|M[ÁA]QUINA/.test(n))q=PRESET('robo');else if(/VIL[ÃA]O|SOMBRA|M[ÁA]SCARA/.test(n))q=PRESET('vilao');else if(/MENIN|CRIAN|FILH|BEB[ÊE]/.test(n))q=PRESET('crianca');else if(/REP[ÓO]RTER|APRESENT|[ÂA]NCORA/.test(n))q=PRESET('ancora');else if(/DOUTOR|CIENTISTA|PROFESSOR/.test(n))q=PRESET('cientista');
 else{const f=/A$/.test(n);q={...PESSOA,cabelo:f?e(['longo','tranca','coque','cacheado'],2):e(['curto','cacheado','curto','careca'],2),batom:f,barba:!f&&(h>>>5)%3==0,corCabelo:e(['#2a1a12','#4a2f1c','#8a5a32','#1c1a1c','#a8642c'],4),pele:e(['#f0c8a4','#dba883','#b67c54','#8a5638','#6a4028'],7),roupa:e(['#3a6ea8','#a84a3a','#3f8a5a','#b98a2c','#7a4fa0','#2f8f86'],9),voz:e(['cadu','jeff','faber'],3),tom:f?4:((h>>>6)%4)-2}}
 q.nome=n;P.pers[n]=q;return q}
const ACOES=[...ACOES2,['explosao',/explo|bum\b|detona|bomba/i,3.2],['raio',/raio|trov|rel[âa]mpago/i,2.8],['luta',/lut|batalh|brig|atac|ataque|confront/i,5],['corrida',/corr[ei]|persegu|foge|fug/i,3],['voo',/\bvo[ao]|voando|decola/i,3.2],['magia',/m[áa]gi|feiti|poder|portal/i,3.2],['festa',/comemor|fest|vit[óo]ria|dan[çc]a|celebra/i,3.4],['pausa',/pausa|sil[êe]ncio|espera/i,2]];
const partir=s=>{const f=s.match(/[^.!?…]+[.!?…]*["”']?\s*/g)||[s],o=[];let a='';for(const x of f){if((a+x).length>150&&a){o.push(a.trim());a=x}else a+=x}if(a.trim())o.push(a.trim());return o};
function lerRoteiro(txt){const o=[];txt=semSVG(txt);for(let l of txt.split(/\r?\n/)){l=l.replace(/\*\*|__/g,'').trim();if(!l||/^[-=*_]{3,}$/.test(l)||/^parte\s+\d+/i.test(l))continue;let m;
 if((m=l.match(/^(?:#+\s*)?(?:cena|cen[áa]rio|local)\s*\d*\s*[:\-–.]\s*(.+)/i))||(m=l.match(/^#+\s*(.+)/))||(m=l.match(/^((?:INT|EXT)[.\s].+)/i)))o.push({k:'cena',t:m[1]});
 else if(m=l.match(/^(?:mostra|mostrar|imagem|imagens|visual|na tela|ilustra[çc][ãa]o|anima[çc][ãa]o)\s*:\s*(.+)/i))o.push({k:'mostra',t:m[1]});
 else if(m=l.match(/^[(\[](.+)[)\]]\.?$/)){const a=ACOES.find(x=>x[1].test(m[1])),n=m[1].match(/(\d+)\s*s/);o.push({k:'acao',t:m[1],a:a?a[0]:'geral',d:n?Math.min(20,+n[1]||1):a?a[2]:2.4})}
 else if((m=l.match(/^([\p{L}\d][\p{L}\d .'\-]{0,26}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/u))&&m[1].trim().split(/\s+/).length<=3){const t=m[3].replace(/\([^)]*\)/g,'').trim();if(t)for(const s of partir(t))o.push({k:'fala',n:m[1].trim().toUpperCase(),t:s,s:m[2]||''})}
 else for(const s of partir(l.replace(/\([^)]*\)/g,'')))if(s)o.push({k:'fala',n:'NARRADOR',t:s})}return o}
const falasDe=p=>p.tipo=='video'?[]:lerRoteiro(p.texto).filter(x=>x.k=='fala');
const nomes=()=>{const s=new Set;for(const p of P.partes)for(const f of falasDe(p))s.add(f.n);return[...s]};
const chaveF=(n,t)=>n+'|'+t,chaveV=(n,t)=>{const p=pers(n);return['v1',p.voz,p.tom,p.ritmo,t].join('|')};
const VOZ=new Map;/* chave -> {buf,env} */
const audioDe=(n,t)=>VOZ.get('g|'+chaveF(n,t))||VOZ.get(chaveV(n,t));
const emocao=s=>/!/.test(s)?1:/\.\.\.|…|triste|saudade|sinto muito|perd[ie]|morr/i.test(s)?-1:0;
const SENT=[['triste',/trist|\bchor|saudade|sinto muito|perdi\b|morreu/i],['brava',/brav|raiva|irrit|furios|chega!|cala a boca/i],['medo',/medo|assust|socorro|cuidado!|monstro/i],['cansado',/cansad|exaust|ofegan|ufa/i],['esforco',/esfor[çc]|\bdor\b|\bai!|\bd[óo]i(?![a-zà-ú])|dolorid/i],['feliz',/feliz|alegr|sorr|\banimad|consegui|\boba\b|obrigad|haha/i],['pensando',/pens|d[úu]vida|curios|ser[áa] que|por que/i]];
const sentir=(s,t)=>(SENT.find(x=>x[1].test(s))||SENT.find(x=>x[1].test(t))||['normal'])[0];
function montar(i,o={}){const p=P.partes[i],R=lerRoteiro(p.texto),pl=[];let t=0;const varias=P.partes.length>1,ab=(p.nome||'').trim();
 const cart=(tipo,t1,t2,d)=>{pl.push({tipo,ini:t,fim:t+=d,t1,t2,novaCena:true})};
 if(P.abertura){const pn=varias?`Parte ${i+1}${ab?': '+ab:''}`:ab;cart('titulo',P.titulo||'Sem título',pn,3.8)}
 const ctx={};if(P.autoIlus!==false)for(let j=0;j<i;j++)if(P.partes[j].tipo!='video')for(const x of lerRoteiro(P.partes[j].texto))if(x.t)situacao(x.t,ctx,x.k=='mostra');let cena=lerCenario('cidade',P.imagens),elenco=[],ult=null,seq=0,nova=true;const blocos=[];let b={cena,itens:[],novo:true};
 for(const x of R){if(x.k=='cena'){if(b.itens.length||b.nomeada)blocos.push(b);b={cena:lerCenario(x.t,P.imagens),itens:[],nomeada:true}}else b.itens.push(x)}if(b.itens.length||b.nomeada)blocos.push(b);
 const todos=nomes().filter(n=>!NARR.test(n));
 for(const b of blocos){elenco=[];const add=n=>{if(!NARR.test(n)&&!elenco.includes(n)&&elenco.length<6)elenco.push(n)};for(const x of b.itens){if(x.k=='fala')add(x.n);if(x.k=='acao')for(const n of todos)if(x.t.toUpperCase().includes(n))add(n)}const E=elenco.map(pers),so=!E.length;
  nova=true;ult=null;let ilus=null,mudo=false,auto=null;const poeI=(q,ini)=>{if(q.k in CENAS2)q.cena=q.cena||(b.nomeada?b.cena:null);if(igual(q,auto))return auto;q.ini=ini;return auto=q};const pre=!b.itens.length?2.6:b.itens[0].k!='fala'?0:b.itens[0].k=='fala'&&NARR.test(b.itens[0].n)?.5:1.5;if(pre){pl.push({tipo:'plano',acao:'geral',ini:t,fim:t+=pre,cena:b.cena,elenco:E,novaCena:true});nova=false}
  for(let j=0;j<b.itens.length;j++){const x=b.itens[j];if(x.k=='acao'&&!todos.some(n=>x.t.toUpperCase().includes(n))&&(x.a=='geral'||x.a=='luta'||x.a=='raio'||x.a=='treino')&&P.autoIlus!==false&&situacao(x.t,{...ctx},true)){x.k='mostra'}if(x.k=='mostra'){ilus=lerIlustra(x.t,P.imagens,ctx);mudo=!ilus;auto=null;if(ilus){if(ilus.k in CENAS2&&b.nomeada)ilus.cena=b.cena;ilus.ini=t;nova=true;const s=b.itens[j+1];if(!s||s.k!='fala'){pl.push({ini:t,fim:t+=ilus.k=='lista'?1.5+ilus.itens.length:5,cena:b.cena,elenco:E,novaCena:true,tipo:'ilus',ilus,acao:'geral'});nova=false}}continue}
   const base={ini:t,cena:b.cena,elenco:E,novaCena:nova};nova=false;
   if(x.k=='acao'){ilus=null;let e=E;const cit=todos.filter(n=>x.t.toUpperCase().includes(n)).sort((a,b)=>x.t.toUpperCase().indexOf(a)-x.t.toUpperCase().indexOf(b)).map(pers);let q=cit[0]||(ult?pers(ult):E[0]);if(cit.length&&!/todos/i.test(x.t))e=x.a=='luta'?cit.concat(E.filter(k=>!cit.includes(k))):cit;else if(/todos/i.test(x.t)&&E.length<2)e=todos.slice(0,6).map(pers);if(!e.length&&x.a!='pausa'&&x.a!='salto'&&x.a!='geral'&&x.a!='raio'&&x.a!='explosao'){e=(todos.length?todos.slice(0,4):['HERÓI']).map(n=>todos.length?pers(n):{...PRESET('heroi'),nome:n})}q=q||e[0];pl.push({...base,tipo:'plano',acao:x.a,tacao:x.t,p:q,elenco:e,fim:t+=x.d});continue}
   const a=audioDe(x.n,x.t),nar=NARR.test(x.n),d=a?a.buf.duration:Math.max(1.1,x.t.length/14.5+.35),q=pers(x.n);seq=ult==x.n?seq+1:0;const lado=E.indexOf(q)%2?-1:1;
   const sh={...base,texto:x.t,narrador:nar,p:q,fala:d,n:x.n,audio:a,emo:emocao(x.t),sent:sentir(x.s||'',x.t),lado,fim:t+=d+.42};sh.boca=a?u=>a.env[Math.floor(u*24)]||0:u=>u<d?Math.abs(sin(u*11)*sin(u*4.3+1))*.7:0;
   sh.tipo=nar||(seq%3==2&&E.length>1)?'plano':'fala';sh.acao='geral';if(ilus){sh.tipo='ilus';sh.ilus=ilus}
   else if(!mudo&&P.autoIlus!==false){const D=dirige(x.t,ctx,nar&&!todos.length);if(D.length){sh.tipo='ilus';let u=sh.ini;const L=[];D.forEach(([f,q],i)=>{let a=i?Math.max(sh.ini+f*d,u+2.1):sh.ini;if(i&&a>sh.ini+d-1.1&&sh.ini+d-u<3.4)return;const w=poeI(q,a);if(L.length&&L[L.length-1][1]==w)return;L.push([a,w]);u=a});sh.ilus=L[0][1];if(L[0][1].ini<sh.ini)sh.novaCena=false;else sh.novaCena=true;sh.trocas=L.slice(1);const fim=L[L.length-1],mn=fim[0]+(fim[1].k=='ataque'?2.9:1.9);if(sh.fim<mn){sh.fim=mn;t=mn}}else auto=null}
   pl.push(sh);ult=nar?ult:x.n}
  t+=.0}
 const ultPlano=pl[pl.length-1];if(ultPlano&&ultPlano.tipo!='titulo'){ultPlano.fim+=.7;t+=.7}
 if(P.encerramento&&!(o.completo&&i<P.partes.length-1)){i<P.partes.length-1?cart('fim','Continua…',`Na parte ${i+2}`,3):cart('fim','Fim',P.titulo,3.6)}
 return{planos:pl,dur:t}}
/* ===== Vozes com IA no navegador (Piper) ===== */
const CDN='https://cdn.jsdelivr.net/npm/',HF='https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/';
const VOZES={cadu:'Cadu (jovem)',jeff:'Jeff (clara)',faber:'Faber (grave)'};
const TTS={sess:{},cfg:{}};
const script=u=>new Promise((r,j)=>{const s=document.createElement('script');s.src=u;s.onload=r;s.onerror=()=>j(new Error('Não consegui baixar o motor de voz'));document.head.append(s)});
async function baixar(k,u,av,rot){const g=await ler('arq:'+k);if(g)return g;const r=await fetch(u);if(!r.ok)throw new Error('Falha ao baixar '+rot);const T=+r.headers.get('content-length')||0,rd=r.body.getReader(),ps=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ps.push(value);n+=value.length;av(`Baixando ${rot}: ${(n/1048576).toFixed(0)}${T>n?' de '+(T/1048576).toFixed(0):''} MB`)}const b=await new Blob(ps).arrayBuffer();await guardar('arq:'+k,b);return b}
async function prepVoz(v,av){if(!TTS.base){av('Preparando motor de voz…');if(!window.ort)await script(CDN+'onnxruntime-web@1.18.0/dist/ort.wasm.min.js');if(!window.createPiperPhonemize)await script(CDN+'@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.js');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=CDN+'onnxruntime-web@1.18.0/dist/';TTS.wasm=await baixar('fon.wasm',CDN+'@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.wasm',av,'pronúncia');TTS.data=await baixar('fon.data',CDN+'@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.data',av,'dicionário');TTS.base=true}
 if(!TTS.sess[v]){const n=`pt_BR-${v}-medium.onnx`,u=HF+v+'/medium/'+n;TTS.cfg[v]=JSON.parse(new TextDecoder().decode(await baixar(n+'.json',u+'.json',av,'ajustes da voz')));const m=await baixar(n,u,av,'voz '+v);av('Carregando a voz…');TTS.sess[v]=await ort.InferenceSession.create(m,{executionProviders:['wasm']})}}
async function fonemas(t,v){let saida='';const f=await new Promise(async(r,j)=>{try{const m=await createPiperPhonemize({wasmBinary:TTS.wasm,getPreloadedPackage:()=>TTS.data,noInitialRun:true,print:l=>{saida+=l;try{r(JSON.parse(l).phonemes)}catch(e){}},printErr:()=>{},locateFile:u=>u});m.callMain(['-l','pt-br','--input',JSON.stringify([{text:t}]),'--espeak_data','/espeak-ng-data']);setTimeout(()=>j(new Error('Não consegui ler: '+t)),4000)}catch(e){j(e)}});
 const C=TTS.cfg[v],M=C.phoneme_id_map,cl=new Set((C.vowel_clusters||[]).map(x=>x.join('')));const s=f.flatMap(x=>[...x]),id=[1,0];for(let i=0;i<s.length;i++){let x=s[i];if(cl.has(x+s[i+1])&&M[x+s[i+1]])x+=s[++i];if(M[x])id.push(...M[x],0)}id.push(2);return id}
let AC=null;const ac=()=>AC||(AC=new(window.AudioContext||window.webkitAudioContext)());
function preparar(x,sr,taxa=1){let a=0,b=x.length-1;while(a<b&&Math.abs(x[a])<.012)a++;while(b>a&&Math.abs(x[b])<.012)b--;a=Math.max(0,a-sr*.02|0);b=Math.min(x.length,b+sr*.08|0);const y=x.slice(a,b);let s=0,n=0,p=0;for(const v of y){if(Math.abs(v)>.02){s+=v*v;n++}p=Math.max(p,Math.abs(v))}const g=Math.min(.95/(p||1),.16/(Math.sqrt(s/(n||1))||1));for(let i=0;i<y.length;i++)y[i]*=g;const R=Math.round(sr*taxa),buf=ac().createBuffer(1,Math.max(1,y.length),Math.max(8000,Math.min(96000,R)));buf.copyToChannel(y,0);const q=buf.sampleRate/24,env=[];for(let i=0;i<y.length;i+=q){let e=0,m=0;for(let j=i|0;j<Math.min(y.length,i+q);j++){e+=y[j]*y[j];m++}env.push(Math.min(1,Math.sqrt(e/(m||1))/.22))}return{buf,env:env.map((v,i)=>.5*v+.25*(env[i-1]||0)+.25*(env[i+1]||0))}}
async function falar(n,t,av){const k=chaveV(n,t),p=pers(n),taxa=Math.pow(2,p.tom/12);let x=await ler('voz:'+k);if(!x){await prepVoz(p.voz,av);const id=await fonemas(t,p.voz),i=TTS.cfg[p.voz].inference;const r=await TTS.sess[p.voz].run({input:new ort.Tensor('int64',BigInt64Array.from(id,BigInt),[1,id.length]),input_lengths:new ort.Tensor('int64',BigInt64Array.from([BigInt(id.length)]),[1]),scales:new ort.Tensor('float32',Float32Array.from([i.noise_scale,i.length_scale*p.ritmo*taxa,i.noise_w]),[3])});x=new Float32Array(r.output.data);await guardar('voz:'+k,x)}VOZ.set(k,preparar(x,22050,taxa))}
async function carregarGravacoes(){for(const k in P.gravacoes)if(!VOZ.has('g|'+k))try{await usarGravacao(k,P.gravacoes[k])}catch(e){}}
async function usarGravacao(k,blob){const b=await ac().decodeAudioData(await blob.arrayBuffer());VOZ.set('g|'+k,preparar(b.getChannelData(0).slice(),b.sampleRate))}
async function vozesEmCache(){for(const p of P.partes)for(const f of falasDe(p)){const k=chaveV(f.n,f.t);if(!VOZ.has(k)){const x=await ler('voz:'+k);if(x)VOZ.set(k,preparar(x,22050,Math.pow(2,pers(f.n).tom/12)))}}}
const faltam=is=>is.flatMap(i=>falasDe(P.partes[i])).filter(f=>!audioDe(f.n,f.t)&&pers(f.n).voz!='nenhuma');
let gerando=false,cancelaVoz=false;
async function gerarVozes(is,av){const l=faltam(is);let i=0;for(const f of l){if(cancelaVoz)throw new Error('cancelado');i++;av(`Criando voz ${i} de ${l.length}`,i/l.length);await new Promise(r=>setTimeout(r,20));if(!audioDe(f.n,f.t))await falar(f.n,f.t,m=>av(m,(i-1)/l.length))}}
/* ===== Trilha e efeitos ===== */
const MUS={epico:['Épica',100,[[50,1],[46,0],[53,0],[48,0]],'serra','bate','tema'],aventura:['Aventura',124,[[48,0],[55,0],[57,1],[53,0]],'corda','bate','tema'],suspense:['Suspense',72,[[45,1],[45,1],[41,0],[40,1]],'escuro','pulso',''],alegre:['Alegre',116,[[48,0],[53,0],[55,0],[48,0]],'corda','leve','tema'],animado:['Animada',128,[[45,1],[41,0],[48,0],[43,0]],'corda','danca',''],eletronico:['Eletrônica',110,[[42,1],[38,0],[45,0],[40,0]],'serra','danca',''],calmo:['Calma',74,[[48,0],[45,1],[53,0],[55,0]],'macio','',''],triste:['Triste',62,[[45,1],[41,0],[48,0],[40,1]],'macio','','lento']};
const hz=n=>440*Math.pow(2,(n-69)/12);let RUI=null;
function ruidoBuf(x){if(RUI&&RUI.sampleRate==x.sampleRate)return RUI;const b=x.createBuffer(1,x.sampleRate*3,x.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return RUI=b}
function nota(x,out,f,t,d,v,tipo='triangle',at=.02,corte=0,det=0){const o=x.createOscillator(),g=x.createGain();o.type=tipo;o.frequency.value=f;o.detune.value=det;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(at,d*.5));g.gain.setValueAtTime(v,Math.max(t+at,t+d*.7));g.gain.linearRampToValueAtTime(0,t+d);if(corte){const l=x.createBiquadFilter();l.type='lowpass';l.frequency.value=corte;o.connect(l);l.connect(g)}else o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)}
function golpe(x,out,t,d,v,lo,hi){const s=x.createBufferSource(),a=x.createBiquadFilter(),b=x.createBiquadFilter(),g=x.createGain();s.buffer=ruidoBuf(x);s.loop=true;a.type='highpass';a.frequency.value=lo;b.type='lowpass';b.frequency.value=hi;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(a);a.connect(b);b.connect(g);g.connect(out);s.start(t,Math.random()*2);s.stop(t+d+.02)}
function tambor(x,out,t,v,f=110,d=.35){const o=x.createOscillator(),g=x.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(38,t+d*.6);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
function sopro(x,out,t,d,v,f1=300,f2=2500){const s=x.createBufferSource(),b=x.createBiquadFilter(),g=x.createGain();s.buffer=ruidoBuf(x);s.loop=true;b.type='bandpass';b.Q.value=1.2;b.frequency.setValueAtTime(f1,t);b.frequency.linearRampToValueAtTime(f2,t+d/2);b.frequency.linearRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d/2);g.gain.linearRampToValueAtTime(0,t+d);s.connect(b);b.connect(g);g.connect(out);s.start(t);s.stop(t+d)}
function compor(x,out,dur,k){const[,bpm,ac,timbre,bat,tm]=MUS[k],B=60/bpm,comp=B*4,n=Math.ceil(dur/comp),C=timbre=='serra'?1500:timbre=='escuro'?600:timbre=='macio'?900:1300;
 for(let i=0;i<n;i++){const[r,m]=ac[i%ac.length],t=i*comp,ch=[r+12,r+12+(m?3:4),r+19];for(const q of ch)for(const e of[-7,7])nota(x,out,hz(q),t,comp*1.02,.028,timbre=='serra'||timbre=='escuro'?'sawtooth':'triangle',.25,C,e);nota(x,out,hz(r-12),t,comp,.13,'triangle',.03);
  if(timbre!='macio'&&timbre!='escuro')for(let j=0;j<8;j++)nota(x,out,hz([0,7,12,7,m?15:16,7,12,7][j]+r+12),t+j*B/2,B*.42,.045,timbre=='serra'?'sawtooth':'triangle',.008,2400);if(timbre=='macio')for(let j=0;j<4;j++)nota(x,out,hz(ch[[0,1,2,1][j]]+0),t+j*B,B*1.6,.05,'sine',.01);
  if(bat=='bate')for(const[j,v]of[[0,.5],[1.5,.3],[2,.42],[3,.3],[3.5,.36]])tambor(x,out,t+j*B,v*.7,95,.4);if(bat=='pulso'){tambor(x,out,t,.4,70,.5);tambor(x,out,t+B*.4,.28,65,.5)}if(bat=='leve')for(let j=0;j<4;j++){if(j%2)golpe(x,out,t+j*B,.09,.1,2500,9000);else tambor(x,out,t+j*B,.26,120,.2)}if(bat=='danca')for(let j=0;j<4;j++){tambor(x,out,t+j*B,.5,130,.24);golpe(x,out,t+(j+.5)*B,.05,.07,6000,14000);if(j%2)golpe(x,out,t+j*B,.13,.13,1200,8000)}
  if(tm&&(i%4<2||tm=='lento')){const e=m?[0,3,7,5]:[0,4,7,5];[[0,1.5],[1.5,.5],[2,1],[3,1]].forEach(([a,d],j)=>nota(x,out,hz(r+24+e[j]),t+a*B,d*B*.95,.055,tm=='lento'?'sine':'triangle',.03,3000))}}}
function efeito(x,out,k,t,d){if(k=='treino')for(let a=.3;a<d-.3;a+=1.43){sopro(x,out,t+a,.45,.35,200,900);golpe(x,out,t+a+.6,.08,.3,300,2500)}
 if(k=='salto'){sopro(x,out,t,.5,.9,400,3500);nota(x,out,hz(76),t+.25,1.2,.12,'sine',.01);nota(x,out,hz(83),t+.37,1.2,.1,'sine',.01)}
 if(k=='porta'){for(let i=0;i<7;i++){tambor(x,out,t+i*.24,.25,100,.08)}for(let i=0;i<9;i++)nota(x,out,190+i*22+(i%2)*30,t+2+i*.12,.13,.05,'sawtooth',.01,1400);for(let i=0;i<4;i++)nota(x,out,hz(72+[0,4,7,12][i]),t+2.7+i*.1,1.2,.06,'sine',.02)}
 if(k=='monstro'){nota(x,out,hz(34),t,1.1,.2,'sawtooth',.9,500);tambor(x,out,t+1.1,1.1,90,1.4);golpe(x,out,t+1.1,2.4,.6,60,1400);for(let i=0;i<10;i++)nota(x,out,50+Math.random()*30,t+1.2+i*.26,.3,.16,'sawtooth',.03,900)}
 if(k=='susto'){for(const f of[62,63,69,75])nota(x,out,hz(f+12),t,1.3,.09,'sawtooth',.005,4500);tambor(x,out,t,1,120,.8)}
 if(k=='triste')golpe(x,out,t,d,.12,900,5000);if(k=='caminha')for(let a=0;a<d;a+=.52)tambor(x,out,t+a,.28,95,.1);if(k=='explosao')for(const[a,v]of[[.45,1],[.9,.55]]){tambor(x,out,t+a,v,90,1.6);golpe(x,out,t+a,2.2,v*.8,30,1100)}
 if(k=='raio')for(let a=0;a<d-.3;a+=1/1.7){golpe(x,out,t+a,.25,.35,900,9000);golpe(x,out,t+a+.05,1.4,.7,30,350)}
 if(k=='corrida')for(let a=0;a<d;a+=.17){tambor(x,out,t+a,.28,85,.1);golpe(x,out,t+a,.05,.12,200,1800)}
 if(k=='luta'){sopro(x,out,t,.8,.5);for(let a=.95;a<d*.62;a+=.314){golpe(x,out,t+a,.13,.5,200,4000);tambor(x,out,t+a,.4,120,.15)}const b=t+d*.62;for(const[f,v]of[[95,.1],[142,.07],[191,.06]])nota(x,out,f,b,d*.36,v,'sawtooth',.05,2600);sopro(x,out,b,d*.36,.5,900,4000)}
 if(k=='voo')sopro(x,out,t,d,.9,250,1300);if(k=='magia')for(let i=0;i<14;i++)nota(x,out,hz(72+[0,4,7,11,12,16,19][i%7]+(i>6?12:0)),t+i*d/16,.9,.05,'sine',.01);
 if(k=='festa'){for(let i=0;i<5;i++)nota(x,out,hz(60+[0,4,7,12,16][i]),t+i*.12,1.2,.09,'triangle',.02);for(let i=0;i<60;i++)golpe(x,out,t+.3+Math.random()*(d-.5),.05,.09,900,5000)}}
/* música: um ciclo calculado uma vez e repetido; efeitos: um trecho por ação. Assim o tempo de preparo não cresce com o roteiro. */
const TRECHOS={};const trecho=(k,d,f)=>TRECHOS[k]||(TRECHOS[k]=(async()=>{const x=new OfflineAudioContext(1,Math.ceil(d*44100),44100);f(x);return x.startRendering()})().catch(e=>{delete TRECHOS[k];throw e}));
async function cicloMusica(k){const n=MUS[k][2].length,comp=240/MUS[k][1],d=comp*(n%4?n*4:n),b=await trecho('m:'+k,d*2,x=>compor(x,x.destination,d*2-.01,k));return{b,ini:d,fim:d*2}}
function efeitoIlus(x,out,k){if(k=='surge'){sopro(x,out,0,.35,.35,500,3000);nota(x,out,hz(79),.12,.25,.08,'sine',.005);return}if(k=='entrada'){nota(x,out,hz(40),0,2.4,.14,'sawtooth',.6,420);sopro(x,out,.4,1.8,.25,200,700);return}
 const a=k.slice(7),b=a=='cobra'?1.05:1.2;if(a=='cobra'){golpe(x,out,.25,.8,.28,4500,12000);sopro(x,out,.8,.3,.9,600,3500)}else if(a=='abelha'||a=='mosquito')nota(x,out,a=='abelha'?190:520,0,1.25,.09,'sawtooth',.1,2400);else if(a=='fogo')golpe(x,out,.2,2.6,.4,300,2600);else if(a=='choque')for(let i=0;i<9;i++)golpe(x,out,1.1+i*.1,.08,.5,1500,9000);else if(a=='cachorro')for(const i of[0,.3])nota(x,out,170,.2+i,.2,.25,'sawtooth',.01,1300);else for(let i=0;i<7;i++)golpe(x,out,.1+i*.14,.03,.2,2500,9000);
 tambor(x,out,b,1,130,.5);golpe(x,out,b,.14,.6,500,6000);nota(x,out,hz(38),b+.15,1.8,.14,'sawtooth',.05,500)}
async function mixar(tl){const sr=44100,x=new OfflineAudioContext(P.musica=='propria'?2:1,Math.ceil((tl.dur+.05)*sr),sr),som=x.createDynamicsCompressor();som.threshold.value=-10;som.ratio.value=6;som.connect(x.destination);const fala=x.createGain();fala.gain.value=1.25;fala.connect(som);
 const mg=x.createGain(),V=P.volMusica;mg.gain.value=0;mg.connect(som);const fx=x.createGain();fx.gain.value=.55;fx.connect(som);
 if(P.musica!='nenhuma'){mg.gain.setValueAtTime(0,0);mg.gain.linearRampToValueAtTime(V,.4);let at=0;for(const s of tl.planos)if(s.audio){const a=Math.max(at,s.ini-.12),b=s.ini+s.fala;if(a>at+.35){mg.gain.setValueAtTime(V*(at?.34:1),at||.41);if(at)mg.gain.linearRampToValueAtTime(V,Math.min(a-.02,at+.3));mg.gain.setValueAtTime(V,a)}mg.gain.linearRampToValueAtTime(V*.34,a+.1);at=b}if(at){mg.gain.setValueAtTime(V*.34,Math.max(at,.5));mg.gain.linearRampToValueAtTime(V,at+.4)}const f=Math.max(at+.41,tl.dur-1.2);if(f<tl.dur){mg.gain.setValueAtTime(V,f);mg.gain.linearRampToValueAtTime(0,tl.dur)}
  if(P.musica=='propria'&&P.musicaPropria){const b=await ac().decodeAudioData(await P.musicaPropria.arrayBuffer()),s=x.createBufferSource(),g=x.createGain();g.gain.value=.5;s.buffer=b;s.loop=true;s.connect(g);g.connect(mg);s.start(0)}else if(P.musica!='propria'){const m=await cicloMusica(P.musica=='auto'?ESTILOS[P.estilo][2]:P.musica),s=x.createBufferSource();s.buffer=m.b;s.loop=true;s.loopStart=m.ini;s.loopEnd=m.fim;s.connect(mg);s.start(0,m.ini)}}
 const poe=async(k,d,ini,f)=>{const s=x.createBufferSource();s.buffer=await trecho(k,d,f);s.connect(fx);s.start(ini)};
 for(const s of tl.planos){if(s.ilus)for(const[ini,q]of[[s.ini,s.ilus],...(s.trocas||[])])if(Math.abs(q.ini-ini)<.01&&['ataque','icones','entrada','local','desenho'].includes(q.k)){const ks=q.k=='ataque'?'ataque-'+q.ag:q.k=='local'?'entrada':'surge';await poe('i:'+ks,4,ini,y=>efeitoIlus(y,y.destination,ks))}if(s.acao&&s.acao!='geral'&&s.acao!='pausa'){const d=Math.round((s.fim-s.ini)*10)/10;await poe(`e:${s.acao}:${d}`,d+3,s.ini,y=>efeito(y,y.destination,s.acao,0,d))}if(s.tipo=='titulo')await poe('titulo',2,s.ini,y=>{tambor(y,y.destination,.1,.8,80,1.4);sopro(y,y.destination,0,1.6,.4)})
  if(s.audio){const n=x.createBufferSource();n.buffer=s.audio.buf;const e=s.p.efeito;let u=n;if(e=='robo'){const g=x.createGain(),o=x.createOscillator(),og=x.createGain();g.gain.value=.55;og.gain.value=.55;o.type='square';o.frequency.value=48;o.connect(og);og.connect(g.gain);o.start(s.ini);o.stop(s.ini+s.fala);n.connect(g);u=g}if(e=='radio'){const h=x.createBiquadFilter(),l=x.createBiquadFilter();h.type='highpass';h.frequency.value=500;l.type='lowpass';l.frequency.value=2800;n.connect(h);h.connect(l);u=l}u.connect(fala);if(e=='metal'||e=='eco'){const d=x.createDelay(1),g=x.createGain();d.delayTime.value=e=='metal'?.017:.16;g.gain.value=e=='metal'?.45:.25;u.connect(d);d.connect(g);g.connect(fala)}n.start(s.ini)}}
 return x.startRendering()}
/* ===== Player ===== */
const palco=$('#palco'),ctx=palco.getContext('2d');let SEQ={itens:[],dur:0,completo:false},POS=0,TOC=null;
function tamanho(q=720){const[w,h]=FORMATOS[P.formato],k=q/Math.min(w,h),a=Math.round(w*k/2)*2,b=Math.round(h*k/2)*2;if(palco.width!=a||palco.height!=b){palco.width=a;palco.height=b}palco.style.aspectRatio=w+'/'+h;$('#moldura').style.setProperty('--ar',w/h)}
const VID={};async function videoDe(p){if(VID[p.id])return VID[p.id];const v=document.createElement('video');v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(p.video);await new Promise((r,j)=>{v.onloadeddata=r;v.onerror=()=>j(new Error('Este navegador não abre esse vídeo'))});const s=ac().createMediaElementSource(v),g=ac().createGain();s.connect(g);return VID[p.id]={v,g}}
function sequencia(is,completo){let t=0;const itens=is.map(i=>{const p=P.partes[i],x={i,p,ini:t};if(p.tipo=='video')x.tl={planos:[],dur:p.durVideo||0};else x.tl=montar(i,{completo});t+=x.tl.dur;return x}).filter(x=>x.tl.dur>0);return{itens,dur:t,completo}}
function desenhar(t){const it=SEQ.itens.find(x=>t<x.ini+x.tl.dur)||SEQ.itens[SEQ.itens.length-1];if(!it){quadro(ctx,{planos:[]},0,P,IMGS);return}if(it.p.tipo=='video'){const v=VID[it.p.id]?.v;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='#000';ctx.fillRect(0,0,palco.width,palco.height);if(v&&v.videoWidth){const f=Math.min(palco.width/v.videoWidth,palco.height/v.videoHeight),w=v.videoWidth*f,h=v.videoHeight*f;ctx.drawImage(v,(palco.width-w)/2,(palco.height-h)/2,w,h)}return}quadro(ctx,it.tl,Math.min(t-it.ini,it.tl.dur-.001),P,IMGS)}
const acorda=async A=>{if(A.state=='running')return;await Promise.race([A.resume(),new Promise(k=>setTimeout(k,4000))]);if(A.state!='running')throw new Error('o som está bloqueado neste navegador. Abra o arquivo no Chrome ou no Edge e clique de novo')};
async function tocar(t0=0,saida=null,fim=null){parar();const A=ac(),eu=TOC={fontes:[],vid:null,prep:true};botaoPlay();try{await acorda(A)}catch(e){if(TOC==eu)parar();throw e}if(TOC!=eu)return;try{for(const it of SEQ.itens){if(it.p.tipo=='video')await videoDe(it.p);else if(!it.mix)it.mix=await mixar(it.tl);if(TOC!=eu)return}}catch(e){if(TOC==eu)parar();throw e}eu.prep=false;
 const dest=saida||A.destination,z=A.currentTime+.12-t0;eu.z=z;for(const it of SEQ.itens){if(!it.mix||it.ini+it.tl.dur<=t0)continue;const s=A.createBufferSource();s.buffer=it.mix;s.connect(dest);s.start(Math.max(A.currentTime,z+it.ini),Math.max(0,t0-it.ini));eu.fontes.push(s)}
 const laco=()=>{if(TOC!=eu)return;const t=Math.max(t0,A.currentTime-z);const it=SEQ.itens.find(x=>t>=x.ini&&t<x.ini+x.tl.dur);const alvo=it&&it.p.tipo=='video'?VID[it.p.id]:null;if(alvo!=eu.vid){eu.vid?.v.pause();eu.vid=alvo;if(alvo){alvo.g.disconnect();alvo.g.connect(dest);alvo.v.currentTime=Math.max(0,t-it.ini);alvo.v.play().catch(()=>{})}}POS=t;desenhar(Math.min(t,SEQ.dur-.001));marcador();if(t>=SEQ.dur){parar();POS=0;marcador();fim&&fim();return}eu.raf=requestAnimationFrame(laco)};laco();botaoPlay()}
function parar(){if(TOC){cancelAnimationFrame(TOC.raf);for(const s of TOC.fontes)try{s.stop()}catch(e){}TOC.vid?.v.pause()}TOC=null;botaoPlay()}
const tempo=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const botaoPlay=()=>{$('#play').textContent=TOC?TOC.prep?'Preparando o som…':'Pausar':'Assistir'};
function marcador(){const f=SEQ.dur?POS/SEQ.dur:0;$('#agulha').style.left=f*100+'%';$('#relogio').textContent=`${tempo(POS)} / ${tempo(SEQ.dur)}`}
const VERTUDO=()=>$('#verTudo').checked&&P.partes.length>1;
let refT,avisoD='';function atualizar(ja){clearTimeout(refT);const antes=[...DESE.values()].map(q=>q.src).join();prepDesenhos().then(r=>{if([...DESE.values()].map(q=>q.src).join()!=antes)TOC||desenhar(POS);const s=r.join(', ');if(s&&s!=avisoD)avisar('Não consegui abrir o desenho: '+s);avisoD=s});const f=()=>{parar();EST=P.estilo;SEQ=sequencia(VERTUDO()?P.partes.map((_,i)=>i):[ATUAL],VERTUDO());POS=Math.min(POS,Math.max(0,SEQ.dur-.01));tamanho();if(!POS&&SEQ.dur){const p=SEQ.itens[0];POS=0;desenhar(p.p.tipo=='video'?0:Math.min(P.abertura?1.9:.8,SEQ.dur-.01))}else desenhar(POS);faixa();marcador();avisoVoz()};ja?f():refT=setTimeout(f,350)}
function faixa(){const c0=['#e2553d','#2f7f86','#c98a1b','#5b62b5','#4f8a4c','#a34a7a'];let h='',k=-1;for(const it of SEQ.itens){if(it.p.tipo=='video'){h+=`<button class="pl v" style="flex:${it.tl.dur}" data-t="${it.ini}" title="Vídeo pronto">▶</button>`;continue}for(const s of it.tl.planos){if(s.novaCena)k++;const n=s.tipo=='titulo'?'Abertura':s.tipo=='fim'?'Encerramento':s.texto?`${s.n}: ${s.texto}`:s.tipo=='ilus'?'Ilustração':s.acao=='geral'?'Cenário':'Ação';h+=`<button class="pl ${s.texto?'':'a'}" style="flex:${s.fim-s.ini};background:${s.cena?c0[k%6]:'#59606e'}" data-t="${(it.ini+s.ini+.01).toFixed(2)}" title="${esc(n)}" aria-label="${esc(n)}"></button>`}}$('#planos').innerHTML=h}
function avisoVoz(){const n=faltam(VERTUDO()?P.partes.map((_,i)=>i):[ATUAL]).length;$('#avisoVoz').hidden=!n||gerando;$('#nVoz').textContent=n==1?'1 fala ainda está sem voz.':`${n} falas ainda estão sem voz.`}
/* ===== Interface ===== */
function abas(){$('#partes').innerHTML=P.partes.map((p,i)=>`<button role="tab" aria-selected="${i==ATUAL}" data-i="${i}"><b>Parte ${i+1}</b><span>${esc(p.nome||(p.tipo=='video'?'Vídeo pronto':'Sem nome'))}</span></button>`).join('')+'<button id="nova" class="mais">+ Nova parte</button>'}
function abrirParte(i){ATUAL=Math.max(0,Math.min(P.partes.length-1,i));POS=0;const p=P.partes[ATUAL];abas();$('#nomeParte').value=p.nome;$('#editor').hidden=p.tipo=='video';$('#parteVideo').hidden=p.tipo!='video';if(p.tipo=='video')$('#infoVideo').textContent=`Vídeo de ${tempo(p.durVideo||0)}. Ele entra na sequência exatamente como está.`;$('#roteiro').value=p.texto||'';separador();const v=p.tipo=='video';(v&&p.video?videoDe(p).then(({v})=>{v.onseeked=()=>{if(!TOC)desenhar(POS)}}).catch(e=>avisar(e.message)):Promise.resolve()).then(()=>atualizar(true));if($('#tab-vozes').getAttribute('aria-selected')=='true')listaVozes()}
function separador(){const n=($('#roteiro').value.match(/^\s*parte\s+\d+/gim)||[]).length;$('#separar').hidden=n<1||P.partes[ATUAL].tipo=='video';$('#separar').textContent=n==1?'Mover “Parte” para uma aba própria':`Separar em ${n} partes`}
let avT;function avisar(m){const a=$('#aviso');a.textContent=m;a.classList.add('on');clearTimeout(avT);avT=setTimeout(()=>a.classList.remove('on'),4500)}
function miniaturas(){const fo=$('#formatos');fo.innerHTML=Object.entries(FORMATOS).map(([k,[w,h,n,d]])=>`<button data-f="${k}" aria-pressed="${P.formato==k}"><i style="aspect-ratio:${w}/${h};${w>=h?'width:44px':'height:44px'}"></i><b>${n}</b><small>${k} · ${d}</small></button>`).join('');
 $('#estilos').innerHTML=Object.entries(ESTILOS).map(([k,[n,d]])=>`<button data-e="${k}" aria-pressed="${P.estilo==k}"><canvas width="320" height="180" aria-hidden="true"></canvas><b>${n}</b><small>${d}</small></button>`).join('');
 const q={...pers2('HEROI')};for(const b of $$('#estilos button')){const sh={tipo:'fala',ini:0,fim:4,fala:3,texto:'Agora começa!',p:q,elenco:[q],lado:1,emo:1,cena:lerCenario(b.dataset.e=='jornal'?'estúdio':b.dataset.e=='infantil'?'floresta':'cidade de noite'),boca:()=>.6};quadro(b.querySelector('canvas').getContext('2d'),{planos:[sh],dur:4},1.2,{formato:'16:9',estilo:b.dataset.e,titulo:P.titulo,legendas:true},{})}EST=P.estilo}
const pers2=n=>({...PRESET('heroi'),nome:n});
const sel=(k,v,o)=>`<select data-k="${k}">${o.map(([a,b])=>`<option value="${a}" ${a==v?'selected':''}>${b}</option>`).join('')}</select>`;
function elencoUI(){const l=nomes().filter(n=>!NARR.test(n)),na=nomes().filter(n=>NARR.test(n));const box=$('#elenco');if(!l.length&&!na.length){box.innerHTML='<p class="vazio">Os personagens aparecem aqui quando você escrever falas no roteiro, como “ANA: Olá!”.</p>';return}
 const cp=(k,v,r)=>`<label class="c">${r}<input type="color" data-k="${k}" value="${v||'#a3202a'}"></label>`,ck=(k,v,r)=>`<label class="k"><input type="checkbox" data-k="${k}" ${v?'checked':''}>${r}</label>`;
 box.innerHTML=[...l,...na].map(n=>{const p=pers(n),nar=NARR.test(n),h=p.tipo=='humano';return`<article data-n="${esc(n)}">${nar?'':'<canvas width="240" height="240" aria-hidden="true"></canvas>'}<div class="campos"><h3>${esc(nomeBonito(n))}</h3>${nar?'<p class="nota">Só a voz aparece no vídeo.</p>':`<div class="lin"><label>Modelo<select data-pronto><option value="">Escolher modelo pronto…</option>${Object.entries(PRONTOS).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label><label>Tipo${sel('tipo',p.tipo,[['humano','Pessoa'],['animal','Animal'],['mascara','Máscara'],['capacete','Capacete'],['robo','Robô']])}</label>${p.tipo=='animal'?`<label>Bicho${sel('especie',p.especie,Object.entries(ESPECIES))}</label>`:''}${h?`<label>Cabelo${sel('cabelo',p.cabelo,[['curto','Curto'],['longo','Longo'],['tranca','Trança'],['coque','Coque'],['cacheado','Cacheado'],['careca','Careca']])}</label>`:''}${p.tipo=='animal'?'':`<label>Símbolo${sel('simbolo',p.simbolo,[['nenhum','Nenhum'],['estrela','Estrela'],['raio','Raio'],['coracao','Coração'],['gravata','Terno e gravata']])}</label>`}</div><div class="lin">${h||p.tipo=='capacete'?cp('pele',p.pele,'Pele'):''}${h||p.tipo=='animal'?cp('corCabelo',p.corCabelo,h?'Cabelo':'Pelo'):''}${cp('olhos',p.olhos,'Olhos')}${p.tipo=='animal'?'':cp('roupa',p.roupa,'Roupa')+cp('roupa2',p.roupa2,'Calça')}${p.capa&&p.tipo!='animal'?cp('capa',p.capa,'Capa'):''}</div><div class="lin">${h?ck('barba',p.barba,'Barba')+ck('oculos',p.oculos,'Óculos')+ck('batom',p.batom,'Maquiagem'):''}${p.tipo=='animal'?'':ck('temCapa',p.capa,'Capa')}${ck('crianca',p.crianca,p.tipo=='animal'?'Filhote':'Criança')}${p.tipo=='humano'||p.tipo=='animal'?ck('curativo',p.curativo,'Curativo'):''}</div>`}<div class="lin"><label>Voz${sel('voz',p.voz,[...Object.entries(VOZES),['nenhuma','Sem voz']])}</label><label>Efeito${sel('efeito',p.efeito,[['normal','Nenhum'],['eco','Eco'],['metal','Metálica'],['robo','Robô'],['radio','Rádio']])}</label><label>Tom<input type="range" data-k="tom" min="-6" max="8" step=".5" value="${p.tom}"></label><label>Velocidade<input type="range" data-k="ritmo" min=".7" max="1.5" step=".05" value="${p.ritmo}" style="direction:rtl"></label></div></div></article>`}).join('');$$('#elenco article').forEach(retrato);EST=P.estilo}
function retrato(a){const k=a.querySelector('canvas');if(!k)return;const x=k.getContext('2d'),e=EST;c=x;W=720;H=720;EST='shorts';x.setTransform(k.width/720,0,0,k.height/720,0,0);x.fillStyle='#d5dae2';x.fillRect(0,0,720,720);const TK=['boneco','traco','contorno'].includes(P.estilo);if(TK){EST=P.estilo;MODO='';ret(0,0,720,720,EST=='traco'?'#000000':EST=='boneco'?'#33496e':'#8fb4d0');const q=pers(a.dataset.n);q.tipo=='animal'?rosto(q,1,.2,{x:360,y:360,s:1.6}):boneco(q,360,1110,q.crianca?6.2:4.6,1,{});}else rosto(pers(a.dataset.n),1,.2,{luz:'#fff0d8',x:360,y:335,s:1.5});EST=e}
function listaVozes(){const p=P.partes[ATUAL],l=falasDe(p);$('#falas').innerHTML=l.length?l.map((f,i)=>{const g=VOZ.has('g|'+chaveF(f.n,f.t)),v=audioDe(f.n,f.t);return`<li data-i="${i}"><div><b>${esc(nomeBonito(f.n))}</b><p>${esc(f.t)}</p></div><span class="st ${v?'ok':''}">${g?'Sua gravação':v?'Voz pronta':'Sem voz'}</span><div class="bt"><button data-a="ouvir" ${v?'':'disabled'}>Ouvir</button><button data-a="gravar">Gravar</button><label class="btn">Enviar áudio<input type="file" accept="audio/*" hidden></label>${g?'<button data-a="tirar">Remover gravação</button>':''}</div></li>`}).join(''):'<li class="vazio">Esta parte ainda não tem falas.</li>'}
function imagensUI(){$('#imgs').innerHTML=Object.keys(P.imagens).map(n=>`<li><code>CENA: ${esc(n)}</code><button data-x="${esc(n)}">Remover</button></li>`).join('')}
async function carregarImgs(){for(const k in IMGS)delete IMGS[k];for(const k in P.imagens)try{IMGS[k]=await createImageBitmap(P.imagens[k])}catch(e){}}
function sincronizar(){$('#titulo').value=P.titulo;for(const k of['abertura','encerramento','legendas','autoIlus'])$('#'+k).checked=P[k]!==false;$('#musica').innerHTML=[['auto','Automática, combina com o estilo'],...Object.entries(MUS).map(([k,v])=>[k,v[0]]),...(P.musicaPropria?[['propria','Minha música']]:[]),['nenhuma','Sem música']].map(([a,b])=>`<option value="${a}" ${a==P.musica?'selected':''}>${b}</option>`).join('');$('#vol').value=P.volMusica;miniaturas();elencoUI();imagensUI();abrirParte(ATUAL)}
async function carregar(p){parar();P={...vazio(),...p};ATUAL=0;for(const k in VID){VID[k].v.pause();delete VID[k]}VOZ.clear();await carregarImgs();sincronizar();salvar();try{await carregarGravacoes();await vozesEmCache()}catch(e){}atualizar(true)}
/* eventos */
$('#partes').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.id=='nova'?$('#dNova').showModal():abrirParte(+b.dataset.i)};
function novaParte(cont){const u=P.partes[P.partes.length-1],m=(u.texto||'').match(/^.*(?:cena|cen[áa]rio|local)\s*\d*\s*:.*$/gim);P.partes.push({id:uid(),nome:'',tipo:'roteiro',texto:cont&&m?m[m.length-1].trim()+'\n':''});$('#dNova').close();abrirParte(P.partes.length-1);salvar();$('#roteiro').focus()}
$('#nContinuar').onclick=()=>novaParte(true);$('#nZero').onclick=()=>novaParte(false);
$('#nVideo').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('#dNova').close();const p={id:uid(),nome:f.name.replace(/\.\w+$/,'').slice(0,40),tipo:'video',texto:'',video:f};try{const{v}=await videoDe(p);if(!isFinite(v.duration)){v.currentTime=1e7;await new Promise(r=>{v.ondurationchange=()=>isFinite(v.duration)&&r();setTimeout(r,3000)});v.currentTime=0}p.durVideo=isFinite(v.duration)?v.duration:10;P.partes.push(p);abrirParte(P.partes.length-1);salvar()}catch(x){avisar(x.message)}};
$('#acoesParte').onclick=e=>{const a=e.target.dataset.a,i=ATUAL,p=P.partes[i];if(!a)return;if(a=='esq'&&i>0){P.partes.splice(i-1,0,P.partes.splice(i,1)[0]);abrirParte(i-1)}if(a=='dir'&&i<P.partes.length-1){P.partes.splice(i+1,0,P.partes.splice(i,1)[0]);abrirParte(i+1)}if(a=='dup'){P.partes.splice(i+1,0,{...p,id:uid()});abrirParte(i+1)}if(a=='del'){if(!confirm(`Excluir a parte ${i+1}?`))return;P.partes.splice(i,1);if(!P.partes.length)P.partes=vazio().partes;abrirParte(Math.min(i,P.partes.length-1))}salvar()};
$('#nomeParte').oninput=e=>{P.partes[ATUAL].nome=e.target.value;abas();atualizar();salvar()};
let elT;$('#roteiro').oninput=e=>{P.partes[ATUAL].texto=e.target.value;separador();atualizar();salvar();clearTimeout(elT);elT=setTimeout(async()=>{elencoUI();listaVozes();await vozesEmCache();atualizar()},900)};
$('#separar').onclick=()=>{const t=$('#roteiro').value,ps=t.split(/^(?=\s*parte\s+\d+)/gim).filter(x=>x.trim()).map(x=>{const m=x.match(/^\s*parte\s+\d+\s*[:\-–.]?\s*(.*)$/im);return{id:uid(),nome:/^\s*parte\s+\d+/i.test(x)&&m?m[1].trim():P.partes[ATUAL].nome,tipo:'roteiro',texto:x.replace(/^\s*parte\s+\d+.*\n?/i,'').trim()}});P.partes.splice(ATUAL,1,...ps);abrirParte(ATUAL);salvar();avisar(`${ps.length} partes criadas`)};
$('#inserir').onclick=e=>{const v=e.target.dataset.v;if(!v)return;const r=$('#roteiro'),a=r.selectionStart,ant=r.value.slice(0,a),t=(ant&&!ant.endsWith('\n')?'\n':'')+v+'\n';r.setRangeText(t,a,r.selectionEnd,'end');r.focus();r.oninput({target:r})};
$('#menuCena').onchange=e=>{if(!e.target.value)return;$('#inserir').onclick({target:{dataset:{v:'\nCENA: '+e.target.value}}});e.target.value=''};
$('#arqTexto').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f){$('#roteiro').value=await f.text();$('#roteiro').oninput({target:$('#roteiro')})}};
$('#titulo').oninput=e=>{P.titulo=e.target.value;atualizar();salvar()};
$('#formatos').onclick=e=>{const b=e.target.closest('button');if(!b)return;P.formato=b.dataset.f;$$('#formatos button').forEach(x=>x.setAttribute('aria-pressed',x==b));atualizar(true);salvar()};
$('#estilos').onclick=e=>{const b=e.target.closest('button');if(!b)return;P.estilo=b.dataset.e;$$('#estilos button').forEach(x=>x.setAttribute('aria-pressed',x==b));atualizar(true);salvar()};
for(const k of['abertura','encerramento','legendas','autoIlus'])$('#'+k).onchange=e=>{P[k]=e.target.checked;atualizar(true);salvar()};
$('#musica').onchange=e=>{P.musica=e.target.value;atualizar(true);salvar()};$('#vol').onchange=e=>{P.volMusica=+e.target.value;atualizar(true);salvar()};
$('#arqMusica').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f){P.musicaPropria=f;P.musica='propria';sincronizar();salvar()}};
$('#arqImg').onchange=async e=>{for(const f of e.target.files){const n=f.name.replace(/\.\w+$/,'').replace(/[_\-]+/g,' ').toLowerCase().slice(0,30);P.imagens[n]=f}e.target.value='';await carregarImgs();imagensUI();atualizar(true);salvar()};
$('#imgs').onclick=async e=>{const n=e.target.dataset.x;if(n){delete P.imagens[n];await carregarImgs();imagensUI();atualizar(true);salvar()}};
$('#elenco').addEventListener('input',e=>{const a=e.target.closest('article');if(!a)return;const p=pers(a.dataset.n),k=e.target.dataset.k;let redes=false;if('pronto'in e.target.dataset){if(!e.target.value)return;Object.assign(p,PRESET(e.target.value));redes=true}else if(k=='temCapa'){p.capa=e.target.checked?'#a3202a':'';redes=true}else if(k){p[k]=e.target.type=='checkbox'?e.target.checked:e.target.type=='range'?+e.target.value:e.target.value;redes=k=='tipo'}redes?elencoUI():retrato(a);clearTimeout(elT);elT=setTimeout(async()=>{await vozesEmCache();atualizar()},300);salvar()});
$('#abas').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#abas button').forEach(x=>{const o=x==b;x.setAttribute('aria-selected',o);$('#'+x.getAttribute('aria-controls')).hidden=!o});if(b.id=='tab-vozes')listaVozes();if(b.id=='tab-elenco')elencoUI()};
$('#play').onclick=()=>TOC?.prep?0:TOC?parar():tocar(POS).catch(e=>avisar('Não consegui tocar: '+e.message));
const irPara=t=>{const tv=!!TOC;parar();POS=Math.max(0,Math.min(SEQ.dur-.02,t));const it=SEQ.itens.find(x=>POS<x.ini+x.tl.dur);if(it&&it.p.tipo=='video')videoDe(it.p).then(({v})=>{v.currentTime=POS-it.ini});desenhar(POS);marcador();if(tv)tocar(POS)};
$('#planos').onclick=e=>{const b=e.target.closest('button');if(b)irPara(+b.dataset.t)};
$('#inicio').onclick=()=>irPara(0);$('#verTudo').onchange=()=>{POS=0;atualizar(true)};
let REC=null;
$('#falas').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const f=falasDe(P.partes[ATUAL])[+b.closest('li').dataset.i],k=chaveF(f.n,f.t);if(b.dataset.a=='ouvir'){const A=ac();await A.resume();const s=A.createBufferSource();s.buffer=audioDe(f.n,f.t).buf;s.connect(A.destination);s.start()}
 if(b.dataset.a=='tirar'){delete P.gravacoes[k];VOZ.delete('g|'+k);listaVozes();atualizar();salvar()}
 if(b.dataset.a=='gravar'){if(REC){REC.stop();return}try{const m=await navigator.mediaDevices.getUserMedia({audio:true});const r=new MediaRecorder(m),ps=[];REC=r;r.ondataavailable=x=>ps.push(x.data);r.onstop=async()=>{REC=null;m.getTracks().forEach(t=>t.stop());const bl=new Blob(ps,{type:r.mimeType});try{await usarGravacao(k,bl);P.gravacoes[k]=bl;salvar()}catch(x){avisar('A gravação saiu vazia. Tente de novo.')}listaVozes();atualizar()};r.start();b.textContent='Parar gravação';b.classList.add('rec')}catch(x){avisar('Libere o microfone no navegador para gravar.')}}};
$('#falas').addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;const l=falasDe(P.partes[ATUAL])[+e.target.closest('li').dataset.i],k=chaveF(l.n,l.t);try{await usarGravacao(k,f);P.gravacoes[k]=f;salvar();listaVozes();atualizar()}catch(x){avisar('Não consegui abrir esse áudio.')}});
async function rodarVozes(is){if(gerando)return;gerando=true;cancelaVoz=false;$('#avisoVoz').hidden=true;$('#progVoz').hidden=false;try{await gerarVozes(is,(m,f)=>{$('#txtVoz').textContent=m;$('#barVoz').value=f||0});avisar('Vozes prontas')}catch(e){if(e.message!='cancelado'){console.error(e);avisar('As vozes não foram criadas: verifique a internet ou grave a sua.')}}gerando=false;$('#progVoz').hidden=true;listaVozes();atualizar(true)}
$$('[data-gerar]').forEach(b=>b.onclick=()=>rodarVozes(VERTUDO()?P.partes.map((_,i)=>i):[ATUAL]));$('#cancVoz').onclick=()=>{cancelaVoz=true;$('#txtVoz').textContent='Parando…'};
/* projeto */
const b64=b=>new Promise(r=>{const f=new FileReader;f.onload=()=>r(f.result);f.readAsDataURL(b)}),deB64=async u=>(await fetch(u)).blob();
function baixarArq(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
const arqNome=s=>(s||'video').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w]+/g,'-').replace(/^-|-$/g,'').toLowerCase()||'video';
$('#baixarProj').onclick=async()=>{const o={...P,versao:1,imagens:{},gravacoes:{}};for(const k of['imagens','gravacoes'])for(const n in P[k])o[k][n]=await b64(P[k][n]);o.musicaPropria=P.musicaPropria?await b64(P.musicaPropria):null;const v=P.partes.some(p=>p.tipo=='video');o.partes=P.partes.filter(p=>p.tipo!='video');if(!o.partes.length)o.partes=vazio().partes;baixarArq(new Blob([JSON.stringify(o)],{type:'application/json'}),arqNome(P.titulo)+'.projeto.json');$('#dProj').close();if(v)avisar('Projeto baixado. Vídeos prontos não vão no arquivo.')};
$('#abrirProj').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const o=JSON.parse(await f.text());if(!Array.isArray(o.partes)||!o.partes.length||!FORMATOS[o.formato]||!ESTILOS[o.estilo])throw 0;for(const k of['imagens','gravacoes'])for(const n in o[k]||{})o[k][n]=await deB64(o[k][n]);if(o.musicaPropria)o.musicaPropria=await deB64(o.musicaPropria);o.pers=o.pers||{};const hexa=/^#[0-9a-f]{6}$/i;for(const n in o.pers){const q={...PESSOA,...o.pers[n]};if(!ESPECIES[q.especie])q.especie='cachorro';for(const k of['pele','corCabelo','olhos','roupa','roupa2'])if(!hexa.test(q[k]))q[k]=PESSOA[k];if(q.capa&&!hexa.test(q.capa))q.capa='';q.tom=+q.tom||0;q.ritmo=+q.ritmo||1;if(!VOZES[q.voz]&&q.voz!='nenhuma')q.voz='cadu';o.pers[n]=q}$('#dProj').close();await carregar(o)}catch(x){avisar('Esse arquivo não é um projeto válido.')}};
$('#novoProj').onclick=()=>{if(confirm('Começar um projeto novo? O atual será substituído. Baixe-o antes se quiser guardar.')){$('#dProj').close();carregar(vazio())}};$('#listaMod').innerHTML=Object.entries(MODELOS).map(([k,v])=>`<button data-m="${k}"><b>${v[0]}</b><small>${v[1]}</small></button>`).join('');$('#listaMod').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(P.partes.some(p=>(p.texto||'').trim()||p.video)&&!confirm('Abrir este modelo? O projeto atual será substituído.'))return;$('#dMod').close();carregar(doModelo(b.dataset.m))};$('#modelos').onclick=()=>$('#dMod').showModal();
const SITS=['picada de cobra na perna','picada de aranha','picada de escorpião','ferroada de abelha','picada de mosquito','queimadura de água-viva','mordida de cachorro','queimadura de fogo na mão','choque elétrico na mão','veneno entra na pele','veneno se espalha pelo corpo','inchaço no local da picada','veneno no sangue: não coagula','veneno bloqueia os nervos','soro','vacina contra vírus','corpo: fígado e estômago','sintomas: febre, tontura e náusea'];
const pedidoIA=()=>`Escreva um roteiro de vídeo em português do Brasil sobre: ${$('#tema').value.trim()||'[seu tema]'}.
Use informações corretas, frases curtas e linguagem simples. Responda só com o roteiro, neste formato, uma instrução por linha:
PARTE 1: nome da parte (use mais partes se o tema pedir)
CENA: lugar e hora (lugares: ${Object.values(CENARIOS).map(v=>v[0].toLowerCase()).join(', ')})
NOME: fala do personagem (animais podem falar: ${Object.values(ESPECIES).join(', ').toLowerCase()})
NARRADOR: narração
MOSTRA: ilustração, que fica na tela durante as falas seguintes (opções: ${ILUS.map(v=>v[1].toLowerCase()).join(', ')}, ${SITS.join(', ')})
MOSTRA: causa > efeito > resultado (sequência com setas)
DESENHO nome: <svg viewBox="0 0 400 400">...</svg>
MOSTRA: nome (mostra o desenho com esse nome)
MOSTRA: lista: item | item | item
MOSTRA: texto: frase curta em destaque
MOSTRA: nada (volta para os personagens)
NOME (triste, bravo, feliz, medo, cansado ou pensando): fala com emoção
(ação entre parênteses: faz flexão, prancha, agachamento, polia, barra, caminha, abre a porta, senta triste, leva susto, vira monstro, 30 dias depois, corre, luta, explosão, raios, voa, magia, todos comemoram, pausa 2s)

O vídeo precisa MOSTRAR cada etapa do que é contado, na ordem em que acontece. Sempre que as ilustrações prontas não mostrarem a situação, crie um DESENHO:
- Um DESENHO para cada etapa importante. Escreva cada um antes do MOSTRA que o usa, com um nome curto e só dele.
- Estilo cartoon: formas grandes, cores vivas, contorno #14121c de 4 a 6 de espessura e pontas arredondadas. Sem fundo, sem texto dentro do desenho e sem imagens de fora.
- Separe em camadas <g>, direto dentro do <svg>, na ordem de trás para a frente. Cada camada pode ter:
  data-anim="gira", "balança", "pulsa", "treme", "vaivem" (lado a lado), "bombeia" (sobe e desce sem parar), "flutua", "sobe", "desce", "anda", "entra", "pisca" ou "surge"
  data-tempo="1.5" (segundo em que aparece)
  data-rotulo="Pistão" (etiqueta com linha até a camada)
- Use a animação para mostrar o funcionamento: o que se move, por onde passa e o que muda.`;
$('#copiarIA').onclick=async()=>{const t=pedidoIA(),x=$('#textoIA');x.hidden=false;x.value=t;try{await navigator.clipboard.writeText(t);avisar('Pedido copiado. Cole no Claude ou em outra IA.')}catch(e){x.focus();x.select();avisar('Selecione e copie o texto.')}};$('#menuIlus').innerHTML='<option value="">Ilustração…</option>'+ILUS.map(v=>`<option>${v[1].toLowerCase()}</option>`).join('')+SITS.map(v=>`<option>${v}</option>`).join('')+'<option value="causa > efeito > resultado">sequência com setas</option><option value="lista: primeiro | segundo | terceiro">lista de itens</option><option value="texto: Escreva aqui">texto em destaque</option><option value="nada">voltar aos personagens</option>';
$('#menuAcao').innerHTML='<option value="">Ação…</option>'+[['Treino',['faz flexão','faz prancha','faz agachamento','faz abdominal','polia','barra fixa','rosca com halter']],['Drama',['abre a porta','senta triste','leva um susto','vira monstro','caminha','30 dias depois','pausa 2s']],['Ação',['corre','luta','voa','explosão','raios','magia','todos comemoram']]].map(([g,l])=>`<optgroup label="${g}">${l.map(x=>`<option>${x}</option>`).join('')}</optgroup>`).join('');$('#menuAcao').onchange=e=>{if(!e.target.value)return;$('#inserir').onclick({target:{dataset:{v:'('+e.target.value+')'}}});e.target.value=''};
$('#menuIlus').onchange=e=>{if(!e.target.value)return;$('#inserir').onclick({target:{dataset:{v:'MOSTRA: '+e.target.value}}});e.target.value=''};
$('#projeto').onclick=()=>$('#dProj').showModal();$$('dialog [data-fechar]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
/* ===== Exportar ===== */
const TIPOS=['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
const tipoVideo=()=>window.MediaRecorder&&palco.captureStream?TIPOS.find(t=>MediaRecorder.isTypeSupported(t)):null;
let EXP=null;
$('#exportar').onclick=()=>{const v=P.partes.length>1;$('#eTudo').hidden=$('#eCada').hidden=!v;(v?$('#eTudo input'):$('#eUma input')).checked=true;$('#eUma span').textContent=`Só a parte ${ATUAL+1}`;$('#eForm').hidden=false;$('#eAnda').hidden=true;$('#eFim').hidden=true;$('#eErro').hidden=true;estimar();$('#dExp').showModal()};
function estimar(){const m=$('input[name=que]:checked').value,all=P.partes.map((_,i)=>i),d=m=='uma'?sequencia([ATUAL]).dur:m=='tudo'?sequencia(all,true).dur:all.reduce((a,i)=>a+sequencia([i]).dur,0);$('#eTempo').textContent=`Duração: ${tempo(d)}. A gravação leva esse mesmo tempo.`}
$('#eForm').onchange=estimar;
async function gravarSeq(seq,q,av){SEQ=seq;tamanho(q);faixa();av(0,'Preparando o som');const A=ac();await prepDesenhos();await acorda(A);const saida=A.createMediaStreamDestination(),tipo=tipoVideo();for(const it of seq.itens){if(EXP.cancela)throw new Error('cancelado');if(it.p.tipo=='video')await videoDe(it.p);else it.mix=it.mix||await mixar(it.tl)}desenhar(0);const st=palco.captureStream(30);saida.stream.getAudioTracks().forEach(t=>st.addTrack(t));const px=palco.width*palco.height,r=new MediaRecorder(st,{mimeType:tipo,videoBitsPerSecond:px>1.5e6?12e6:7e6,audioBitsPerSecond:192e3}),ps=[];r.ondataavailable=e=>e.data.size&&ps.push(e.data);const fim=new Promise((ok,no)=>{r.onstop=ok;r.onerror=e=>no(e.error||new Error('gravação'))});
 const vis=()=>{if(document.hidden){A.suspend();r.state=='recording'&&r.pause();TOC?.vid?.v.pause();EXP.pausa=true}else if(EXP?.pausa){EXP.pausa=false;A.resume();r.state=='paused'&&r.resume();TOC?.vid?.v.play()}};document.addEventListener('visibilitychange',vis);r.start(1000);const iv=setInterval(()=>av(POS/seq.dur,`, faltam ${tempo(Math.max(0,seq.dur-POS))}`),200);try{await new Promise((ok,no)=>{EXP.parar=()=>{parar();ok()};tocar(0,saida,ok).catch(no)});await new Promise(k=>setTimeout(k,250))}finally{clearInterval(iv);document.removeEventListener('visibilitychange',vis);if(r.state!='inactive')r.stop();await fim;st.getTracks().forEach(t=>t.stop())}
 if(EXP.cancela)throw new Error('cancelado');return new Blob(ps,{type:tipo.split(';')[0]})}
$('#eIr').onclick=async()=>{const m=$('input[name=que]:checked').value,q=+$('input[name=qual]:checked').value,all=P.partes.map((_,i)=>i),semVoz=$('#eSemVoz').checked;if(!tipoVideo()){$('#eErro').hidden=false;$('#eErro').textContent='Este navegador não grava vídeo. Abra no Chrome ou no Edge.';return}
 const guardaAtual=ATUAL;EXP={};parar();$('#eForm').hidden=true;$('#eAnda').hidden=false;$('#eErro').hidden=true;$('#eCancelar').disabled=false;const av=(t,f)=>{$('#eTxt').textContent=t;$('#eBar').value=f||0};let trava=null;try{trava=await navigator.wakeLock?.request('screen')}catch(e){}
 try{if(gerando)throw new Error('Espere as vozes terminarem.');const is=m=='uma'?[ATUAL]:all;if(!semVoz&&faltam(is).length){cancelaVoz=false;await gerarVozes(is,av)}const jobs=m=='uma'?[[[ATUAL],false,P.partes.length>1?`-parte-${ATUAL+1}`:'']]:m=='tudo'?[[all,true,'-completo']]:all.map(i=>[[i],false,`-parte-${i+1}`]);const prontos=[];let n=0;for(const[is2,comp,suf]of jobs){const s=sequencia(is2,comp);if(!s.dur){n++;continue}const rot=jobs.length>1?`Gravando parte ${n+1} de ${jobs.length}`:'Gravando o vídeo';const b=await gravarSeq(s,q,(f,x='')=>av(x[0]=='P'?x+'…':`${rot}: ${Math.round(f*100)}%${x}`,(n+f)/jobs.length));prontos.push([b,arqNome(P.titulo)+suf+(b.type.includes('mp4')?'.mp4':'.webm')]);n++}
  if(!prontos.length)throw new Error('Escreva o roteiro antes de exportar.');$('#eAnda').hidden=true;$('#eFim').hidden=false;const L=$('#eLinks');L.innerHTML='';for(const[b,nm]of prontos){const u=URL.createObjectURL(b),li=document.createElement('li');li.innerHTML=`<video controls playsinline></video><a class="btn forte" download></a>`;li.querySelector('video').src=u;const a=li.querySelector('a');a.href=u;a.download=nm;a.textContent=`Baixar ${nm} (${(b.size/1048576).toFixed(1)} MB)`;L.append(li)}window.__exp=prontos}
 catch(e){$('#eAnda').hidden=true;$('#eForm').hidden=false;if(e.message!='cancelado'){console.error(e);$('#eErro').hidden=false;$('#eErro').textContent=/^(Escreva|Espere)/.test(e.message)?e.message:'Não deu certo: '+e.message+'. Se for a voz, marque “Exportar sem criar vozes”.'}}
 finally{trava?.release?.();EXP=null;ATUAL=guardaAtual;parar();POS=0;listaVozes();atualizar(true)}};
$('#eCancelar').onclick=()=>{if(EXP){EXP.cancela=true;cancelaVoz=true;$('#eCancelar').disabled=true;EXP.parar?.()}};
$('#dExp').addEventListener('cancel',e=>{if(EXP)e.preventDefault()});$('#eOutro').onclick=()=>$('#exportar').onclick();
window.onbeforeunload=()=>EXP?true:undefined;
document.addEventListener('keydown',e=>{if(e.code=='Space'&&!e.target.closest('input,textarea,select,button,dialog,a,video')){e.preventDefault();$('#play').click()}});
(async()=>{$('#menuCena').innerHTML='<option value="">Cenário…</option>'+Object.values(CENARIOS).map(v=>`<option>${v[0].toLowerCase()}</option>`).join('');try{await Promise.all([document.fonts.load('40px "Bebas Neue"'),document.fonts.load('900 40px "Estudio Pop"')])}catch(e){}const g=await ler('projeto');await carregar(g||doModelo('ferida'))})();
