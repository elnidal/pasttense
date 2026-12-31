/* 7. sınıf Unit 6: Celebrations. Yalnız içerik; ekranı ders-ing.js çizer.
   Testlerde ilk şık doğru cevaptır, ekranda karıştırılır. */
window.UNITE={
key:'u6_celebrations',label:'7. Sınıf · Celebrations',
titles:{konu:'Celebrations: Konu Anlatımı',ipucu:'What Is It? Parti İpuçları',oylama:'Sınıfımız Nasıl Kutlar?'},
win:'Partinin yıldızı sensin! 🎉🏆',

vocab:[
['Kutlamalar',[
 ['celebration','kutlama'],['celebrate','kutlamak'],['birthday party','doğum günü partisi'],['surprise party','sürpriz parti'],['costume party','kostümlü parti'],['graduation party','mezuniyet partisi'],['farewell party','veda partisi'],['housewarming party','yeni ev partisi'],['wedding','düğün'],['anniversary','yıl dönümü'],['religious festival','dini bayram'],['national holiday','milli bayram'],["New Year's Eve",'yılbaşı gecesi']]],
['Parti Hazırlığı',[
 ['organise a party','parti düzenlemek'],['throw a party','parti vermek'],['make a guest list','davetli listesi yapmak'],['invite','davet etmek'],['prepare','hazırlamak'],['decorate the room','odayı süslemek'],['order a cake','pasta sipariş etmek'],['buy a present','hediye almak'],['wrap the present','hediyeyi paketlemek'],['blow up balloons','balon şişirmek'],['attend','katılmak'],['arrive','varmak'],['blow out the candles','mumları üflemek']]],
['Parti Eşyaları ve İkramlar',[
 ['invitation card','davetiye'],['balloon','balon'],['candle','mum'],['costume','kostüm'],['decoration','süs'],['present','hediye'],['gift','hediye'],['guest','misafir'],['host','ev sahibi'],['beverage','içecek'],['fruit juice','meyve suyu'],['lemonade','limonata'],['cookie','kurabiye'],['birthday cake','doğum günü pastası']]],
['Miktar Bildirme',[
 ['a slice of cake','bir dilim pasta'],['a glass of lemonade','bir bardak limonata'],['a bottle of water','bir şişe su'],['a can of coke','bir kutu kola'],['a packet of crisps','bir paket cips'],['a cup of tea','bir fincan çay'],['a bowl of salad','bir kâse salata'],['a box of chocolates','bir kutu çikolata']]],
['Teklif, Öneri, Cevap',[
 ['Would you like some cake?','Biraz pasta ister misin?'],['Would you like to come?','Gelmek ister misin?'],['Shall we order a cake?','Pasta sipariş edelim mi?'],["Let's have a party!",'Haydi parti yapalım!'],['Yes, please.','Evet, lütfen.'],["I'd love to.",'Çok isterim.'],['That sounds great!','Kulağa harika geliyor!'],["No, thanks. I'm full.",'Hayır, teşekkürler. Tokum.'],["I'm sorry, but I can't.",'Üzgünüm ama gelemem.'],['Happy birthday!','Doğum günün kutlu olsun!'],['Congratulations!','Tebrikler!']]]
],

grammar:`
<h3>1) Teklif et ve davet et: Would you like …?</h3>
<div class="formula">Would you like + some + İsim? &nbsp;·&nbsp; Would you like + to + Fiil?</div>
<div class="rules">
 <div class="rule"><b>İkram ederken</b>Would you like <mark>some</mark> lemonade?<br>Teklifte any değil, <strong>some</strong> kullanılır.</div>
 <div class="rule b"><b>Davet ederken: to + fiil</b>Would you like <mark>to come</mark> to my party?</div>
</div>
<table><thead><tr><th>Teklif</th><th>Kabul ✅</th><th>Ret ❌</th></tr></thead><tbody>
<tr><td>Would you like <b>some cookies</b>?</td><td>Yes, please. / I'd love some.</td><td>No, thanks. I'm full.</td></tr>
<tr><td>Would you like <b>to come</b> to my party?</td><td>I'd love to. / That sounds great!</td><td>I'm sorry, but I can't. I must study.</td></tr>
</tbody></table>
<h3>2) Öneride bulun</h3>
<div class="rules">
 <div class="rule"><b>Shall we + Fiil?</b><mark>Shall we</mark> order a birthday cake?</div>
 <div class="rule b"><b>Let's + Fiil</b><mark>Let's</mark> decorate the room.</div>
 <div class="rule p"><b>Why don't we + Fiil?</b><mark>Why don't we</mark> make some cookies?</div>
 <div class="rule y"><b>⚠️ Dikkat!</b>Bu kalıplarda fiil yalındır.<br><s>Let's to buy a present.</s></div>
</div>
<h3>3) Neye ihtiyacımız var? (some / any)</h3>
<div class="rules">
 <div class="rule"><b>Olumlu: some</b>We need <mark>some</mark> balloons.</div>
 <div class="rule o"><b>Olumsuz ve soru: any</b>We don't need <mark>any</mark> candles.<br>Do we need <mark>any</mark> fruit juice?</div>
 <div class="rule b"><b>İhtiyaç bildir: need to + Fiil</b>We <mark>need to buy</mark> a present.</div>
</div>
<h3>4) Ne kadar? (a … of)</h3>
<div class="formula">a slice / glass / bottle / can / packet + of + İsim</div>
<table><thead><tr><th>Bir tane</th><th>Birden çok</th></tr></thead><tbody>
<tr><td>a <b>slice of</b> cake</td><td>two <b>slices of</b> cake</td></tr>
<tr><td>a <b>bottle of</b> water</td><td>three <b>bottles of</b> water</td></tr>
<tr><td>a <b>box of</b> chocolates</td><td>two <b>boxes of</b> chocolates</td></tr>
</tbody></table>
<div class="rules"><div class="rule y"><b>💡 Çoğul eki kaba gelir</b>two <mark>glasses</mark> of lemonade<br><s>two glass of lemonades</s></div>
<div class="rule"><b>📺 Tercihini söyle</b>I prefer costume parties <mark>to</mark> picnics.<br><a href="television.html#konu" style="color:inherit;font-weight:800">prefer konusunu tekrar et →</a></div></div>`,

grammarQ:[
['Would you like ___ to my birthday party?',['to come','come','coming'],'Would you like + to + fiil: to come.'],
['A: Would you like some more cake? B: ___ I\'m full.',['No, thanks.','Yes, please.','I\'d love some.'],'"I\'m full" (tokum) bir ret nedenidir.'],
['___ we decorate the classroom?',['Shall','Let\'s','Would'],'we ile öneri sorusu: Shall we + fiil?'],
['Let\'s ___ a present for Ece.',['buy','to buy','buying'],'Let\'s + yalın fiil.'],
['We need ___ balloons. We have only two.',['some','any','a'],'Olumlu cümlede ve çoğul isimle: some.'],
['We don\'t need ___ candles. There are a lot in the box.',['any','some','a'],'Olumsuz cümlede: any.'],
['Can I have two ___ of cake, please?',['slices','slice','bottles'],'Sayı ikiyse kap ya da parça çoğul olur: two slices of cake.'],
['A: Would you like to come to my party? B: ___ What time is it?',['I\'d love to.','I\'m sorry, but I can\'t.','No, thanks.'],'Saatini sorduğuna göre kabul ediyor: I\'d love to.']
],

reading:[
{tab:'📺 Party Day on TV',title:'Party Day on Channel 7',
 guide:{name:'Channel 7 · Party Day',rows:[
  ['09:30','The Balloon Friends','cartoon'],['11:00','Cakes with Aunt Nur','cookery programme'],['13:00','Festivals of the World','documentary'],['15:00','Meet the Party Planner','talk show'],['17:00','Who Knows the Party?','quiz show'],['19:00','Surprise, Grandpa!','sitcom'],['21:00','Costume Stars','talent show']]},
 q:[
 ['Ada wants to make a birthday cake. Which programme should she watch?',['Cakes with Aunt Nur','Costume Stars','The Balloon Friends'],'cookery programme = yemek programı.'],
 ['What time is the documentary on?',['At one o\'clock','At three o\'clock','At eleven o\'clock'],'Festivals of the World bir belgesel ve 13:00\'te.'],
 ['What kind of programme is "Surprise, Grandpa!"?',['A sitcom','A quiz show','A cartoon'],'Listede karşısında sitcom yazıyor.'],
 ['Which programme is on right after the talk show?',['Who Knows the Party?','Festivals of the World','Costume Stars'],'Talk show 15:00\'te, sonra 17:00\'de Who Knows the Party? var.'],
 ['Efe wants to learn about celebrations in different countries. Which programme is for Efe?',['Festivals of the World','Surprise, Grandpa!','Cakes with Aunt Nur'],'Dünyadaki festivalleri anlatan belgesel.']]},
{tab:'🎂 A Surprise for Zeynep',title:'A Surprise for Zeynep',
 text:'Last Saturday was Zeynep\'s birthday. Her best friend Kerem wanted to organise a surprise party. First, he made a guest list and invited ten friends. Then, he said, "Shall we make a cake?" His sister Ece said, "We don\'t have any eggs. Let\'s order a chocolate cake!" On Saturday morning, they decorated the living room with colourful balloons and prepared some lemonade. The guests arrived at two o\'clock. Mert didn\'t attend the party because he was ill. When Zeynep opened the door, everybody shouted, "Happy birthday!" She was very surprised. She blew out the candles and opened her presents. Kerem asked, "Would you like another slice of cake?" Zeynep laughed and said, "No, thanks. I\'m full, but I\'m very happy!"',
 tr:'Geçen cumartesi Zeynep\'in doğum günüydü. En iyi arkadaşı Kerem sürpriz bir parti düzenlemek istedi. Önce davetli listesi yaptı ve on arkadaşını davet etti. Sonra "Pasta yapalım mı?" dedi. Kız kardeşi Ece "Hiç yumurtamız yok. Haydi çikolatalı pasta sipariş edelim!" dedi. Cumartesi sabahı oturma odasını renkli balonlarla süslediler ve biraz limonata hazırladılar. Misafirler saat ikide geldi. Mert hasta olduğu için partiye katılmadı. Zeynep kapıyı açınca herkes "Doğum günün kutlu olsun!" diye bağırdı. Zeynep çok şaşırdı. Mumları üfledi ve hediyelerini açtı. Kerem "Bir dilim daha pasta ister misin?" diye sordu. Zeynep güldü ve "Hayır, teşekkürler. Tokum ama çok mutluyum!" dedi.',
 q:[
 ['Who organised the surprise party?',['Kerem','Mert','Zeynep'],'"Kerem wanted to organise a surprise party."'],
 ['Why did they order a cake?',['Because they didn\'t have any eggs','Because they didn\'t like cakes','Because they didn\'t have any balloons'],'"We don\'t have any eggs. Let\'s order a chocolate cake!"'],
 ['What time did the guests arrive?',['At two o\'clock','At ten o\'clock','At twelve o\'clock'],'"The guests arrived at two o\'clock."'],
 ['Why didn\'t Mert attend the party?',['Because he was ill','Because he was full','Because he was at school'],'"… because he was ill."'],
 ['Did Zeynep want another slice of cake?',['No, she was full','Yes, she was hungry','No, she was ill'],'"No, thanks. I\'m full …" bir rettir.']]}
],

/* İlk şık doğru. İpuçları zordan kolaya */
riddles:[
{opts:['Balloon','Candle','Birthday cake','Costume'],clues:['It is light and colourful.','We use it to decorate the room.','You blow it up. Sometimes it goes BANG!']},
{opts:['Candle','Balloon','Present','Cookie'],clues:['It is usually small and thin.','You can see it on a birthday cake.','You light it, make a wish and blow it out.']},
{opts:['Invitation card','Present','Guest list','Birthday cake'],clues:['You need it before the party.','You give it to your friends.','It tells the date, time and place of the party.']},
{opts:['Present','Invitation card','Decoration','Candle'],clues:['It can be big or small.','People usually wrap it.','The guests give it to the birthday boy or girl.']},
{opts:['Costume party','Wedding','Farewell party','Graduation party'],clues:['It is a lot of fun.','There can be a prize for the best clothes.','The guests look like superheroes, witches or animals.']},
{opts:['Wedding','Birthday party','Costume party','Housewarming party'],clues:['There are usually a lot of guests.','People dance and take photos.','Two people get married.']},
{opts:['Farewell party','Birthday party','Wedding','Costume party'],clues:['The guests can be happy and sad at the same time.','Friends or workmates organise it.','We say goodbye to somebody.']},
{opts:['Graduation party','Housewarming party','Wedding','Birthday party'],clues:['Families are very proud on this day.','Teachers can attend it, too.','Students finish school and celebrate it.']},
{opts:['Housewarming party','Graduation party','Farewell party','Birthday party'],clues:['The guests often bring a gift.','You can use the gift in the kitchen or the living room.','The hosts have a new home.']},
{opts:['Lemonade','Birthday cake','Cookie','Crisps'],clues:['It is popular in summer.','It is a cold beverage.','You need lemons, water and sugar to make it.']},
{opts:['Guest list','Invitation card','Present','Decoration'],clues:['The host prepares it first.','You need a pen and paper.','You write the names of the people you want to invite.']},
{opts:["New Year's Eve",'Wedding','Birthday party','Graduation party'],clues:['It is in winter in Türkiye.','It is on the same date for everybody.','At midnight, people count: three, two, one!']}
],

/* [simge, çoğul ad, tekil mi?] */
votes:[
[['🎂','birthday parties'],['🎭','costume parties']],
[['🤫','surprise parties'],['📋','planned parties']],
[['🍰','chocolate cakes'],['🍓','fruit cakes']],
[['🏠','celebrating at home',true],['🌳','celebrating outside',true]],
[['🎁','giving presents',true],['📦','getting presents',true]],
[['🍋','lemonade',true],['🧃','fruit juice',true]],
[['💃','dancing',true],['🎲','playing games',true]],
[['👨‍👩‍👧‍👦','small family parties'],['🎉','big parties with friends']]
],

test:[
['A: Would you like to come to my graduation party? B: ___ I must visit my grandparents.',['I\'m sorry, but I can\'t.','I\'d love to.','That sounds great!','Yes, please.'],'Ardından bir engel söylüyor, yani reddediyor.'],
['A: ___ B: Yes, please. I\'m thirsty.',['Would you like some fruit juice?','Would you like some cookies?','Would you like to dance?','Shall we decorate the room?'],'thirsty = susamış; içecek teklif edilmiştir.'],
['We need to write the date, time and place on the ___.',['invitation cards','candles','balloons','presents'],'Tarih, saat ve yer davetiyeye yazılır.'],
['Can I have a ___ of cake, please?',['slice','bottle','can','glass'],'a slice of cake = bir dilim pasta.'],
['Mrs Kaya is leaving our school. Let\'s organise a ___ party for her.',['farewell','birthday','housewarming','costume'],'Okuldan ayrılıyor: farewell (veda).'],
['Hangi cümle doğrudur?',['Shall we order a cake?','Shall we to order a cake?','Shall we ordering a cake?','Shall we ordered a cake?'],'Shall we + yalın fiil.'],
['A: Do we need ___ candles? B: No, but we need ___ balloons.',['any / some','some / any','a / any','any / a'],'Soruda any, olumlu cümlede some.'],
['Arda moved to a new flat last week. He is throwing a ___ party tomorrow.',['housewarming','graduation','farewell','wedding'],'Yeni eve taşınanlar housewarming party verir.'],
['A: Would you like some more cookies? B: ___ They are delicious, but I\'m full.',['No, thanks.','Yes, please.','I\'d love some.','Happy birthday!'],'"but I\'m full" ret bildirir.'],
['Selin ___ ten friends to her party last week, but Mert ___.',['invited / didn\'t come','invites / doesn\'t come','invited / don\'t come','invite / didn\'t came'],'"last week" geçmiş zaman: invited, didn\'t come.']
],

sheetTitle:'7. Sınıf İngilizce · Unit 6: Celebrations',
sheet:{
 match:[['invitation card','davetiye'],['wedding','düğün'],['guest','misafir'],['beverage','içecek'],['candle','mum'],['farewell party','veda partisi'],['decorate','süslemek'],['attend','katılmak'],['present','hediye'],['a slice of cake','bir dilim pasta']],
 box:['any','bottles','full','like','Shall','invited'],
 fill:[['Would you …………………… some lemonade?','like'],['…………………… we order a birthday cake?','Shall'],['We don\'t need …………………… balloons. We have a lot.','any'],['We need three …………………… of water.','bottles'],['No, thanks. I\'m …………………….','full'],['Kerem …………………… ten friends to the party last week.','invited']],
 circle:[['Would you like [to come / come] to my party?','to come'],['Let\'s [buy / to buy] a present for Ali.','buy'],['We need [some / any] candles for the cake.','some'],['Can I have two [glass / glasses] of lemonade?','glasses'],['A: Would you like some cake? B: [Yes, please / I\'m sorry, but I can\'t]. I\'m hungry.','Yes, please']],
 guideQ:[['What time is the cookery programme on?','It is on at eleven o\'clock (11:00).'],['What kind of programme is "Costume Stars"?','It is a talent show.'],['Which programme is on at seven o\'clock in the evening?','Surprise, Grandpa!'],['Would you like to watch "Festivals of the World"? Why / Why not?','Öğrenciye göre değişir (Yes, I would, because … / No, I wouldn\'t, because …).']],
 write:'Write an invitation card for your birthday party (date, time, place, food and activities).'
}
};
