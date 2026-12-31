/* 7. sınıf Unit 5: Television. Yalnız içerik; ekranı ders-ing.js çizer.
   Testlerde ilk şık doğru cevaptır, ekranda karıştırılır. */
window.UNITE={
key:'u5_tv',label:'7. Sınıf · Television',
titles:{konu:'Television: Konu Anlatımı',ipucu:'What Programme Is It?',oylama:'Sınıfımız Ne İzler?'},
win:'Televizyon yıldızı sensin! 📺🏆',

vocab:[
['Program Türleri',[
 ['the news','haberler'],['weather forecast','hava durumu'],['documentary','belgesel'],['cartoon','çizgi film'],['series','dizi'],['sitcom','durum komedisi'],['soap opera','pembe dizi'],['quiz show','bilgi yarışması'],['talk show','sohbet programı'],['reality show','gerçeklik programı'],['talent show','yetenek yarışması'],['sports programme','spor programı'],['morning show','sabah programı'],['cookery programme','yemek programı'],['horror movie','korku filmi'],['match','maç'],['commercial','reklam']]],
['Televizyon Dünyası',[
 ['channel','kanal'],['remote control','uzaktan kumanda'],['episode','(dizide) bölüm'],['TV guide','yayın akışı'],['screen','ekran'],['viewer','izleyici'],['host','sunucu'],['guest','konuk'],['contestant','yarışmacı'],['actor','erkek oyuncu'],['actress','kadın oyuncu'],['turn on','açmak'],['turn off','kapatmak'],['turn up','sesini açmak'],['turn down','sesini kısmak']]],
['Görüş ve Tercih',[
 ['prefer','tercih etmek'],['favourite','en sevilen'],['educational','eğitici'],['informative','bilgi verici'],['entertaining','eğlendirici'],['exciting','heyecanlı'],['boring','sıkıcı'],['funny','komik'],['scary','korkutucu'],['popular','popüler'],['I think …','Bence …'],['In my opinion, …','Bence …'],['I agree.','Katılıyorum.'],['I disagree.','Katılmıyorum.']]],
['Ne Sıklıkla?',[
 ['How often …?','Ne sıklıkla …?'],['always','her zaman'],['usually','genellikle'],['often','sık sık'],['sometimes','bazen'],['rarely','nadiren'],['never','asla, hiçbir zaman'],['every day','her gün'],['once a week','haftada bir kez'],['twice a week','haftada iki kez'],['three times a week','haftada üç kez'],['at weekends','hafta sonları']]]
],

grammar:`
<h3>1) Ne sıklıkla izlersin?</h3>
<div class="formula">Özne + always / usually / often / sometimes / rarely / never + Fiil</div>
<div class="rules">
 <div class="rule"><b>Sıklık zarfı fiilden önce</b>I <mark>usually</mark> watch the news.<br>He <mark>never</mark> watches soap operas.</div>
 <div class="rule b"><b>am / is / are varsa sonra</b>Quiz shows are <mark>always</mark> exciting.</div>
 <div class="rule p"><b>“Haftada iki kez” en sona</b>We watch documentaries <mark>twice a week</mark>.</div>
</div>
<table><thead><tr><th>Soru</th><th>Cevap</th></tr></thead><tbody>
<tr><td><b>How often</b> do you watch TV?</td><td>I watch TV <b>every day</b>.</td></tr>
<tr><td><b>How often</b> does your sister watch cartoons?</td><td>She <b>sometimes</b> watches cartoons.</td></tr>
</tbody></table>
<h3>2) Neyi tercih edersin? (prefer)</h3>
<div class="formula">I prefer A <u>to</u> B = A'yı B'ye tercih ederim</div>
<div class="rules">
 <div class="rule"><b>İsimle</b>I <mark>prefer</mark> documentaries <mark>to</mark> reality shows.</div>
 <div class="rule b"><b>Fiille: -ing gelir</b>I <mark>prefer watching</mark> TV <mark>to playing</mark> games.</div>
 <div class="rule o"><b>He / She / It: -s alır</b>My father <mark>prefers</mark> the news to series.</div>
 <div class="rule y"><b>⚠️ Dikkat!</b>prefer ile <strong>than</strong> kullanılmaz.<br><s>I prefer cartoons than series.</s></div>
</div>
<h3>3) Görüşünü söyle</h3>
<div class="rules">
 <div class="rule p"><b>What do you think about talk shows?</b><mark>I think</mark> they are boring.<br><mark>In my opinion,</mark> they are entertaining.</div>
 <div class="rule b"><b>Nedenini ekle: because</b>I like quiz shows <mark>because</mark> they are educational.</div>
</div>
<h3>4) Dün ne izledin? (Past Simple tekrarı)</h3>
<table><thead><tr><th>Soru</th><th>Cevap</th></tr></thead><tbody>
<tr><td><b>What did</b> you <b>watch</b> last night?</td><td>I <b>watched</b> a documentary.</td></tr>
<tr><td><b>Did</b> you <b>watch</b> the match yesterday?</td><td>Yes, I <b>did</b>. / No, I <b>didn't</b>.</td></tr>
<tr><td><b>Did</b> you <b>like</b> it?</td><td>Yes, I <b>did</b>. It <b>was</b> very exciting.</td></tr>
</tbody></table>
<div class="rules"><div class="rule y"><b>💡 the news tekildir</b>Sonunda -s var ama <strong>is</strong> alır: The news <mark>is</mark> on at 7 o'clock.<br><strong>be on</strong> = yayında olmak</div>
<div class="rule"><b>⏰ Geçmiş zamanı unuttun mu?</b><a href="zaman-makinesi.html" style="color:inherit;font-weight:800">Zaman Makinesi'ne git →</a></div></div>`,

grammarQ:[
['My brother ___ cartoons in the morning.',['always watches','watches always','always watch'],'Sıklık zarfı fiilden önce gelir; he/she/it ile fiil -s / -es alır.'],
['I prefer documentaries ___ soap operas.',['to','than','from'],'prefer A to B: "than" kullanılmaz.'],
['A: ___ do you watch quiz shows? B: Twice a week.',['How often','How long','What time'],'"Twice a week" sıklık bildirir: How often.'],
['She ___ talk shows to the news.',['prefers','prefer','preferring'],'She ile prefer -s alır.'],
['A: What ___ you watch last night? B: I watched a sitcom.',['did','do','are'],'"last night" geçmiş zaman: did + V1.'],
['The news ___ on at eight o\'clock.',['is','are','do'],'the news tekildir: is.'],
['I prefer watching films to ___ computer games.',['playing','play','played'],'prefer V-ing to V-ing.'],
['A: What do you think about reality shows? B: ___ they are boring.',['I think','I prefer','How often'],'Görüş bildirirken: I think …']
],

reading:[
{tab:'📺 TV Guide',title:'Saturday on Channel 7',
 guide:{name:'Channel 7 · Saturday',rows:[
  ['08:00','The Little Robot','cartoon'],['10:00','Life Under the Sea','documentary'],['12:00','News at Noon','the news'],['12:45','Will It Rain?','weather forecast'],['14:00','Basketball Today','sports programme'],['17:00','Ten Questions','quiz show'],['19:00','My Funny Neighbours','sitcom'],['21:00','The Dark House','horror movie']]},
 q:[
 ['What time is the documentary on?',['At ten o\'clock','At twelve o\'clock','At two o\'clock'],'Life Under the Sea bir belgesel ve 10:00\'da.'],
 ['What kind of programme is "Ten Questions"?',['A quiz show','A sitcom','A cartoon'],'Listede karşısında quiz show yazıyor.'],
 ['Deniz wants to learn about the weather. Which programme is for Deniz?',['Will It Rain?','The Dark House','The Little Robot'],'weather forecast = hava durumu.'],
 ['Which programme is on after the sitcom?',['The Dark House','Ten Questions','Basketball Today'],'Sitcom 19:00\'da, sonra 21:00\'de The Dark House var.'],
 ['Selin prefers scary films. What time should she turn on the TV?',['At nine in the evening','At eight in the morning','At seven in the evening'],'Korku filmi (horror movie) 21:00\'de.']]},
{tab:'👨‍👩‍👧‍👦 Elif\'s Family',title:'Television in Elif\'s Family',
 text:'My name is Elif and I am thirteen. My family loves television, but we like different programmes. My father usually watches the news after dinner. He thinks it is informative. My mother prefers documentaries to soap operas. She watches them twice a week. My little brother Can always watches cartoons in the morning. I think quiz shows are exciting because I learn new things. I never watch reality shows. In my opinion, they are boring. Last night, Dad wanted to watch the news, but Can hid the remote control! We all laughed. Then we turned off the TV and played a board game together.',
 tr:'Benim adım Elif ve on üç yaşındayım. Ailem televizyonu çok sever ama farklı programları severiz. Babam genellikle akşam yemeğinden sonra haberleri izler. Haberlerin bilgi verici olduğunu düşünür. Annem belgeselleri pembe dizilere tercih eder. Onları haftada iki kez izler. Küçük kardeşim Can sabahları her zaman çizgi film izler. Bence bilgi yarışmaları heyecanlı, çünkü yeni şeyler öğreniyorum. Gerçeklik programlarını asla izlemem. Bence sıkıcılar. Dün gece babam haberleri izlemek istedi ama Can kumandayı sakladı! Hepimiz güldük. Sonra televizyonu kapattık ve birlikte kutu oyunu oynadık.',
 q:[
 ['When does Elif\'s father usually watch the news?',['After dinner','In the morning','Before school'],'"My father usually watches the news after dinner."'],
 ['How often does her mother watch documentaries?',['Twice a week','Every day','Once a week'],'"She watches them twice a week."'],
 ['Why does Elif like quiz shows?',['Because she learns new things','Because they are boring','Because her father likes them'],'"… because I learn new things."'],
 ['What does Elif think about reality shows?',['They are boring','They are exciting','They are informative'],'"In my opinion, they are boring."'],
 ['What did Can do last night?',['He hid the remote control','He turned on the TV','He watched the news'],'hide (saklamak) fiilinin geçmişi: hid.']]}
],

/* İlk şık doğru. İpuçları zordan kolaya */
riddles:[
{opts:['Quiz show','Talk show','Cartoon','The news'],clues:['There is a host.','There are contestants.','The host asks questions and the winner gets a prize.']},
{opts:['Documentary','Sitcom','Commercial','Talent show'],clues:['It is about real life.','It is very educational.','You can learn about animals, history or nature.']},
{opts:['Weather forecast','The news','Quiz show','Series'],clues:['It is usually short.','There is a map on the screen.','It tells us about rain, sun and snow.']},
{opts:['Cartoon','Documentary','Soap opera','Sports programme'],clues:['There are no real actors on the screen.','It is colourful and often funny.','Little children love it. "Tom and Jerry" is an example.']},
{opts:['Commercial','Weather forecast','Sitcom','Documentary'],clues:['It is very short.','You see it between programmes.','It wants you to buy something.']},
{opts:['The news','Talent show','Cartoon','Horror movie'],clues:['It is on every day.','It is informative.','You learn about important events in the world.']},
{opts:['Sitcom','The news','Documentary','Weather forecast'],clues:['It has actors and actresses.','There is a new episode every week.','It is a comedy series. You laugh a lot.']},
{opts:['Talk show','Horror movie','Cartoon','Sports programme'],clues:['There is a host.','There are often famous guests.','The host and the guests sit and talk.']},
{opts:['Sports programme','Cookery programme','Soap opera','Quiz show'],clues:['Many people watch it at weekends.','It can be very exciting.','You see matches, players and scores.']},
{opts:['Horror movie','Commercial','Morning show','Documentary'],clues:['It has actors and actresses.','It is usually on late at night.','It is very scary!']},
{opts:['Cookery programme','Talk show','The news','Horror movie'],clues:['You can learn something useful.','It makes you hungry.','The host prepares food in a kitchen.']},
{opts:['Talent show','Weather forecast','The news','Documentary'],clues:['There are contestants.','There are judges, too.','People sing, dance or do magic.']}
],

/* [simge, çoğul ad, tekil mi?] */
votes:[
[['🎨','cartoons'],['🎬','series']],
[['🦁','documentaries'],['❓','quiz shows']],
[['⚽','sports programmes'],['🎤','talent shows']],
[['😂','sitcoms'],['👻','horror movies']],
[['📰','the news',true],['🎙️','talk shows']],
[['🍳','cookery programmes'],['🏝️','reality shows']],
[['📺','watching TV',true],['📚','reading books',true]],
[['🏠','watching films at home',true],['🍿','going to the cinema',true]]
],

test:[
['It teaches us about animals, nature or history. It is a ___.',['documentary','commercial','soap opera','talent show'],'Eğitici ve gerçek yaşamla ilgili: documentary.'],
['A: How often do you watch TV? B: ___',['Three times a week.','At seven o\'clock.','With my brother.','A documentary.'],'How often sıklık sorar.'],
['Ali likes quiz shows more than talk shows. So, Ali ___.',['prefers quiz shows to talk shows','prefers talk shows to quiz shows','never watches quiz shows','thinks quiz shows are boring'],'Daha çok sevdiği önce yazılır: prefers A to B.'],
['A: ___ B: I think they are entertaining.',['What do you think about talk shows?','What time are talk shows on?','How often do you watch talk shows?','Where do you watch talk shows?'],'"I think …" görüş bildirir; soru: What do you think about …?'],
['A: Did you watch the match last night? B: ___ It was very exciting.',['Yes, I did.','Yes, I do.','No, I didn\'t.','Yes, I am.'],'Did ile soru, did ile cevap. "Exciting" dediğine göre izlemiş.'],
['Hangi cümle doğrudur?',['We usually watch the news in the evening.','We watch usually the news in the evening.','Usually we the news watch in the evening.','We are usually watch the news in the evening.'],'Sıklık zarfı özneden sonra, fiilden önce.'],
['The TV is too loud. Can you ___, please?',['turn it down','turn it up','turn it on','watch it'],'loud = yüksek sesli; turn down = sesini kısmak.'],
['Mert never watches horror movies because he thinks they are ___.',['scary','funny','educational','informative'],'İzlememe nedeni: scary (korkutucu).'],
['I can\'t change the channel. Where is the ___?',['remote control','TV guide','weather forecast','contestant'],'Kanalı kumandayla değiştiririz.'],
['Zeynep ___ a new series yesterday, but she ___ like it.',['watched / didn\'t','watches / doesn\'t','watched / don\'t','watch / didn\'t'],'"yesterday" geçmiş zaman: watched, didn\'t like.']
],

sheetTitle:'7. Sınıf İngilizce · Unit 5: Television',
sheet:{
 match:[['documentary','belgesel'],['weather forecast','hava durumu'],['commercial','reklam'],['the news','haberler'],['quiz show','bilgi yarışması'],['channel','kanal'],['episode','(dizide) bölüm'],['boring','sıkıcı'],['prefer','tercih etmek'],['twice a week','haftada iki kez']],
 box:['often','prefer','remote control','think','watched','because'],
 fill:[['How …………………… do you watch talk shows?','often'],['I …………………… quiz shows to soap operas.','prefer'],['We …………………… a documentary last night.','watched'],['Where is the ……………………? I want to change the channel.','remote control'],['I …………………… reality shows are boring.','think'],['I like documentaries …………………… they are educational.','because']],
 circle:[['My mother prefers sitcoms [to / than] series.','to'],['He [watches always / always watches] the match.','always watches'],['The news [is / are] on at eight.','is'],['Did you [watch / watched] the film yesterday?','watch'],['My sister rarely [watch / watches] cartoons.','watches']],
 guideQ:[['What time is the sports programme on?','It is on at two o\'clock (14:00).'],['What kind of programme is "My Funny Neighbours"?','It is a sitcom.'],['Which programme is on at five o\'clock in the afternoon?','Ten Questions.'],['Which programme do you prefer? Why?','Öğrenciye göre değişir (I prefer … because …).']],
 write:'Write about your favourite TV programme (name, kind, how often, why).'
}
};
