/* 8. sınıf 1. dönem 2. yazılı provası. Gerçek yazılının soruları burada yer almaz. Biçim: yazili-7-icerik.js */
(function(){
const FREQ='\\b(always|usually|generally|often|sometimes|rarely|seldom|never|every|once|twice)\\b';
const SEQW=['^first','^(next|then)','^(next|then)','^after that','^finally'];
const cook=(a,k)=>a.map((m,i)=>['Resim '+(i+1),m,[SEQW[i],k[i]]]);
window.YAZILI={
key:'y8_2',label:'8. Sınıf · 2. Yazılı Provası',pdf:'pdf/8-sinif-yazili-provasi-',
sheetTitle:'8. Sınıf İngilizce · 1. Dönem 2. Yazılı Provası',
notes:{
A:'<b>buddy</b> = yakın arkadaş · <b>have / has got</b> = sahip olmak · <b>spend time</b> = vakit geçirmek<br><b>How many …?</b> sayı sorar. <b>What …?</b> bilgi sorar.<br><b>Does … like …?</b> → Yes, he / she <b>does</b>. / No, he / she <b>doesn\'t</b>.',
B:'<b>ingredient</b> = malzeme · wash = yıkamak · peel = soymak · cut = kesmek · add = eklemek · mix = karıştırmak · squeeze = sıkmak · pour = dökmek<br><b>How many …?</b> → sayı · <b>Where do you put …?</b> → Into a … (bir şeyin içine)<br><b>Do you need …?</b> → Yes, you <b>do</b>. / No, you <b>don\'t</b>.',
C:'Sıra: <b>First</b> (ilk olarak) → <b>Next</b> (sonra) → <b>Then</b> (ardından) → <b>After that</b> (ondan sonra) → <b>Finally</b> (son olarak)<br>Önce hazırlığı, sonra pişirmeyi, en sonda <b>serve</b> (servis et) adımını bul.',
D:'<b>I + sıklık zarfı + fiil</b><br>I <b>always</b> brush my teeth. · I <b>usually</b> do my homework after dinner. · I <b>never</b> go to bed late.<br>always (her zaman) · usually (genellikle) · often (sık sık) · sometimes (bazen) · never (asla)',
E:'Kendini tanıt: <b>Hello, this is … speaking.</b><br>Birini iste: <b>Can / May I speak to …, please?</b><br>Beklet: <b>Hold on, please. / Just a moment, please.</b><br>Duyamıyorsan: <b>Sorry, I can\'t hear you. Can you speak up, please?</b><br>Kişi yoksa: <b>He / She isn\'t available now. Can I take a message?</b><br>Yanlış numara: <b>Sorry, you have the wrong number.</b><br><a href="on-the-phone.html">On The Phone dersine git →</a>',
F:'<b>available</b> = müsait · <b>leave a message</b> = mesaj bırakmak · <b>take a message</b> = mesaj almak · <b>call back</b> = geri aramak<br><b>Who …?</b> kişi sorar. <b>Is … available?</b> → Yes, he / she is. / No, he / she isn\'t.',
G:'Malzemeler, tarifte <b>yenilen ya da içilen</b> şeylerdir; tencere ve bıçak malzeme değildir.<br><b>final step</b> = son adım (<b>Finally</b> ile başlar) · <b>How long …?</b> → For … minutes.<br>chop = doğramak · fry = kızartmak · boil = kaynatmak · heat = ısıtmak · blend = blenderdan geçirmek · stir = karıştırmak',
H:'<b>Sıra kelimesi + fiil (yalın) + malzeme</b><br>First, <b>wash</b> the … . Next, <b>cut</b> them. Then, <b>put</b> them into a … . After that, <b>add</b> some … . Finally, <b>serve</b> it.<br>⚠️ Tarif yazarken özne kullanılmaz: <s>I wash</s> → <b>Wash</b>.'
},
exams:[
[
{id:'A',type:'qa',pts:4,title:'Read the text and answer the questions.',tr:'Selin\'in arkadaşlarını anlatan metni oku, soruları cevapla.',textTitle:'My Best Friends',
 text:'Selin has got four buddies: Ada, Mia, Kerem and Leo. She trusts her friends and she meets them every weekend. Taking photos, playing chess and going skating are their favourite activities.',
 items:[['How many buddies does Selin have?','Four. / She has got four buddies.',['\\bfour\\b|\\b4\\b']],['What are their favourite activities?','Taking photos, playing chess and going skating.',['photo','chess','skat']],['Does Selin trust her friends?','Yes, she does.',['^yes|trusts']]]},
{id:'B',type:'qa',pts:3,title:'Read the recipe and answer the questions.',tr:'Muzlu süt tarifini oku, soruları cevapla.',textTitle:'Banana Milkshake',
 text:'First, peel two bananas and cut them into small pieces. Then, put the banana pieces into a blender. Next, add two glasses of cold milk. After that, mix them for one minute. Finally, pour the milkshake into a glass and enjoy!',
 items:[['Write two ingredients of the milkshake.','Bananas and milk.',['banana','\\bmilk\\b']],['How many bananas do you need?','Two (bananas).',['\\btwo\\b|\\b2\\b']],['Where do you put the banana pieces?','Into a blender.',['blender']],['Do you need eggs for the milkshake?','No, you don\'t.',['^no\\b|dont|do not']]]},
{id:'C',type:'order',pts:2,title:'Put the steps of the mashed potatoes recipe in the correct order.',tr:'Patates püresi: Sıralama kelimelerini kutudaki sırayla (1→5) doğru adımın başına yaz.',
 items:[['drain the hot water.',3],['serve the mashed potatoes with some meat.',5],['peel the potatoes and cut them.',1],['add some butter and mash the potatoes.',4],['boil the potatoes in a pot for 20 minutes.',2]]},
{id:'D',type:'qa',pts:3,title:'Write two sentences about your daily activities.',tr:'Günlük işlerinle ilgili iki cümle yaz. Sıklık zarfı kullan (always, usually, sometimes, never…).',
 items:[['Birinci cümlen:','I usually do my homework after school.',['^(i|my|we|at|in|on|every|sometimes|usually|after|before|when)\\b.* .* ',FREQ]],['İkinci cümlen:','I never go to bed late.',['^(i|my|we|at|in|on|every|sometimes|usually|after|before|when)\\b.* .* ',FREQ]]]},
{id:'E',type:'qa',pts:4,page:true,title:'Read the situations. What do you say on the phone?',tr:'Her durumda telefonda ne söyleyeceğini İngilizce yaz.',
 items:[['You call your friend Ali. His mother answers the phone. What do you say?','Hello, this is … speaking. Can I speak to Ali, please?',['speak|talk|is ali (there|at home|home|available|in)','\\bali\\b']],['Someone wants to speak to your sister. She is in her room. What do you say?','Hold on, please. I\'ll get her.',['hold on|hang on|moment|minute|second|wait|get her|call her']],['Someone calls you and asks for “Star Pizza”. What do you say?','Sorry, you have the wrong number.',['wrong']]]},
{id:'F',type:'qa',pts:4,title:'Read the phone conversation and answer the questions.',tr:'Telefon konuşmasını oku, soruları cevapla.',
 talk:[['Emma','Hello, this is Emma speaking. Can I speak to Jack, please?'],['Mr Brown','Hi, Emma. I\'m afraid he isn\'t available. He is at his guitar lesson. Can I take a message?'],['Emma','Yes, please. Can you tell him to bring my book tomorrow?'],['Mr Brown','Of course, I\'ll tell him. Goodbye!']],
 items:[['Who calls Jack?','Emma (calls him).',['emma']],['Is Jack available?','No, he isn\'t.',['^no\\b|isnt|is not']],['What is Emma\'s message?','Jack should bring her book tomorrow.',['bring','book']]]},
{id:'G',type:'sets',pts:2,title:'Read the recipe. Write five ingredients.',tr:'Domates çorbası tarifini oku. Tariften beş malzeme yaz.',textTitle2:'How to Make Tomato Soup',
 steps:['First, wash and peel the tomatoes.','Second, chop them.','After that, put some butter into a pot and heat it for 2 minutes.','Then, add the flour and stir it.','Next, add the tomatoes and cook for 5 minutes.','Later, add some milk and water, and cook for 15 minutes.','Finally, add salt and serve it with cheese. Enjoy your meal!'],
 sets:[{name:'INGREDIENTS',n:5,ok:['tomato','butter','flour','milk','water','salt','cheese'],model:['tomatoes','butter','flour','milk','water (salt, cheese)']}]},
{id:'G2',label:'G devamı',type:'qa',pts:2,title:'Answer the questions about the soup.',tr:'Soruları G bölümündeki tarife göre cevapla.',
 items:[['What is the final step?','Add salt and serve it with cheese.',['salt|serve']],['How long do you cook the soup after adding the water?','For 15 minutes.',['\\b15\\b|fifteen']],['Do we use potatoes to make this soup?','No, we don\'t.',['^no\\b|dont|do not']]]},
{id:'H',type:'qa',pts:4,title:'Look at the pictures and write a simple recipe for French fries.',tr:'Resimlere bakarak patates kızartması tarifini 5 cümleyle yaz. Sıralama kelimesini de yaz.',
 pics:[['🥔','potatoes / peel'],['🔪','cut'],['🍳','oil / heat'],['⏰','fry / 10 minutes'],['🍟','serve / ketchup']],
 items:cook(['First, wash and peel the potatoes.','Next, cut them into small pieces.','Then, heat some oil in a pan.','After that, fry the potatoes for 10 minutes.','Finally, serve them with ketchup.'],['wash|peel','cut|chop|slice','heat|oil','fry|cook','serve|eat|enjoy|put'])}
],
[
{id:'A',type:'qa',pts:4,title:'Read the text and answer the questions.',tr:'Jack\'in arkadaşlarını anlatan metni oku, soruları cevapla.',textTitle:'Jack and His Buddies',
 text:'Jack has got two buddies: Oliver and Can. They are in the same class and they get on well with each other. Jack never argues with them. Playing basketball, camping and watching comedy films are their favourite activities.',
 items:[['How many buddies does Jack have?','Two. / He has got two buddies.',['\\btwo\\b|\\b2\\b']],['What are their favourite activities?','Playing basketball, camping and watching comedy films.',['basketball','camp','film|movie|comed']],['Does Jack argue with his friends?','No, he doesn\'t.',['^no\\b|doesnt|does not|never']]]},
{id:'B',type:'qa',pts:3,title:'Read the recipe and answer the questions.',tr:'Çilekli içecek tarifini oku, soruları cevapla.',textTitle:'Strawberry Smoothie',
 text:'First, wash ten strawberries and cut them in half. Then, put the strawberries into a blender. Next, add one cup of yoghurt and some honey. After that, mix them until it is smooth. Finally, pour the smoothie into a glass and serve it cold!',
 items:[['Write two ingredients of the smoothie.','Strawberries and yoghurt. (honey)',['(strawber.*(yogh?urt|honey))|((yogh?urt|honey).*strawber)|(yogh?urt.*honey)|(honey.*yogh?urt)']],['How many strawberries do you need?','Ten (strawberries).',['\\bten\\b|\\b10\\b']],['Where do you put the strawberries?','Into a blender.',['blender']],['Do you need honey for the smoothie?','Yes, you do.',['^yes']]]},
{id:'C',type:'order',pts:2,title:'Put the steps of the toast recipe in the correct order.',tr:'Sıralama kelimelerini kutudaki sırayla (1→5) doğru adımın başına yaz.',
 items:[['close the sandwich with the other slice.',3],['take two slices of bread.',1],['cut the hot toast in half and serve it.',5],['put some cheese on one slice of bread.',2],['cook the sandwich in the toaster for 4 minutes.',4]]},
{id:'D',type:'qa',pts:3,title:'Write two sentences about your daily activities.',tr:'Günlük işlerinle ilgili iki cümle yaz. Sıklık zarfı kullan (always, usually, sometimes, never…).',
 items:[['Birinci cümlen:','I always get up early on weekdays.',['^(i|my|we|at|in|on|every|sometimes|usually|after|before|when)\\b.* .* ',FREQ]],['İkinci cümlen:','I often listen to music in the evening.',['^(i|my|we|at|in|on|every|sometimes|usually|after|before|when)\\b.* .* ',FREQ]]]},
{id:'E',type:'qa',pts:4,page:true,title:'Read the situations. What do you say on the phone?',tr:'Her durumda telefonda ne söyleyeceğini İngilizce yaz.',
 items:[['There is a lot of noise and your friend\'s voice is very low. What do you say?','Sorry, I can\'t hear you. Can you speak up, please?',['(cant|cannot|can not|couldnt) hear|speak up|louder|repeat|say (it|that) again|call you (back|later)|bad line|line is bad']],['You call the dentist. The secretary asks, “Who is calling, please?” What do you say?','This is … speaking.',['this is|\\bits\\b|it is|my name|speaking|\\b(i am|im) (?!fine|good|ok|well|not)']],['Your father is at work. Someone calls and asks for him. What do you say?','Sorry, he isn\'t available now. Can I take a message?',['(isnt|not) available|not (at )?(home|here|in)|isnt (at )?(home|here|in)|at work|message|call (back )?later']]]},
{id:'F',type:'qa',pts:4,title:'Read the phone conversation and answer the questions.',tr:'Telefon konuşmasını oku, soruları cevapla.',
 talk:[['Burak','Hello, it\'s Burak. Is Alice there?'],['Kate','Hi, Burak. Sorry, she is in the shower right now. Would you like to leave a message?'],['Burak','No, thanks. I\'ll call her again in the evening.'],['Kate','OK. Bye, Burak!']],
 items:[['Who calls Alice?','Burak (calls her).',['burak']],['Is Alice available?','No, she isn\'t. (She is in the shower.)',['^no\\b|isnt|is not|shower']],['Does Burak leave a message?','No, he doesn\'t. (He will call again.)',['^no\\b|doesnt|does not']]]},
{id:'G',type:'sets',pts:2,title:'Read the recipe. Write five ingredients.',tr:'Tavuklu pilav tarifini oku. Tariften beş malzeme yaz.',textTitle2:'How to Make Rice with Chicken',
 steps:['First, wash the rice.','Second, cut the chicken into small pieces.','After that, put some butter into a pot and heat it for 2 minutes.','Then, add the chicken and cook it for 10 minutes.','Next, add the rice and stir it.','Later, add hot water and cook for 15 minutes.','Finally, add salt and black pepper. Serve it hot. Enjoy your meal!'],
 sets:[{name:'INGREDIENTS',n:5,ok:['rice','chicken','butter','water','salt','pepper','black pepper'],model:['rice','chicken','butter','water','salt (black pepper)']}]},
{id:'G2',label:'G devamı',type:'qa',pts:2,title:'Answer the questions about the recipe.',tr:'Soruları G bölümündeki tarife göre cevapla.',
 items:[['What is the final step?','Add salt and black pepper (and serve it hot).',['salt|pepper|serve']],['How long do you cook it after adding the hot water?','For 15 minutes.',['\\b15\\b|fifteen']],['Do we use butter to make this meal?','Yes, we do.',['^yes']]]},
{id:'H',type:'qa',pts:4,title:'Look at the pictures and write a simple recipe for a fruit salad.',tr:'Resimlere bakarak meyve salatası tarifini 5 cümleyle yaz. Sıralama kelimesini de yaz.',
 pics:[['🍎🍌','fruit / wash'],['🔪','cut'],['🥣','bowl / put'],['🍯','honey / add'],['🍽️','serve']],
 items:cook(['First, wash the fruit.','Next, cut the fruit into small pieces.','Then, put the pieces into a bowl.','After that, add some honey.','Finally, serve the salad cold.'],['wash|peel','cut|chop|slice','put|bowl|mix','add|honey|pour','serve|eat|enjoy'])}
]]};
})();
