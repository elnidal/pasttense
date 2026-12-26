/* 5. Sınıf Afet Bilinci · olaylar, dramalar ve oyunlar
   Doğru davranışların kaynağı: MEB "Okul Tabanlı Afet Eğitimi Kitabı", 4. Bölüm. */
window.AFET = {
stories: [
 {tab:'🍳 Mutfakta sarsıntı', title:'Mutfakta Sarsıntı',
  intro:'Akşam yemeği hazırlanıyor. Elif mutfakta sofrayı kuruyor, ablası salonda. Birden bardaklar şıngırdıyor ve yer sallanıyor.',
  q:'Elif ilk ne yapsın?',
  opts:[
   {t:'Bardak dolabından uzaklaşıp sağlam masanın yanında Çök-Kapan-Tutun yapsın.', r:'Elif masanın yanına çöktü, başını ve ensesini korudu, masaya tutundu. Raftan iki tabak düştü ama ondan uzağa. Sarsıntı durdu. Yerde cam parçaları var.',
    q:'Sarsıntı bitti. Şimdi ne yapsın?', opts:[
     {t:'Ayakkabısını giysin, ablasıyla buluşsun, gaz kokusu var mı diye dikkat edip merdivenden insinler.', tone:'ok', end:'Cam kırıklarına basmadılar. Gaz kokusu yoktu, ablası gaz ve elektriği kapattı. (Koku olsaydı hiçbir düğmeye dokunmadan çıkarlardı.) Çantayı alıp merdivenden indiler ve toplanma alanına vardılar.'},
     {t:'Hiç vakit kaybetmeden asansörle insinler.', tone:'risk', end:'Yerde cam var, önce ayakkabı giyilmeli. Artçı sarsıntıda ya da elektrik kesilince asansörde mahsur kalabilirler. Önce ayakkabı, sonra merdiven!'}]},
   {t:'Salondaki ablasının yanına koşsun.', r:'Yer sallanırken koşmak çok zor. Elif sendeledi ve kapının kenarına tutundu. Ablası salondan "Olduğun yerde çök!" diye seslendi.',
    q:'Sarsıntı sürüyor. Ne yapsın?', opts:[
     {t:'Ablasını dinleyip olduğu yerde duvar dibinde çöksün, başını korusun.', tone:'ok', end:'Koridorda altına girecek eşya yoktu. Duvar kenarında çöküp küçüldü ve başını kapattı. Sarsıntı bitince iki kardeş buluştu.'},
     {t:'Koşmaya devam etsin.', tone:'risk', end:'Sarsıntıda yaralanmaların çoğu düşmekten ve devrilen eşyalardan olur. Kısa bir mesafe bile risklidir. Önce korun, sonra buluş.'}]},
   {t:'Dış kapıyı açıp merdivenlere çıksın.', r:'Elif kapıyı açtı. Merdiven boşluğu sallanıyor, yukarıdan sıva tozu dökülüyor.',
    q:'Kapının eşiğinde duruyor. Ne yapsın?', opts:[
     {t:'Merdivene çıkmasın, içeride duvar dibinde Çök-Kapan yapsın.', tone:'ok', end:'Son anda doğru karar! Merdivenler sarsıntı sırasında en riskli yerlerdendir. Sarsıntı bitince güvenle indi.'},
     {t:'Hızlı olursa inebileceğini düşünüp koşsun.', tone:'risk', end:'Sarsıntı sırasında merdivende düşmek çok kolaydır. Merdiven, sarsıntı bittikten sonra kullanılır.'}]}],
  ask:'Sizin evinizin mutfağında sarsıntı olsa hangi eşyadan uzak dururdunuz? Nereye çökerdiniz?'},

 {tab:'🔔 Yangın alarmı', title:'Teneffüste Yangın Alarmı',
  intro:'Teneffüste Kerem ve Nil sınıfta resim yapıyor. Yangın alarmı çalmaya başlıyor. Kerem "Kesin tatbikattır, resmi bitirelim" diyor.',
  q:'Nil ne yapsın?',
  opts:[
   {t:'Alarmı gerçek saysın, eşyaları bırakıp Kerem ile çıkışa yönelsin.', r:'İkisi kapıya geldi. Sınıfın kapısı kapalı ve koridordan yanık kokusu geliyor.',
    q:'Kapıyı nasıl açsınlar?', opts:[
     {t:'Önce elin tersiyle kapının sıcak olup olmadığını kontrol etsinler. Soğuksa yavaşça açsınlar.', tone:'ok', end:'Kapı soğuktu, koridorda ince bir duman vardı. Eğilerek çıkışa gittiler ve toplanma yerinde öğretmenlerine "Buradayız" dediler.'},
     {t:'Hiç bakmadan hızla açıp koşsunlar.', tone:'risk', end:'Kapının arkasında ateş ya da yoğun duman olabilir. Isınmış kapı açılmaz! Bir saniyelik kontrol çok şeyi değiştirir.'}]},
   {t:'Pencereden bakıp başkaları çıkıyor mu diye beklesin.', r:'Bahçeye çıkan sınıfları gördüler. Bu arada kapının altından duman girmeye başladı ve kapı ısındı.',
    q:'Artık kapıdan çıkamıyorlar. Ne yapsınlar?', opts:[
     {t:'Kapıyı kapalı tutup altına nemli bez koysunlar, pencereden seslenip yerlerini bildirsinler.', tone:'ok', end:'Nemli bez dumanı yavaşlattı. Bahçedeki öğretmen onları gördü, 112\'ye hangi katta olduklarını söyledi. İtfaiye onları aldı.'},
     {t:'Dolabın içine saklansınlar.', tone:'risk', end:'Saklananı bulmak çok zordur ve duman dolaba da girer. Yangında saklanılmaz, görünür olunur ve ses verilir.'}]},
   {t:'Önce çantasını, montunu ve boyalarını toplasın.', r:'Toplanmak üç dakika sürdü. Koridora çıktıklarında duman göz hizasına inmişti.',
    q:'Çıkış levhası ileride. Nasıl ilerlesinler?', opts:[
     {t:'Çantaları bırakıp ağız ve burunlarını kapatarak emekleyerek ilerlesinler.', tone:'ok', end:'Duman yukarıda toplanır, yere yakın hava daha temizdir. Emekleyerek çıktılar. Kaybettikleri üç dakikayı da unutmadılar!'},
     {t:'Çantalarla ayakta koşsunlar.', tone:'risk', end:'Ayakta en yoğun dumanı solurlar ve önlerini göremezler. Hiçbir çanta bir nefesten değerli değildir.'}]}],
  ask:'"Nasılsa tatbikattır" demek neden tehlikeli bir alışkanlık olabilir?'},

 {tab:'🌧️ Bodruma dolan su', title:'Bodruma Dolan Su',
  intro:'Saatlerdir yağmur yağıyor. Can\'ın bisikleti apartmanın bodrumunda. Kapıdan bakınca suyun merdivenin ilk basamağına geldiğini görüyor.',
  q:'Can ne yapsın?',
  opts:[
   {t:'Bodruma inmesin, bir büyüğe haber verip yukarı katta kalsın.', r:'Annesi yöneticiyi aradı. Sokakta da su yükseliyor. Alt kattaki Hatice Teyze yalnız yaşıyor.',
    q:'Hatice Teyze için ne yapılabilir?', opts:[
     {t:'Can yukarıda kalıp onu telefonla arasın, annesi ve yönetici yukarı çıkmasına yardım etsin.', tone:'ok', end:'Hatice Teyze ilaçlarını alıp yukarı çıktı. Su çekilene kadar birlikte beklediler, radyodan duyuruları dinlediler.'},
     {t:'"Nasılsa kendi çıkar" deyip beklesinler.', tone:'risk', end:'Yaşlılar, bebekler ve engelli kişiler afette daha çok desteğe ihtiyaç duyar. Belki kapıyı duymadı, belki tek başına çıkamıyor.'}]},
   {t:'Hızla inip bisikleti alsın, su daha az.', r:'Can üç basamak indi. Su soğuk ve bulanık, dibi görünmüyor. Duvarda bir priz var.',
    q:'Bisiklet beş adım ötede. Ne yapsın?', opts:[
     {t:'Hemen geri dönüp yukarı çıksın.', tone:'ok', end:'Doğru yerde vazgeçti. Su aniden yükselebilir, suya değen elektrik çarpabilir. Bisiklet yenilenir, Can yenilenmez.'},
     {t:'Beş adım daha gitsin.', tone:'risk', end:'Su basan bodrum en tehlikeli yerlerden biridir: elektrik, ani su ve su basıncıyla açılmayan kapı. Hiçbir eşya için girilmez.'}]},
   {t:'Babasına "Arabayı garajdan çıkar" desin.', r:'Babası anahtarı aldı. Garajın çıkışında su tekerleklerin yarısına gelmiş.',
    q:'Can ne desin?', opts:[
     {t:'"Baba, araba kalsın, yukarı çıkalım" desin.', tone:'ok', end:'Babası durdu ve "Haklısın" dedi. Yetişkinler de telaşla yanılabilir. Bir çocuğun sakin sözü işe yarar.'},
     {t:'"Hızlı sürersen geçersin" desin.', tone:'risk', end:'Akan su otomobili sürükleyebilir. Sel suyuna araçla girilmez, sel alanından araçla kaçmaya çalışılmaz.'}]}],
  ask:'Çok sevdiğiniz bir eşya su altında kalıyor. Geri dönmemek neden zor? Kendinize ne söylerdiniz?'},

 {tab:'⛰️ Çatlayan yol', title:'Yayla Yolundaki Çatlak',
  intro:'Defne, dedesinin yamaçtaki evinde. İki gündür yağmur var. Sabah bahçe yolunda yeni bir çatlak görüyor. Evin kapısı da dün kapanırken bugün sıkışıyor.',
  q:'Defne ne yapsın?',
  opts:[
   {t:'Gördüklerini hemen dedesine göstersin.', r:'Dedesi çatlağa baktı ve kaşlarını çattı: "Bu dün yoktu." Yamaçtan küçük taşlar yuvarlanıyor.',
    q:'Ne yapsınlar?', opts:[
     {t:'Evden ayrılıp kayma yolunun dışında, güvenli bir yere gitsinler, 112\'ye ve komşulara haber versinler.', tone:'ok', end:'Yeni çatlak ve sıkışan kapı, toprağın hareket ettiğini gösterebilir. Erken ayrıldılar, komşular da uyarıldı. Ekipler gelip yamacı inceledi.'},
     {t:'Yağmur dinsin diye evde beklesinler.', tone:'risk', end:'Heyelan yağmur durduktan sonra da olabilir. Belirti görüldüğünde beklenmez, bölgeden uzaklaşılır.'}]},
   {t:'Çatlağın fotoğrafını çekmek için yaklaşsın.', r:'Defne eğilince toprağın hafifçe oynadığını hissetti.',
    q:'Şimdi ne yapsın?', opts:[
     {t:'Hemen geri çekilsin ve büyüklere haber versin.', tone:'ok', end:'Fotoğraf yoktu ama bilgi vardı. Yerini tarif etti, herkes o yoldan uzak durdu.'},
     {t:'Bir kare daha çeksin.', tone:'risk', end:'Oynayan toprak her an kayabilir. Hiçbir fotoğraf için tehlikeli yerde durulmaz.'}]},
   {t:'"Eski evdir, olur öyle" deyip kahvaltıya otursun.', r:'Kahvaltıda bahçe duvarının da eğildiğini gördüler. Artık üç belirti var.',
    q:'Defne ne desin?', opts:[
     {t:'"Çatlak, kapı ve duvar: üçü birden rastlantı olmaz, çıkalım" desin.', tone:'ok', end:'Belirtileri birleştirmek dedektiflik gibidir! Aile zamanında evden ayrıldı ve yetkililere haber verdi.'},
     {t:'Büyükler bir şey demedi diye sussun.', tone:'risk', end:'Belki kimse üç belirtiyi birden görmedi. Güvenlik konusunda fark ettiğini söylemek her yaşta görevdir.'}]}],
  ask:'Yetişkinler sizi ciddiye almazsa fark ettiğiniz tehlikeyi nasıl anlatırsınız?'},

 {tab:'⚡ Sahada fırtına', title:'Sahada Şimşek',
  intro:'Okul bahçesinde maçın en heyecanlı anı. Gökyüzü karardı, uzaktan gök gürültüsü geliyor. Sahanın kenarında tek başına büyük bir ağaç var.',
  q:'Takım ne yapsın?',
  opts:[
   {t:'Maçı bırakıp okul binasına girsinler.', r:'Herkes içeri girdi. Cam kenarı şimşek izlemek için çok güzel görünüyor.',
    q:'İçeride nerede dursunlar?', opts:[
     {t:'Pencerelerden uzakta, sınıfın iç tarafında.', tone:'ok', end:'Rüzgâr bahçedeki bir dalı cama çarptı. Kimse cam kenarında değildi. Gök gürültüsü kesildikten sonra yarım saat daha beklediler, sonra maça döndüler.'},
     {t:'Pencerenin hemen önünde.', tone:'risk', end:'Şiddetli rüzgâr camı kırabilir. Fırtınada pencereden uzak durulur, şimşek uzaktan da izlenir.'}]},
   {t:'Islanmamak için büyük ağacın altına toplansınlar.', r:'Ağacın altı kuru. Ama bir şimşek daha çaktı ve gürültü bu kez hemen geldi.',
    q:'Ne yapsınlar?', opts:[
     {t:'Islanmayı göze alıp sağlam binaya gitsinler.', tone:'ok', end:'Sırılsıklam ama güvendeler. Yıldırım çoğu zaman yüksek ve tek duran şeylere düşer. O ağaç sahadaki en yanlış yerdi.'},
     {t:'Ağacın gövdesine sokulsunlar.', tone:'risk', end:'Açık alanda tek duran ağaç yıldırım için hedeftir. Islanmak, orada durmaktan çok daha iyidir.'}]},
   {t:'Son golü atıp öyle girsinler.', r:'Beş dakika daha oynadılar. Rüzgâr kaleyi salladı, tabela gıcırdıyor.',
    q:'Kaptan ne desin?', opts:[
     {t:'"Skoru yazıyorum, hemen içeri!" desin.', tone:'ok', end:'Skor deftere yazıldı, kimse hakkını kaybetmedi. İyi kaptan, oyunu ne zaman durduracağını bilir.'},
     {t:'"Golü atan kazanır, devam!" desin.', tone:'risk', end:'Açık alan, devrilebilecek kale ve tabela: üç risk bir arada. Gök gürültüsünü duyuyorsan yıldırım sana da ulaşabilir.'}]}],
  ask:'Eğlenceli bir şeyi yarıda bırakmak zor. Arkadaşlarınızı kızdırmadan nasıl ikna edersiniz?'},

 {tab:'👃 Gaz kokusu', title:'Mutfaktan Gelen Koku',
  intro:'Aylin okuldan döndü. Evde küçük kardeşi Mete var, büyükleri markete gitmiş. Mutfaktan keskin bir gaz kokusu geliyor. Ev loş.',
  q:'Aylin ilk ne yapsın?',
  opts:[
   {t:'Işığı açmadan Mete\'yi alıp hemen dışarı çıksın.', r:'İkisi apartmanın önünde. Aylin\'in telefonu cebinde. Kapıcı "Ne oldu?" diye soruyor.',
    q:'Şimdi ne yapsın?', opts:[
     {t:'Evden uzakta 112\'yi arasın, kapıcıdan komşuları zile basmadan uyarmasını istesin.', tone:'ok', end:'Ekip geldi, gazı kapattı, evi havalandırdı. Aylin ışığa ve zile dokunmadığı için kıvılcım çıkmadı.'},
     {t:'Geri dönüp ocağı kontrol etsin.', tone:'risk', end:'Gaz dolu eve geri girilmez. Kontrol etmek ekiplerin işidir. Aylin zaten en önemli işi yaptı: Dışarı çıktı.'}]},
   {t:'Kokunun nereden geldiğini görmek için ışığı yaksın.', r:'Elini düğmeye uzattı, sonra duraksadı. Okulda "gaz kokusu varsa düğmeye dokunma" denmişti.',
    q:'Ne yapsın?', opts:[
     {t:'Elini çeksin, Mete\'yi alıp dışarı çıksın.', tone:'ok', end:'Öğrendiği bir cümle işe yaradı. Elektrik düğmesi küçük bir kıvılcım çıkarabilir, gaz da onunla tutuşabilir.'},
     {t:'Bir kerelik açsın, hemen kapatır.', tone:'risk', end:'Açmak da kapatmak da kıvılcım çıkarabilir. Gaz kokusunda düğmeye, zile, çakmağa dokunulmaz.'}]},
   {t:'Annesini evin içinden telefonla arasın.', r:'Annesi telefonu açtı. Koku artıyor, Mete "Başım ağrıyor" diyor.',
    q:'Annesi ne desin, Aylin ne yapsın?', opts:[
     {t:'Konuşmayı bırakıp ikisi de dışarı çıksın, sonra yeniden arasın.', tone:'ok', end:'Gazlı evde telefonla oyalanılmaz, elektrikli hiçbir şey kullanılmaz. Önce çıkılır, sonra aranır. Dışarıda annesini ve 112\'yi aradı.'},
     {t:'Annesi gelene kadar odada beklesinler.', tone:'risk', end:'Gaz içeride birikmeye devam eder. Beklenecek yer evin içi değil, dışarısıdır.'}]}],
  ask:'Gaz kokusunda dokunmamamız gereken neler var? Birlikte beş tane sayalım.'}
],

dramas: [
 {t:'🔔 Skeç 3: Tatbikatın Yıldızı', roles:'Öğretmen, Ela, Berk, Sinan', lines:[
  ['Öğretmen','Birazdan tatbikat yapacağız. Zil çalınca deprem oluyormuş gibi davranacağız.'],
  ['Berk','(Fısıldayarak) Öf, yine mi! Ben sıranın altında resim çizerim.'],
  ['Sinan','(Heyecanla) Ben de herkesi güldürürüm!'],
  ['DUR','Seyirci: Berk ve Sinan böyle yaparsa sınıfta ne olur?'],
  ['Ela','Geçen yıl ben de gülmüştüm. Sonra gerçekten sallandık. Vücudum ne yapacağını biliyordu, çünkü burada denemiştik.'],
  ['Öğretmen','Zil çalıyor! (Herkes Çök-Kapan-Tutun yapar, öğretmen "Sarsıntı bitti" diyene kadar bekler.)'],
  ['Berk','(Kalkar) Sessiz olunca seni duyabildik öğretmenim.'],
  ['Sinan','Bir daha yapalım mı? Bu kez süre tutalım!']],
  ask:'Tatbikatı ciddiye almak neden arkadaşına da yardım etmektir?'},
 {t:'📍 Skeç 4: Toplanma Alanında Eksik Var', roles:'Öğretmen, Yoklama Görevlisi Ada, Mert, Zehra', lines:[
  ['Öğretmen','Toplanma alanındayız. Ada, yoklama listesini okur musun?'],
  ['Ada','Mert burada, Zehra burada... Yusuf? Yusuf yok!'],
  ['Mert','(Okula doğru döner) Ben gidip bakayım, hemen dönerim!'],
  ['DUR','Seyirci: Mert binaya geri dönmeli mi? Yusuf\'u başka nasıl bulabiliriz?'],
  ['Zehra','Dur Mert! Sen de gidersen iki kişi eksik oluruz.'],
  ['Öğretmen','Doğru. Bilgiyi görevli ekibe veriyorum: Yusuf, 5-B, en son kütüphanedeydi.'],
  ['Ada','(El sallar) Öğretmenim, Yusuf orada! 5-A\'nın sırasında bekliyor.'],
  ['Mert','Oh! Demek ki herkes önce kendi sınıfının yerine gelmeliymiş.']],
  ask:'"Buradayım" demek neden bu kadar önemli?'},
 {t:'📱 Skeç 5: Telefon Çekmiyor', roles:'Anne, Baba, İpek, Efe (şehir dışındaki dayı sesiyle de oynar)', lines:[
  ['Anne','(Toplanma alanında) Babanıza ulaşamıyorum, hatlar dolu.'],
  ['İpek','Herkes aynı anda arıyor. Defalarca aramayalım.'],
  ['DUR','Seyirci: Aramak yerine ne yapabilirler?'],
  ['Efe','Planımız var! Kısa mesaj atalım: "Üçümüz iyiyiz, okul bahçesindeyiz."'],
  ['Anne','Bir de Ankara\'daki dayınıza yazalım. Şehir dışındaki kişimiz o.'],
  ['Efe','(Dayı sesiyle) "Mesajını aldım. Baban da bana yazdı, iyi. Size doğru yürüyor."'],
  ['Baba','(Gelir, sarılır) Buluşma yerimizi bildiğim için hiç aramadan geldim!']],
  ask:'Sizin ailenizin şehir dışındaki iletişim kişisi kim olabilir?'},
 {t:'🕵️ Skeç 6: "Duydunuz mu?"', roles:'Lara, Emir, Teyze, Haber Dedektifi Su', lines:[
  ['Lara','(Telefona bakar) Aaa! "Bu gece saat 3\'te büyük deprem olacak, herkese gönder" yazıyor!'],
  ['Emir','Hemen sınıf grubuna atıyorum!'],
  ['Teyze','(Telaşla) Ne? Bavulları toplayayım!'],
  ['DUR','Seyirci: Bu mesajda sizi şüphelendiren ne var?'],
  ['Su','Üç soru soracağım. Bir: Kim yazmış? İki: AFAD\'ın sitesinde var mı? Üç: Neden "herkese gönder" diyor?'],
  ['Emir','Yazan belli değil... AFAD\'da da yok.'],
  ['Su','Zaten depremin gününü ve saatini kimse önceden bilemez.'],
  ['Teyze','(Oturur) Az kalsın boşuna korkup herkesi korkutacaktım.'],
  ['Lara','Göndermiyorum. "Doğru değil, AFAD\'a bakın" yazıyorum.']],
  ask:'Korkutucu bir mesaj gelince ilk 10 saniyede ne yapmalıyız?'}
],

orders: [
 {tab:'🏚️ Deprem', title:'Deprem başladı ve bitti: sırala', steps:['Çök-Kapan-Tutun yap','Sarsıntının bitmesini bekle','Ayakkabını giy, afet çantanı al','Merdivenden in, asansöre binme','Toplanma alanında ailenle buluş'], why:'Önce korunuruz, sonra çıkarız. Sarsıntı sürerken yer değiştirmek en büyük hatadır.'},
 {tab:'🔥 Yangın', title:'Okulda duman var: sırala', steps:['Öğretmenine ve çevrendekilere haber ver','Kapının sıcak olup olmadığını kontrol et','Koridordaki alarma basıp eğilerek çıkışa ilerle','Toplanma yerinde yoklamaya katıl'], why:'Önce haber verilir. Isınmış kapı açılmaz. Dumanda yere yakın hava daha temizdir.'},
 {tab:'👕 Giysi tutuştu', title:'Giysisi alev alan biri: sırala', steps:['Dur, sakın koşma','Yere yat, yüzünü ellerinle kapat','Yuvarlan','112\'yi arat, yanan yere serin musluk suyu tut'], why:'Koşmak ateşi büyütür. Dur - Yere Yat - Yuvarlan! Yanığa buz, diş macunu ya da yoğurt sürülmez.'},
 {tab:'📞 112', title:'112\'yi arıyorsun: sırala', steps:['Güvenli bir yere geç','112\'yi ara, ne olduğunu söyle','Açık adresi ve yakındaki bilinen yeri söyle','Soruları yanıtla','"Kapatabilirsin" denince kapat'], why:'Önce kendi güvenliğin. Telefonu erken kapatırsan ekip eksik bilgiyle yola çıkar.'},
 {tab:'🌊 Sahilde deprem', title:'Sahildesin ve güçlü bir sarsıntı oldu: sırala', steps:['Çök-Kapan yapıp sarsıntıyı bekle','Sahilden uzaklaş','Yüksek bir yere çık','Yetkililer "güvenli" diyene kadar inme'], why:'Tsunami birden çok dalgayla gelebilir. İlk dalga geçti diye geri dönülmez.'},
 {tab:'🏠 Aile planı', title:'Aile afet planı yapıyoruz: sırala', steps:['Evdeki tehlikeleri bulun','Devrilebilecek eşyaları sabitleyin','Çantayı hazırlayın, toplanma alanını öğrenin','Birlikte tatbikat yapın','Altı ayda bir gözden geçirin'], why:'Önce bul, sonra azalt, sonra hazırlan. Denenmemiş plan yalnızca kâğıttır.'}
],

rooms: [
 {tab:'🛏️ Yatak odası', title:'Yatak odası',
  svg:`<svg viewBox="0 0 800 450" aria-hidden="true"><rect width="800" height="330" fill="#fbe3bd"/><rect y="330" width="800" height="120" fill="#c89562"/><rect y="324" width="800" height="8" fill="#a8743f"/>
   <rect x="50" y="50" width="170" height="150" rx="6" fill="#fff"/><rect x="60" y="60" width="150" height="130" fill="#9bd8f5"/><path d="M135 60v130M60 125h150" stroke="#fff" stroke-width="8"/>
   <rect x="30" y="225" width="16" height="170" fill="#7b4a22"/><rect x="36" y="290" width="270" height="70" rx="10" fill="#3f7fc4"/><rect x="46" y="262" width="80" height="38" rx="12" fill="#fff"/><rect x="296" y="280" width="14" height="115" fill="#7b4a22"/><rect x="36" y="355" width="270" height="16" fill="#7b4a22"/>
   <rect x="240" y="150" width="160" height="12" fill="#7b4a22"/><rect x="250" y="100" width="55" height="50" fill="#b7791f"/><path d="M250 116h55" stroke="#8a5a12" stroke-width="4"/><path d="M325 150v-34q0-12 12-12h10q12 0 12 12v34z" fill="#2f8f83"/><circle cx="380" cy="136" r="14" fill="#d9534f"/>
   <rect x="340" y="312" width="80" height="72" fill="#9a6330"/><path d="M340 346h80" stroke="#7b4a22" stroke-width="4"/><rect x="352" y="296" width="42" height="14" rx="4" fill="#333"/><path d="M394 292l16-5v32l-16-5z" fill="#ffd400"/><path d="M345 410q0-16 18-16l22 8q12 2 12 12v6h-52z" fill="#d9534f"/>
   <rect x="455" y="110" width="125" height="255" fill="#8a5a2b"/><path d="M517 110v255" stroke="#5e3b18" stroke-width="4"/><circle cx="507" cy="240" r="5" fill="#ffd400"/><circle cx="527" cy="240" r="5" fill="#ffd400"/><rect x="465" y="62" width="100" height="48" rx="8" fill="#5b4bb3"/><rect x="500" y="52" width="30" height="12" rx="5" fill="none" stroke="#3c3183" stroke-width="5"/>
   <rect x="640" y="95" width="115" height="260" fill="#d7a86e"/><rect x="652" y="110" width="91" height="100" fill="none" stroke="#a8743f" stroke-width="4"/><circle cx="738" cy="235" r="7" fill="#5e3b18"/><rect x="622" y="305" width="75" height="75" fill="#e0b070" stroke="#a8743f" stroke-width="4"/><rect x="690" y="325" width="62" height="58" fill="#cf9650" stroke="#a8743f" stroke-width="4"/><circle cx="660" cy="292" r="17" fill="#2f8f83"/></svg>`,
  spots:[
   {x:4,y:9,w:25,h:37,n:'Yatağın üstündeki pencere',risk:true,t:'Kırılan cam yatağa düşebilir. Yatak pencereden uzağa çekilmeli.'},
   {x:29,y:20,w:22,h:17,n:'Yatağın ucundaki raf',risk:true,t:'Ağır kutu ve vazo aşağı düşebilir. Ağır eşyalar alt raflara konur.'},
   {x:57,y:9,w:16,h:16,n:'Dolabın üstündeki bavul',risk:true,t:'Dolap üstüne ağır eşya konmaz. Sarsıntıda ilk düşenlerden biri odur.'},
   {x:57,y:26,w:16,h:55,n:'Uzun dolap',risk:true,t:'Duvara sabitlenmemiş uzun dolap devrilebilir. Büyükler L demiri ile sabitlemeli.'},
   {x:77,y:60,w:18,h:26,n:'Kapının önündeki kutular',risk:true,t:'Çıkış yolu her zaman boş kalmalı.'},
   {x:42,y:63,w:11,h:32,n:'Başucundaki fener ve ayakkabı',risk:false,t:'Karanlıkta yol gösterir, cam kırıklarından korur. Aferin bu odanın sahibine!'}]},
 {tab:'🏫 Sınıf', title:'Sınıf',
  svg:`<svg viewBox="0 0 800 450" aria-hidden="true"><rect width="800" height="320" fill="#dff0e6"/><rect y="320" width="800" height="130" fill="#b9a38a"/><rect y="314" width="800" height="8" fill="#94806a"/>
   <rect x="30" y="50" width="150" height="130" rx="6" fill="#fff"/><rect x="40" y="60" width="130" height="110" fill="#9bd8f5"/><path d="M105 60v110" stroke="#fff" stroke-width="8"/><rect x="24" y="180" width="164" height="12" fill="#fff"/><path d="M60 180l6-32h32l6 32z" fill="#c2562e"/><circle cx="82" cy="130" r="22" fill="#2f8f4e"/><path d="M120 180l5-26h26l5 26z" fill="#c2562e"/><circle cx="138" cy="138" r="17" fill="#3da35d"/>
   <rect x="215" y="100" width="85" height="215" fill="#d7a86e"/><circle cx="288" cy="215" r="6" fill="#5e3b18"/><rect x="215" y="62" width="85" height="28" rx="5" fill="#0f8a4b"/><text x="257" y="82" font-size="18" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">ÇIKIŞ</text>
   <rect x="330" y="60" width="240" height="130" rx="6" fill="#1f5f4a" stroke="#8a5a2b" stroke-width="8"/><text x="450" y="135" font-size="28" text-anchor="middle" fill="#fff" font-family="sans-serif">Afet Bilinci</text>
   <g transform="rotate(4 700 330)"><rect x="630" y="95" width="125" height="238" fill="#8a5a2b"/><rect x="640" y="105" width="105" height="62" fill="#5e3b18"/><rect x="640" y="177" width="105" height="62" fill="#5e3b18"/><rect x="640" y="249" width="105" height="74" fill="#5e3b18"/><path d="M648 167v-48h14v48zM666 167v-54h12v54zM682 167v-44h16v44z" fill="#ffd400"/><path d="M648 239v-50h18v50zM670 239v-42h14v42zM700 239v-52h14v52z" fill="#e06b5f"/><circle cx="690" cy="60" r="30" fill="#4aa3df"/><path d="M676 45q14 8 6 22t14 14" stroke="#3da35d" stroke-width="9" fill="none"/><rect x="676" y="88" width="28" height="8" fill="#333"/></g>
   <rect x="330" y="270" width="110" height="14" fill="#c98f4e"/><path d="M340 284v66M430 284v66" stroke="#555" stroke-width="8"/><rect x="480" y="270" width="110" height="14" fill="#c98f4e"/><path d="M490 284v66M580 284v66" stroke="#555" stroke-width="8"/>
   <rect x="200" y="365" width="62" height="58" rx="14" fill="#d9534f"/><rect x="215" y="390" width="32" height="22" rx="5" fill="#a83a36"/><rect x="275" y="375" width="62" height="52" rx="14" fill="#3f7fc4"/><rect x="290" y="396" width="32" height="20" rx="5" fill="#2b5c93"/></svg>`,
  spots:[
   {x:5,y:23,w:16,h:20,n:'Pencere önündeki saksılar',risk:true,t:'Saksılar düşüp kırılabilir. Yere ya da alçak, sabit bir yere alınmalı.'},
   {x:78,y:22,w:18,h:54,n:'Eğik duran kitaplık',risk:true,t:'Duvara sabitlenmemiş. Okul idaresine haber verilmeli.'},
   {x:80,y:4,w:14,h:18,n:'Kitaplığın tepesindeki küre',risk:true,t:'Ağır ve yuvarlak eşyalar yüksekte durmaz, aşağı inmeli.'},
   {x:24,y:79,w:20,h:18,n:'Çıkış yolundaki çantalar',risk:true,t:'Tahliyede takılıp düşmeye yol açar. Çantalar sıranın altında ya da askıda durmalı.'},
   {x:26,y:12,w:12,h:59,n:'Çıkış kapısı ve levhası',risk:false,t:'Levha görünüyor. Kapının önü de böyle açık kalmalı.'},
   {x:41,y:58,w:33,h:21,n:'Sağlam sıralar',risk:false,t:'Sarsıntıda sıranın yanında ya da altında, ayaklarına sıkışmadan Çök-Kapan-Tutun yapılır.'}]}
],

moves: [
 ['🙋 Hazırım!','Cümle doğruysa bir adım öne çıkıp "Hazırım!" deyin. Yanlışsa kollarınızı çapraz yapın ve doğrusunu söyleyin.',['Sarsıntı sürerken merdivenlerden inilir.','Isınmış kapı açılmaz.','Yangında asansör en hızlı kaçış yoludur.','Toplanma alanında önce yoklama verilir.','Sel suyunun içinden yavaşça yürünür.','Dumanda eğilerek ilerlenir.','Gaz kokusunda ışık yakılmaz.','Güçlü sarsıntıdan sonra sahilde beklenir.','Şimşek çakarken tek ağacın altına girilmez.','Afette kısa mesaj, aramaktan daha iyidir.']],
 ['📸 Donuk Fotoğraf','3-4 kişilik gruplar 20 saniyede konuşmadan heykel olsun. Sınıf ne yaptığınızı tahmin etsin!',['Sıra yanında Çök-Kapan-Tutun','Dumanlı koridorda ilerleyen ekip','Afet çantası hazırlayan aile','Komşusuna yardım eden çocuklar','Toplanma alanında yoklama','Dolabı duvara sabitleyen usta ve yardımcısı']],
 ['🧭 Dört Köşe','Sınıfın dört köşesi dört cevap olsun. Köşenize yürüyün ve neden orayı seçtiğinizi anlatın!',['Çantaya yalnız bir eşya daha sığıyor? Su · Fener · Düdük · Radyo','Afette en zor görev hangisi? Sakin kalmak · Beklemek · Haber vermek · Yardım etmek','Ailede hangi görevi alırdın? Çanta · Vanalar için hatırlatma · Mesaj yazma · Kardeşe eşlik']]
],

rumors: [
 ['Bu gece 03.00\'te büyük deprem olacak! Herkese gönder!','Bilinmeyen numara',false,'Depremin gününü ve saatini kimse önceden bilemez. "Herkese gönder" sözü de bir uyarı işaretidir.'],
 ['Yarın ilimizde kuvvetli yağış bekleniyor. Sarı uyarı verildi.','Meteoroloji Genel Müdürlüğü resmî sitesi',true,'Kaynak resmî ve bilgi açık. Tarihine de bakıp paylaşabiliriz.'],
 ['Baraj patlamış, kuzenimin arkadaşı görmüş, kaçın!','Sınıf grubu',false,'"Birinin arkadaşı görmüş" kaynak değildir. Önce Valilik ya da AFAD duyurusuna bakılır.'],
 ['İlçemizdeki toplanma alanlarının listesi e-Devlet\'te sorgulanabilir.','AFAD resmî hesabı',true,'Herkesin işine yarayan, resmî ve doğrulanabilir bilgi.'],
 ['(Yanan orman fotoğrafı, arkada "EXIT" yazılı bir tabela) "Şu an bizim mahalle!!!"','Sosyal medya hesabı',false,'Tabela yabancı dilde! Fotoğraf başka bir ülkeden ya da eski olabilir. Ayrıntıya bakmak iyi dedektifliktir.'],
 ['Yardım için bu bağlantıya kart bilgilerini yaz, çok acil!','"Resmî Afet Yardım" adlı, dün açılmış hesap',false,'Afette dolandırıcılar da çıkar. Bağlantıya dokunma, bir büyüğe göster.'],
 ['Okulumuz yarın fırtına nedeniyle tatil.','Valiliğin resmî sitesindeki duyuru',true,'Tatil kararını Valilik duyurur. Duyuruyu kendi gözünle gördüysen paylaşabilirsin.'],
 ['112\'yi arayıp hattın çalışıp çalışmadığını deneyin!','Zincir mesaj',false,'112 denemek için aranmaz. Boş yere meşgul edilen hat, gerçekten yardım bekleyeni bekletir.']
]
};
