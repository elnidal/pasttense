/* 6. Sınıf Ahlak ve Vatandaşlık · olaylar, dramalar ve oyunlar
   Olay fikirlerinin bir bölümü Antigravity ile birlikte geliştirildi (raporlar/antigravity-oneri.md). */
window.AHLAK = {
stories: [
 {tab:'🔬 Çatlayan cam', title:'Çatlayan Mikroskop Camı',
  intro:'Fen dersinde Umut yanlışlıkla mikroskobun camını çatlattı. Bunu bir tek sen gördün. Öğretmen soruyor: "Kim yaptı? Öğrenemezsem deney saatini kısaltacağım." Umut başını eğdi, sana bakıyor.',
  q:'Ne yaparsın?',
  opts:[
   {t:'Şimdilik susar, teneffüste Umut\'la konuşurum.', r:'Umut "Annemler çok kızar, herkes bana güler" dedi. Elleri titriyor. Öteki sınıf arkadaşların kısalan deney saatine üzülüyor.', q:'Umut\'a ne dersin?', opts:[
     {t:'"Öğretmene birlikte gidelim, yanında dururum."', end:'Umut anlatırken sesi titredi ama anlattı. Öğretmen "Kaza olur, saklamak zorlaştırır" dedi. Deney saati geri geldi. Umut, yanında biri olunca cesaret etmenin kolaylaştığını söyledi.'},
     {t:'"Yarına kadar sen söylemezsen ben söyleyeceğim."', end:'Umut önce kızdı, sonra ertesi sabah kendi gitti. Sınıf deney saatini geri aldı. Aranızdaki soğukluk bir hafta sürdü.'}]},
   {t:'Öğretmene o anda gördüğümü söylerim.', r:'Sınıfın saati kurtuldu. Ama Umut herkesin önünde kıpkırmızı oldu ve "Bana bir fırsat bile vermedin" dedi.', q:'Bundan sonra?', opts:[
     {t:'Umut\'a gidip "Doğruyu söyledim ama seni zor durumda bıraktım" derim.', end:'Umut hemen yumuşamadı. İki gün sonra yanına oturdu. Doğru sözün, nasıl ve nerede söylendiği de önemliymiş.'},
     {t:'Doğruyu söyledim, açıklama borcum yok derim.', end:'Sözün doğruydu, sınıf da rahatladı. Umut bir daha sana sırrını açmadı. Sence bu bedel kaçınılmaz mıydı?'}]},
   {t:'"Kimin yaptığını bırakalım, laboratuvarı hep birlikte düzenleyelim" derim.', r:'Çoğu kişi kabul etti. Ama Selin sordu: "Ben yapmadım, neden ben temizleyeyim?" Umut hâlâ susuyor.', q:'Selin\'e ne dersin?', opts:[
     {t:'"Haklısın. İsteyen katılsın, zorunlu olmasın."', end:'On iki kişi kaldı. Umut dayanışmayı görünce "Ben çatlattım, ilk dolabı ben düzenlerim" dedi.'},
     {t:'"Biz bir sınıfız, herkes kalacak."', end:'Laboratuvar düzenlendi ama Selin ve birkaç kişi kendini haksızlığa uğramış hissetti. Dayanışma zorla olunca hâlâ dayanışma mıdır?'}]}],
  ask:'Arkadaşına sadık olmak ile sınıfa karşı dürüst olmak çatışınca hangisi ağır basar? İkisini birden koruyan bir yol var mı? Öğretmenin bütün sınıfın saatini kısaltması adil miydi?'},

 {tab:'🗳️ Sınıf başkanı', title:'Oyum Kime?',
  intro:'Sınıf başkanlığı seçimi var. En yakın arkadaşın Ali aday, çok heyecanlı. Öteki aday Derya ise sınıf kitaplığı için gerçekten iyi bir plan hazırladı. Oylama gizli.',
  q:'Oyunu nasıl kullanırsın?',
  opts:[
   {t:'Ali\'ye veririm, arkadaşım bana güveniyor.', r:'Ali bir oy farkla kazandı! Bir ay geçti, kitaplık hâlâ boş. Ali "Ne yapacağımı bilmiyorum" diyor.', q:'Ne yaparsın?', opts:[
     {t:'Ali\'ye Derya\'dan yardım istemesini öneririm.', end:'Ali önce gururuna yediremedi, sonra Derya\'yı ekibe aldı. Kitaplık iki haftada kuruldu. İyi başkan her şeyi bilen değil, doğru kişiyi çağıranmış.'},
     {t:'Kimseye bir şey demem, arkadaşımı üzmek istemem.', end:'Dönem sonuna kadar kitaplık kurulmadı. Ali de sınıfın homurdandığını senden değil, başkasından duydu.'}]},
   {t:'Derya\'ya veririm, planı daha iyi.', r:'Derya kazandı. Ali yanına geldi: "Bir oyla kaybettim. Sen bana verdin, değil mi?"', q:'Ne dersin?', opts:[
     {t:'"Hayır, Derya\'nın planını beğendim. Ama arkadaşlığımız başka."', end:'Ali o gün seninle konuşmadı. Bir hafta sonra "En azından yüzüme söyledin" dedi. Arkadaşlık yara aldı ama yalan üstüne kurulmadı.'},
     {t:'"Oylama gizli, kimseye söylemiyorum."', end:'Bu senin hakkın: Oy gizlidir. Ali cevabı tahmin etti ve biraz kırıldı. Yalan söylemedin, ama konu da kapanmadı.'}]},
   {t:'İkisine "Birlikte çalışın" derim, oyumu boş atarım.', r:'Eşit oy çıktı! Boş oy attığını ağzından kaçırdın. "Karar vermekten kaçtın" diyenler var.', q:'İkinci tur yapılacak. Ne yaparsın?', opts:[
     {t:'Bu kez iki adaya da birer soru sorar, cevaba göre oy veririm.', end:'Sorunla sınıf adayların planlarını ilk kez gerçekten dinledi. Kazanan, kaybedeni yardımcı seçti.'},
     {t:'Yine boş atarım, ikisi de arkadaşım.', end:'Sonucu öteki oylar belirledi. Boş oy da bir haktır. Ama sonuçtan memnun kalmazsan ne diyebilirsin?'}]}],
  ask:'Oy verirken kişiye mi, plana mı bakmalıyız? Oy neden gizlidir?'},

 {tab:'🏀 Boş arsa', title:'Mahallenin Boş Arsası',
  intro:'Belediye mahalledeki boş arsa için öneri istiyor. Çocuklar basketbol potası, yaşlı komşular gölgelik ve bank istiyor. Yer küçük. Toplantıda söz sende.',
  q:'Neyi savunursun?',
  opts:[
   {t:'Potayı. Çocukların oynayacak başka yeri yok.', r:'Çocuklar alkışladı. Nuri Dede ayağa kalktı: "Ben de yetmiş beş yaşındayım, oturacak yerim yok. Top sesi de gece bitmiyor."', q:'Cevabın?', opts:[
     {t:'"Kenara iki bank koyalım, saat 20.00\'den sonra top oynanmasın."', end:'Kural tahtaya yazıldı, iki taraf da imzaladı. Kuralı koyanlar uyduğu için uygulamak kolay oldu.'},
     {t:'"Çoğunluk biziz, oylayalım."', end:'Oylamayı kazandınız, pota yapıldı. Nuri Dede bir daha toplantıya gelmedi. Çoğunluk kazandı. Peki azınlığın hakkını kim koruyacak?'}]},
   {t:'Bankları. Yaşlıların seçeneği daha az.', r:'Komşular teşekkür etti. Arkadaşların ise "Bizi sattın!" dedi. Bir hafta sonra yolda top oynamaya başladılar, bir araba zor durdu.', q:'Ne yaparsın?', opts:[
     {t:'Okul bahçesinin akşam açılması için müdüre dilekçe yazarım.', end:'Müdür haftada üç akşam için izin verdi. Çocuklar yer, yaşlılar gölge buldu. Bir sorunu çözerken çıkan yeni sorunu da üstlendin.'},
     {t:'"Yolda oynamayın" diye uyarırım, başka yapacağım yok.', end:'Uyarı doğruydu ama iki gün sürdü. Yasağın yanında bir seçenek olmayınca kural tutmadı.'}]},
   {t:'Alanı bölelim: yarısı pota, yarısı bank.', r:'Belediye görevlisi ölçtü: "Bölersek pota küçük, gölge dar olur. Yeni çizim de iki ay sürer."', q:'Israr eder misin?', opts:[
     {t:'Evet. İki ay beklenir, iki taraf da pay alır.', end:'Kimse istediğinin tamamını alamadı, kimse de eli boş kalmadı. İki ay boyunca çok kişi söylendi. Açılışta herkes oradaydı.'},
     {t:'Hayır. Birini buraya yapalım, öteki için yeni bir yer isteyelim.', end:'Kura çekildi, önce bank yapıldı. Belediye pota için okul yanında yer aradı. Çocuklar sözün tutulup tutulmayacağını aylarca izledi. Uzlaşma, verilen sözü tutmaya bağlıymış.'}]}],
  ask:'Eşit bölmek her zaman adil midir? Karar alırken kimin sesi duyulmadı?'},

 {tab:'🎂 Beş kişilik davet', title:'Beş Kişilik Davet',
  intro:'Evde doğum günü yapacaksın, en çok beş kişi sığar. Beş yakın arkadaşın belli. Sınıfa yeni gelen Mina ise "Doğum günlerini çok severim" dedi ve sustu.',
  q:'Ne yaparsın?',
  opts:[
   {t:'Beş yakın arkadaşımı çağırırım, doğum günü benim.', r:'Çok güzel geçti. Pazartesi fotoğraflar sınıfta konuşulurken Mina kitabına eğildi.', q:'Ne yaparsın?', opts:[
     {t:'Mina\'yı öğle arası bizimle oturmaya çağırırım.', end:'Mina o gün ilk kez uzun uzun konuştu. Herkesi her şeye çağıramazsın, ama kimseye görünmez olduğunu da hissettirmeyebilirsin.'},
     {t:'Fotoğrafları sınıfta konuşmayalım derim.', end:'Bu ince bir davranıştı. Mina yine de duydu ama arkadaşlarının dikkat ettiğini de fark etti.'}]},
   {t:'Mina\'yı çağırır, eski arkadaşım Ege\'ye durumu anlatırım.', r:'Ege "Yani ben mi çıktım?" dedi. Mina ise sevinçten yerinde duramıyor.', q:'Ege\'ye ne dersin?', opts:[
     {t:'"Seni kırdım. Cumartesi ikimiz sinemaya gidelim mi?"', end:'Ege önce burun kıvırdı, sonra geldi. Mina\'nın yeni arkadaşları oldu. Bir iyiliğin bedelini başkasına ödettiğini fark edip onardın.'},
     {t:'"Anlayış göstermen lazım, o yeni."', end:'Belki doğruydu ama Ege\'ye seçenek bırakmadı. İyilik yaparken birinden özveri istiyorsan, önce ona sorman gerekir.'}]},
   {t:'Kutlamayı parka taşır, bütün sınıfı çağırırım.', r:'Annen "Parka olur ama pasta küçülür, hediye de bekleme" dedi. Hava raporu da bulutlu.', q:'Devam mı?', opts:[
     {t:'Evet. Herkes evden bir yiyecek getirsin.', end:'Yağmur çiseledi, börekler ıslandı, herkes güldü. Hayal ettiğin gün değildi ama Mina yıllarca o günü anlattı.'},
     {t:'Vazgeçer, evde küçük bir kutlama yaparım.', end:'Beş arkadaşınla sakin bir gün geçti. Vazgeçmek de bir karardır. Mina\'yı başka bir güne davet etmeyi düşündün mü?'}]}],
  ask:'Herkesi memnun etmek mümkün müydü? Kendi isteğin ile başkasının duygusu arasında çizgiyi nereye çekersin?'},

 {tab:'🤐 Ağır sır', title:'"Kimseye Söyleme"',
  intro:'Baran sana söz verdirdi: "Kimseye söyleme." Sonra anlattı: Üst sınıftan iki kişi her gün harçlığını alıyor ve onu tehdit ediyor.',
  q:'Söz verdin. Ne yaparsın?',
  opts:[
   {t:'Sözümü tutarım ama Baran\'ı yalnız bırakmam.', r:'Teneffüslerde hep yanındasın. O iki kişi bir süre uzak durdu. Bir gün sen hastalandın ve Baran yine yalnız kaldı.', q:'Şimdi?', opts:[
     {t:'Baran\'a "Bunu ikimiz çözemeyiz, birlikte öğretmene gidelim" derim.', end:'Baran korkarak kabul etti. Rehber öğretmen dinledi, aileler çağrıldı, harçlık olayı bitti. Yanında durman ona konuşma gücü verdi.'},
     {t:'Baran\'a harçlığını saklamayı öğretirim.', end:'Birkaç gün işe yaradı, sonra tehdit arttı. Zorbalık saklanarak bitmiyor. Birini tehlikede bırakan sır, bir büyüğe söylenmelidir.'}]},
   {t:'Güvendiğim bir öğretmene anlatırım.', r:'Öğretmen hemen ilgilendi. Baran öğrenince "Söz vermiştin!" dedi.', q:'Baran\'a ne dersin?', opts:[
     {t:'"Sözümü bozdum, çünkü güvende olman daha önemliydi."', end:'Baran üç gün konuşmadı. Sonra harçlığıyla iki simit alıp birini sana uzattı. Bazı sözler, verilmemesi gereken sözlerdir.'},
     {t:'"Ben söylemedim" derim.', end:'Baran güvendeydi ama gerçeği sonradan öğrendi. Doğru işi yapıp saklamak, onu yapmaktan daha çok kırdı.'}]},
   {t:'O iki kişiyle kendim konuşurum.', r:'Sana güldüler: "Sen de mi harçlık getireceksin?" Artık ikiniz de hedefsiniz.', q:'Şimdi?', opts:[
     {t:'Hemen bir öğretmene ya da aileme anlatırım.', end:'Cesaretin değerliydi ama bu yük bir çocuğun taşıyacağı yük değildi. Büyükler devreye girince iş kısa sürede çözüldü.'},
     {t:'Arkadaş toplayıp karşılarına çıkarım.', end:'Koridorda itişme çıktı, hepiniz idareye gittiniz. Olay sonunda anlatıldı ama bu kez siz de ceza aldınız. Yardım istemek korkaklık mıydı?'}]}],
  ask:'Hangi sırlar tutulur, hangi sırlar mutlaka bir büyüğe söylenir? Aradaki farkı nasıl anlarız?'}
],

eyes: [
 {tab:'🚌 Otobüste yer', event:'Otobüs dolu. Liseli bir genç oturuyor, yaşlı bir adam ayakta. Bir yolcu yüksek sesle "Gençlik bitmiş!" diyor.',
  who:[['Oturan genç','🧑','Ayağım alçıdan yeni çıktı. Kalkarsam düşerim ama herkes bana bakıyor.'],['Yaşlı adam','👴','İki durak sonra ineceğim. Benim yüzümden kimse azar işitmesin.'],['Söylenen yolcu','🧔','Büyüklere saygı kalmadı. Biri bunu söylemeliydi.']],
  ask:'Yolcu neyi bilmiyordu? "Neden kalkmadın?" yerine ne sorabilirdi?'},
 {tab:'📚 Tek kitap', event:'Kütüphanede bir kitaptan tek kopya var. Asya onu dün ayırttı. Onur\'un ise sınavı yarın.',
  who:[['Asya','👧','Kurala uydum, bekledim. Acelesi olan hep öne geçecekse sıra neye yarar?'],['Onur','👦','Bana bir akşam yeter. Dün hastaydım, ayırtmaya gelemedim.'],['Nöbetçi','🧒','Kuralı bozarsam herkes ister. Bozmazsam biri sınavda zorlanacak.']],
  ask:'Kuralı bozmadan Onur\'a yardım etmenin bir yolu var mı?'},
 {tab:'🐈 Kedi maması', event:'Ece apartmanın önüne mama koyuyor. Birinci kattaki Sevim Hanım mamayı kaldırıyor.',
  who:[['Ece','👧','Hava buz gibi. Ben beslemezsem aç kalacaklar.'],['Sevim Hanım','👩‍🦳','Alerjim var, kapımın önünden geçerken nefesim daralıyor. Kimse sormadı bile.'],['Yönetici','🧑‍💼','Biri şikâyet ediyor, biri ağlıyor. Ortak alan için ortak karar lazım.']],
  ask:'Hem kedileri hem Sevim Hanım\'ı koruyan bir karar yazın. Mama nereye, saat kaçta, kim temizler?'},
 {tab:'🎤 Sessiz üye', event:'Sunuma beş dakika var. Grup, hiç konuşmayan Tuna\'nın adını kapaktan silmek istiyor.',
  who:[['Tuna','😶','Resimleri ben çizdim ama kimse sormadı. Tahtada sesim titriyor.'],['Grup sözcüsü','🙋','Üç akşam çalıştık. Hiçbir şey yapmayanla aynı notu almak haksızlık.'],['Öğretmen','👩‍🏫','Belki görev dağılımı en baştan konuşulmadı. İkisini de dinlemeliyim.']],
  ask:'Grup, karar vermeden önce Tuna\'ya hangi soruyu sormalıydı?'},
 {tab:'👟 Yeni ayakkabı', event:'Okula markalı ayakkabıyla gelen Kaan\'ın etrafı kalabalık. Emre konuşmadan kenara çekiliyor.',
  who:[['Kaan','😎','Hepsi ayakkabıma bakıyor. Bir kişi de "Nasılsın?" demedi.'],['Emre','😔','Ayakkabılarımı seviyorum, onlarla en güzel golümü attım. Ama şu an kimse bana bakmıyor.'],['Bir arkadaş','🤔','Güzel ayakkabı dedim, kötü bir şey demedim. Emre neden sustu?']],
  ask:'Birine değer verdiğimizi eşyasından söz etmeden nasıl gösteririz?'}
],

dramas: [
 {t:'📚 Oyun 5: Kütüphanedeki Tek Kitap (Hak ve İhtiyaç)', roles:'Asya, Onur, Nöbetçi Öğrenci', lines:[
  ['Onur','(Koşarak gelir) Bu kitap bana lazım! Sınavım yarın!'],
  ['Asya','Ama ben onu dün ayırttım. Adım listede.'],
  ['Onur','Dün hastaydım! Bir akşamlığına versen ne olur?'],
  ['Nöbetçi Öğrenci','(Listeye bakar, iç çeker) Kural belli. Ama...'],
  ['DUR','Seyirci: Nöbetçi siz olsaydınız ne derdiniz? Üç farklı öneri alın, birini oynayın!'],
  ['Asya','(Düşünür) Benim sınavım yok. Bugün okul bitene kadar beraber çalışsak?'],
  ['Onur','Gerçekten mi? Ben de sana özetimi veririm.'],
  ['Nöbetçi Öğrenci','Kitap Asya\'nın adında kalıyor. Kural da bozulmadı, kimse de açıkta kalmadı!']],
  ask:'Asya vermek zorunda mıydı? Zorunlu olmak ile gönüllü olmak arasındaki fark nedir?'},
 {t:'🐈 Oyun 6: Apartman Toplantısı (Ortak Yaşam)', roles:'Ece, Sevim Hanım, Yönetici, Seyirciden 2 komşu', lines:[
  ['Yönetici','Toplantıyı açıyorum. Konu: Kapı önündeki kedi maması.'],
  ['Ece','Kış günü nereye gitsinler? Onların sesi yok, ben konuşuyorum!'],
  ['Sevim Hanım','Benim de nefesim yok kızım! Alerjim var. Sen hiç sordun mu?'],
  ['Ece','(Şaşırır) Hayır... Bilmiyordum.'],
  ['DUR','Seyirciden iki komşu sahneye gelsin ve birer öneri söylesin. Sınıf en iyisini oylasın.'],
  ['Yönetici','Öneriyi yazıyorum. Mamanın yeri neresi, temizliği kimde?'],
  ['Sevim Hanım','Arka bahçe olursa ben de su kabını doldururum. Uzaktan severim ben onları.'],
  ['Ece','Her akşam kapları ben temizlerim. Söz!']],
  ask:'Ece ve Sevim Hanım en baştan konuşsaydı bu toplantıya gerek kalır mıydı?'},
 {t:'📱 Oyun 7: İkinci El Tablet (Dürüst Ticaret)', roles:'Satıcı Kerem, Alıcı Buse, Kerem\'in İç Sesi, Ahi Usta', lines:[
  ['Buse','Tableti çok beğendim! Hiç sorunu var mı?'],
  ['Kerem','(Duraksar) Yani... Gayet iyi çalışıyor.'],
  ['Kerem\'in İç Sesi','(Arkasından fısıldar) Şarjı yirmi dakikada bitiyor. Söylesene!'],
  ['Kerem','(İç sesine) Söylersem almaz!'],
  ['DUR','Seyirci: İç sese siz de cümle verin. Kerem\'e ne fısıldarsınız?'],
  ['Ahi Usta','(Sahnenin kenarından) Evlat, bizim çarşıda kusurunu söylemeden mal satanın pabucu dama atılırdı.'],
  ['Kerem','Buse, dur. Şarjı çabuk bitiyor. Fiyatı yarıya indiriyorum, istersen vazgeç.'],
  ['Buse','Pilini serviste değiştiririm, yine de uygun. Söylediğin için alıyorum!']],
  ask:'Buse hiç sormasaydı Kerem yine de söylemeli miydi?'},
 {t:'⚽ Oyun 8: Kırılan Cam (Sorumluluk ve Özür)', roles:'Ozan, Melis, Fatma Teyze', lines:[
  ['Ozan','(Şut çeker, şangırtı) Eyvah! Fatma Teyze\'nin camı!'],
  ['Melis','Kimse görmedi, kaçalım mı?'],
  ['Fatma Teyze','(Pencereden) Kim yaptı bunu? Yine o mavi montlu çocuk mu?'],
  ['Ozan','(Fısıldar) Mavi montlu Yiğit... O bugün gelmedi bile.'],
  ['DUR','Donuk fotoğraf! Herkes donsun. Seyirci sırayla omuzlarına dokunsun, karakter iç sesini söylesin.'],
  ['Ozan','(Öne çıkar) Teyze, ben kırdım. Yiğit burada değildi. Özür dilerim.'],
  ['Melis','Ben de oynuyordum. Ailemize de anlatalım, camı birlikte yaptıralım.'],
  ['Fatma Teyze','(Yumuşar) Cam takılır evladım. Önce şu kırıkları ben toplayayım, siz ellemeyin. Sonra bana pazardan gelirken yardım edersiniz.']],
  ask:'Sadece "özür dilerim" demek yeter miydi? İyi bir özrün üç parçası ne olabilir?'}
],

moves: [
 ['⚖️ Canlı Terazi','Sınıfın bir duvarı "Katılıyorum", karşısı "Katılmıyorum". Hayalî çizgide yerinizi alın!',['Arkadaşımın sırrını ne olursa olsun saklamalıyım.','Eşit davranmak her zaman adil davranmaktır.','Kimseye zararı yoksa bir kural esnetilebilir.','Özür dilemek, yapılan hatayı siler.','Çoğunluk isterse o karar doğrudur.','İyilik yaptıysam bunu söylemem gerekir.','Haksızlığı görüp susan da sorumludur.']],
 ['🧭 Dört Köşe','Sınıfın dört köşesi dört cevap olsun. Köşenize yürüyün, bir sözcü seçin, 30 saniyede savunun. Fikri değişen köşe değiştirebilir!',['Bir arkadaşta en önemli özellik? Dürüstlük · Sadakat · Neşe · Cesaret','Okulda ilk çözülmesi gereken sorun? Çöp · Gürültü · Dışlama · İsraf','Yanlış yapan bir arkadaşına ne yaparsın? Uyarırım · Yardım ederim · Büyüğe söylerim · Yeni çözüm','Sınıfa ortak bir bütçe verilse? Kitap · Hayvanlara mama · Gezi · Yeni çözüm','Hangisi en zor? Özür dilemek · Affetmek · Hayır demek · Yardım istemek']],
 ['📸 Donuk Fotoğraf','3-4 kişilik gruplar 20 saniyede konuşmadan heykel olsun. Sınıf hangi değeri anlattığınızı tahmin etsin!',['Birinin hakkını savunan bir grup','Yeni gelen arkadaşa yer açan bir sıra','Yaşlı bir komşunun poşetini taşıyan çocuklar','Hatasını kabul eden bir oyuncu','Ortak alanı birlikte temizleyen komşular','Önyargının yanlış çıktığı an']]
]
};
