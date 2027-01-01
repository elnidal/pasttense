/* 7. sınıf 1. dönem 2. yazılı provası. Gerçek yazılının soruları burada yer almaz.
   qa: [soru, örnek cevap, [hepsi bulunması gereken anahtar kalıplar]] (küçük harf, kesme işaretsiz) */
(function(){
const CHECKS=['Kim olduğunu yazdım','Doğum yeri ve tarihini yazdım','Hayatındaki olayları yazdım','Neden ünlü olduğunu yazdım','Geçmiş zamanı doğru kullandım (was, did, -ed)'];
const PROMPTS=['Who is he / she?','When and where was he / she born?','What did he / she do in his / her life?','Why is he / she famous?','When did he / she die? / What does he / she do now?'];
const AN={
 CARNIVORE:['lion','tiger','wolf','shark','cheetah','leopard','jaguar','polar bear','crocodile','alligator','eagle','fox','hyena','snake','seal','orca','killer whale','lynx','owl','hawk','falcon','penguin','dolphin','cat','panther','bear'],
 HERBIVORE:['elephant','giraffe','zebra','panda','rabbit','deer','cow','horse','sheep','goat','koala','kangaroo','camel','hippo','hippopotamus','rhino','rhinoceros','gorilla','buffalo','gazelle','antelope','donkey','tortoise'],
 REPTILE:['snake','crocodile','alligator','lizard','turtle','tortoise','chameleon','iguana','gecko','cobra','komodo dragon','python'],
 INSECT:['bee','ant','butterfly','fly','mosquito','ladybird','ladybug','beetle','grasshopper','dragonfly','wasp','cricket','moth','cockroach'],
 BIRD:['eagle','parrot','owl','penguin','pigeon','duck','chicken','ostrich','flamingo','seagull','stork','crow','swan','falcon','hawk','sparrow','pelican','canary','peacock','goose','geese','turkey','hen','rooster','cock'],
 MAMMAL:['lion','tiger','elephant','giraffe','zebra','panda','bear','wolf','dolphin','whale','monkey','gorilla','horse','cow','cat','dog','rabbit','koala','kangaroo','bat','fox','deer','camel','leopard','cheetah','sheep','goat','hippo','rhino','seal','mouse','mice']};
const set=(name,a,b)=>({name,n:2,ok:AN[name],model:[a,b]});
window.YAZILI={
key:'y7_2',label:'7. Sınıf · 2. Yazılı Provası',pdf:'pdf/7-sinif-yazili-provasi-',
sheetTitle:'7. Sınıf İngilizce · 1. Dönem 2. Yazılı Provası',
notes:{
A:'<b>Date of birth</b> = doğum tarihi · <b>Place of birth</b> = doğum yeri · <b>Invention</b> = icat<br><b>Date of death</b> = ölüm tarihi · <b>Place of death</b> = ölüm yeri<br>Metinde <b>was born</b> (doğdu), <b>invented</b> (icat etti), <b>died</b> (öldü) kelimelerini bul. Tabloya kısa bilgi yazman yeterli.',
B:'<b>What kind of animal is it?</b> → It is a <b>mammal / bird / reptile</b>.<br><b>Where does it live?</b> → It <b>lives in</b> …<br><b>How long does it live?</b> → It lives for <b>about … years</b>. (life span = yaşam süresi)<br><b>What does it eat?</b> → It <b>eats</b> … (diet = beslenme)<br>⚠️ <b>it</b> ile fiil -s alır: live<b>s</b>, eat<b>s</b>.',
C:'Kısa sıfat: <b>-er</b> (small → small<b>er</b>)<br>Son harf ikiye katlanır: hot → ho<b>tt</b>er · -y → -ier: happy → happ<b>ier</b><br>Uzun sıfat: <b>more</b> + sıfat (<b>more</b> interesting)<br>Cümlede sonra <b>than</b> gelir.',
D:'<b>When was … born?</b> → On 3rd June 1980. (Metinde gün ve ay varsa onları da yaz.)<br><b>Where was … born?</b> → In Bursa.<br><b>When did … graduate?</b> → In … (graduate = mezun olmak)<br><b>What was his / her job?</b> → He / She was a …<br><b>Is he / she working now?</b> → No, he / she isn\'t. He / She is <b>retired</b> (emekli).',
E:'<b>favourite sport</b> = en sevdiği spor · <b>equipment</b> = malzeme · <b>do training</b> = antrenman yapmak<br><b>How often …?</b> sıklık sorar: every day, once a week, twice a week, three times a week.<br>Spor malzemeleri: racket (raket), ball (top), goggles (gözlük), helmet (kask), swimsuit (mayo), trainers (spor ayakkabı).',
F:'Bu kalıbı doldur:<br>… <b>was</b> a famous Turkish … . He / She <b>was born in</b> (şehir) <b>in</b> (yıl).<br>He / She <b>studied / worked / wrote / won</b> … . He / She <b>is famous for</b> … .<br>He / She <b>died in</b> (şehir) <b>in</b> (yıl).<br>Yaşıyorsa: He / She <b>lives</b> in … now. · Hazırlık için <a href="biyografi.html">Biographies dersine git →</a>',
G:'<b>carnivore</b> = etçil · <b>herbivore</b> = otçul · <b>mammal</b> = memeli · <b>reptile</b> = sürüngen · <b>insect</b> = böcek · <b>bird</b> = kuş<br>Böcekleri unutma: bee (arı), ant (karınca), butterfly (kelebek), fly (sinek).<br><a href="hayvanat-bahcesi.html">Hayvanat Bahçesi dersine git →</a>'
},
exams:[
[
{id:'A',type:'qa',pts:3,title:'Read the text and fill in the chart.',tr:'Metni oku. Tablodaki boşlukları metne göre doldur.',textTitle:'Alexander Graham Bell',
 text:'Alexander Graham Bell was a scientist and an inventor. He was born in 1847 in Edinburgh. In 1870, he moved to Canada with his family. Then he worked as a teacher in Boston. He taught deaf students there. In 1876, he invented the telephone. One year later, he started a telephone company. He died in Canada in 1922.',
 items:[['Name: …','Alexander Graham Bell',['\\bbell\\b']],['Date of birth: …','1847',['1847']],['Place of birth: …','Edinburgh',['edinburg']],['Invention: …','The telephone',['phone']],['Date of death: …','1922',['1922']],['Place of death: …','Canada',['canada']]]},
{id:'B',type:'qa',pts:5,title:'Read the information card and answer the questions.',tr:'Bilgi kartını oku. Soruları karta göre cevapla.',
 card:[['Name','Koala 🐨'],['Kind','Mammal'],['Habitat','Eucalyptus forests'],['Life span','About 15 years'],['Diet','Eucalyptus leaves']],
 items:[['What kind of animal is it?','It is a mammal.',['mammal']],['Where does it live?','It lives in eucalyptus forests.',['forest']],['How long does it live?','It lives for about 15 years.',['\\b15\\b|fifteen']],['What does it eat?','It eats eucalyptus leaves.',['lea(f|ves)|eucal']]]},
{id:'C',type:'qa',pts:1,title:'Complete the sentences with the comparative form.',tr:'Parantez içindeki sıfatı karşılaştırma hâline getir (-er / more).',
 items:[['A cheetah is ……………… (fast) than a horse.','faster',['^(?!.*more faster).*\\bfaster\\b']],['An elephant is ……………… (heavy) than a lion.','heavier',['^(?!.*more heavier).*\\bheavier\\b']],['A butterfly is ……………… (colourful) than an ant.','more colourful',['\\bmore colou?rful\\b']]]},
{id:'D',type:'qa',pts:4,page:true,title:'Read the text and answer the questions.',tr:'Metni oku, soruları cevapla.',textTitle:'My Grandmother',
 text:'This is my grandmother, Ayşe. She was born on 5th May 1950 in İzmir. She grew up in İzmir. She graduated from university in 1972. She was a teacher for many years. She is retired now, and she spends her free time with her cats.',
 items:[['When was Ayşe born?','On 5th May 1950.',['1950']],['Where was she born?','In İzmir.',['izmir']],['When did she graduate from university?','In 1972.',['1972']],['What was her job?','She was a teacher.',['teacher']],['Is she working now?','No, she isn\'t. She is retired.',['^no\\b|retired|isnt|is not']]]},
{id:'E',type:'qa',pts:3,title:'Read the text and answer the questions.',tr:'Mert\'in en sevdiği sporu anlatan metni oku, soruları cevapla.',
 text:'Mert likes a lot of sports, but his favourite sport is tennis. He needs some equipment for this sport, such as a racket and some balls. He does training three times a week at the sports centre.',
 items:[['What is Mert\'s favourite sport?','Tennis.',['tennis']],['What equipment does he need for it?','A racket and (some) balls.',['racket|racquet','ball']],['How often does he do training?','Three times a week.',['(three|3) times']]]},
{id:'F',type:'write',pts:4,title:'Write a short biography of a famous person.',tr:'Tanıdığın ünlü bir kişinin kısa biyografisini yaz. Kutudaki soruları kullanabilirsin.',prompts:PROMPTS,checks:CHECKS,
 model:'Barış Manço was a famous Turkish singer. He was born in İstanbul in 1943. He studied art in Belgium. He wrote a lot of songs and made a TV programme for children. He is famous for his songs and his long hair. He died in İstanbul in 1999.'},
{id:'G',type:'sets',pts:1,title:'Write two animals for each category.',tr:'Her gruba iki hayvan adı yaz.',
 sets:[set('CARNIVORE','wolf','shark'),set('HERBIVORE','zebra','rabbit'),set('REPTILE','lizard','turtle'),set('INSECT','butterfly','fly'),set('BIRD','owl','penguin')]}
],
[
{id:'A',type:'qa',pts:3,title:'Read the text and fill in the chart.',tr:'Metni oku. Tablodaki boşlukları metne göre doldur.',textTitle:'Thomas Edison',
 text:'Thomas Edison was an inventor and a businessman. He was born in 1847 in Ohio. When he was a child, he sold newspapers on trains. In 1877, he invented the phonograph. It was a machine for recording and playing sounds. In 1879, he made a light bulb for homes. He worked very hard and slept very little. He died in New Jersey in 1931.',
 items:[['Name: …','Thomas Edison',['edison']],['Date of birth: …','1847',['1847']],['Place of birth: …','Ohio',['ohio']],['Invention: …','The phonograph / a light bulb',['phonograph|bulb']],['Date of death: …','1931',['1931']],['Place of death: …','New Jersey',['jersey']]]},
{id:'B',type:'qa',pts:5,title:'Read the information card and answer the questions.',tr:'Bilgi kartını oku. Soruları karta göre cevapla.',
 card:[['Name','Emperor penguin 🐧'],['Kind','Bird'],['Habitat','Antarctica'],['Life span','About 20 years'],['Diet','Fish']],
 items:[['What kind of animal is it?','It is a bird.',['bird']],['Where does it live?','It lives in Antarctica.',['antar(c)?tica']],['How long does it live?','It lives for about 20 years.',['\\b20\\b|twenty']],['What does it eat?','It eats fish.',['fish']]]},
{id:'C',type:'qa',pts:1,title:'Complete the sentences with the comparative form.',tr:'Parantez içindeki sıfatı karşılaştırma hâline getir (-er / more).',
 items:[['A whale is ……………… (large) than a dolphin.','larger',['^(?!.*more larger).*\\blarger\\b']],['A turtle is ……………… (slow) than a rabbit.','slower',['^(?!.*more slower).*\\bslower\\b']],['A tiger is ……………… (powerful) than a fox.','more powerful',['\\bmore powerful\\b']]]},
{id:'D',type:'qa',pts:4,page:true,title:'Read the text and answer the questions.',tr:'Metni oku, soruları cevapla.',textTitle:'My Uncle Henry',
 text:'This is my uncle, Henry. He was born on 23rd March 1952 in London. He grew up in Oxford. He graduated from university in 1976. He was a doctor for many years. He is retired now, and he goes fishing in his free time.',
 items:[['When was Henry born?','On 23rd March 1952.',['1952']],['Where was he born?','In London.',['london']],['When did he graduate from university?','In 1976.',['1976']],['What was his job?','He was a doctor.',['doctor']],['Is he working now?','No, he isn\'t. He is retired.',['^no\\b|retired|isnt|is not']]]},
{id:'E',type:'qa',pts:3,title:'Read the text and answer the questions.',tr:'Lucy\'nin en sevdiği sporu anlatan metni oku, soruları cevapla.',
 text:'Lucy enjoys many sports, but her favourite sport is swimming. She needs some equipment for it, such as a swimsuit and goggles. She does training twice a week in the school pool.',
 items:[['What is Lucy\'s favourite sport?','Swimming.',['swim(m)?ing']],['What equipment does she need for it?','A swimsuit and goggles.',['swimsuit|swimming suit','goggle']],['How often does she do training?','Twice a week.',['twice|two times|2 times']]]},
{id:'F',type:'write',pts:4,title:'Write a short biography of a famous person.',tr:'Tanıdığın ünlü bir kişinin kısa biyografisini yaz. Kutudaki soruları kullanabilirsin.',prompts:PROMPTS,checks:CHECKS,
 model:'Halide Edip Adıvar was a famous Turkish writer. She was born in İstanbul in 1884. She worked as a teacher and wrote many books. She helped the Turkish army in the War of Independence. She is famous for her novel “Ateşten Gömlek”. She died in İstanbul in 1964.'},
{id:'G',type:'sets',pts:1,title:'Write two animals for each category.',tr:'Her gruba iki hayvan adı yaz.',
 sets:[set('MAMMAL','dolphin','horse'),set('REPTILE','crocodile','lizard'),set('INSECT','bee','mosquito'),set('BIRD','duck','flamingo'),set('CARNIVORE','leopard','fox')]}
]]};
})();
