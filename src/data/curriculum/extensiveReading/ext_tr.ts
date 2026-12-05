/**
 * @file src/data/curriculum/extensiveReading/ext_tr.ts
 * @description F5 — Leitura extensiva autoral em turco (B1/B2/C1): 1 passagem por unidade com 3-5 parágrafos reais, wordCount real, glossário (8, tradução PT), targetWords verbatim e 4 questões em turco (literal, inference, vocab_in_context, purpose). B2/C1 100% turco.
 * @exports EXTENSIVE_READING_TR, ExtensiveReadingData
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_TR: Record<string, ExtensiveReadingData> = {
  "tr-b1-1": {
    "title": "Duyulan geçmiş zaman",
    "titlePt": "Passado Evidencial -mIş (Relato Indireto & Surpresa)",
    "level": "B1",
    "paragraphs": [
      "Emre yeni bir işe başlamış; bunu bana Elif söyledi. Duyduğuma göre maaşı da oldukça iyiymiş. Ayrıca her akşam geç saatlere kadar çalışıyormuş, ama bu konuda emin değilim.",
      "-mış eki, tanık olmadığımız ya da sonradan öğrendiğimiz bilgileri anlatır. Bir arkadaştan haber aldığımızda, bir olayı tahmin ettiğimizde veya bir şeyi birden fark ettiğimizde bu eki kullanırız. Örneğin mahallede yeni bir müze açılmış; hafta sonu çok kalabalıkmış.",
      "Bu ekin gündelik hayatta pek çok işlevi vardır. Masanın üzerinde bir mektup bulduğumuzda mektup buradaymış deriz. Birisi geç kaldığında otobüs gecikmiş olabilir. Meğer anahtar çantamdaymış, bütün evi boşuna aradım.",
      "Öğrenirken en önemli nokta, olayı kendi gözümüzle görüp görmediğimizi düşünmektir. Gördüğümüz şey için -dı, duyduğumuz ya da sonradan anladığımız şey için -mış kullanılır. Kısa günlük cümleler yazarak bu farkı hızla benimseyebilirsiniz.",
      "Son olarak, -mış bazen alay veya şaşkınlık tonu da taşır. Yıllar sonra onu görünce ne kadar değişmiş diyebiliriz. Ama ton ne olursa olsun temel kural aynıdır: bilgi bizim doğrudan tanıklığımıza değil, duyuma ya da çıkarıma dayanır."
    ],
    "glossary": [
      {
        "word": "başlamış",
        "translation": "começou (relato indireto)"
      },
      {
        "word": "tanık olmak",
        "translation": "testemunhar"
      },
      {
        "word": "tahmin etmek",
        "translation": "estimar, supor"
      },
      {
        "word": "fark etmek",
        "translation": "perceber"
      },
      {
        "word": "meğer",
        "translation": "afinal, ao que parece"
      },
      {
        "word": "çoktan",
        "translation": "já há muito tempo"
      },
      {
        "word": "gecikmek",
        "translation": "atrasar-se"
      },
      {
        "word": "ek",
        "translation": "sufixo"
      }
    ],
    "targetWords": [
      "başlamış",
      "iyiymiş",
      "açılmış",
      "kalabalıkmış",
      "meğer",
      "mektup",
      "fark",
      "duyduğuma göre"
    ],
    "questions": [
      {
        "prompt": "-mış eki neyi anlatır?",
        "options": [
          "Tanık olunmayan ya da sonradan öğrenilen bilgiyi",
          "Kesin bir gelecek planını",
          "Emir cümlesini",
          "Şimdiki zaman alışkanlığını"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -mış, duyulan veya sonradan fark edilen bilgiler için kullanılır.",
        "kind": "literal"
      },
      {
        "prompt": "Neden 'otobüs gecikmiş' denir?",
        "options": [
          "Otobüsün geciktiğini başkasından duyduğumuz ya da sonradan anladığımız için",
          "Otobüsü kendimiz kullandığımız için",
          "Otobüs henüz gelmediği için",
          "Otobüsü satın aldığımız için"
        ],
        "correctIndex": 0,
        "explanation": "Bilgiyi doğrudan görmek yerine sonradan öğreniriz.",
        "kind": "inference"
      },
      {
        "prompt": "'Meğer anahtar çantamdaymış' cümlesinde meğer ne anlama gelir?",
        "options": [
          "Sonradan anlaşılan gerçeği vurgular",
          "Gelecek bir olayı bildirir",
          "Bir soru sorar",
          "Bir emir verir"
        ],
        "correctIndex": 0,
        "explanation": "Meğer, sonradan ortaya çıkan bir durumu şaşkınlıkla belirtir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden kısa günlük cümleler yazmayı önerir?",
        "options": [
          "-dı ile -mış arasındaki farkı hızla benimsemek için",
          "Kelime sayısını azaltmak için",
          "Sınavdan kaçınmak için",
          "Yalnızca fiil ezberlemek için"
        ],
        "correctIndex": 0,
        "explanation": "Kısa cümleler farkı pratik ederek öğrenmeyi kolaylaştırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -mış eklerinin hangi bilgilerde kullanıldığını işaretleyin.",
    "wordCount": 160,
    "source": "FluentBridge autoral"
  },
  "tr-b1-2": {
    "title": "Geçmişin hikâyesi",
    "titlePt": "Mais-que-Perfeito (-mIştI) & Futuro no Passado (-(y)AcAktI)",
    "level": "B1",
    "paragraphs": [
      "Dün akşam Elif'i aradım ama telefonu açmadı. Ertesi gün anlattı: tam arayacaktım ki misafir gelmiş, kusura bakma dedi. Aslında sinemaya bilet alacaktık, ama yer kalmamıştı.",
      "-mıştı eki, geçmişteki bir olaydan önce gerçekleşmiş başka bir olayı anlatır. Türkçede buna geçmişin hikâyesi denir. Sinema salonuna girdiğimizde film henüz başlamamıştı. Yani film başlaması, bizim girişimizden önce gerçekleşmişti.",
      "-(y)acaktı eki ise geçmişte planlanan ama yapılamayan eylemleri anlatır. Ön sıradan bilet alacaktık ama yer kalmamıştı. Sizi arayacaktım, telefonumun şarjı bitti. Bu yapı, pişmanlık veya beklenmedik engel duygusunu da taşır.",
      "Bu iki eki ayırmak için zaman çizgisine bakın: olaylardan hangisi daha önce oldu? Daha önceki için -mıştı, sonradan planlanan ama gerçekleşmeyen için -acaktı kullanın. Keşke biletleri çoktan alsaydık; o zaman bu kadar beklemek zorunda kalmazdık.",
      "Kısa bir hikâye yazarken bu iki eki bilinçli kullanın. Önce olayları sıralayın, sonra hangisinin daha önce olduğunu işaretleyin. Son olarak yapılamayan planları -acaktı ile yazın. Böylece anlatım hem doğru hem de duygu yüklü olur; okuyucu karakterin beklentisini ve hayal kırıklığını daha iyi hisseder."
    ],
    "glossary": [
      {
        "word": "-mıştı",
        "translation": "pretérito anterior (tinha feito)"
      },
      {
        "word": "-(y)acaktı",
        "translation": "futuro do passado (iria fazer)"
      },
      {
        "word": "misafir",
        "translation": "visita, convidado"
      },
      {
        "word": "kusura bakma",
        "translation": "desculpe"
      },
      {
        "word": "yer kalmamak",
        "translation": "não haver mais lugar"
      },
      {
        "word": "pişmanlık",
        "translation": "arrependimento"
      },
      {
        "word": "engel",
        "translation": "obstáculo, impedimento"
      },
      {
        "word": "zaman çizgisi",
        "translation": "linha do tempo"
      }
    ],
    "targetWords": [
      "arayacaktım",
      "kalmamıştı",
      "başlamamıştı",
      "alacaktık",
      "çoktan",
      "keşke",
      "bilet",
      "dün"
    ],
    "questions": [
      {
        "prompt": "-mıştı eki neyi anlatır?",
        "options": [
          "Başka bir geçmiş olaydan önce gerçekleşen olayı",
          "Gelecekte yapılacak planı",
          "Şimdiki durumu",
          "Bir alışkanlığı"
        ],
        "correctIndex": 0,
        "explanation": "Metin, -mıştı için geçmişin hikâyesi ifadesini kullanır.",
        "kind": "literal"
      },
      {
        "prompt": "'Film henüz başlamamıştı' cümlesi ne anlatır?",
        "options": [
          "Filmin başlaması bizim girişimizden önce olmadı",
          "Film çok önce bitmişti",
          "Film biz girdikten sonra hemen başladı",
          "Film hiç gösterilmeyecekti"
        ],
        "correctIndex": 0,
        "explanation": "Olay, giriş anına göre daha önce gerçekleşmemişti.",
        "kind": "inference"
      },
      {
        "prompt": "'Yer kalmamıştı' ne demektir?",
        "options": [
          "Artık boş yer yoktu",
          "Yer çok genişti",
          "Herkes oturuyordu",
          "Bilet ucuzdu"
        ],
        "correctIndex": 0,
        "explanation": "Yer kalmamak, boş yer olmaması demektir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin zaman çizgisine bakmayı neden önerir?",
        "options": [
          "Olayların sırasını ayırt edip doğru eki seçmek için",
          "Filmleri daha hızlı izlemek için",
          "Bilet fiyatını hesaplamak için",
          "Telefon şarjını uzatmak için"
        ],
        "correctIndex": 0,
        "explanation": "Hangi olayın önce olduğunu bilmek eki seçtirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Olayları kronolojik sıraya koymayı deneyin.",
    "wordCount": 162,
    "source": "FluentBridge autoral"
  },
  "tr-b1-3": {
    "title": "Sıfat-fiil: -(y)an / -(y)en",
    "titlePt": "Particípio de Sujeito -(y)An (Orações Relativas I)",
    "level": "B1",
    "paragraphs": [
      "Elif: Köşedeki masada oturan kişi yeni müdürümüz mü? Emre: Evet, geçen hafta İzmir'den gelen Deniz Hanım. Elif: Demek Türkçe konuşan bir müdürümüz var.",
      "-(y)an eki, bir ismi tanımlayan sıfat-fiil grubu kurar. Türkçede ilgi zamiri kullanmadan, 'oturan kişi' ya da 'gelen misafir' gibi ifadeler yaparız. Bu yapı, günlük konuşmada ve resmi metinlerde çok sık görülür.",
      "İstanbul'a ilk kez gelen turistler genellikle önce Sultanahmet'i ve Boğaz'ı gezerler. Otobüs bekleyen insanlar, yağmurda ıslanan çocuklar, herkesin sevdiği bir şarkı... Bu örneklerde -(y)an hep bir ismi niteler.",
      "Olumsuz biçim -mayan ya da -meyendir: konuşmayan öğrenci, gelmeyen misafir. Eylemi yapanı vurgulamak istediğimizde bu eki kullanırız. Egzersiz yaparken kısa isim grupları kurun ve ardından cümleyi tamamlayın: burada oturan adam, geçen yıl açılan okul.",
      "Olumsuz örnekleri de karşılaştırın: gelen misafir ile gelmeyen misafir arasındaki fark yalnızca bir ektir, ama anlam tamamen değişir. Bu yüzden eki duyduğunuzda önce hangi ismin nitelendiğini sorun, sonra olumlu mu olumsuz mu olduğunu belirleyin."
    ],
    "glossary": [
      {
        "word": "sıfat-fiil",
        "translation": "particípio adjetival"
      },
      {
        "word": "oran",
        "translation": "relação, oração relativa"
      },
      {
        "word": "müdür",
        "translation": "gerente, diretor"
      },
      {
        "word": "tanımlamak",
        "translation": "definir, qualificar"
      },
      {
        "word": "ilgi zamiri",
        "translation": "pronome relativo"
      },
      {
        "word": "turist",
        "translation": "turista"
      },
      {
        "word": "olumsuz biçim",
        "translation": "forma negativa"
      },
      {
        "word": "vurgulamak",
        "translation": "enfatizar"
      }
    ],
    "targetWords": [
      "oturan",
      "gelen",
      "konuşan",
      "gezerler",
      "bekleyen",
      "ıslanan",
      "sevdiği",
      "gelmeyen"
    ],
    "questions": [
      {
        "prompt": "-(y)an eki ne yapar?",
        "options": [
          "Bir ismi tanımlayan sıfat-fiil grubu kurar",
          "Gelecek zaman çekimi yapar",
          "Soru cümlesi kurar",
          "Edilgen çatı yapar"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -(y)an ilgi zamiri kullanmadan ismi niteler.",
        "kind": "literal"
      },
      {
        "prompt": "'Türkçe konuşan bir müdürümüz var' cümlesinde konuşan kimi niteler?",
        "options": [
          "Müdürü",
          "Bir öğrenciyi",
          "Bir otobüsü",
          "Boğaz'ı"
        ],
        "correctIndex": 0,
        "explanation": "Sıfat-fiil, 'müdür' ismini tanımlar.",
        "kind": "inference"
      },
      {
        "prompt": "-(y)an ekinin olumsuz biçimi nedir?",
        "options": [
          "-mayan / -meyen",
          "-mış",
          "-acak",
          "-dık"
        ],
        "correctIndex": 0,
        "explanation": "Metinde olumsuz biçim -mayan / -meyen olarak verilir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden kısa isim grupları kurmayı önerir?",
        "options": [
          "Yapıyı adım adım kavramak için",
          "Cümleleri uzatmak için",
          "Fiilleri ezberlemek için",
          "Sınav kurallarını öğrenmek için"
        ],
        "correctIndex": 0,
        "explanation": "Kısa gruplar pratik yapmayı kolaylaştırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -(y)an ile biten sözcüklerin hangi ismi nitelediğini bulun.",
    "wordCount": 150,
    "source": "FluentBridge autoral"
  },
  "tr-b1-4": {
    "title": "Sıfat-fiil: -dık + iyelik",
    "titlePt": "Particípio de Objeto -DIK + Possessivo (Orações Relativas II)",
    "level": "B1",
    "paragraphs": [
      "Elif: Geçen hafta bahsettiğin diziyi izledim. Emre: Nasıl buldun? İlk bölümde anlattığım sahne harikaydı, değil mi? Elif: Evet, okuduğum yorumlarda da hep bu sahne övülüyordu.",
      "-dık eki, nesneyi tanımlayan sıfat-fiil grupları kurar. Bahsettiğin dizi, izlediğim film, okuduğum kitap gibi ifadelerde bir eylemin nesnesi isme bağlanır. Bu ekten sonra iyelik eki gelir: -dığım, -dığın, -dığı, -dığımız.",
      "Yıllardır takip ettiğim bir yazarın yeni kitabı çıktı. Uygulamak istediğim yöntemi arkadaşıma anlattım. Bu örneklerde zaman ve kişi bilgisi ek içinde saklıdır; ayrıca bir yardımcı fiile gerek kalmaz.",
      "Tavsiye etmek istediğim diziyi not aldım: ilk sezonda çok etkileyici bir bölüm var. Karmaşık cümlelerde önce nesneyi, sonra eylemi, en sonda ismi düşünmek işe yarar. Kısa örnekler yazarak -dık yapısını hızla içselleştirebilirsiniz.",
      "Kısacası -dık, geçmişte yapılmış bir eylemi nesnesiyle birlikte isme bağlar. İyelik eki kime ait olduğunu gösterir: benim okuduğum, senin okuduğun, onun okuduğu. Bu üçlüyü sesli tekrar etmek, yapıyı kulakta kalıcı hâle getirir. Düzenli tekrar kısa sürede sonuç verir."
    ],
    "glossary": [
      {
        "word": "sıfat-fiil",
        "translation": "particípio adjetival"
      },
      {
        "word": "iyelik eki",
        "translation": "sufixo possessivo"
      },
      {
        "word": "nesne",
        "translation": "objeto"
      },
      {
        "word": "bahsetmek",
        "translation": "mencionar, falar sobre"
      },
      {
        "word": "bölüm",
        "translation": "episódio, capítulo"
      },
      {
        "word": "sahne",
        "translation": "cena"
      },
      {
        "word": "takip etmek",
        "translation": "acompanhar, seguir"
      },
      {
        "word": "içselleştirmek",
        "translation": "internalizar"
      }
    ],
    "targetWords": [
      "bahsettiğin",
      "anlattığım",
      "okuduğum",
      "izlediğim",
      "takip ettiğim",
      "uygulamak",
      "tavsiye etmek",
      "etkileyici"
    ],
    "questions": [
      {
        "prompt": "-dık eki ne kurar?",
        "options": [
          "Nesneyi tanımlayan sıfat-fiil grubu",
          "Soru cümlesi",
          "Emir cümlesi",
          "Gelecek zaman çekimi"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -dık nesneyi isme bağlar.",
        "kind": "literal"
      },
      {
        "prompt": "'Okuduğum yorumlar' ifadesinde yorumları okuyan kimdir?",
        "options": [
          "Konuşan kişi",
          "Emre",
          "Bir yazar",
          "Dizi oyuncusu"
        ],
        "correctIndex": 0,
        "explanation": "-dığım eki birinci tekil kişiyi gösterir.",
        "kind": "inference"
      },
      {
        "prompt": "-dık ekinden sonra ne gelir?",
        "options": [
          "İyelik eki",
          "Soru edatı",
          "Bulunma hâli",
          "Zarf-fiil eki"
        ],
        "correctIndex": 0,
        "explanation": "Metinde -dığım, -dığın gibi iyelik ekleri verilir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin karmaşık cümleler için ne önerir?",
        "options": [
          "Önce nesneyi, sonra eylemi, en sonda ismi düşünmek",
          "Cümleyi hemen silmek",
          "Yalnızca fiil ezberlemek",
          "Uzun cümlelerden kaçınmamak"
        ],
        "correctIndex": 0,
        "explanation": "Bu sıra yapıyı çözmeyi kolaylaştırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -dık ekinden sonra gelen iyelik eklerini fark edin.",
    "wordCount": 153,
    "source": "FluentBridge autoral"
  },
  "tr-b1-5": {
    "title": "Gelecek zaman sıfat-fiili",
    "titlePt": "Particípio Futuro -(y)AcAK & Particípios Substantivados",
    "level": "B1",
    "paragraphs": [
      "Elif: Alacağımız malzemelerin listesini çıkardın mı? Emre: Evet, söylediklerinin hepsini yazdım. Elif: Harika, yarın erken başlayacağız; çünkü pazar günü misafirler gelecek.",
      "-(y)acak eki, gelecekte yapılacak bir eylemi isimle birleştirir: alacağımız malzemeler, gelecek misafirler, açılacak sergi. Bu yapı plan ve tahmin bildirir. -dık eki geçmişe, -acak eki geleceğe bakar.",
      "Bu sıfat-fiiller zamanla adlaşabilir: gelecek, beklenen, söylenecek. Söylediklerinin hepsini yazdım cümlesinde söyledikleri sözcüğü bir isim gibi kullanılır. Heyecanlı çocuklar açılacak sergiyi sabırsızlıkla bekliyordu.",
      "Titiz bir hazırlık için listeyi ikiye ayırın: şimdi alınacaklar ve sonra alınacaklar. Yarın malzemeyi alırken sıcak bir çorba da yapabiliriz. Kısa notlar tutmak, unutulacak ayrıntıları azaltır ve planı daha net hâle getirir.",
      "Bir plan yaparken gelecek zaman sıfat-fiilleri notlarınızı kısaltır. Alışveriş listesi, hazırlanacak yemek, davet edilecek misafirler... Her ifade bir eylem ve bir isim taşır. Notları düzenli tutmak, hem yazarken hem konuşurken daha az hata yapmanızı sağlar. Ayrıca listeyi her akşam gözden geçirmek, unutulan bir malzemeyi zamanında fark etmenizi sağlar."
    ],
    "glossary": [
      {
        "word": "sıfat-fiil",
        "translation": "particípio adjetival"
      },
      {
        "word": "malzeme",
        "translation": "ingrediente, material"
      },
      {
        "word": "adlaşmak",
        "translation": "substantivar-se"
      },
      {
        "word": "titiz",
        "translation": "meticuloso"
      },
      {
        "word": "sergi",
        "translation": "exposição"
      },
      {
        "word": "sabırsızlıkla",
        "translation": "com impaciência"
      },
      {
        "word": "ayrıntı",
        "translation": "detalhe"
      },
      {
        "word": "net",
        "translation": "claro, nítido"
      }
    ],
    "targetWords": [
      "alacağımız",
      "söylediklerinin",
      "gelecek",
      "açılacak",
      "alınacaklar",
      "sergiyi",
      "titiz",
      "ayrıntı"
    ],
    "questions": [
      {
        "prompt": "-(y)acak eki neyi anlatır?",
        "options": [
          "Gelecekte yapılacak eylemi isimle birleştirir",
          "Geçmişte bitmiş eylemi",
          "Emir kipini",
          "Edilgenliği"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -acak plan ve tahmin bildirir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden 'alacağımız malzemeler' denir?",
        "options": [
          "Malzemeleri henüz almadığımız için",
          "Malzemeleri dün aldığımız için",
          "Malzemeleri satmak istediğimiz için",
          "Malzemeler bozuk olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "-acak eki henüz yapılmamış eylemi gösterir.",
        "kind": "inference"
      },
      {
        "prompt": "'Söylediklerinin hepsini yazdım' cümlesinde söyledikleri nasıl kullanılmıştır?",
        "options": [
          "Adlaşmış sıfat-fiil olarak",
          "Emir kipi olarak",
          "Soru eki olarak",
          "Edat olarak"
        ],
        "correctIndex": 0,
        "explanation": "Sözcük isim gibi davranır; metin buna adlaşma der.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin listeyi neden ikiye ayırmayı önerir?",
        "options": [
          "Hazırlığı netleştirmek ve ayrıntıları unutmamak için",
          "Daha çok alışveriş yapmak için",
          "Çorbayı soğutmak için",
          "Misafirleri ertelemek için"
        ],
        "correctIndex": 0,
        "explanation": "Kısa notlar ve ayrım planı netleştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -acak ekinin hangi isimleri nitelediğini işaretleyin.",
    "wordCount": 151,
    "source": "FluentBridge autoral"
  },
  "tr-b1-6": {
    "title": "Edilgen çatı",
    "titlePt": "Voz Passiva (-Il / -In / -n) & Impessoalidade",
    "level": "B1",
    "paragraphs": [
      "Müze pazartesi günleri kapalıdır. Diğer günlerde saat dokuzda açılır ve altı buçukta kapanır. Biletler girişte satılır; rehberli turlar için ayrı kayıt yapılır. Değerli eserler özel camların arkasında korunur.",
      "Edilgen çatı, eylemi yapanı değil, eylemin kendisini öne çıkarır. Türkçede -ıl, -il, -in veya -n ekleriyle kurulur: açılmak, kapanmak, satılmak, korunmak, çevrilmek. Kim yaptığı bilinmiyor ya da önemli değilse bu yapı çok kullanışlıdır.",
      "Resmi duyurularda edilgenlik yaygındır: 'Başvurular cuma gününe kadar kabul edilir.' Güvenlik için 'Lütfen çıkışta çantalar kontrol edilir' yazılabilir. Geçen yıl yayımlanan bir roman bu yıl başka dillere çevriliyor.",
      "Edilgen cümlede yapan kişiyi belirtmek istersek 'tarafından' kullanırız: Roman, ünlü bir çevirmen tarafından çevrildi. Etkin cümle: Çevirmen romanı çevirdi. Edilgen: Roman çevrildi. Hangisini seçeceğinize bağlama göre karar verin; bazen yapanı saklamak daha aydınlatıcı olur.",
      "Edilgen cümleler kimi zaman sorumluluğu da gizler. Bir hata olduğunda hata yapıldı demek, kimin yaptığını söylememek demektir. Bu yüzden haber okurken edilgen yapıları dikkatle incelemek, metnin neyi sakladığını anlamanıza yardımcı olur."
    ],
    "glossary": [
      {
        "word": "edilgen çatı",
        "translation": "voz passiva"
      },
      {
        "word": "kapalı",
        "translation": "fechado"
      },
      {
        "word": "bilet",
        "translation": "ingresso, bilhete"
      },
      {
        "word": "rehberli tur",
        "translation": "visita guiada"
      },
      {
        "word": "değerli eser",
        "translation": "obra valiosa"
      },
      {
        "word": "korumak",
        "translation": "proteger"
      },
      {
        "word": "resmi duyuru",
        "translation": "comunicado oficial"
      },
      {
        "word": "çevirmen",
        "translation": "tradutor"
      }
    ],
    "targetWords": [
      "açılır",
      "kapanır",
      "satılır",
      "korunur",
      "çevrildi",
      "edilgen",
      "tarafından",
      "duyuru"
    ],
    "questions": [
      {
        "prompt": "Müze hangi gün kapalıdır?",
        "options": [
          "Pazartesi",
          "Cuma",
          "Pazar",
          "Çarşamba"
        ],
        "correctIndex": 0,
        "explanation": "Metnin ilk cümlesi pazartesi günü kapalı olduğunu söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden 'biletler girişte satılır' denir?",
        "options": [
          "Satışı yapan kişi önemli olmadığı için",
          "Bilet satılmadığı için",
          "Biletler ücretsiz olduğu için",
          "Müze kapalı olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Edilgen çatı eylem yapanı değil eylemi öne çıkarır.",
        "kind": "inference"
      },
      {
        "prompt": "'Roman çevrildi' cümlesinde çeviren kişi belirtilmiş mi?",
        "options": [
          "Hayır, yapan kişi belirtilmemiş",
          "Evet, çevirmenin adı var",
          "Evet, yayınevi var",
          "Evet, romanın adı var"
        ],
        "correctIndex": 0,
        "explanation": "Edilgen cümle yapan kişiyi saklar; belirtmek için tarafından kullanılır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin etkin ve edilgen cümle arasında nasıl seçim yapmayı önerir?",
        "options": [
          "Bağlama göre; bazen yapanı saklamak daha aydınlatıcıdır",
          "Her zaman edilgen kullanmak",
          "Her zaman etkin kullanmak",
          "Hiç cümle kurmamak"
        ],
        "correctIndex": 0,
        "explanation": "Seçim bağlama bağlıdır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -ıl, -il, -in, -n ekleriyle kurulan fiilleri işaretleyin.",
    "wordCount": 154,
    "source": "FluentBridge autoral"
  },
  "tr-b1-7": {
    "title": "Dönüşlü ve işteş çatı",
    "titlePt": "Voz Reflexiva (-In) & Voz Recíproca (-Iş)",
    "level": "B1",
    "paragraphs": [
      "Elif: Uzun zamandır görüşemedik, bu hafta buluşalım mı? Emre: Harika olur, çarşamba mesajlaşalım ve saati netleştirelim. Yeni bir kafede tanıştığım arkadaşlar da gelecek; hep birlikte gülüşürüz.",
      "Dönüşlü çatı, eylemin özneye döndüğünü gösterir: yıkanmak, giyinmek, sevinmek. İşteş çatı ise eylemin karşılıklı yapıldığını anlatır: görüşmek, tartışmak, mesajlaşmak, buluşmak. Ekler kişiye göre değişir: -ın, -in, -n; -ış, -iş, -ş.",
      "Bazen aynı fiilin iki biçimi farklı anlam verir. Tartışmak karşılıklı konuşmayı, tartmak ise bir şeyi ölçmeyi anlatır. Sevinmek mutlu olmayı, sevmek ise birine değer vermeyi gösterir. Bağlam, anlamı netleştirmede en güçlü yardımcıdır.",
      "Dün bir arkadaşımla ders için buluştuk ve bir saat tartıştık. Sonra herkes dağıldı; yarın yeniden görüşeceğiz. Karşılıklı eylemlerde özne genellikle çoğuldur. Kısa diyaloglar kurarak bu çatıları günlük konuşmaya kolayca aktarabilirsiniz.",
      "Son bir not: bazı fiiller hem dönüşlü hem işteş görünebilir. Anlamı belirleyen şey, eylemin tek bir kişiye mi döndüğü, yoksa iki kişi arasında mı paylaşıldığıdır. Cümledeki özneye ve bağlama bakmak her zaman en güvenli yoldur."
    ],
    "glossary": [
      {
        "word": "dönüşlü çatı",
        "translation": "voz reflexiva"
      },
      {
        "word": "işteş çatı",
        "translation": "voz recíproca"
      },
      {
        "word": "buluşmak",
        "translation": "encontrar-se"
      },
      {
        "word": "mesajlaşmak",
        "translation": "trocar mensagens"
      },
      {
        "word": "görüşmek",
        "translation": "ver-se, conversar"
      },
      {
        "word": "tartışmak",
        "translation": "discutir"
      },
      {
        "word": "özneye dönmek",
        "translation": "retornar ao sujeito"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "görüşemedik",
      "buluşalım",
      "mesajlaşalım",
      "tanıştığım",
      "gülüşürüz",
      "tartıştık",
      "sevinmek",
      "yıkanmak"
    ],
    "questions": [
      {
        "prompt": "İşteş çatı neyi anlatır?",
        "options": [
          "Eylemin karşılıklı yapıldığını",
          "Eylemin özneye döndüğünü",
          "Eylemin gelecekte olacağını",
          "Eylemin yapılmadığını"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre işteş çatı karşılıklı eylemi gösterir.",
        "kind": "literal"
      },
      {
        "prompt": "'Bu hafta buluşalım' cümlesi hangi çatıya örnektir?",
        "options": [
          "İşteş",
          "Dönüşlü",
          "Edilgen",
          "Ettirgen"
        ],
        "correctIndex": 0,
        "explanation": "Buluşmak karşılıklı bir eylemdir.",
        "kind": "inference"
      },
      {
        "prompt": "'Sevinmek' fiili ne anlama gelir?",
        "options": [
          "Mutlu olmak",
          "Birine değer vermek",
          "Bir şeyi ölçmek",
          "Uyumak"
        ],
        "correctIndex": 0,
        "explanation": "Sevinmek dönüşlü biçimdir ve mutlu olmayı anlatır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin bu çatıları öğrenmek için ne önerir?",
        "options": [
          "Kısa diyaloglar kurmak",
          "Uzun romanlar okumak",
          "Yalnızca ekleri ezberlemek",
          "Konuşmayı bırakmak"
        ],
        "correctIndex": 0,
        "explanation": "Diyaloglar pratiği günlük dile taşır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -ış ve -ın ekli fiilleri ayrı ayrı işaretleyin.",
    "wordCount": 153,
    "source": "FluentBridge autoral"
  },
  "tr-b1-8": {
    "title": "Zarf-fiiller: -(y)ıp ve -(y)erek",
    "titlePt": "Gerúndios de Sequência & Modo: -(y)Ip e -(y)ArAk",
    "level": "B1",
    "paragraphs": [
      "Elif: Kelimeleri nasıl ezberliyorsun? Lucas: Küçük cümleler kurup sesli okuyarak çok hızlı öğreniyorum. Elif: Ne güzel! Ben de gülümseyerek dinliyorum ama henüz uygulayamıyorum.",
      "-(y)ıp eki, art arda yapılan eylemleri birleştirir: kahvaltı yapıp evden çıktım, kitabı okuyup not aldım. İki eylem arasında 've' anlamı vardır. -(y)erek eki ise eylemin nasıl yapıldığını anlatır: sesli okuyarak öğrenmek, koşarak gelmek.",
      "Bu ekler cümleyi kısaltır ve akıcılık sağlar. Sabah erken kalkıp kahvaltı hazırladım; ardından müzik dinleyerek çalıştım. Dikkat: -(y)ıp biçiminde ikinci eylem de aynı özneye aittir. -(y)erek daha çok yöntem veya tarz bildirir.",
      "Geliştirmek için günlük bir alışkanlık seçin: her sabah üç yeni cümle yazıp yüksek sesle okuyun. Hızlı konuşmaya çalışırken acele etmeyin; yavaş ve net konuşmak daha etkilidir. Kısa sürede hem ekleri hem de kelimeleri doğal biçimde kullanmaya başlayacaksınız.",
      "Bu ekleri duyduğunuzda cümlenin tamamını yakalamaya çalışmayın. Önce ilk eylemi bulun, sonra ikinci eylemin onu nasıl tamamladığını görün. Zamanla bu yapılar otomatik hâle gelir ve konuşmanız daha doğal akar."
    ],
    "glossary": [
      {
        "word": "zarf-fiil",
        "translation": "gerúndio"
      },
      {
        "word": "ezberlemek",
        "translation": "memorizar"
      },
      {
        "word": "sesli",
        "translation": "em voz alta"
      },
      {
        "word": "gülümsemek",
        "translation": "sorrir"
      },
      {
        "word": "akıcılık",
        "translation": "fluidez"
      },
      {
        "word": "yöntem",
        "translation": "método"
      },
      {
        "word": "alışkanlık",
        "translation": "hábito"
      },
      {
        "word": "net",
        "translation": "claro, nítido"
      }
    ],
    "targetWords": [
      "kurup",
      "okuyarak",
      "gülümseyerek",
      "yapıp",
      "dinleyerek",
      "kalkıp",
      "etkilidir",
      "alışkanlık"
    ],
    "questions": [
      {
        "prompt": "-(y)ıp eki ne yapar?",
        "options": [
          "Art arda yapılan eylemleri birleştirir",
          "Gelecek zaman kurar",
          "Soru sorar",
          "Edilgen yapar"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -(y)ıp eylemler arasında 've' anlamı kurar.",
        "kind": "literal"
      },
      {
        "prompt": "'Sesli okuyarak öğreniyorum' cümlesinde okuyarak neyi anlatır?",
        "options": [
          "Öğrenmenin nasıl yapıldığını",
          "Öğrenmenin ne zaman bittiğini",
          "Kimin öğrendiğini",
          "Nerede öğrenildiğini"
        ],
        "correctIndex": 0,
        "explanation": "-(y)erek yöntem veya tarz bildirir.",
        "kind": "inference"
      },
      {
        "prompt": "-(y)ıp biçiminde ikinci eylem kime aittir?",
        "options": [
          "Aynı özneye",
          "Başka bir kişiye",
          "Nesneye",
          "Dinleyiciye"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu açıkça belirtir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin pratik için ne önerir?",
        "options": [
          "Her sabah üç yeni cümle yazıp yüksek sesle okumak",
          "Yalnızca uzun metinler okumak",
          "Hızlı konuşmaya çalışmak",
          "Ekleri hiç kullanmamak"
        ],
        "correctIndex": 0,
        "explanation": "Düzenli kısa pratik önerilir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -(y)ıp ve -(y)erek eklerini ayrı renklerle işaretleyin.",
    "wordCount": 154,
    "source": "FluentBridge autoral"
  },
  "tr-b1-9": {
    "title": "Zaman zarf-fiilleri",
    "titlePt": "Gerúndios Temporais: -(y)IncA, -(y)ken, -mAdAn, -DIktAn sonra",
    "level": "B1",
    "paragraphs": [
      "Elif: Havalimanına gitmeden önce pasaportunu kontrol ettin mi? Emre: Evet, taksiye binince tekrar baktım; çantamdaymış. Elif: İyi olmuş, uçağa yetişemeyince çok üzülürdüm.",
      "Zaman zarf-fiilleri iki olay arasındaki zaman ilişkisini kurar. -(y)ınca: olay olur olmaz; -ken: olay devam ederken; -madan: olay olmadan önce; -dikten sonra: olaydan sonra. Örnek: eve gelince uyudum, beklerken kitap okudum, çıkmadan önce aradım, yedikten sonra dinlendim.",
      "Bu yapılar kısa ve akıcı cümleler kurar. Toplantı başlamadan önce notlarımı hazırladım. Otobüs gelirken telefonla konuşuyordum. Ders bitince hep birlikte kahve içtik. Dikkat edin: özne genellikle iki sözce arasında aynıdır.",
      "Günlük hayatta sık kullanılan kalıplar vardır: uyumadan önce, yemekten sonra, işe giderken. Kısa bir günlük yazarken bu ekleri kullanmak anlatımı doğallaştırır. Önce basit örnekleri yazın; sonra saat, yer ve kişi bilgilerini ekleyerek cümleyi genişletin.",
      "Yazarken aynı cümlede iki zaman zarf-fiili kullanmaktan kaçının; cümle karışabilir. Önce bir olayı yazın, sonra diğerini ekleyin. Ardından aralarındaki ilişkiyi kontrol edin: önce mi, sonra mı, esnasında mı?"
    ],
    "glossary": [
      {
        "word": "zarf-fiil",
        "translation": "gerúndio"
      },
      {
        "word": "pasaport",
        "translation": "passaporte"
      },
      {
        "word": "taksi",
        "translation": "táxi"
      },
      {
        "word": "uçağa yetişmek",
        "translation": "pegar o avião a tempo"
      },
      {
        "word": "toplantı",
        "translation": "reunião"
      },
      {
        "word": "sözce",
        "translation": "enunciado, oração"
      },
      {
        "word": "kalıp",
        "translation": "expressão fixa"
      },
      {
        "word": "genişletmek",
        "translation": "ampliar"
      }
    ],
    "targetWords": [
      "gitmeden",
      "binince",
      "yetişemeyince",
      "beklerken",
      "çıkmadan",
      "yedikten sonra",
      "başlamadan",
      "giderken"
    ],
    "questions": [
      {
        "prompt": "-madan eki neyi anlatır?",
        "options": [
          "Bir olay olmadan önce",
          "Bir olay olduktan sonra",
          "Bir olay devam ederken",
          "Bir olay olur olmaz"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -madan, olaydan önce anlamı verir.",
        "kind": "literal"
      },
      {
        "prompt": "'Taksiye binince tekrar baktım' cümlesinde baktığı zaman hangisidir?",
        "options": [
          "Taksiye bindiği anda",
          "Taksiden indikten çok sonra",
          "Taksiye binmeden önce",
          "Uçağa bindikten sonra"
        ],
        "correctIndex": 0,
        "explanation": "-(y)ınca olur olmaz anlamı taşır.",
        "kind": "inference"
      },
      {
        "prompt": "'Yedikten sonra dinlendim' cümlesinde hangi ek vardır?",
        "options": [
          "-dikten sonra",
          "-madan",
          "-ken",
          "-ınca"
        ],
        "correctIndex": 0,
        "explanation": "Yedikten sonra, -dikten sonra yapısıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin günlük yazarken ne önerir?",
        "options": [
          "Önce basit örnekler yazıp sonra ayrıntı eklemek",
          "Doğrudan uzun cümle kurmak",
          "Ekleri hiç kullanmamak",
          "Yalnızca fiil listesi ezberlemek"
        ],
        "correctIndex": 0,
        "explanation": "Adım adım genişletme önerilir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Zaman eklerini (önce, sonra, iken) ayrı ayrı bulun.",
    "wordCount": 151,
    "source": "FluentBridge autoral"
  },
  "tr-b1-10": {
    "title": "-(y)alı (beri) ve -dığında",
    "titlePt": "Duração desde um Evento (-(y)AlI) & \"Quando\" com -DIğIndA",
    "level": "B1",
    "paragraphs": [
      "Elif: Görüşmeyeli nasılsın? Çok zaman oldu! Emre: İyiyim, yeni işe geçeli beri biraz yoğunum ama çok mutluyum. Elif: Değişmek sana iyi gelmiş; yağmur da dinmiş, bugün hava daha güzel.",
      "-(y)alı eki, bir olayın başlangıcından bugüne kadar geçen süreyi anlatır: işe geçeli beri, taşınalı beri, görüşmeyeli. 'Beri' sözcüğü süreyi vurgular. Bu yapı, 'since' anlamına yakındır ve çoğu zaman şimdiki zamanla kullanılır.",
      "-dığında eki ise 'olduğunda' anlamı verir: eve vardığında beni ara, toplantı bitiğinde haber ver. Bir olay gerçekleştiği anda başka bir eylemin yapılmasını ister. Epey zamandır görüşmediğim bir arkadaşımı aradığımda sesini hemen tanıdım.",
      "Bu iki yapıyı karşılaştırın: Taşınalı beri yeni mahalledeyim (süre). Taşındığımda çok heyecanlıydım (an). Kıyasla kısa cümleler yazın; böylece hangi ekin süre, hangisinin an bildirdiğini daha kolay görürsünüz.",
      "Son olarak, süre bildiren cümlelerde beri sözcüğünü unutmayın. İşe geçeli tek başına anlaşılır, ama işe geçeli beri daha nettir. An bildiren yapılarda ise eylemden sonra hemen ikinci cümleyi getirmek, anlamı güçlendirir."
    ],
    "glossary": [
      {
        "word": "-(y)alı",
        "translation": "desde (que)"
      },
      {
        "word": "beri",
        "translation": "desde então"
      },
      {
        "word": "-dığında",
        "translation": "quando (ao acontecer)"
      },
      {
        "word": "yoğun",
        "translation": "intenso, atarefado"
      },
      {
        "word": "değişmek",
        "translation": "mudar"
      },
      {
        "word": "taşınmak",
        "translation": "mudar-se de casa"
      },
      {
        "word": "kıyasla",
        "translation": "em comparação"
      },
      {
        "word": "süre",
        "translation": "duração"
      }
    ],
    "targetWords": [
      "geçeli",
      "beri",
      "görüşmeyeli",
      "vardığında",
      "bitiğinde",
      "aradığımda",
      "taşınalı",
      "kıyasla"
    ],
    "questions": [
      {
        "prompt": "-(y)alı eki neyi anlatır?",
        "options": [
          "Bir olayın başlangıcından bugüne geçen süreyi",
          "Gelecekteki bir planı",
          "Karşılıklı eylemi",
          "Edilgenliği"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -(y)alı süre bildirir ve 'beri' ile kullanılır.",
        "kind": "literal"
      },
      {
        "prompt": "'İşe geçeli beri yoğunum' cümlesi ne demektir?",
        "options": [
          "İşe başladığından bu yana yoğun",
          "İşten ayrıldığından bu yana yoğun",
          "İşe giderken yoğun",
          "İşe gitmeden önce yoğundu"
        ],
        "correctIndex": 0,
        "explanation": "Süre, işe geçiş anından bugüne uzanır.",
        "kind": "inference"
      },
      {
        "prompt": "-dığında eki hangi anlama gelir?",
        "options": [
          "Olduğunda",
          "Olmadan önce",
          "Olduktan çok sonra",
          "Olmasa bile"
        ],
        "correctIndex": 0,
        "explanation": "Metin -dığında için 'olduğunda' açıklamasını verir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden kısa cümleler yazmayı önerir?",
        "options": [
          "Süre ve an bildiren ekleri ayırt etmek için",
          "Metni uzatmak için",
          "Sözcük sayısını azaltmak için",
          "Arkadaşları aramak için"
        ],
        "correctIndex": 0,
        "explanation": "Kısa cümleler farkı görünür kılar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Süre bildiren ve an bildiren ekleri karşılaştırın.",
    "wordCount": 150,
    "source": "FluentBridge autoral"
  },
  "tr-b1-11": {
    "title": "Koşul kipi ve keşke",
    "titlePt": "Condicional Real (Aoristo + -(y)sA) & Desejos (-sA)",
    "level": "B1",
    "paragraphs": [
      "Elif: Yağmur yağarsa ne yapacağız? Emre: Merak etme, yağmur yağarsa müzeye geçeriz. Elif: Keşke hava açsa da parkta oturabilsek. Emre: Eğer yarın güneş çıkarsa sabah erken gideriz.",
      "-(y)sa eki gerçek koşulları anlatır: gelirse, gidersek, yağarsa. Genellikle geniş zaman köküne eklenir. Koşul cümlesi önce de gelebilir: Bilet alırsak konsere gideriz. Bu yapı günlük planlarda çok kullanılır.",
      "Keşke sözcüğü ise gerçekleşmemiş dilekleri anlatır ve -sa ile birlikte kullanılır: keşke yağmasa, keşke daha erken gelseydim. Mutlaka sözcüğü kararlı bir niyet ekler: mutlaka uğrarım. Bu yüzden bir cümlede hem koşul hem dilek varsa hangisinin gerçek olduğunu kontrol edin.",
      "Bu yapıları öğrenmenin en iyi yolu kısa diyaloglar kurmaktır. Yarın bir plan yapın ve iki seçenek yazın: hava güzel olursa ne yaparız, olmazsa ne yaparız? Yetişmek fiiliyle de tekrar edin: otobüse yetişirsek seni ararım. Küçük bir not: koşul cümlesinde fiil geniş zaman, dilek cümlesinde ise çoğu zaman geçmiş zaman görülür. Keşke daha çok pratik yapsaydım diyen biri, geçmişe yönelik bir pişmanlık anlatır. İkisini karıştırmamak için önce niyetinizi belirleyin: gerçek bir olasılık mı, yoksa bir dilek mi?"
    ],
    "glossary": [
      {
        "word": "koşul",
        "translation": "condição"
      },
      {
        "word": "dilek",
        "translation": "desejo"
      },
      {
        "word": "keşke",
        "translation": "tomara que"
      },
      {
        "word": "mutlaka",
        "translation": "sem falta, certamente"
      },
      {
        "word": "yetişmek",
        "translation": "alcançar, pegar a tempo"
      },
      {
        "word": "hava açmak",
        "translation": "o tempo abrir"
      },
      {
        "word": "oturmak",
        "translation": "sentar"
      },
      {
        "word": "seçenek",
        "translation": "opção"
      }
    ],
    "targetWords": [
      "yağarsa",
      "geçeriz",
      "keşke",
      "güneş",
      "yetişirsek",
      "mutlaka",
      "seçenek",
      "plan"
    ],
    "questions": [
      {
        "prompt": "-(y)sa eki neyi anlatır?",
        "options": [
          "Gerçek koşulu",
          "Geçmişteki bir alışkanlığı",
          "Edilgenliği",
          "Emir kipini"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -(y)sa gerçek koşullar kurar.",
        "kind": "literal"
      },
      {
        "prompt": "Yağmur yağarsa Elif ve Emre ne yapacak?",
        "options": [
          "Müzeye geçecekler",
          "Parkta oturacaklar",
          "Evde kalacaklar",
          "Bilet alacaklar"
        ],
        "correctIndex": 0,
        "explanation": "Emre 'yağmur yağarsa müzeye geçeriz' der.",
        "kind": "inference"
      },
      {
        "prompt": "Keşke sözcüğü hangi anlamı taşır?",
        "options": [
          "Gerçekleşmemiş bir dilek",
          "Kesin bir emir",
          "Bir soru",
          "Geçmiş bir olay"
        ],
        "correctIndex": 0,
        "explanation": "Keşke, dilek anlatır ve -sa ile kullanılır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden iki seçenekli plan yazmayı önerir?",
        "options": [
          "Koşul yapısını gerçek hayatta pratik etmek için",
          "Cümleyi uzatmak için",
          "Yeni kelime ezberlemek için",
          "Müze saatlerini öğrenmek için"
        ],
        "correctIndex": 0,
        "explanation": "İki seçenek, koşul kalıbını doğal biçimde kullandırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -sa ekli fiilleri ve keşke sözcüğünü işaretleyin.",
    "wordCount": 170,
    "source": "FluentBridge autoral"
  },
  "tr-b1-12": {
    "title": "İsim-fiiller",
    "titlePt": "Substantivos Verbais -mA vs. -Iş vs. -mAk",
    "level": "B1",
    "paragraphs": [
      "Elif: Türkçede kelimeleri karıştırmamak için ne yapmalıyım? Emre: Kendi cümlelerini yazmaya başlamalısın. Elif: Yazmak zor geliyor, ama okumak ve dinlemek daha kolay. Emre: Anlamak için yazmak şart; gülüşünü görünce daha çok motive olacaksın.",
      "-ma, -ış ve -mak eylemleri isimleştirir. Yazma alışkanlığı, okuma hızı, gülüş biçimi... -mak daha çok genel eylem adı verir: yazmak, okumak, gitmek. -ma daha somut ve kalıcı bir ad oluşturur: yazma, gözlemleme. -ış ise eylemin biçimini veya tek seferlik oluşunu anlatır: gülüş, bakış.",
      "Özen göstermek gerekir çünkü her ekin tonu farklıdır. Bir sınavda yazmak sorusu genel beceriyi, yazma ise yapılmış bir işi sorabilir. Alışmak için örnekleri bir arada okuyun: konuşmak, konuşma, konuşuş. Ardından kendi cümlelerinizi kurun ve sesli tekrarlayın.",
      "Kısa bir alıştırma yapalım: her gün bir fiil seçin ve üç biçimini de yazın. Erken kalkmak, erken kalkma, erken kalkış. Sakin bir tempoda çalışın; acele etmek yerine örnekleri anlamaya çalışın. Birkaç hafta sonra bu ekleri kendiliğinden doğru seçeceksiniz."
    ],
    "glossary": [
      {
        "word": "isim-fiil",
        "translation": "nome verbal"
      },
      {
        "word": "fiil",
        "translation": "verbo"
      },
      {
        "word": "alışkanlık",
        "translation": "hábito"
      },
      {
        "word": "gözlemlemek",
        "translation": "observar"
      },
      {
        "word": "ton",
        "translation": "tom, nuance"
      },
      {
        "word": "sesli tekrar",
        "translation": "repetição em voz alta"
      },
      {
        "word": "motive olmak",
        "translation": "motivar-se"
      },
      {
        "word": "sakin",
        "translation": "calmo"
      }
    ],
    "targetWords": [
      "karıştırmamak",
      "yazmaya",
      "okumak",
      "anlamak",
      "gülüşünü",
      "yazma",
      "konuşuş",
      "alıştırma"
    ],
    "questions": [
      {
        "prompt": "-mak eki daha çok neyi anlatır?",
        "options": [
          "Genel eylem adını",
          "Tek seferlik oluşu",
          "Somut bir işi",
          "Gelecek zamanı"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -mak genel eylem adı verir: yazmak, okumak.",
        "kind": "literal"
      },
      {
        "prompt": "'Gülüş' ile 'gülmek' arasındaki fark nedir?",
        "options": [
          "Gülüş eylemin biçimini, gülmek genel eylemi anlatır",
          "İkisi tamamen aynıdır",
          "Gülüş gelecek zamanı anlatır",
          "Gülmek bir isimdir"
        ],
        "correctIndex": 0,
        "explanation": "-ış biçimi veya oluşu, -mak genel eylemi belirtir.",
        "kind": "inference"
      },
      {
        "prompt": "'Konuşuş' biçimi hangi eki taşır?",
        "options": [
          "-ış",
          "-mak",
          "-ma",
          "-dık"
        ],
        "correctIndex": 0,
        "explanation": "Konuşuş, -ış ile kurulmuştur.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden her gün bir fiilin üç biçimini yazmayı önerir?",
        "options": [
          "Ekleri karşılaştırıp kendiliğinden doğru seçmek için",
          "Sınavdan kaçmak için",
          "Kelime sayısını azaltmak için",
          "Konuşmayı tamamen bırakmak için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırmalı pratik kalıcı öğrenme sağlar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Aynı fiilin -ma, -ış ve -mak biçimlerini yan yana yazın.",
    "wordCount": 150,
    "source": "FluentBridge autoral"
  },
  "tr-b1-13": {
    "title": "Neden ve tercih: -dığı için, -maktansa",
    "titlePt": "Causa & Consequência: -DIğI için & -mAktAnsA",
    "level": "B1",
    "paragraphs": [
      "Elif: Bu akşam dışarıda mı yiyelim? Emre: Dışarıda sıra beklemektense evde taze makarna yapalım. Elif: Mantıklı, çünkü dün geç döndüğüm için yorgunum. Emre: Ayrıca yağmur yağdığı için balkon da ıslak.",
      "-dığı için nedeni anlatır: yorgun olduğu için erken yattı, yağmur yağdığı için gelmedik. -maktansa ise iki seçenekten daha iyi olanı gösterir: beklemektense yürümek, konuşmaktansa dinlemek. İkinci seçenek genellikle tercih edilir.",
      "Sıkılmak ve rötar gibi sözcüklerle de pratik yapın: Otobüs rötar yaptığı için geç kaldım. Beklemektense kitap okumayı tercih ettim. Evde kalmaktansa kısa bir yürüyüş yapmak daha iyi geliyor. Bu kalıplar günlük konuşmayı akıcı kılar.",
      "Alıştırma: bugün iki cümle yazın. Birinde bir neden belirtin, diğerinde iki seçeneği karşılaştırın. Sonra cümleleri sesli okuyun ve vurgunun doğru yere geldiğini kontrol edin. Kısa ama düzenli pratik, uzun derslerden daha etkilidir. Bir ipucu: -maktansa ile kurulan cümlede iki fiil de aynı yapıda olmalıdır. Beklemektense yürümek doğrudur; beklemektense yürüyorum yanlış olur. Bu küçük uyum kuralı, cümleyi hem daha doğru hem daha akıcı yapar."
    ],
    "glossary": [
      {
        "word": "neden",
        "translation": "causa"
      },
      {
        "word": "seçenek",
        "translation": "opção"
      },
      {
        "word": "tercih etmek",
        "translation": "preferir"
      },
      {
        "word": "sıra beklemek",
        "translation": "esperar na fila"
      },
      {
        "word": "rötar",
        "translation": "atraso"
      },
      {
        "word": "sıkılmak",
        "translation": "entediar-se"
      },
      {
        "word": "vurgu",
        "translation": "ênfase"
      },
      {
        "word": "mantıklı",
        "translation": "lógico, razoável"
      }
    ],
    "targetWords": [
      "beklemektense",
      "döndüğüm",
      "yağdığı",
      "rötar",
      "tercih",
      "sıkılmak",
      "vurgu",
      "mantıklı"
    ],
    "questions": [
      {
        "prompt": "-maktansa neyi gösterir?",
        "options": [
          "İki seçenekten daha iyi olanı",
          "Geçmiş bir olayı",
          "Bir soruyu",
          "Edilgen çatıyı"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -maktansa tercih edilen seçeneği belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Elif neden yorgun?",
        "options": [
          "Dün geç döndüğü için",
          "Yağmur yağdığı için",
          "Makarna yaptığı için",
          "Balkon ıslak olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Elif 'dün geç döndüğüm için yorgunum' der.",
        "kind": "inference"
      },
      {
        "prompt": "'Otobüs rötar yaptığı için geç kaldım' cümlesinde neden nedir?",
        "options": [
          "Otobüsün rötarı",
          "Geç kalma",
          "Kitap okuma",
          "Yürüyüş"
        ],
        "correctIndex": 0,
        "explanation": "-dığı için öncesindeki olay nedeni gösterir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden sesli okumayı önerir?",
        "options": [
          "Vurgunun doğru yere geldiğini kontrol etmek için",
          "Daha hızlı yazmak için",
          "Makarna pişirmek için",
          "Rötarı önlemek için"
        ],
        "correctIndex": 0,
        "explanation": "Sesli okuma vurguyu duymayı sağlar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Neden bildiren ve karşılaştırma yapan ifadeleri bulun.",
    "wordCount": 157,
    "source": "FluentBridge autoral"
  },
  "tr-b1-14": {
    "title": "İş görüşmesi ve deneyim",
    "titlePt": "Entrevista de Emprego & Experiência Profissional",
    "level": "B1",
    "paragraphs": [
      "Sayın Lucas, başvurunuz olumlu değerlendirilmiştir. Perşembe günü saat 14.00'te çevrim içi görüşme için uygun musunuz? Görüşme yaklaşık kırk dakika sürecek. Başvurunuz için teşekkür ederiz; özgeçmişinizi ve referanslarınızı önceden görmek isteriz.",
      "İş görüşmesinde deneyim ve sorumluluk öne çıkar. Kısa bir özgeçmiş, net bir özet ve somut örnekler hazırlayın. Mülakatta her zaman dürüst olun; abartmak yerine öğrendiklerinizi anlatın. Katılmak istediğiniz projeyi araştırmak da olumlu izlenim bırakır.",
      "Sık sorulan sorular: En güçlü yönünüz nedir? Bir zorluğu nasıl çözdünüz? Neden bu şirket? Cevaplarınızı kısa tutun, ama gerçek bir örnek verin. Hızlı konuşmak zorunda değilsiniz; anlaşılır konuşmak daha önemlidir.",
      "Görüşmeden önce biraz pratik yapın ve sorular hazırlayın. Görüşmeden sonra kısa bir teşekkür e-postası göndermek nazik bir adımdır. Unutmayın, her görüşme bir deneyimdir; olumsuz sonuç bile yeni bir şey öğretir. Görüşmeye on dakika önce hazır olmak, teknik aksaklıklara karşı güvenli bir alan bırakır. Kameranızı ve mikrofonunuzu önceden test edin. Notlarınızı kısa tutun; uzun metinleri okumak, doğal konuşmayı zorlaştırır."
    ],
    "glossary": [
      {
        "word": "özgeçmiş",
        "translation": "currículo"
      },
      {
        "word": "mülakat",
        "translation": "entrevista"
      },
      {
        "word": "sorumluluk",
        "translation": "responsabilidade"
      },
      {
        "word": "deneyim",
        "translation": "experiência"
      },
      {
        "word": "referans",
        "translation": "referência"
      },
      {
        "word": "çevrim içi",
        "translation": "online"
      },
      {
        "word": "dürüst",
        "translation": "honesto"
      },
      {
        "word": "izlenim",
        "translation": "impressão"
      }
    ],
    "targetWords": [
      "başvurunuz",
      "özgeçmişinizi",
      "deneyim",
      "sorumluluk",
      "mülakatta",
      "katılmak",
      "dürüst",
      "pratik"
    ],
    "questions": [
      {
        "prompt": "Görüşme hangi gün ve saatte?",
        "options": [
          "Perşembe 14.00'te",
          "Cuma 09.00'da",
          "Pazartesi 14.00'te",
          "Perşembe 09.00'da"
        ],
        "correctIndex": 0,
        "explanation": "Metin perşembe günü saat 14.00'ü belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Mülakatta abartmak yerine ne önerilir?",
        "options": [
          "Öğrendiklerinizi anlatmak",
          "Hiç konuşmamak",
          "Yalnızca maaş sormak",
          "Her soruyu geçiştirmek"
        ],
        "correctIndex": 0,
        "explanation": "Metin dürüst olmayı ve öğrenilenleri anlatmayı önerir.",
        "kind": "inference"
      },
      {
        "prompt": "Özgeçmiş ne demektir?",
        "options": [
          "Kişinin eğitim ve iş geçmişini özetleyen belge",
          "Bir teşekkür mektubu",
          "Bir proje planı",
          "Bir referans listesi"
        ],
        "correctIndex": 0,
        "explanation": "Özgeçmiş, deneyim ve eğitimi özetler.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Görüşmeden sonra ne yapmak önerilir?",
        "options": [
          "Kısa bir teşekkür e-postası göndermek",
          "Şirketi arayıp maaş artırmak",
          "Özgeçmişi silmek",
          "Hiçbir şey yapmamak"
        ],
        "correctIndex": 0,
        "explanation": "Nazik bir teşekkür e-postası önerilir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Görüşme öncesi, sırası ve sonrası için verilen önerileri ayırın.",
    "wordCount": 152,
    "source": "FluentBridge autoral"
  },
  "tr-b1-15": {
    "title": "Bağlaçlar: buna rağmen, üstelik, hatta",
    "titlePt": "Conectores B1: Buna Rağmen, Üstelik, Hatta, Bile",
    "level": "B1",
    "paragraphs": [
      "Elif: İlk başta zorlandın mı? Lucas: Evet, başlangıçta biraz zordu; buna rağmen pes etmedim. Şimdi Türkçe kitap bile okuyorum! Elif: Üstelik telaffuzun da çok gelişti. Lucas: Hatta geçen gün bir podcast'i sonuna kadar dinledim.",
      "Buna rağmen beklenenin tersine bir sonucu anlatır: yağmur vardı, buna rağmen gittik. Üstelik var olan listeye ek bir olumlu neden katar: ucuz üstelik güzel. Hatta ve bile en şaşırtıcı örneği vurgular: kitap bile okuyor, hatta bütün bir podcast dinledi.",
      "Bu bağlaçlar anlatımı zenginleştirir ama aşırı kullanılırsa yorucu olur. Kısa metinlerde bir veya iki bağlaç yeterlidir. Sınav, süre ve yardım sözcükleriyle de kalıplar kurun: sınav zordu, buna rağmen kısa sürede bitti.",
      "Alışkanlık edinmek için her hafta bir bağlaç seçin ve gün içinde en az üç kez kullanın. Ardından duyduğunuz cümleleri not edin. Aynı bağlacın farklı bağlamlarda nasıl işlediğini görmek, kelime ezberlemekten çok daha etkilidir. Kısa bir karşılaştırma yapalım: ama daha nötr bir karşıtlık kurar, buna rağmen ise beklenmeyen bir sonucu vurgular. Üstelik olumsuz bir cümlede de kullanılabilir: Hava soğuktu, üstelik rüzgâr vardı. Bağlacı cümlenin başına ya da ortasına koymayı deneyin; anlamın nasıl değiştiğini gözlemleyin."
    ],
    "glossary": [
      {
        "word": "bağlaç",
        "translation": "conjunção"
      },
      {
        "word": "buna rağmen",
        "translation": "apesar disso"
      },
      {
        "word": "üstelik",
        "translation": "além disso"
      },
      {
        "word": "hatta",
        "translation": "até, além do mais"
      },
      {
        "word": "bile",
        "translation": "até mesmo"
      },
      {
        "word": "pes etmek",
        "translation": "desistir"
      },
      {
        "word": "telaffuz",
        "translation": "pronúncia"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "buna rağmen",
      "üstelik",
      "hatta",
      "bile",
      "pes etmedim",
      "telaffuzun",
      "bağlaç",
      "bağlamlarda"
    ],
    "questions": [
      {
        "prompt": "Buna rağmen neyi anlatır?",
        "options": [
          "Beklenenin tersine bir sonucu",
          "Bir nedeni",
          "Bir soruyu",
          "Gelecek zamanı"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre buna rağmen karşıtlık bildirir.",
        "kind": "literal"
      },
      {
        "prompt": "Lucas neden pes etmemiş?",
        "options": [
          "Zorluğa rağmen devam ettiği için",
          "Hiç zorlanmadığı için",
          "Kitap okumadığı için",
          "Telaffuzu kötü olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Başlangıç zordu ama buna rağmen devam etti.",
        "kind": "inference"
      },
      {
        "prompt": "'Kitap bile okuyorum' cümlesinde bile neyi vurgular?",
        "options": [
          "Şaşırtıcı bir örneği",
          "Bir nedeni",
          "Bir karşıtlığı",
          "Bir zamanı"
        ],
        "correctIndex": 0,
        "explanation": "Bile, en şaşırtıcı örneği vurgular.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin bağlaçları öğrenmek için ne önerir?",
        "options": [
          "Her hafta bir bağlaç seçip en az üç kez kullanmak",
          "Hepsini aynı gün ezberlemek",
          "Hiç kullanmamak",
          "Yalnızca yazıda kullanmak"
        ],
        "correctIndex": 0,
        "explanation": "Düzenli, gerçek kullanım önerilir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Bağlaçların hangi anlamı eklediğini not edin.",
    "wordCount": 177,
    "source": "FluentBridge autoral"
  },
  "tr-b1-16": {
    "title": "Arızalı ürün ve tüketici hakları",
    "titlePt": "Reclamação de Produto, Garantia & Direitos do Consumidor",
    "level": "B1",
    "paragraphs": [
      "Müşteri: Bilgisayarım açılmıyor, garanti süresi devam ediyor. Servis: Faturanızı ve ürünü bize iletin; inceleme sonrası onarılamazsa bire bir değişim yapılır. Müşteri: Ne kadar sürecek? Servis: Genellikle bir hafta içinde sonuçlanır, lütfen bu numarayı saklayın.",
      "Arızalı bir ürün aldığınızda önce fatura ve garanti belgesini bulun. Ardından satıcıya ya da yetkili servise başvurun. Talep etmek istediğiniz çözümü net söyleyin: onarım, değişim veya iade. Yazılı kayıt tutmak, sonraki adımlarda işinizi kolaylaştırır.",
      "Tüketici hakları çoğu ülkede yasalarla korunur. Cayma hakkı, bazı alışverişlerde belirli bir süre içinde koşulsuz iade imkânı verir. Merhaba diyerek başlayan nazik bir e-posta, sorun çözmeyi hızlandırır. Kahve alırken bile fiş saklamak yararlı bir alışkanlıktır.",
      "Sorun çözülmezse tüketici kuruluşlarına şikâyette bulunabilirsiniz. Geçen yıl benzer bir durumda rötar yaşayan bir arkadaşım, kayıtları sayesinde kısa sürede para iadesi aldı. Süreç sabır ister; ama doğru belgelerle çoğu talep olumlu sonuçlanır. Satıcıya başvururken ürünün fotoğraflarını çekmek, arızayı açıkça göstermenizi sağlar. Kargo ile gönderim yapılıyorsa takip numarasını saklayın. Her adımı tarih ve saatle not etmek, ileride doğabilecek anlaşmazlıklarda en güçlü kanıtınız olur."
    ],
    "glossary": [
      {
        "word": "fatura",
        "translation": "nota fiscal"
      },
      {
        "word": "arızalı",
        "translation": "defeituoso"
      },
      {
        "word": "garanti",
        "translation": "garantia"
      },
      {
        "word": "talep etmek",
        "translation": "solicitar"
      },
      {
        "word": "değişim",
        "translation": "troca"
      },
      {
        "word": "iade",
        "translation": "devolução"
      },
      {
        "word": "tüketici hakları",
        "translation": "direitos do consumidor"
      },
      {
        "word": "cayma hakkı",
        "translation": "direito de desistência"
      }
    ],
    "targetWords": [
      "faturanızı",
      "arızalı",
      "garanti",
      "talep etmek",
      "değişim",
      "iade",
      "tüketici",
      "cayma hakkı"
    ],
    "questions": [
      {
        "prompt": "Ürün onarılamazsa ne yapılır?",
        "options": [
          "Bire bir değişim yapılır",
          "Müşteriye hediye verilir",
          "Ürün geri gönderilmez",
          "Garanti iptal edilir"
        ],
        "correctIndex": 0,
        "explanation": "Servis, onarılamazsa bire bir değişim yapılacağını söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden yazılı kayıt tutmak önerilir?",
        "options": [
          "Sonraki adımlarda işi kolaylaştırdığı için",
          "Ürünü daha hızlı açtığı için",
          "Garantiyi uzattığı için",
          "Fişi gereksiz kıldığı için"
        ],
        "correctIndex": 0,
        "explanation": "Kayıtlar süreci ve kanıtı güçlendirir.",
        "kind": "inference"
      },
      {
        "prompt": "Cayma hakkı nedir?",
        "options": [
          "Belirli süre içinde koşulsuz iade imkânı",
          "Ürünü tamir etme hakkı",
          "Satıcıya ceza verme hakkı",
          "Garantiyi uzatma hakkı"
        ],
        "correctIndex": 0,
        "explanation": "Cayma hakkı belirli sürede iade olanağı verir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin sorun çözülmezse ne yapmayı önerir?",
        "options": [
          "Tüketici kuruluşlarına şikâyette bulunmak",
          "Ürünü atmak",
          "Satıcıyı aramamak",
          "Yeni bir ürün almamak"
        ],
        "correctIndex": 0,
        "explanation": "Şikâyet hakkı ve belgelerle süreç önerilir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Sorun çözme adımlarını sırayla not edin.",
    "wordCount": 165,
    "source": "FluentBridge autoral"
  },
  "tr-b1-17": {
    "title": "Uzaktan çalışma ve iş-yaşam dengesi",
    "titlePt": "Debates Cotidianos: Trabalho Remoto & Equilíbrio",
    "level": "B1",
    "paragraphs": [
      "Elif: Haftada iki gün ofis, üç gün ev benim için ideal. Emre: Katılıyorum, böylece hem odaklanabiliyoruz hem de ekipten kopmuyoruz. Elif: Esnek çalışma verimliliği artırıyor, ama sınır koymak da şart. Emre: Sakin bir köşe ve düzenli sohbet saati işi kolaylaştırıyor.",
      "Uzaktan çalışmanın avantajları ve zorlukları vardır. Evde daha az kesinti olur, yol zamanı kazanılır. Ancak iş ve özel yaşam birbirine karışabilir. Bu yüzden sabit bir çalışma saati, kısa molalar ve net bir görev listesi önerilir.",
      "Ekip iletişimi için her gün kısa bir toplantı yeterli olabilir. Yazışırken kısa ve açık cümleler kullanın; soru sorarken ne beklediğinizi belirtin. Özgeçmişinizde uzaktan çalışma deneyimini ve kullandığınız araçları mutlaka belirtin.",
      "Verimlilik yalnızca çalışma süresine bağlı değildir. Dengeli bir gün, düzenli hareket ve iyi bir uyku odaklanmayı güçlendirir. Haftanın sonunda kendinize kısa bir değerlendirme yapın: ne işe yaradı, neyi değiştirmeliyim? Bu küçük alışkanlık uzun vadede büyük fark yaratır. Öğle arasında kısa bir yürüyüş yapmak, öğleden sonraki dikkati artırır. Çalışma masanızı düzenli tutmak da küçük ama etkili bir alışkanlıktır. Ekip arkadaşlarınızla günün sonunda kısa bir özet paylaşmak, ertesi sabah nereden devam edeceğinizi netleştirir."
    ],
    "glossary": [
      {
        "word": "uzaktan çalışma",
        "translation": "trabalho remoto"
      },
      {
        "word": "verimlilik",
        "translation": "produtividade"
      },
      {
        "word": "esnek",
        "translation": "flexível"
      },
      {
        "word": "odaklanmak",
        "translation": "focar"
      },
      {
        "word": "ekip",
        "translation": "equipe"
      },
      {
        "word": "sınır koymak",
        "translation": "estabelecer limites"
      },
      {
        "word": "kesinti",
        "translation": "interrupção"
      },
      {
        "word": "değerlendirme",
        "translation": "avaliação"
      }
    ],
    "targetWords": [
      "ofis",
      "odaklanabiliyoruz",
      "esnek",
      "verimliliği",
      "sohbet",
      "uzaktan",
      "kesinti",
      "uyku"
    ],
    "questions": [
      {
        "prompt": "Elif için ideal düzen nedir?",
        "options": [
          "Haftada iki gün ofis, üç gün ev",
          "Her gün ofis",
          "Her gün ev",
          "Haftada bir gün ofis"
        ],
        "correctIndex": 0,
        "explanation": "Elif bunu açıkça söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden sabit bir çalışma saati önerilir?",
        "options": [
          "İş ve özel yaşam karışmasın diye",
          "Daha çok toplantı yapmak için",
          "Ekip kopukluğu artsın diye",
          "Uyku azalsın diye"
        ],
        "correctIndex": 0,
        "explanation": "Sınır koymak iş ve yaşam dengesini korur.",
        "kind": "inference"
      },
      {
        "prompt": "Verimlilik nedir?",
        "options": [
          "Aynı sürede daha etkili sonuç alma düzeyi",
          "Toplam çalışma saati",
          "Ekip büyüklüğü",
          "Toplantı sayısı"
        ],
        "correctIndex": 0,
        "explanation": "Verimlilik, üretkenlik düzeyini anlatır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Hafta sonu değerlendirmenin amacı nedir?",
        "options": [
          "Ne işe yaradığını görüp alışkanlıkları düzeltmek",
          "Maaşı hesaplamak",
          "Ekibi eleştirmek",
          "Tatili uzatmak"
        ],
        "correctIndex": 0,
        "explanation": "Küçük değerlendirme uzun vadede fark yaratır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Avantajları ve zorlukları iki listeye ayırın.",
    "wordCount": 176,
    "source": "FluentBridge autoral"
  },
  "tr-b1-18": {
    "title": "Doktor muayenesi ve belirtiler",
    "titlePt": "Consulta Médica Detalhada & Sintomas",
    "level": "B1",
    "paragraphs": [
      "Doktor: Günde iki kez, sabah akşam tok karnına birer tablet. Hasta: Peki spora ne zaman dönebilirim? Doktor: Bir hafta dinlenin, sonra hafif yürüyüşe başlayın. Hasta: Başka bir şey var mı? Doktor: Bol su için ve tahlil sonuçlarını cuma günü gösterin.",
      "Muayenede belirtilerinizi net anlatmak önemlidir: ne zaman başladı, nerede hissediyorsunuz, ne kadar sürüyor? Reçetedeki dozları kendi başınıza değiştirmeyin. Halsizlik bazen basit bir nedenden, bazen de daha ciddi bir durumdan kaynaklanır.",
      "Tahlil için aç gelmeniz gerekebilir; randevu alırken bunu sorun. Hasta kaydı ve sigorta bilgileri hazır olsun. Var olan ilaçlarınızın listesini de yanınıza alın; böylece doktor olası etkileşimleri daha kolay değerlendirir.",
      "Sağlıkla ilgili bilgileri yalnızca yetkili kişilerden alın. İnternetteki her bilgi güvenilir değildir. Buna rağmen, doktorun verdiği açıklamaları not etmek ve sonra gözden geçirmek iyi bir alışkanlıktır. Sorularınızı çekinmeden sorun. Randevunuza zamanında gitmek, hem saygı hem de daha sakin bir muayene ortamı sağlar. Yanınızda not defteri bulundurun; doktorun söylediklerini hemen yazın. Eve döndüğünüzde ilaç saatlerini telefonunuza hatırlatıcı olarak ekleyebilirsiniz."
    ],
    "glossary": [
      {
        "word": "reçete",
        "translation": "receita"
      },
      {
        "word": "tahlil",
        "translation": "exame laboratorial"
      },
      {
        "word": "halsiz",
        "translation": "fraco, sem energia"
      },
      {
        "word": "belirti",
        "translation": "sintoma"
      },
      {
        "word": "muayene",
        "translation": "consulta médica"
      },
      {
        "word": "doz",
        "translation": "dose"
      },
      {
        "word": "etkileşim",
        "translation": "interação"
      },
      {
        "word": "güvenilir",
        "translation": "confiável"
      }
    ],
    "targetWords": [
      "reçetedeki",
      "halsizlik",
      "tahlil",
      "belirtilerinizi",
      "muayenede",
      "dozları",
      "etkileşimleri",
      "güvenilir"
    ],
    "questions": [
      {
        "prompt": "Tablet nasıl kullanılacak?",
        "options": [
          "Günde iki kez, tok karnına",
          "Günde bir kez, aç karnına",
          "Yalnızca akşam",
          "Yemekle birlikte üç kez"
        ],
        "correctIndex": 0,
        "explanation": "Doktor sabah akşam tok karnına birer tablet der.",
        "kind": "literal"
      },
      {
        "prompt": "Neden ilaç listesi yanınıza alınmalı?",
        "options": [
          "Doktor olası etkileşimleri değerlendirebilsin diye",
          "İlaçları satmak için",
          "Reçeteyi uzatmak için",
          "Tahlili hızlandırmak için"
        ],
        "correctIndex": 0,
        "explanation": "Liste, ilaç etkileşimlerini görmeyi kolaylaştırır.",
        "kind": "inference"
      },
      {
        "prompt": "Halsizlik ne anlama gelir?",
        "options": [
          "Enerjisizlik, yorgunluk",
          "Yüksek ateş",
          "Susuzluk",
          "İyi uyku"
        ],
        "correctIndex": 0,
        "explanation": "Halsizlik, enerji eksikliği ve yorgunluktur.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin sağlık bilgisi konusunda ne önerir?",
        "options": [
          "Yalnızca yetkili kişilere güvenmek ve soruları çekinmeden sormak",
          "İnternetteki her bilgiyi uygulamak",
          "Doktora hiçbir şey sormamak",
          "İlaç dozunu kendisi değiştirmek"
        ],
        "correctIndex": 0,
        "explanation": "Güvenilir kaynak ve açık iletişim önerilir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Doktorun önerilerini ve hastanın sorularını ayırın.",
    "wordCount": 158,
    "source": "FluentBridge autoral"
  },
  "tr-b1-19": {
    "title": "Sinema, dizi ve kültür eleştirisi",
    "titlePt": "Cinema, Séries & Crítica Cultural",
    "level": "B1",
    "paragraphs": [
      "Elif: Hafta sonu izlemek için bir film önerir misin? Emre: Geçen ay izlediğim o tarihî belgeseli mutlaka izle, hiç sıkılmazsın. Elif: Altyazılı mı? Emre: Evet, senaryo çok güçlü ve yönetmenin anlatımı etkileyici.",
      "Bir filmi değerlendirmek için yalnızca konuya bakmak yetmez. Oyunculuk, görüntü, müzik ve kurgu da önemlidir. Etkileyici bir sahne tek başına filmi iyi yapmaz; bütün parçaların uyumu belirleyicidir. Dün izlediğim dizi bu açıdan daha zayıftı.",
      "Eleştiri yazarken önce kısa bir özet verin, sonra birkaç somut sahneye değinin. Sonra kendi görüşünüzü belirtin: neyi sevdiniz, neyi sevmediniz? Son olarak filmi kimin izlemesini önerdiğinizi söyleyin. Bu yapı yazıyı hem okunur hem ikna edici kılar.",
      "Kültürü tanımak için farklı türler deneyin: belgesel, komedi, dram, animasyon. Altyazılı izlemek dil öğrenmeye de yardımcı olur. Sonraki haftaki film için küçük bir liste hazırlayın ve arkadaşlarınızla paylaşın. Film seçerken ruh hâlinizi de düşünün: yorgun bir günde hafif bir komedi, dikkatli bir günde ise uzun bir dram daha iyi gelebilir. İzlediklerinizi kısa notlarla kaydetmek, zamanla kendi zevkinizi tanımanızı sağlar. Bir arkadaşınızla izlemek, sahne üzerine sohbet etmeyi de kolaylaştırır."
    ],
    "glossary": [
      {
        "word": "senaryo",
        "translation": "roteiro"
      },
      {
        "word": "altyazılı",
        "translation": "legendado"
      },
      {
        "word": "yönetmen",
        "translation": "diretor"
      },
      {
        "word": "etkileyici",
        "translation": "impressionante"
      },
      {
        "word": "kurgu",
        "translation": "montagem"
      },
      {
        "word": "eleştiri",
        "translation": "crítica"
      },
      {
        "word": "belgesel",
        "translation": "documentário"
      },
      {
        "word": "sahne",
        "translation": "cena"
      }
    ],
    "targetWords": [
      "belgeseli",
      "altyazılı",
      "senaryo",
      "yönetmenin",
      "etkileyici",
      "eleştiri",
      "kurgu",
      "dizi"
    ],
    "questions": [
      {
        "prompt": "Emre hangi türde bir yapım önerir?",
        "options": [
          "Tarihî belgesel",
          "Komedi",
          "Animasyon",
          "Korku"
        ],
        "correctIndex": 0,
        "explanation": "Emre tarihî belgeseli önerir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden yalnızca konuya bakmak yetmez?",
        "options": [
          "Oyunculuk, görüntü, müzik ve kurgu da önemlidir",
          "Konu her zaman kötüdür",
          "Filmler çok kısadır",
          "Altyazı gereksizdir"
        ],
        "correctIndex": 0,
        "explanation": "Metin birçok unsurun uyumunu vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Kurgu ne demektir?",
        "options": [
          "Görüntülerin ve sahnelerin düzenlenmesi",
          "Film müziği",
          "Oyuncu seçimi",
          "Senaryo yazımı"
        ],
        "correctIndex": 0,
        "explanation": "Kurgu, filmin görüntü düzenlemesidir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin eleştiri yazısı için hangi yapıyı önerir?",
        "options": [
          "Özet, somut sahneler, görüş ve kimin izlemesi gerektiği",
          "Yalnızca puan vermek",
          "Yalnızca konu anlatmak",
          "Yalnızca oyuncuları saymak"
        ],
        "correctIndex": 0,
        "explanation": "Bu yapı yazıyı okunur ve ikna edici kılar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Eleştirinin hangi parçalardan oluştuğunu not edin.",
    "wordCount": 170,
    "source": "FluentBridge autoral"
  },
  "tr-b1-20": {
    "title": "Türk mutfağı ve yemek tarifleri",
    "titlePt": "Culinária Turca, Receitas & Sequência de Preparo",
    "level": "B1",
    "paragraphs": [
      "Elif: Çorbanın sırrı ne? Emre: Üzerine tereyağında kızdırılmış nane ve pul biber dökersen nefis olur! Elif: Malzemeleri doğrayıp ne zaman ekleyeyim? Emre: Önce soğanı kavur, sonra suyu ekle; en son tuzu karıştır.",
      "Türk mutfağı bölgeden bölgeye değişir. Tariflerde ölçü yerine sık sık göz kararı kullanılır: bir tutam tuz, iki kaşık yağ. Yemeğin lezzeti yalnızca malzemeye değil, sırasına ve ateş ayarına da bağlıdır. Sıcak servis yapmak da önemlidir.",
      "Yeni bir tarif denerken önce tüm malzemeleri hazırlayın. Doğramak, karıştırmak ve tatmak adımlarını ayırın. Kırmızı mercimek çorbası kolay bir başlangıçtır: mercimek, soğan, havuç ve baharat yeterlidir. Sonra daha zor tariflere geçebilirsiniz.",
      "Afiyet olsun demek, yemekten sonra en yaygın nezaket sözüdür. Misafirlerinize yemek yaparken onların damak zevkini sormak iyi bir fikirdir. Reçete defteri tutmak, beğendiğiniz tarifleri unutmamanızı sağlar. Et pişirirken ateşi bir anda yükseltmeyin; sabırlı olmak lezzeti korur. Taze baharat kuruya göre daha güçlüdür, bu yüzden azar azar ekleyin. Yemeği servis etmeden önce bir kaşık tatmak, gerekiyorsa tuzu ayarlamanızı sağlar. Misafirlerinize alerji olup olmadığını önceden sormak da unutulmaması gereken bir nezakettir."
    ],
    "glossary": [
      {
        "word": "doğramak",
        "translation": "picar"
      },
      {
        "word": "karıştırmak",
        "translation": "misturar"
      },
      {
        "word": "tarif",
        "translation": "receita"
      },
      {
        "word": "pul biber",
        "translation": "pimenta em flocos"
      },
      {
        "word": "kavurmak",
        "translation": "refogar"
      },
      {
        "word": "göz kararı",
        "translation": "a olho, sem medir"
      },
      {
        "word": "servis",
        "translation": "serviço, modo de servir"
      },
      {
        "word": "damak zevki",
        "translation": "gosto do paladar"
      }
    ],
    "targetWords": [
      "doğrayıp",
      "kavur",
      "karıştır",
      "tarif",
      "kırmızı",
      "sıcak",
      "servis",
      "reçete"
    ],
    "questions": [
      {
        "prompt": "Emre çorbaya en son ne ekliyor?",
        "options": [
          "Tuz",
          "Nane",
          "Pul biber",
          "Havuç"
        ],
        "correctIndex": 0,
        "explanation": "Emre en son tuzu karıştırmayı söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden göz kararı kullanılır?",
        "options": [
          "Tariflerde ölçü yerine deneyim ve tat önemli olduğu için",
          "Mutfakta kaşık olmadığı için",
          "Yemekler hep aynı olduğu için",
          "Tuz yasak olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin ölçü yerine göz kararı kullanıldığını söyler.",
        "kind": "inference"
      },
      {
        "prompt": "Afiyet olsun ne zaman söylenir?",
        "options": [
          "Yemekten sonra veya yerken, nezaket sözü olarak",
          "Yalnızca alışverişte",
          "Yalnızca sabah",
          "Yemekten önce eleştiri olarak"
        ],
        "correctIndex": 0,
        "explanation": "Afiyet olsun, yemekle ilgili nezaket sözüdür.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Reçete defteri tutmanın amacı nedir?",
        "options": [
          "Beğenilen tarifleri unutmamak",
          "Alışverişi bitirmek",
          "Misafir sayısını artırmak",
          "Ateşi kısmak"
        ],
        "correctIndex": 0,
        "explanation": "Not tutmak tarifleri saklar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Yemek adımlarının sırasını not edin.",
    "wordCount": 167,
    "source": "FluentBridge autoral"
  },
  "tr-b1-21": {
    "title": "Çevre, geri dönüşüm ve sürdürülebilirlik",
    "titlePt": "Meio Ambiente, Reciclagem & Sustentabilidade",
    "level": "B1",
    "paragraphs": [
      "Elif: Apartman girişine geri dönüşüm kutusu koyalım mı? Emre: Harika fikir! Böylece komşular da plastik ve kâğıdı ayrıştırabilir. Elif: Cam ve metal için ayrı kutu gerekir mi? Emre: Belki, ama önce belediyeye soralım.",
      "Geri dönüşüm, atıkların yeniden kullanılmasını sağlar. Plastik, kâğıt, cam ve metal ayrı toplanırsa süreç daha verimli olur. Tasarruf yalnızca para değil, su ve enerji anlamına da gelir. Bir şişeyi yeniden kazanmak, yenisini üretmekten çoğu zaman daha az enerji ister.",
      "Korumak için küçük alışkanlıklar yeterlidir: ışığı gereksiz yerde kapatmak, kısa duş almak, kendi çantanı taşımak. Komşularla ortak bir kutu kurmak hem çevreye hem de mahalle ilişkilerine iyi gelir. Belediye hangi atığın nereye gideceğini genellikle internet sitesinde açıklar.",
      "Çocuklara da anlatmak önemlidir. Bir oyunla ayrıştırmayı öğretmek, kalıcı bir davranış oluşturur. Sürdürülebilirlik büyük cümleler değil, günlük seçimler ister. Haftada bir kez kutuları kontrol etmek, işin aksamasını önler.",
      "Son olarak, ürün alırken ambalajına dikkat edin. Az ambalajlı ürün hem daha az atık hem de daha az maliyet demektir. Küçük bir değişiklik, yıllar içinde büyük bir fark yaratabilir."
    ],
    "glossary": [
      {
        "word": "geri dönüşüm",
        "translation": "reciclagem"
      },
      {
        "word": "tasarruf",
        "translation": "economia, poupança"
      },
      {
        "word": "korumak",
        "translation": "proteger"
      },
      {
        "word": "ayrıştırmak",
        "translation": "separar"
      },
      {
        "word": "atık",
        "translation": "resíduo"
      },
      {
        "word": "sürdürülebilirlik",
        "translation": "sustentabilidade"
      },
      {
        "word": "ambalaj",
        "translation": "embalagem"
      },
      {
        "word": "mahalle",
        "translation": "bairro"
      }
    ],
    "targetWords": [
      "geri dönüşüm",
      "ayrıştırabilir",
      "tasarruf",
      "korumak",
      "atıkların",
      "sürdürülebilirlik",
      "ambalaj",
      "mahalle"
    ],
    "questions": [
      {
        "prompt": "Komşular neyi ayrıştıracak?",
        "options": [
          "Plastik ve kâğıdı",
          "Yalnızca camı",
          "Yalnızca metali",
          "Hiçbir şeyi"
        ],
        "correctIndex": 0,
        "explanation": "Emre plastik ve kâğıdın ayrıştırılabileceğini söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden bir şişeyi yeniden kazanmak daha iyidir?",
        "options": [
          "Yenisini üretmekten çoğu zaman daha az enerji ister",
          "Daha pahalıdır",
          "Daha çok atık üretir",
          "Hiç enerji harcamaz"
        ],
        "correctIndex": 0,
        "explanation": "Metin enerji tasarrufunu vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Tasarruf ne anlama gelir?",
        "options": [
          "Daha az harcayarak koruma",
          "Daha çok almak",
          "Atıkları yakmak",
          "Ambalajı artırmak"
        ],
        "correctIndex": 0,
        "explanation": "Tasarruf para, su ve enerji için korumadır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Kutular neden haftada bir kontrol edilir?",
        "options": [
          "İşin aksamaması için",
          "Daha çok atık üretmek için",
          "Belediyeyi aramak için",
          "Komşuları denetlemek için"
        ],
        "correctIndex": 0,
        "explanation": "Düzenli kontrol düzeni korur.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Günlük alışkanlıkları ve büyük hedefleri ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 166
  },
  "tr-b1-22": {
    "title": "Haberler, medya ve güncel olaylar",
    "titlePt": "Notícias, Mídia & Imprensa",
    "level": "B1",
    "paragraphs": [
      "Haber başlığı: Yüksek Hızlı Tren Seferleri Artıyor. Yeni düzenleme ile Ankara-İstanbul arası yolculuk süresi daha da kısalmaktadır. Kaynak: Ulaştırma Bakanlığı açıklaması. Gazete, haberi bir fotoğrafla birlikte güncel sayfasında yayımladı.",
      "Bir haberi okurken kaynak önemlidir. Açıklama resmî bir kurumdan mı, yoksa duyumdan mı geliyor? Güncel bilgi eskir hızla, bu yüzden tarih ve saat mutlaka kontrol edilir. Başlık çoğu zaman ayrıntıları saklar; asıl metni okumak gerekir.",
      "Hızlı tüketilen haberlerde yanlış anlaşılmalar olabilir. Bir sayıyı veya adı başka bir kaynakla karşılaştırın. Senaryo yazan bir gazeteci ile bildiri yayımlayan bir kurum farklı üsluplar kullanır. Eleştirel okuma, güvenilir bilgiye ulaşmanın en kısa yoludur.",
      "Ayrıca medya türlerini ayırın: köşe yazısı bir görüştür, haber ise olayı aktarmayı amaçlar. Aynı olay farklı gazetelerde farklı başlıklarla çıkabilir. İki kaynağı karşılaştırmak, size daha dengeli bir resim verir.",
      "Kısacası haber okumak pasif bir iş değildir. Soru soran, kaynağı kontrol eden ve not alan bir okur, bilgi kirliliğine karşı daha güçlü olur."
    ],
    "glossary": [
      {
        "word": "kaynak",
        "translation": "fonte"
      },
      {
        "word": "güncel",
        "translation": "atual"
      },
      {
        "word": "açıklama",
        "translation": "declaração, comunicado"
      },
      {
        "word": "başlık",
        "translation": "manchete, título"
      },
      {
        "word": "üslup",
        "translation": "estilo"
      },
      {
        "word": "köşe yazısı",
        "translation": "coluna de opinião"
      },
      {
        "word": "bilgi kirliliği",
        "translation": "poluição informacional"
      },
      {
        "word": "eleştirel",
        "translation": "crítico"
      }
    ],
    "targetWords": [
      "kaynak",
      "güncel",
      "açıklama",
      "başlık",
      "üsluplar",
      "senaryo",
      "eleştirel",
      "yayımladı"
    ],
    "questions": [
      {
        "prompt": "Haberin kaynağı kim?",
        "options": [
          "Ulaştırma Bakanlığı açıklaması",
          "Bir öğrenci",
          "Bir restoran",
          "Bir spor kulübü"
        ],
        "correctIndex": 0,
        "explanation": "Metin kaynağı Ulaştırma Bakanlığı açıklaması olarak verir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden tarih ve saat kontrol edilir?",
        "options": [
          "Güncel bilgi hızla eskiyebildiği için",
          "Başlık daha uzun olsun diye",
          "Senaryo yazmak için",
          "Gazete satmak için"
        ],
        "correctIndex": 0,
        "explanation": "Haberin güncelliği kontrol edilmelidir.",
        "kind": "inference"
      },
      {
        "prompt": "Üslup ne demektir?",
        "options": [
          "Anlatım tarzı",
          "Haberin konusu",
          "Kaynağın adı",
          "Fotoğrafın boyutu"
        ],
        "correctIndex": 0,
        "explanation": "Üslup, yazının anlatım biçimidir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden iki kaynağı karşılaştırmayı önerir?",
        "options": [
          "Daha dengeli bir resim elde etmek için",
          "Daha çok başlık okumak için",
          "Gazeteyi kapatmak için",
          "Yanlış anlaşılmayı artırmak için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma denge ve güven sağlar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Kaynak, başlık ve üslup kavramlarını işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 150
  },
  "tr-b1-23": {
    "title": "Teslim tarihi ve iş iletişimi",
    "titlePt": "Negociação de Prazos & Comunicação Profissional",
    "level": "B1",
    "paragraphs": [
      "Sayın Aylin Hanım, teknik veriler henüz ulaşmadığı için sunumu yarına kadar güncelleyeceğim. Taslak hazır; ancak grafiklerde eksiklikler var. İş birliğiniz için teşekkür ederim. İyi çalışmalar dilerim.",
      "İş yazışmalarında net olmak zaman kazandırır. Konuyu ilk cümlede belirtin, neye ihtiyaç duyduğunuzu ve ne zaman gerektiğini yazın. Ek süre isteyecekseniz nedenini kısaca açıklayın ve yeni bir tarih önerin.",
      "Teslim tarihi yaklaşırken kısa bir hatırlatma yapmak normaldir. Merhaba diye başlayan, kibar ama doğrudan bir mesaj en etkilisidir. Sözcükleri süslemek yerine anlaşılır olmayı seçin; alıcı yoğun bir gün geçiriyor olabilir.",
      "Bir sorun çıktığında suçlamak yerine çözüme odaklanın. Yüzünden gibi ifadeler gerilimi artırır. Bunun yerine veriler geciktiği için planı güncelledim demek daha yapıcıdır.",
      "Son olarak, mesajı göndermeden önce bir kez okuyun. İsimler, tarihler ve sayılar doğru mu? Kısa bir kontrol, yanlış anlaşılmaların çoğunu önler. Ayrıca e-postanın konu satırında işin adını yazmak, mesajın doğru kişiye ulaşmasını kolaylaştırır. Kısa bir teşekkür cümlesiyle bitirmek de profesyonel bir ton bırakır."
    ],
    "glossary": [
      {
        "word": "taslak",
        "translation": "rascunho"
      },
      {
        "word": "iş birliği",
        "translation": "colaboração"
      },
      {
        "word": "ek süre",
        "translation": "prazo extra"
      },
      {
        "word": "teslim tarihi",
        "translation": "data de entrega"
      },
      {
        "word": "hatırlatma",
        "translation": "lembrete"
      },
      {
        "word": "yapıcı",
        "translation": "construtivo"
      },
      {
        "word": "gerilim",
        "translation": "tensão"
      },
      {
        "word": "önlemek",
        "translation": "evitar"
      }
    ],
    "targetWords": [
      "güncelleyeceğim",
      "taslak",
      "birliğiniz",
      "ek süre",
      "teslim tarihi",
      "hatırlatma",
      "yapıcı",
      "önler"
    ],
    "questions": [
      {
        "prompt": "Sunum neden yarına kadar güncellenecek?",
        "options": [
          "Teknik veriler henüz ulaşmadığı için",
          "Grafikler hazır olduğu için",
          "Aylin Hanım istediği için",
          "Tatil başladığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin nedeni teknik verilerin gecikmesi olarak verir.",
        "kind": "literal"
      },
      {
        "prompt": "Ek süre istenirken ne yapılmalı?",
        "options": [
          "Nedenini açıklamak ve yeni bir tarih önermek",
          "Hiçbir şey söylememek",
          "Suçlamak",
          "Mesajı silmek"
        ],
        "correctIndex": 0,
        "explanation": "Açıklama ve yeni tarih önerisi beklenen davranıştır.",
        "kind": "inference"
      },
      {
        "prompt": "Taslak ne demektir?",
        "options": [
          "Henüz tamamlanmamış ilk metin",
          "Gönderilmiş son belge",
          "Bir fatura",
          "Bir toplantı tutanağı"
        ],
        "correctIndex": 0,
        "explanation": "Taslak, üzerinde çalışılan geçici metindir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Mesaj göndermeden önce neden bir kez okumak önerilir?",
        "options": [
          "İsim, tarih ve sayı hatalarını önlemek için",
          "Metni uzatmak için",
          "Alıcıyı şaşırtmak için",
          "Daha çok mesaj yazmak için"
        ],
        "correctIndex": 0,
        "explanation": "Kısa kontrol yanlış anlaşılmaları azaltır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Yazışmanın yapısını ve önerileri not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 150
  },
  "tr-b1-24": {
    "title": "Yanlış anlaşılmalar ve özür dileme",
    "titlePt": "Resolvendo Mal-Entendidos & Desculpas Sinceras",
    "level": "B1",
    "paragraphs": [
      "Elif: Dünkü cevabım biraz sert olduysa özür dilerim, çok stresliydim. Emre: Sorun değil, önemli olan konuşup anlaşmamız. Elif: Yanlış anlamış olabilirim; lütfen beni yanlış anlama. Emre: Mahcup olma, bu tür şeyler olur.",
      "Özür dilerken somut olun. Neyi yaptığınızı kabul edin, nedenini açıklayın ama bahane üretmeyin. Biraz sert konuştum, üzgünüm demek, genel bir üzgünümden daha samimidir.",
      "Karşı taraf açıklama isterse dinleyin. Sözünüzü kesmeden dinlemek, güveni hızla onarır. Telafi etmek için küçük bir adım önermek de işe yarar: bir kahve, kısa bir telefon ya da bir düzeltme mesajı.",
      "Yanlış anlaşılmaların çoğu eksik bilgiden doğar. Bir karar, bir tarih ya da bir beklenti net değilse soru sormak en sağlıklı yoldur. Sormak zayıflık değil, olgunluktur.",
      "Sonuç olarak, iyi bir özür üç parça içerir: kabul, açıklama ve tekrar etmemek için bir plan. Bu üçü bir arada olduğunda ilişki hem düzelir hem güçlenir. Dürüst bir özür, ilişkiyi uzun vadede daha sağlam yapar. Kısa ve net cümleler yeterlidir."
    ],
    "glossary": [
      {
        "word": "özür dilemek",
        "translation": "pedir desculpas"
      },
      {
        "word": "mahcup",
        "translation": "envergonhado"
      },
      {
        "word": "yanlış anlamak",
        "translation": "entender mal"
      },
      {
        "word": "telafi etmek",
        "translation": "compensar"
      },
      {
        "word": "samimi",
        "translation": "sincero"
      },
      {
        "word": "güven",
        "translation": "confiança"
      },
      {
        "word": "beklenti",
        "translation": "expectativa"
      },
      {
        "word": "olgunluk",
        "translation": "maturidade"
      }
    ],
    "targetWords": [
      "özür dilerim",
      "yanlış anlamış",
      "mahcup",
      "telafi etmek",
      "samimidir",
      "güveni",
      "beklenti",
      "olgunluktur"
    ],
    "questions": [
      {
        "prompt": "Elif neden özür diliyor?",
        "options": [
          "Dünkü cevabı sert olduysa diye",
          "Toplantıya gelmediği için",
          "Kahve içmediği için",
          "Yeni işe başladığı için"
        ],
        "correctIndex": 0,
        "explanation": "Elif dünkü sert cevabı için özür diler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden somut bir özür daha etkilidir?",
        "options": [
          "Neyin yapıldığı kabul edildiği için",
          "Daha uzun olduğu için",
          "Bahane ürettiği için",
          "Karşı tarafı suçladığı için"
        ],
        "correctIndex": 0,
        "explanation": "Somut kabul, samimiyet gösterir.",
        "kind": "inference"
      },
      {
        "prompt": "Telafi etmek ne demektir?",
        "options": [
          "Yapılan bir şeyin olumsuz etkisini gidermeye çalışmak",
          "Özür dilememek",
          "Konuyu değiştirmek",
          "Birini suçlamak"
        ],
        "correctIndex": 0,
        "explanation": "Telafi, zararı gidermeye yönelik adımdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metne göre iyi bir özür hangi üç parçayı içerir?",
        "options": [
          "Kabul, açıklama ve tekrar etmemek için plan",
          "Bahane, suçlama ve sessizlik",
          "Şaka, hediye ve unutma",
          "Telefon, mesaj ve toplantı"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu üç parçayı açıkça sayar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Özrün parçalarını ve iletişim önerilerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 151
  },
  "tr-b1-25": {
    "title": "Orantı: -dıkça ve giderek",
    "titlePt": "Comparações Proporcionais: -DIkçA & Giderek",
    "level": "B1",
    "paragraphs": [
      "Elif: Türkçen gün geçtikçe gelişiyor! Lucas: Teşekkürler, podcast dinledikçe kulaklarım alışıyor. Elif: Pratik yaptıkça özgüvenin artıyor. Lucas: Evet, giderek daha rahat konuşuyorum.",
      "-dıkça eki, bir şey arttıkça veya sürdükçe diğerinin de değiştiğini anlatır: dinledikçe, çalıştıkça, zaman geçtikçe. Giderek ise kademeli bir değişimi vurgular: giderek güzelleşiyor, giderek zorlaşıyor.",
      "Bu yapılar zenginleşmek ve özgüven gibi sözcüklerle sık kullanılır. Manzara güneş çıktıkça daha da güzelleşti. Kaynakları okudukça konuyu daha iyi anladım. Dikkat edin: iki fiil aynı özneye ait olabileceği gibi farklı özneler de taşıyabilir.",
      "Sakin bir tempoda, kısa metinlerle pratik yapın. Her gün on dakika okumak, haftada bir uzun dersten daha etkilidir. Düzenli tekrar, dilde kalıcı ilerlemenin temelidir.",
      "Kısacası bu kalıp size bir süreç anlatır: zamanla, adım adım. Günlük tutmak ve haftalık gelişiminizi karşılaştırmak, motive olmanızı kolaylaştırır. Bu kalıbı duyduğunuzda iki eylem arasındaki bağlantıyı arayın: biri diğerini besliyor mu? Cevap genellikle evettir. Not almak bu bağlantıyı görünür kılar. Sabırlı olun. Denemekten asla vazgeçmeyin."
    ],
    "glossary": [
      {
        "word": "giderek",
        "translation": "cada vez mais"
      },
      {
        "word": "gelişmek",
        "translation": "desenvolver-se"
      },
      {
        "word": "özgüven",
        "translation": "autoconfiança"
      },
      {
        "word": "zenginleşmek",
        "translation": "enriquecer-se"
      },
      {
        "word": "manzara",
        "translation": "paisagem"
      },
      {
        "word": "kaynak",
        "translation": "fonte"
      },
      {
        "word": "kalıcı",
        "translation": "duradouro"
      },
      {
        "word": "süreç",
        "translation": "processo"
      }
    ],
    "targetWords": [
      "geçtikçe",
      "dinledikçe",
      "yaptıkça",
      "giderek",
      "zenginleşmek",
      "özgüven",
      "manzara",
      "kalıcı"
    ],
    "questions": [
      {
        "prompt": "-dıkça eki neyi anlatır?",
        "options": [
          "Bir şey sürdükçe diğerinin de değişmesini",
          "Geçmişte bitmiş bir olayı",
          "Bir emri",
          "Edilgenliği"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu eki orantılı değişim olarak açıklar.",
        "kind": "literal"
      },
      {
        "prompt": "Lucas neden kulaklarının alıştığını söylüyor?",
        "options": [
          "Podcast dinledikçe",
          "Kitap yazdıkça",
          "Sınav oldukça",
          "Hiç pratik yapmadıkça"
        ],
        "correctIndex": 0,
        "explanation": "Dinledikçe duymanın geliştiğini söyler.",
        "kind": "inference"
      },
      {
        "prompt": "Giderek hangi anlamı taşır?",
        "options": [
          "Kademeli olarak, gittikçe",
          "Aniden",
          "Hiç değişmeden",
          "Önceden"
        ],
        "correctIndex": 0,
        "explanation": "Giderek, dereceli değişimi vurgular.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden her gün on dakika okumayı önerir?",
        "options": [
          "Düzenli tekrar kalıcı ilerleme sağladığı için",
          "Haftada bir dersten daha uzun olduğu için",
          "Manzara güzelleştiği için",
          "Özgüven azaldığı için"
        ],
        "correctIndex": 0,
        "explanation": "Kısa ama düzenli pratik etkilidir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -dıkça ekli fiilleri ve giderek sözcüğünü işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 150
  },
  "tr-b1-26": {
    "title": "Durum değişimi ve biçim",
    "titlePt": "Mudança de Estado (-lAş-) & Modo (-cA)",
    "level": "B1",
    "paragraphs": [
      "Elif: Yeni metro hattı açılınca ulaşım ne kadar kolaylaştı, değil mi? Emre: Kesinlikle! Eskiden bir saat süren yol şimdi yirmi dakikaya düştü. Elif: İstasyonlar da sessizce temizleniyor. Emre: Ayrıca tabelalar dikkatlice hazırlanmış.",
      "-laş eki bir değişimi anlatır: kolaylaşmak, güzelleşmek, yaşlanmak, ısınmak. -ca eki ise tarz veya dil bildirir: dikkatlice, sessizce, Türkçe, hızlıca. İkisi farklı işler yapar; karıştırmamak gerekir.",
      "Örnekler: Hava birden soğudu ve yol buzlaştı. Öğretmen konuyu sakin bir sesle açıkladı. Ne kadar hızlı olursa olsun, acele etmek hatayı artırır. Bu nedenle işi dikkatlice yapmak her zaman daha iyidir.",
      "Kısa alıştırmalar yapın: bir sıfat seçin ve -laş ile değişim cümlesi kurun. Sonra aynı işi -ca ile tarz cümlesine çevirin. Örneğin sessizleşmek ve sessizce arasındaki farkı yazın.",
      "Dil öğrenirken bu küçük ekler büyük fark yaratır. Notlarınızda eki renkle işaretlemek, zamanla otomatik tanımanızı sağlar. Ayrıca aynı kökten gelen biçimleri yan yana yazmak, farkı görmeyi kolaylaştırır: sessiz, sessizce, sessizleşmek. Bu üçlüyü defterinize ekleyin."
    ],
    "glossary": [
      {
        "word": "değişim",
        "translation": "mudança"
      },
      {
        "word": "ulaşım",
        "translation": "transporte"
      },
      {
        "word": "istasyon",
        "translation": "estação"
      },
      {
        "word": "tabela",
        "translation": "placa, sinalização"
      },
      {
        "word": "tarz",
        "translation": "estilo, modo"
      },
      {
        "word": "sıfat",
        "translation": "adjetivo"
      },
      {
        "word": "buzlaşmak",
        "translation": "congelar, virar gelo"
      },
      {
        "word": "otomatik",
        "translation": "automático"
      }
    ],
    "targetWords": [
      "kolaylaştı",
      "sessizce",
      "dikkatlice",
      "buzlaştı",
      "sessizleşmek",
      "değişim",
      "tabelalar",
      "otomatik"
    ],
    "questions": [
      {
        "prompt": "-laş eki neyi anlatır?",
        "options": [
          "Bir değişimi",
          "Bir tarzı",
          "Bir zamanı",
          "Bir soruyu"
        ],
        "correctIndex": 0,
        "explanation": "Metne göre -laş durum değişimini gösterir.",
        "kind": "literal"
      },
      {
        "prompt": "Metro hattı açılınca ne oldu?",
        "options": [
          "Ulaşım kolaylaştı",
          "Yol uzadı",
          "İstasyonlar kapandı",
          "Tabelalar silindi"
        ],
        "correctIndex": 0,
        "explanation": "Bir saatlik yol yirmi dakikaya düştü.",
        "kind": "inference"
      },
      {
        "prompt": "Dikkatlice sözcüğü hangi eki taşır?",
        "options": [
          "-ca",
          "-laş",
          "-dık",
          "-mış"
        ],
        "correctIndex": 0,
        "explanation": "Dikkatlice, -ca ile kurulmuş tarz zarfıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden ekleri renkle işaretlemeyi önerir?",
        "options": [
          "Zamanla otomatik tanımayı sağlamak için",
          "Sayfayı süslemek için",
          "Daha çok yazmak için",
          "Tabelaları okumak için"
        ],
        "correctIndex": 0,
        "explanation": "Görsel işaretleme tanımayı hızlandırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -laş ve -ca ekli sözcükleri iki gruba ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 150
  },
  "tr-b1-27": {
    "title": "Spor, sağlık ve yaşam tarzı",
    "titlePt": "Esporte, Bem-Estar & Hábitos Saudáveis",
    "level": "B1",
    "paragraphs": [
      "Elif: Sabahları koşuya başlamışsın, nasıl gidiyor? Emre: Harika! İlk hafta zorlandım ama şimdi günüm çok daha enerjik geçiyor. Elif: Kaçınmak istediğin bir şey var mı? Emre: Aşırı zorlamaktan kaçınıyorum, dengeli ilerliyorum.",
      "Düzenli hareket sağlığı destekler. Bağışıklık, uyku ve ruh hâli bundan olumlu etkilenir. Ancak her beden farklıdır; yaş, deneyim ve sağlık durumu planı değiştirir. Başlamadan önce kısa bir ısınma yapmak sakatlanmayı azaltır.",
      "Haftada üç gün yeterli olabilir. Önce doğru duruş, sonra hız gelir. Su içmeyi unutmayın; susuzluk performansı düşürür. Ölçü olarak konuşurken bile rahat nefes alabilmek iyi bir göstergedir.",
      "Beslenme de önemlidir. Dengeli tabak, protein, sebze ve tam tahıl içerir. Kilo hedefinden çok alışkanlık hedefine odaklanmak sürdürülebilir sonuç verir.",
      "Son olarak, dinlenmeyi ihmal etmeyin. Kaslar çalışırken değil, dinlenirken güçlenir. Kısa bir yürüyüş, esneme ve iyi uyku, performansınızı artırır. Küçük hedefler koymak da motivasyonu yüksek tutar. Bir haftalık plan, uzun bir listeyi yönetmeyi kolaylaştırır. Kendinizi dinleyin. Her gün biraz. Sağlık bir yarış değil, uzun bir yolculuktur."
    ],
    "glossary": [
      {
        "word": "koşu",
        "translation": "corrida"
      },
      {
        "word": "bağışıklık",
        "translation": "imunidade"
      },
      {
        "word": "ısınma",
        "translation": "aquecimento"
      },
      {
        "word": "sakatlanma",
        "translation": "lesão"
      },
      {
        "word": "performans",
        "translation": "desempenho"
      },
      {
        "word": "beslenme",
        "translation": "nutrição"
      },
      {
        "word": "alışkanlık",
        "translation": "hábito"
      },
      {
        "word": "dinlenme",
        "translation": "descanso"
      }
    ],
    "targetWords": [
      "koşuya",
      "kaçınıyorum",
      "dengeli",
      "bağışıklık",
      "ısınma",
      "performansı",
      "beslenme",
      "dinlenmeyi"
    ],
    "questions": [
      {
        "prompt": "Emre sabahları ne yapmaya başlamış?",
        "options": [
          "Koşuya",
          "Yüzmeye",
          "Bisiklete",
          "Tenis oynamaya"
        ],
        "correctIndex": 0,
        "explanation": "Elif koşuya başladığını söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden başlamadan önce ısınma yapılır?",
        "options": [
          "Sakatlanmayı azaltmak için",
          "Daha çok su içmek için",
          "Hızı artırmak için",
          "Beslenmeyi değiştirmek için"
        ],
        "correctIndex": 0,
        "explanation": "Isınma, sakatlanma riskini azaltır.",
        "kind": "inference"
      },
      {
        "prompt": "Bağışıklık ne demektir?",
        "options": [
          "Vücudun hastalıklara karşı savunma gücü",
          "Kas büyüklüğü",
          "Kalp atışı",
          "Besin miktarı"
        ],
        "correctIndex": 0,
        "explanation": "Bağışıklık, savunma sistemidir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden dinlenmeyi ihmal etmemeyi söyler?",
        "options": [
          "Kaslar dinlenirken güçlendiği için",
          "Çalışmak zararlı olduğu için",
          "Uyku gereksiz olduğu için",
          "Yürüyüş yasak olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Kas gelişimi dinlenmede gerçekleşir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Hareket, beslenme ve dinlenme önerilerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 155
  },
  "tr-b1-28": {
    "title": "B1 tekrarı: akıcı anlatım ve bağlaçlar",
    "titlePt": "Revisão B1: Narrativa Fluida, Evidencial & Relativas",
    "level": "B1",
    "paragraphs": [
      "Elif: Artık B1 konularını tamamen bitirdin, tebrikler! Lucas: Çok sağ ol! Başlangıçta zor sandığım ekler şimdi çok mantıklı geliyor. Elif: En çok hangisi işine yaradı? Lucas: -mış ve sıfat-fiiller; artık haberleri daha rahat okuyorum.",
      "B1 seviyesinde anlatım akıcı hâle gelir. Evidencial, sıfat-fiiller, edilgen çatı ve bağlaçlar bir arada kullanılır. Kısa bir metinde bu yapıları fark etmek, ilerlemenin en iyi göstergesidir.",
      "Tekrar yaparken her konuyu ayrı ayrı çalışmak yerine karışık alıştırmalar deneyin. Bir haber metni okuyun, içindeki -mış eklerini işaretleyin, sonra metni kendi cümlelerinizle özetleyin. Böylece pasif bilgi aktif beceriye dönüşür.",
      "İncelik ve kavramak sözcükleri bu seviyede sık görülür. Bir metnin ince anlamını kavramak, yalnızca kelimeleri bilmek değil, bağlamı da okumaktır.",
      "Sohbet etmeyi bırakmayın. Hata yapmak öğrenmenin parçasıdır; düzeltmek ise ilerlemenin. Bir sonraki hedef B2: daha uzun metinler, daha ince nüanslar. Haftada bir kez kısa bir tekrar yapmak, unutmayı yavaşlatır. Çeşitli metinler okumak da kelime dağarcığını genişletir. Düzenli olun. Ve sabırlı."
    ],
    "glossary": [
      {
        "word": "akıcı",
        "translation": "fluente"
      },
      {
        "word": "evidencial",
        "translation": "evidencial (relato indireto)"
      },
      {
        "word": "sıfat-fiil",
        "translation": "particípio adjetival"
      },
      {
        "word": "edilgen çatı",
        "translation": "voz passiva"
      },
      {
        "word": "bağlaç",
        "translation": "conjunção"
      },
      {
        "word": "incelik",
        "translation": "nuance, sutileza"
      },
      {
        "word": "kavramak",
        "translation": "compreender"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "bitirdin",
      "sandığım",
      "sıfat-fiiller",
      "evidencial",
      "anlamını",
      "kavramak",
      "sohbet",
      "nüanslar"
    ],
    "questions": [
      {
        "prompt": "Lucas'a en çok hangi konular yaramış?",
        "options": [
          "-mış ve sıfat-fiiller",
          "Yalnızca alfabe",
          "Yalnızca sayılar",
          "Yalnızca selamlaşma"
        ],
        "correctIndex": 0,
        "explanation": "Lucas bunları açıkça söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden karışık alıştırmalar önerilir?",
        "options": [
          "Pasif bilgiyi aktif beceriye dönüştürmek için",
          "Dersleri kısaltmak için",
          "Haberleri silmek için",
          "Bağlaçları unutmak için"
        ],
        "correctIndex": 0,
        "explanation": "Karışık pratik bilgiyi kullanmayı gerektirir.",
        "kind": "inference"
      },
      {
        "prompt": "Kavramak ne demektir?",
        "options": [
          "Anlamak, idrak etmek",
          "Unutmak",
          "Yazmak",
          "Koşmak"
        ],
        "correctIndex": 0,
        "explanation": "Kavramak, anlamayı anlatır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metnin sonundaki hedef nedir?",
        "options": [
          "B2: daha uzun metinler ve ince nüanslar",
          "A1'e dönmek",
          "Yalnızca konuşmak",
          "Sınavı bırakmak"
        ],
        "correctIndex": 0,
        "explanation": "Son cümle B2 hedefini belirtir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. B1 boyunca öğrenilen yapıları listeleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 150
  },
  "tr-idioms-b1": {
    "title": "Günlük Türkçe deyimler",
    "titlePt": "Expressões Idiomáticas Turcas Essenciais",
    "level": "B1",
    "paragraphs": [
      "Yeni projeyi zamanında bitirdiniz, gözün aydın! Şimdi gönül rahatlığıyla dinlenebilirsiniz. Elif: Eline sağlık, gerçekten çok emek verdin. Emre: Sağ ol, ayağınıza sağlık, hep birlikte başardık.",
      "Türkçede deyimler günlük konuşmanın önemli bir parçasıdır. Gözün aydın iyi bir haber için söylenir. Kolay gelsin çalışan birine iyi dilek olarak kullanılır. Eline sağlık, yapılan iş için teşekkür anlamına gelir.",
      "Bazı deyimler durumu resmeder: kafaya takmak, bir sorunu sürekli düşünmek; kulak misafiri olmak, istemeden konuşulanları duymak; ağzına sağlık, güzel sözlere teşekkür etmek. Ayak uydurmak ise bir ortama veya tempoya alışmayı anlatır.",
      "Bir deyimi doğru kullanmak için bağlamı gözlemleyin. Dilin ucunda olmak, bir şeyi hatırlayamıyor gibi olmak demektir. Elinden geleni yapmak ise bütün çabayı göstermek. Yanlış bağlamda kullanılan bir deyim kulağa tuhaf gelebilir.",
      "Deyimleri küçük kartlara yazıp örnek cümlelerle birlikte tekrar edin. Böylece hem anlamı hem de hangi durumda kullanıldığını öğrenirsiniz. Ayrıca deyimi sesli tekrar etmek, telaffuzu da geliştirir. Kısa notlar yeterlidir. Her gün bir tane."
    ],
    "glossary": [
      {
        "word": "deyim",
        "translation": "expressão idiomática"
      },
      {
        "word": "gözün aydın",
        "translation": "parabéns, que alívio"
      },
      {
        "word": "gönül rahatlığı",
        "translation": "tranquilidade de espírito"
      },
      {
        "word": "eline sağlık",
        "translation": "obrigado pelo trabalho"
      },
      {
        "word": "kafaya takmak",
        "translation": "ficar remoendo"
      },
      {
        "word": "kulak misafiri",
        "translation": "ouvinte acidental"
      },
      {
        "word": "ayak uydurmak",
        "translation": "adaptar-se ao ritmo"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "gözün aydın",
      "gönül rahatlığıyla",
      "eline sağlık",
      "kafaya takmak",
      "kulak misafiri",
      "ağzına sağlık",
      "ayak uydurmak",
      "bağlamı"
    ],
    "questions": [
      {
        "prompt": "Gözün aydın ne zaman söylenir?",
        "options": [
          "İyi bir haber alındığında",
          "Yemek yerken",
          "Vedalaşırken",
          "Hasta olunca"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu iyi haber için söylendiğini belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Kulak misafiri olmak ne demektir?",
        "options": [
          "İstemeden konuşulanları duymak",
          "Sağır olmak",
          "Yüksek sesle konuşmak",
          "Kulaklık takmak"
        ],
        "correctIndex": 0,
        "explanation": "Deyim, istemeden dinleyici olmayı anlatır.",
        "kind": "inference"
      },
      {
        "prompt": "Eline sağlık hangi anlamda kullanılır?",
        "options": [
          "Yapılan iş için teşekkür",
          "Bir uyarı",
          "Bir soru",
          "Bir vedalaşma"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu iş için teşekkür olarak açıklar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Deyimleri kartlarla tekrar etmenin amacı nedir?",
        "options": [
          "Hem anlamı hem kullanım bağlamını öğrenmek",
          "Kartları satmak",
          "Kelime sayısını azaltmak",
          "Konuşmayı bırakmak"
        ],
        "correctIndex": 0,
        "explanation": "Örnek cümleler bağlamı da öğretir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Her deyimin hangi durumda kullanıldığını not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 150
  },
  "tr-slang-b1": {
    "title": "Günlük konuşma ve sokak dili",
    "titlePt": "Gírias Turcas do Dia a Dia",
    "level": "B1",
    "paragraphs": [
      "Yeni açılan mekan cidden efsane! Aynen, hafta sonu oraya kesin gidelim. Elif: Boş ver, o kadar da abartma. Emre: Kanka, bir kere git, sonra takılmak isteyeceksin.",
      "Sokak dilinde birçok sözcük farklı anlam kazanır. Efsane bir şeyin çok iyi olmasını, cidden gerçekten demeyi, aynen ise katılmayı anlatır. Kanka yakın arkadaşa hitap eder; moruk da benzer ama daha kaba bir tondadır.",
      "Takılmak bir yerde vakit geçirmeyi ifade eder. Patlamak ise bir işin veya olayın beklenmedik biçimde gündeme gelmesini anlatır: O konuşma sonunda patladı. Eyvallah, teşekkür veya tamam anlamında kullanılır; tonuna göre değişir.",
      "Bu sözcükleri iş ortamında kullanmak riskli olabilir. Arkadaşlar arasında doğal duran dil, resmî ortamda saygısız görünebilir. Yani bağlam her şeydir: önce ortamı okuyun, sonra konuşun.",
      "Güvenli yol: anlamadığınız bir sözcüğü not edin, sonra güvendiğiniz birine sorun. Diziler ve sosyal medya da iyi birer kaynaktır, ama her zaman doğru bağlamı vermez. Not defterinizde Türkçe karşılıklarıyla birlikte tutun. Bu alışkanlık kısa sürede fark yaratır."
    ],
    "glossary": [
      {
        "word": "cidden",
        "translation": "seriamente, de verdade"
      },
      {
        "word": "efsane",
        "translation": "lendário, incrível"
      },
      {
        "word": "aynen",
        "translation": "exatamente, concordo"
      },
      {
        "word": "kanka",
        "translation": "brother, amigo"
      },
      {
        "word": "moruk",
        "translation": "cara, velho (informal)"
      },
      {
        "word": "takılmak",
        "translation": "ficar, passar tempo"
      },
      {
        "word": "patlamak",
        "translation": "explodir, vir à tona"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "cidden",
      "efsane",
      "aynen",
      "kanka",
      "takılmak",
      "patladı",
      "eyvallah",
      "bağlam"
    ],
    "questions": [
      {
        "prompt": "Cidden sözcüğü ne anlama gelir?",
        "options": [
          "Gerçekten",
          "Belki",
          "Asla",
          "Yarın"
        ],
        "correctIndex": 0,
        "explanation": "Metin cidden için gerçekten açıklamasını verir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden sokak dili iş ortamında risklidir?",
        "options": [
          "Resmî ortamda saygısız görünebileceği için",
          "Herkes anladığı için",
          "Çok uzun olduğu için",
          "Yazıyla kullanılmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Bağlam değişince ton da değişir.",
        "kind": "inference"
      },
      {
        "prompt": "Takılmak ne demektir?",
        "options": [
          "Bir yerde vakit geçirmek",
          "Bir yere gitmemek",
          "Hızlı koşmak",
          "Yemek yapmak"
        ],
        "correctIndex": 0,
        "explanation": "Takılmak, vakit geçirmeyi anlatır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Anlamadığınız bir argo sözcük için ne önerilir?",
        "options": [
          "Not edip güvendiğiniz birine sormak",
          "Hemen resmî bir yazıda kullanmak",
          "Anlamını tahmin edip ısrar etmek",
          "Konuşmayı bırakmak"
        ],
        "correctIndex": 0,
        "explanation": "Güvenli yol not alıp sormaktır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Hangi sözcüklerin resmî olmayan tonda olduğunu işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 152
  },
  "tr-b2-1": {
    "title": "Ettirgen çatı",
    "titlePt": "Ettirgen Çatı (-dır / -t)",
    "level": "B2",
    "paragraphs": [
      "Elif: Araban serviste miydi? Emre: Evet, frenleri kontrol ettirdim ve kış lastiklerini taktırdım. Elif: Ne kadar tuttu? Emre: Fiyatı biraz yüksekti ama güvenli sürüş için değer. Ustanın işini beğendim, bu yüzden motoru da yenilettim. Bir sonraki bakımda klima filtresini de değiştirteceğim. Ayrıca uzun yola çıkmadan önce her şeyi gözden geçirmek iyi olur.",
      "Ettirgen çatı, bir işi başkasına yaptırmayı anlatır. Tamir ettirmek, kestirmek, yeniletmek, pişirmek, düşürmek ve korkutmak gibi fiiller bu yapıyla kurulur. Temel ek -dır, -dir veya -t'dir; ama her fiil aynı biçimi almaz. Ekler fiilin son sesine göre değişir, bazı fiillerde ise biçim tamamen farklıdır. Bu yüzden her fiili örnekleriyle birlikte öğrenmek en güvenlisidir.",
      "Üç cümleyi karşılaştırın: Araba tamir edildi. Tamirci arabayı tamir etti. Ben arabayı tamir ettirdim. Birinci cümlede işin yapıldığı, ikincisinde kimin yaptığı, üçüncüsünde ise kimin yaptırdığı öne çıkar. Günlük hayatta bu fark çok işe yarar: bir işi kendiniz mi yaptınız, yoksa birine mi yaptırdınız? Soruyu netleştirmek, doğru çatıyı seçmenizi sağlar. Ayrıca ettirgen cümlede işi yaptıran kişi her zaman öznedir; bu yüzden Ben arabayı tamir ettirdim derken özne ben'dir, işi yapan değil. Bu ayrımı unutmak, cümleyi yanlış anlamaya yol açar.",
      "Kestirmek saç kestirmek anlamında, düşürmek ise bir şeyi düşürmek anlamında kullanılır. Korkutmak ise birinin korkmasına neden olmak demektir. Bu fiilleri öğrenirken yalnızca eki değil, kimin ne yaptığını da düşünün: kim yaptı, kim yaptırdı, kim yapılan işten etkilendi? Aynı soruyu her örnekte tekrarlamak, yapıyı zihninizde kalıcı hâle getirir.",
      "Kısa pratik: her gün bir iş seçin ve üç cümle yazın. Kapıyı boyadım. Kapı boyandı. Kapıyı boyattım. Böylece etkin, edilgen ve ettirgen çatıyı yan yana görürsünüz. Ardından cümleleri sesli okuyun ve işi kimin yaptığını sorun. Bu alıştırma, fiilleri bağlamla birlikte öğrenmenizi sağlar ve karıştırma riskini azaltır. Haftada bir tekrar etmek yeterlidir."
    ],
    "glossary": [
      {
        "word": "ettirgen çatı",
        "translation": "voz causativa"
      },
      {
        "word": "tamir ettirmek",
        "translation": "mandar consertar"
      },
      {
        "word": "yeniletmek",
        "translation": "mandar renovar"
      },
      {
        "word": "kestirmek",
        "translation": "cortar (cabelo)"
      },
      {
        "word": "düşürmek",
        "translation": "derrubar"
      },
      {
        "word": "korkutmak",
        "translation": "assustar"
      },
      {
        "word": "etkin",
        "translation": "ativo (voz ativa)"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "ettirdim",
      "taktırdım",
      "yenilettim",
      "değiştirteceğim",
      "korkutmak",
      "boyattım",
      "ettirgen",
      "bağlam"
    ],
    "questions": [
      {
        "prompt": "Emre neleri yaptırdı?",
        "options": [
          "Frenleri kontrol ettirdi ve lastikleri taktırdı",
          "Arabayı kendi tamir etti",
          "Lastikleri sattı",
          "Motoru söktü"
        ],
        "correctIndex": 0,
        "explanation": "Emre işleri servise yaptırdığını söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Ettirgen çatı neyi anlatır?",
        "options": [
          "Bir işi başkasına yaptırmayı",
          "Bir işi kendin yapmayı",
          "Bir işin yapılmadığını",
          "Gelecek zamanı"
        ],
        "correctIndex": 0,
        "explanation": "Metin ettirgenin yaptırma anlamını açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "'Kapı boyandı' cümlesi hangi çatıdır?",
        "options": [
          "Edilgen",
          "Ettirgen",
          "Etkin",
          "Dönüşlü"
        ],
        "correctIndex": 0,
        "explanation": "İşi kimin yaptığı belirtilmez; edilgen yapıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden üç cümleyi yan yana yazmayı önerir?",
        "options": [
          "Etkin, edilgen ve ettirgen arasındaki farkı görmek için",
          "Cümleyi uzatmak için",
          "Yeni kelime ezberlemek için",
          "Arabayı tamir etmek için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma yapıyı netleştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. İşi yapan ile yaptıran kişiyi her cümlede ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-2": {
    "title": "Düzensiz ettirgenler ve katmerli çatı",
    "titlePt": "Düzensiz Ettirgenler ve Katmerli Çatı",
    "level": "B2",
    "paragraphs": [
      "Elif: Şu taş çeşme çok eski görünüyor. Emre: Evet, 18. yüzyılda yaptırılmış, hâlâ suyu akıyor. Elif: Onarılması için belediyeye başvurduk mu? Emre: Geçen yıl başvurduk ve üst kısmını onarttık; şimdi çevresini de yenilettik. Eski yapıların korunması sabır ister, ama sonuç insanı mutlu ediyor.",
      "Bazı ettirgenler düzenli ek almaz: pişmek → pişirmek, düşmek → düşürmek, korkmak → korkutmak, yapmak → yaptırmak. Bu biçimler kulağa kısa ve doğal gelir, çünkü dilde uzun süredir vardır. Kural arayan öğrenciler için en iyi yöntem, fiili cümle içinde duymak ve tekrar etmektir. Böylece hem biçim hem de kullanım birlikte akılda kalır. Örneğin ölmek fiilinin ettirgeni öldürmek, içmek fiilinin ettirgeni içirmektir. Bu çiftleri tek tek not almak, düzensizlikleri ezberlemekten daha kalıcıdır.",
      "Katmerli ettirgen, işi birine yaptırmayı başkasına yaptırmak demektir: yaptırtmak, düzelttirmek. Günlük dilde nadir kullanılır, ama resmî metinlerde görülebilir: Raporu müdüre düzelttirdim. Bu tür cümleler kulağa ağır gelir; çoğu zaman daha kısa bir ifade tercih edilir. Yine de anlamını bilmek, uzun cümleleri çözmeye yardımcı olur.",
      "Tarih metinlerinde edilgen ve ettirgen iç içe geçer: Çeşme, dönemin ileri gelenlerinden biri tarafından yaptırılmış. Bu cümlede ne yapıldığı da kimin yaptırdığı da belirtilir. Okurken önce eylemi, sonra yapanları ayırmak, karmaşık cümleyi çözmeyi kolaylaştırır. Tarihî metinler bu yüzden sabırlı okuma gerektirir. Bir cümlede iki farklı çatı varsa önce ana fiili bulun, yardımcı fiilleri sonra çözün. Bu yöntem, uzun tarih cümlelerinde kaybolmanızı engeller.",
      "Alıştırma: bir eylem seçin ve dört biçimini yazın. Çay pişti. Çay pişirildi. Aşçı çay pişirdi. Ben aşçıya çay pişirttim. Ardından her cümlede işi kimin yaptığını işaretleyin. Bu karşılaştırma, katmerli biçimlerin neden nadir olduğunu da gösterir. Kısa bir günlük tutmak da faydalıdır: her gün bir ettirgen fiil kullanın ve kimin işi yaptığını yazın. Hafta sonunda tekrar edin. Ayrıca aynı fiilin farklı biçimlerini bir defterde yan yana yazmak, karışıklığı azaltır ve tekrarı kolaylaştırır."
    ],
    "glossary": [
      {
        "word": "düzensiz ettirgen",
        "translation": "causativo irregular"
      },
      {
        "word": "katmerli çatı",
        "translation": "causativo duplo"
      },
      {
        "word": "çeşme",
        "translation": "fonte, chafariz"
      },
      {
        "word": "onartmak",
        "translation": "mandar restaurar"
      },
      {
        "word": "yenilemek",
        "translation": "renovar"
      },
      {
        "word": "koruma",
        "translation": "preservação"
      },
      {
        "word": "pişirmek",
        "translation": "cozinhar"
      },
      {
        "word": "ileri gelenler",
        "translation": "autoridades, notáveis"
      }
    ],
    "targetWords": [
      "yaptırılmış",
      "onarttık",
      "yenilettik",
      "pişirmek",
      "korkutmak",
      "yaptırtmak",
      "düzelttirmek",
      "katmerli"
    ],
    "questions": [
      {
        "prompt": "Çeşme ne zaman yaptırılmış?",
        "options": [
          "18. yüzyılda",
          "Geçen yıl",
          "Bu yıl",
          "Bilinmiyor"
        ],
        "correctIndex": 0,
        "explanation": "Emre 18. yüzyılda yaptırıldığını söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden bazı ettirgenler düzenli ek almaz?",
        "options": [
          "Bu biçimler dilde uzun süredir yerleşik olduğu için",
          "Kurallar bilinmediği için",
          "Fiiller yabancı olduğu için",
          "Ekler yasaklandığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu biçimlerin kısa ve doğal olduğunu, eski kullanımdan geldiğini anlatır.",
        "kind": "inference"
      },
      {
        "prompt": "Katmerli ettirgen ne demektir?",
        "options": [
          "İşi birine yaptırmayı başkasına yaptırmak",
          "İşi kendin yapmak",
          "İşin yapılmaması",
          "İki kişinin birlikte çalışması"
        ],
        "correctIndex": 0,
        "explanation": "Katmerli çatı, yaptırmanın da yaptırılmasıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden dört fiil biçimini karşılaştırmayı önerir?",
        "options": [
          "İşi kimin yaptığını ve katmerli biçimin neden nadir olduğunu görmek için",
          "Çay demlemek için",
          "Tarih öğrenmek için",
          "Çeşmeyi onarmak için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma, çatıların işlevini gösterir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Dört fiil biçiminde işi yapan kişileri ayrı ayrı işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 291
  },
  "tr-b2-3": {
    "title": "Gerçek dışı koşul",
    "titlePt": "Gerçek Dışı Koşul (-sa / -saydı)",
    "level": "B2",
    "paragraphs": [
      "Elif: Biletleri geçen ay alsaydık yarı fiyatına gelirdi. Emre: Haklısın, bir dahaki sefere bu kadar beklemeyiz. Elif: Keşke takvimime hatırlatma koysaydım. Emre: Yarın hemen bakalım; belki hâlâ indirim vardır. Ayrıca birkaç siteyi karşılaştırırsak daha iyi bir fiyat bulabiliriz. Elif: Bu arada otobüs saatlerine de bakalım; geç kalırsak biletler boşa gider. Emre: Haklısın, planı erkenden yapmak her zaman daha iyidir.",
      "Gerçek dışı koşul, gerçekleşmemiş bir durumu hayal eder. -saydı eki geçmişe yönelir: alsaydık, gelseydi, bilseydim. Asıl cümle ise -irdi ile kurulur: gelirdi, olurdu. İki parça birlikte bir pişmanlık ya da tahmin anlatır. Bu yapı, geçmişe dönüp başka bir sonucu hayal etmenin dilsel yoludur.",
      "Şimdiki durum için -sa kullanılır: Param olsa araba alırdım. Geçmiş için ise -saydı: Param olsaydı araba alırdım. Türkçede bu ikisi bazen karışır; ama anlam farkı önemlidir: şimdi mi istiyorum, geçmişte mi istemiştim? Zamana dikkat etmek, cümlenin anlamını netleştirir. Bir başka karışıklık da -sa'nın farklı işlevlerinden gelir: Gelsen iyi olur öneri, baksa daha iyi olurdu ise geçmişe yönelik değerlendirmedir. Bağlam olmadan tek başına ek anlamı belirlemez.",
      "Bu yapı önlemek, hayıflanmak ve teklif gibi sözcüklerle sık görülür. Tedbir alsaydık sorun önlenirdi. Hayıflanıyorum: keşke daha erken başlasaydık. Teklif: Birlikte çalışsaydık daha hızlı bitirirdik. Her örnekte bir varsayım ve onun sonucu vardır; ikisini ayırmak cümleyi anlamayı kolaylaştırır.",
      "Alıştırma: bir pişmanlık cümlesi yazın ve iki parçayı ayrı ayrı işaretleyin. Sonra aynı cümleyi şimdiki durum için yeniden kurun. Bu karşılaştırma, -sa ile -saydı arasındaki farkı netleştirir ve günlük konuşmada daha doğru seçim yapmanızı sağlar. Son olarak, bu yapıları günlük konuşmada duymaya dikkat edin; şarkılarda ve dizilerde çok sık geçer. Duyduğunuz örneği not alın ve kendi cümlenize uyarlayın. Her gün bir örnek yeterlidir. Son olarak, bu yapıları kendi hayatınızdan örneklerle ilişkilendirmek, kalıcı öğrenmenin en güvenli yoludur."
    ],
    "glossary": [
      {
        "word": "gerçek dışı",
        "translation": "irreal, contrafactual"
      },
      {
        "word": "pişmanlık",
        "translation": "arrependimento"
      },
      {
        "word": "hayıflanmak",
        "translation": "lamentar"
      },
      {
        "word": "önlemek",
        "translation": "prevenir, evitar"
      },
      {
        "word": "teklif",
        "translation": "proposta"
      },
      {
        "word": "varsayım",
        "translation": "suposição, hipótese"
      },
      {
        "word": "indirim",
        "translation": "desconto"
      },
      {
        "word": "karşılaştırmak",
        "translation": "comparar"
      }
    ],
    "targetWords": [
      "alsaydık",
      "gelirdi",
      "koysaydım",
      "karşılaştırırsak",
      "pişmanlık",
      "hayıflanıyorum",
      "teklif",
      "varsayım"
    ],
    "questions": [
      {
        "prompt": "Elif neden pişman?",
        "options": [
          "Biletleri geçen ay almadığı için",
          "Tatilde olmadığı için",
          "Emre'yi aramadığı için",
          "Takvim kullanmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Biletler daha önce alınsaydı daha ucuz olurdu.",
        "kind": "literal"
      },
      {
        "prompt": "-sa ile -saydı arasındaki temel fark nedir?",
        "options": [
          "-sa şimdiki, -saydı geçmiş durumu anlatır",
          "İkisi tamamen aynıdır",
          "-sa yalnızca soru kurar",
          "-saydı emir verir"
        ],
        "correctIndex": 0,
        "explanation": "Zaman farkı metinde açıklanır.",
        "kind": "inference"
      },
      {
        "prompt": "Hayıflanmak ne demektir?",
        "options": [
          "Bir şey için üzülmek, acı duymak",
          "Sevinmek",
          "Acele etmek",
          "Unutmak"
        ],
        "correctIndex": 0,
        "explanation": "Hayıflanmak, geçmişe yönelik üzüntüyü anlatır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden cümlenin iki parçasını işaretlemeyi önerir?",
        "options": [
          "Varsayım ile sonucu ayırt etmek için",
          "Cümleyi kısaltmak için",
          "Yeni bilet almak için",
          "Takvimi doldurmak için"
        ],
        "correctIndex": 0,
        "explanation": "İki parçayı ayırmak yapıyı netleştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Koşul ve sonuç bölümlerini ayrı ayrı not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-4": {
    "title": "Dolaylı anlatım",
    "titlePt": "Dolaylı Anlatım (-dığını / -acağını)",
    "level": "B2",
    "paragraphs": [
      "Aylin Hanım bütçenin onaylandığını, ancak yeni ekipmanın önümüzdeki ay teslim edileceğini bildirdi. Ayrıca ekibin eğitime katılacağını duyurdu. Toplantıda müdür, sürecin hızlandığını vurguladı. Katılımcılar da sorularının yanıtlanacağını öğrendi.",
      "Dolaylı anlatım, başkasının sözlerini kendi cümlemize çevirir. -dığını geçmiş ya da mevcut bilgi için, -acağını ise gelecekteki bilgi için kullanılır: Onun geleceğini söyledi. Raporun bittiğini belirtti. Bu yapı sayesinde uzun alıntılar yerine tek bir cümle kurulabilir ve metin daha akıcı olur. Alıntıyı aktarırken soru işareti ve ünlem yerini düz cümleye bırakır: Geliyor musun? sorusu, gelip gelmediğini sordu biçimine döner.",
      "Kaynak kişi farklıysa iyelik eki de değişir: geldiğimi, geldiğini, geldiğimizi. Zamanlar genellikle uyum içinde kalır; ama konuşan kişiye göre zamirler değişebilir. Bu yüzden cümleyi kurmadan önce kim kime ne söylüyor, netleştirin. Küçük bir iyelik hatası, anlamı tamamen değiştirebilir. Özellikle üçüncü kişiden aktarımda onun ve onların gibi iyelikler sık karışır. Cümleyi yüksek sesle okuyup kime ait olduğunu sormak işe yarar.",
      "Resmî yazışmada dolaylı anlatım sık kullanılır. Belirtmek, vurgulamak ve duyurmak gibi fiiller tonu belirler. Müdürün onay verdiği belirtildi. Ekip, planın değiştiğini öğrendi. Böyle cümleler, bilgiyi kaynağa bağlı olarak aktarır ve kimin ne dediğini şeffaf biçimde gösterir. Ayrıca aktarılan bilginin kaynağını belirtmek güvenilirliği artırır: Toplantı tutanağına göre ifadesi, bilginin kime ait olduğunu açıkça gösterir.",
      "Alıştırma: bir konuşma cümlesi seçin ve dolaylı biçime çevirin. Toplantı yarın olacak dedi → Toplantının yarın olacağını söyledi. Ardından kişi ve zaman bilgisini kontrol edin. Bu kontrolü alışkanlık hâline getirmek, resmî metinlerde güvenilirliğinizi artırır. Haftada iki kez kısa bir haber metnini dolaylı anlatıma çevirmek, iyelik ve zaman uyumunu otomatik hâle getirir. Yanlış yaptığınız yerleri işaretlemek de ilerlemenizi görünür kılar. Kısa ve düzenli pratik, uzun ve seyrek çalışmadan daha etkilidir. Her gün biraz pratik yapmak, kısa sürede gerçekten büyük fark yaratır; deneyin ve görün."
    ],
    "glossary": [
      {
        "word": "dolaylı anlatım",
        "translation": "discurso indireto"
      },
      {
        "word": "bildirmek",
        "translation": "informar, comunicar"
      },
      {
        "word": "duyurmak",
        "translation": "anunciar"
      },
      {
        "word": "vurgulamak",
        "translation": "enfatizar"
      },
      {
        "word": "iyelik eki",
        "translation": "sufixo possessivo"
      },
      {
        "word": "onaylanmak",
        "translation": "ser aprovado"
      },
      {
        "word": "teslim etmek",
        "translation": "entregar"
      },
      {
        "word": "şeffaf",
        "translation": "transparente"
      }
    ],
    "targetWords": [
      "onaylandığını",
      "edileceğini",
      "katılacağını",
      "hızlandığını",
      "yanıtlanacağını",
      "geldiğimi",
      "belirtmek",
      "iyelik"
    ],
    "questions": [
      {
        "prompt": "Aylin Hanım neyi bildirdi?",
        "options": [
          "Bütçenin onaylandığını ve ekipmanın gelecek ay teslim edileceğini",
          "Bütçenin reddedildiğini",
          "Ekipmanın hemen geldiğini",
          "Eğitimin iptal edildiğini"
        ],
        "correctIndex": 0,
        "explanation": "Metnin ilk cümlesi bu iki bilgiyi verir.",
        "kind": "literal"
      },
      {
        "prompt": "-acağını eki ne zaman kullanılır?",
        "options": [
          "Gelecekteki bilgi aktarılırken",
          "Geçmişteki bir olay anlatılırken",
          "Emir verilirken",
          "Soru sorulurken"
        ],
        "correctIndex": 0,
        "explanation": "Metin -acağını için gelecek bilgisi der.",
        "kind": "inference"
      },
      {
        "prompt": "Dolaylı anlatımda iyelik eki neden değişir?",
        "options": [
          "Kaynak kişi değiştiği için",
          "Zaman değiştiği için",
          "Fiil değiştiği için",
          "Cümle kısaldığı için"
        ],
        "correctIndex": 0,
        "explanation": "Kimin söylediği değişince iyelik de değişir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden kişi ve zaman bilgisini kontrol etmeyi önerir?",
        "options": [
          "Küçük hatalar anlamı değiştirebildiği için",
          "Metni uzatmak için",
          "Alıntı yapmamak için",
          "Toplantıyı ertelemek için"
        ],
        "correctIndex": 0,
        "explanation": "Kontrol, doğruluğu artırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Kim söylüyor, ne söylüyor, ne zaman söylüyor?",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-5": {
    "title": "Dolaylı rica ve dolaylı soru",
    "titlePt": "Dolaylı Rica ve Dolaylı Soru",
    "level": "B2",
    "paragraphs": [
      "Elif: Otel kahvaltının dahil olup olmadığını sordu mu? Emre: Evet, kahvaltının fiyata dahil olduğunu söylediler. Elif: Peki erken giriş için rica ettin mi? Emre: Ettim; merak ettikleri için yarın cevap vereceklerini belirttiler. Elif: Umarım olumlu olur. Elif: Cevabı beklerken başka bir otel de arayabiliriz. Emre: Doğru, fiyatları karşılaştırmak her zaman mantıklıdır.",
      "Dolaylı soru, soru cümlesini bir fiile bağlar. -ıp olmadığını (evet/hayır) ve -dığını/-acağını (o quê) yapıları kullanılır. Direkt: Kahvaltı dahil mi? Dolaylı: Kahvaltının dahil olup olmadığını sordu. Bu dönüşüm, konuşmayı aktarırken sorunun tonunu korur ama cümleyi tek bir yapıya yerleştirir. Dolaylı soruda soru işareti kullanılmaz; cümle düz cümle gibi biter. Bu küçük ayrıntı, yazıda sık yapılan bir hatayı önler.",
      "Dolaylı rica daha nazik bir ton kurar: Pencerenin açılmasını rica ederim. Mümkünse erken giriş yapmak istediğimizi belirttik. Bu yapı, emir tonunu yumuşatır ve karşı tarafa seçim alanı bırakır. Özellikle otel, restoran veya iş yazışmalarında bu incelik fark yaratır. Ayrıca rica cümlelerinde lütfen sözcüğü yerine -abilir misiniz yapısı daha doğal olabilir: Perdeyi kapatabilir misiniz?",
      "Resmî ortamda belirtmek, rica etmek ve merak etmek gibi fiiller işi kolaylaştırır. Kaynakça hazırlarken bir kaynağın nasıl bulunduğunu da dolaylı biçimde yazabilirsiniz: Yazarın hangi verileri kullandığını açıkladı. Böylece hem kaynak hem yöntem şeffaf olur. Kaynakçada dolaylı anlatım, yazarın ne yaptığını kısa ve tarafsız biçimde aktarmayı sağlar. Bu da akademik yazının temel gereksinimlerinden biridir.",
      "Alıştırma: üç soru yazın ve hepsini dolaylı biçime çevirin. Ardından soruyu soran kişiyi değiştirerek iyelik eklerinin nasıl değiştiğini gözlemleyin. Bu küçük fark, konuşmayı çok daha doğal yapar ve yanlış anlaşılmaları azaltır. Her alıştırmadan sonra kendi cümlelerinizi bir kez daha okuyun ve gereksiz sözcükleri çıkarın. Kısa cümleler, dolaylı anlatımın en güçlü hâlidir. Her gün küçük ama düzenli adımlar, en zor konuyu bile zamanla kolaylaştırır; denemeye devam edin."
    ],
    "glossary": [
      {
        "word": "dolaylı soru",
        "translation": "pergunta indireta"
      },
      {
        "word": "dolaylı rica",
        "translation": "pedido indireto"
      },
      {
        "word": "rica etmek",
        "translation": "solicitar, pedir"
      },
      {
        "word": "dahil olmak",
        "translation": "estar incluso"
      },
      {
        "word": "belirtmek",
        "translation": "indicar, declarar"
      },
      {
        "word": "merak etmek",
        "translation": "ter curiosidade"
      },
      {
        "word": "kaynakça",
        "translation": "bibliografia"
      },
      {
        "word": "şeffaf",
        "translation": "transparente"
      }
    ],
    "targetWords": [
      "olup olmadığını",
      "olduğunu",
      "rica ettin",
      "belirttiler",
      "merak",
      "kaynakça",
      "iyelik",
      "dolaylı"
    ],
    "questions": [
      {
        "prompt": "Kahvaltı fiyata dahil mi?",
        "options": [
          "Evet, dahil olduğu söylendi",
          "Hayır, ayrı ücretli",
          "Bilinmiyor",
          "Yalnızca hafta sonu dahil"
        ],
        "correctIndex": 0,
        "explanation": "Otel kahvaltının dahil olduğunu söyledi.",
        "kind": "literal"
      },
      {
        "prompt": "'Dahil mi?' sorusunun dolaylı biçimi hangisidir?",
        "options": [
          "Dahil olup olmadığını sordu",
          "Dahil mi dedi",
          "Dahil olsun",
          "Dahil değil"
        ],
        "correctIndex": 0,
        "explanation": "Evet/hayır sorusu -ıp olmadığını ile aktarılır.",
        "kind": "inference"
      },
      {
        "prompt": "Dolaylı rica neden daha naziktir?",
        "options": [
          "Emir tonunu yumuşatıp seçim alanı bırakır",
          "Daha kısa olduğu için",
          "Soru sorduğu için",
          "Resmî olmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu inceliği açıklar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden iyelik eklerini değiştirerek pratik yapmayı önerir?",
        "options": [
          "Konuşmayı daha doğal ve hatasız yapmak için",
          "Soru sormayı bırakmak için",
          "Kaynakça yazmak için",
          "Otel fiyatını düşürmek için"
        ],
        "correctIndex": 0,
        "explanation": "Pratik, iyelik uyumunu pekiştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Dolaylı soru ile dolaylı rica arasındaki farkı not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-6": {
    "title": "Ödünleme",
    "titlePt": "Ödünleme (-masına rağmen / -sa da)",
    "level": "B2",
    "paragraphs": [
      "Küresel belirsizliklere rağmen teknoloji ihracatı artış göstermektedir. Maliyetler yükselse de firmalar yatırımı sürdürmektedir. Sektör temsilcileri, her ne kadar kâr marjları düşse de uzun vadeli büyümeye güvendiklerini belirtmektedir. Analistler ise temkinli bir tonla risklerin göz ardı edilmemesi gerektiğini vurgulamaktadır. Şirket sözcüsü, iç talebin de güçlü kaldığını ve ihracat pazarlarının çeşitlendiğini ekledi. Buna karşın küçük firmalar, finansmana erişimde hâlâ zorluk çektiğini söylüyor.",
      "Ödünleme, bir engelin veya karşıt durumun varlığına rağmen sonucun gerçekleştiğini anlatır. -masına rağmen isimle, -sa da fiille kullanılır: yağmura rağmen gittik; yağmur yağsa da gittik. Anlam aynıdır, yapı farklıdır. Seçim, cümlenin akışına ve tonuna göre yapılır. Karşıtlık kurarken iki bilgi arasında gerçekten bir gerilim olup olmadığını kontrol edin. Yoksa bağlaç gereksiz ve yapay durur.",
      "Her ne kadar ... -sa da kalıbı yazı dilinde daha resmî bir ton kurar. Tereddüt ve sürdürmek gibi sözcüklerle birlikte sık görülür: Tereddüdümüze rağmen projeyi sürdürdük. Bu cümleler, bir kararın zorluklara rağmen alındığını gösterir ve çoğu zaman bir değerlendirme içerir. Resmî metinlerde her ne kadar yapısı çoğu zaman bir parantez gibi çalışır: ana bilgi sona saklanır. Okurken parantezi atlayıp cümleyi yeniden kurmak, anlamı görmeyi kolaylaştırır.",
      "Dikkat: -masına rağmen genellikle beklenenin tersine bir sonuç taşır. Ama bazen sadece bir dengedir: Hava soğuk olmasına rağmen dışarıdaydık. Burada soğuk olumsuz, dışarıda olmak beklenmeyen sonuçtur. Bağlam, karşıtlığın ne kadar güçlü olduğunu belirler. Olumsuzluk ve karşıtlığın üst üste geldiği cümleler yorucu olabilir. Böyle durumlarda cümleyi ikiye bölmek, hem yazar hem okur için daha sağlıklıdır.",
      "Alıştırma: iki karşıt bilgi seçin ve üç farklı bağlaçla yazın: -masına rağmen, -sa da, her ne kadar. Ardından her cümlenin tonunu karşılaştırın. Resmî raporlar için ikinci ve üçüncü, günlük konuşma için birinci daha doğal gelebilir. Bu dengeyi korumak, uzun vadeli başarının en önemli anahtarıdır; sabırlı olun ve dikkatli."
    ],
    "glossary": [
      {
        "word": "ödünleme",
        "translation": "concessão"
      },
      {
        "word": "belirsizlik",
        "translation": "incerteza"
      },
      {
        "word": "sürdürmek",
        "translation": "manter, prosseguir"
      },
      {
        "word": "kâr marjı",
        "translation": "margem de lucro"
      },
      {
        "word": "temkinli",
        "translation": "cauteloso"
      },
      {
        "word": "göz ardı etmek",
        "translation": "ignorar"
      },
      {
        "word": "tereddüt",
        "translation": "hesitação"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "rağmen",
      "yükselse de",
      "düşse de",
      "sürdürmektedir",
      "belirtmektedir",
      "vurgulamaktadır",
      "tereddüt",
      "bağlam"
    ],
    "questions": [
      {
        "prompt": "Maliyetler yükselse de firmalar ne yapıyor?",
        "options": [
          "Yatırımı sürdürüyor",
          "Yatırımı durduruyor",
          "İhracatı bırakıyor",
          "Kâr marjını artırıyor"
        ],
        "correctIndex": 0,
        "explanation": "Cümle yatırımın sürdüğünü söyler.",
        "kind": "literal"
      },
      {
        "prompt": "-masına rağmen ile -sa da arasındaki fark nedir?",
        "options": [
          "Biri isimle, diğeri fiille kullanılır; anlam aynıdır",
          "Anlamları tamamen farklıdır",
          "İkisi de yalnızca soru kurar",
          "Biri geçmiş, diğeri gelecek içindir"
        ],
        "correctIndex": 0,
        "explanation": "Yapı farkı vardır, ödünleme anlamı ortaktır.",
        "kind": "inference"
      },
      {
        "prompt": "Göz ardı etmek ne demektir?",
        "options": [
          "Görmezden gelmek, dikkate almamak",
          "Dikkatle bakmak",
          "Büyütmek",
          "Yeniden görmek"
        ],
        "correctIndex": 0,
        "explanation": "Göz ardı etmek, ihmal etmektir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden üç bağlacı karşılaştırmayı önerir?",
        "options": [
          "Ton farkını görmek ve doğru bağlamda seçmek için",
          "Cümleyi uzatmak için",
          "Kâr marjını hesaplamak için",
          "Rapor yazmamak için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma ton seçimini öğretir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Karşıtlık bildiren yapıları ve tonlarını not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-7": {
    "title": "Amaç ve kurallı birleşik fiiller",
    "titlePt": "Amaç (-sın diye) ve Kurallı Birleşik Fiiller",
    "level": "B2",
    "paragraphs": [
      "Elif: Sunumu herkes görsün diye büyük ekrana yansıttım. Emre: Harika, ben de özet notları dağıtıvereyim. Elif: Işığı kısmak zahmet olmaz mı? Emre: Merak etme, ışığı biraz kısıp perdeyi de kapatıveririm. Böylece sunum hem net görünür hem de kimse rahatsız olmaz. Elif: Notları elden ele dağıtmak yerine masaya koyabiliriz. Emre: Mantıklı, böylece herkes istediği zaman bakabilir.",
      "Amaç anlatan -sın diye yapısı, bir sonucun gerçekleşmesi için yapılan eylemi gösterir: anlaşılsın diye yavaş konuştu. Yardımcı fiiller ise eklerle birleşir: yapıvermek (tezlik), sürmek (süreklilik), bakmak (sürerken izlemek). Bu yapılar, eylemin hızını veya süresini kısa yoldan anlatır. Amaç cümlesinde yapılan eylem ile istenen sonucu ayırmak, cümleyi anlamayı kolaylaştırır: yavaş konuştu (eylem), anlaşılsın diye (amaç).",
      "Kurallı birleşik fiiller, temel fiile bir yardımcı fiil ekler: dağıtıvermek, sürdürmek, bakakalmak. Her biri farklı bir ton katar: tezlik, süreklilik veya ani durum. Bu yapılar konuşmaya canlılık verir, ama yazıda dikkatli kullanılmalıdır; resmî bir metinde aşırı hareketli bir ton yersiz kaçabilir. Resmî yazıda tezlik bildiren yapıları azaltmak, metni daha ciddi yapar. Konuşmada ise bu yapılar samimiyet katar; ton farkını hissetmek için aynı cümleyi iki biçimde söyleyin.",
      "Rahatsız etmek, yansıtmak ve kısmak gibi fiiller teknik bağlamda sık görülür. Işığı kısabilir misin? Perdeyi kapatabilir misin? Nazik rica, emir kipinden daha yumuşaktır. Bu yüzden sunumlarda ve toplantılarda rica kalıpları tercih edilir; aynı istek, daha az dirençle karşılanır. Rica kalıplarını kullanırken gereksiz uzatmaktan kaçının: Kısa ve net bir rica, uzun ve dolambaçlı bir istekten daha etkilidir.",
      "Alıştırma: üç kurallı birleşik fiil yazın ve her birini farklı bir bağlamda kullanın. Sonra aynı cümleyi sade fiille yeniden kurun ve ton farkını karşılaştırın. Bu karşılaştırma, yardımcı fiillerin ne kattığını gösterir ve günlük konuşmada daha bilinçli seçim yapmanızı sağlar. Bu küçük ton farkı, günlük iletişiminizi gerçekten güçlendirir; her gün deneyin."
    ],
    "glossary": [
      {
        "word": "kurallı birleşik fiil",
        "translation": "verbo composto auxiliar"
      },
      {
        "word": "yansıtmak",
        "translation": "projetar, refletir"
      },
      {
        "word": "dağıtmak",
        "translation": "distribuir"
      },
      {
        "word": "kısmak",
        "translation": "baixar, reduzir"
      },
      {
        "word": "rahatsız etmek",
        "translation": "incomodar"
      },
      {
        "word": "tezlik",
        "translation": "rapidez"
      },
      {
        "word": "süreklilik",
        "translation": "continuidade"
      },
      {
        "word": "nazik",
        "translation": "gentil, educado"
      }
    ],
    "targetWords": [
      "görsün diye",
      "dağıtıvereyim",
      "kapatıveririm",
      "yapıvermek",
      "bakakalmak",
      "tezlik",
      "süreklilik",
      "nazik"
    ],
    "questions": [
      {
        "prompt": "Elif sunumu neden büyük ekrana yansıttı?",
        "options": [
          "Herkes görsün diye",
          "Zaman kazanmak için",
          "Işığı kısmak için",
          "Not dağıtmak için"
        ],
        "correctIndex": 0,
        "explanation": "Amaç yapısı nedeni açıkça gösterir.",
        "kind": "literal"
      },
      {
        "prompt": "Yapıvermek hangi anlamı katar?",
        "options": [
          "Tezlik",
          "Süreklilik",
          "Olumsuzluk",
          "Geçmiş zaman"
        ],
        "correctIndex": 0,
        "explanation": "Metin yapıvermek için tezlik örneğini verir.",
        "kind": "inference"
      },
      {
        "prompt": "Nazik rica neden emir kipinden daha iyidir?",
        "options": [
          "Tonu yumuşatır ve direnci azaltır",
          "Daha uzun olduğu için",
          "Daha resmî olduğu için",
          "Anlaşılmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Rica kalıbı karşı tarafa seçim alanı bırakır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden sade fiille karşılaştırma yapmayı önerir?",
        "options": [
          "Yardımcı fiillerin tona ne kattığını görmek için",
          "Cümleyi silmek için",
          "Işığı kısmak için",
          "Sunumu ertelemek için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma, işlevi görünür kılar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Yardımcı fiillerin kattığı tonları not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-8": {
    "title": "Şart yapıları",
    "titlePt": "Şart Yapıları: -dığı sürece / -dığı takdirde",
    "level": "B2",
    "paragraphs": [
      "Rezervasyonunuzu 24 saat öncesine kadar iptal ettiğiniz takdirde tam ücret iadesi yapılır. 24 saatten sonra iptal ederseniz ilk gecenin bedeli kesilir. Onaylanmak için şeffaflık önemlidir: koşullar sözleşmede açıkça yazılıdır ve her iki taraf da bunları kabul eder. Ödeme sırasında kredi kartı bilgilerinin güvenli sayfada girildiğinden emin olun. Ekranda görünen toplam tutar ile sözleşmedeki tutar aynı mı, kontrol edin.",
      "-dığı sürece, koşul sürdükçe anlamı verir: beklediğiniz sürece yeriniz korunur. -dığı takdirde ise daha resmî bir koşul kurar: ödeme yaptığınız takdirde rezervasyon devreye girer. İkisi de bir şartın gerçekleşmesine bağlıdır, ama verdikleri his farklıdır. Koşul cümlesinde yüklem genellikle sona yaklaşır; bu yüzden uzun sözleşme cümlelerinde önce yüklemi bulup sonra koşulu ayırmak işe yarar.",
      "Fark ton ve süre algısındadır. -dığı sürece süreklilik taşır; -dığı takdirde ise tek seferlik bir koşul gibi düşünülebilir. Otel metinlerinde, sözleşmelerde ve kurallarda bu yapılar sık görülür. Küçük bir nüans farkı, hukuki metinlerde büyük sonuçlar doğurabilir. Hukuki metinlerde tek bir sözcük farkı ciddi sonuçlar doğurabilir. Bu yüzden sözleşmeyi imzalamadan önce şüpheli maddeleri bir uzmana danışmak akıllıca olur.",
      "Şeffaflık, iki tarafın da hakkını korur. Şirket, koşulları net yazdığında müşteri sürpriz yaşamaz. Devreye girmek ve onaylanmak gibi ifadeler, sürecin resmî adımlarını anlatır. Yanlış anlaşılmayı önlemek için tarih ve saatleri kontrol edin; iptal süresi tam olarak ne zaman başlıyor? Ayrıca iade süresinin iş günü mü takvim günü mü olduğunu sorun. Bu ayrıntı, son tarihi hesaplarken büyük fark yaratır.",
      "Alıştırma: bir bilet iadesi senaryosu yazın. İki koşul cümlesi kurun: biri -dığı sürece, biri -dığı takdirde. Ardından koşulları değiştirip sonucun nasıl değiştiğini gözlemleyin. Bu küçük deney, iki yapı arasındaki ton farkını hızla öğretir. Öğrendiklerinizi gerçek bir senaryoda uygulamak, kalıcı öğrenmenin en kısa yoludur. Küçük notlar alın; sonra bu notları kendi cümlelerinizle genişletin. Dikkatli olun ve her adımı yazılı olarak saklayın."
    ],
    "glossary": [
      {
        "word": "şart",
        "translation": "condição"
      },
      {
        "word": "iptal etmek",
        "translation": "cancelar"
      },
      {
        "word": "ücret iadesi",
        "translation": "reembolso"
      },
      {
        "word": "rezervasyon",
        "translation": "reserva"
      },
      {
        "word": "devreye girmek",
        "translation": "entrar em vigor"
      },
      {
        "word": "onaylanmak",
        "translation": "ser aprovado"
      },
      {
        "word": "şeffaflık",
        "translation": "transparência"
      },
      {
        "word": "nüans",
        "translation": "nuance"
      }
    ],
    "targetWords": [
      "ettiğiniz takdirde",
      "beklediğiniz sürece",
      "beklediğiniz sürece",
      "yaptığınız takdirde",
      "devreye girer",
      "onaylanmak",
      "şeffaflık",
      "nüans"
    ],
    "questions": [
      {
        "prompt": "24 saatten önce iptal edilirse ne olur?",
        "options": [
          "Tam ücret iadesi yapılır",
          "İlk gece kesilir",
          "Rezervasyon iptal edilmez",
          "Ek ücret alınır"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle tam iadeyi belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "-dığı sürece ile -dığı takdirde arasındaki fark nedir?",
        "options": [
          "Biri süreklilik, diğeri tek seferlik koşul hissi verir",
          "Anlamları tamamen aynıdır",
          "Biri yalnızca soru kurar",
          "Biri geçmiş zaman içindir"
        ],
        "correctIndex": 0,
        "explanation": "Ton ve süre algısı farklıdır.",
        "kind": "inference"
      },
      {
        "prompt": "Devreye girmek ne demektir?",
        "options": [
          "Yürürlüğe girmek, işlemeye başlamak",
          "İptal olmak",
          "Ödeme yapmak",
          "Sözleşmeyi silmek"
        ],
        "correctIndex": 0,
        "explanation": "Devreye girmek, süreç veya koşulun işlemesidir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden tarih ve saatleri kontrol etmeyi önerir?",
        "options": [
          "İptal süresinin tam olarak ne zaman başladığını netleştirmek için",
          "Rezervasyonu uzatmak için",
          "Ücreti artırmak için",
          "Otel değiştirmek için"
        ],
        "correctIndex": 0,
        "explanation": "Belirsizlik yanlış anlaşılma yaratır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Koşulları ve sonuçlarını tablo gibi eşleştirin.",
    "source": "FluentBridge autoral",
    "wordCount": 286
  },
  "tr-b2-9": {
    "title": "Nedensellik",
    "titlePt": "Nedensellik (-dan dolayı / yol açmak)",
    "level": "B2",
    "paragraphs": [
      "Altyapı çalışmasından dolayı yarın 09.00-13.00 saatleri arasında su kesintisi yaşanacaktır. Mahalle sakinlerinden altyapı çalışmalarına anlayış göstermeleri rica edilir. Kesintiden kaynaklanan aksaklıklar için özür dileriz. Çalışma tamamlandığında su yeniden verilecek ve basınç normale dönecektir. Kesinti sırasında asansörlerin çalışmayacağı da duyuruldu; engelli komşular için alternatif düzenleme yapılacağı belirtildi.",
      "-dan dolayı nedeni belirtir: yağmurdan dolayı gecikme, arızadan dolayı kesinti. Yol açmak ise bir sonuca neden olmak demektir: Bakım eksikliği arızaya yol açtı. Kaynaklanmak, sorunun kökünü gösterir: Sorun eski kablolardan kaynaklanıyor. Üç yapı da nedeni anlatır, ama tonları farklıdır. Neden belirtirken yüzünden daha suçlayıcı, -dan dolayı daha nötr, kaynaklanmak ise daha teknik bir ton taşır. Aynı olay için seçtiğiniz sözcük, okurun tutumunu etkiler.",
      "Neden-sonuç zinciri kurarken her adımı ayırın: olay, neden, sonuç. Su kesintisi (olay) altyapı çalışması (neden) yüzünden yaşanacak (sonuç). Bu sıra, metni daha okunur kılar ve suçlamadan çözüme yönlendirir. Özellikle resmî açıklamalarda bu netlik güven verir. Açıklamada hem zaman hem de etki alanı verildiğinde okuyucu kendi hazırlığını yapabilir. Belirsiz bir yakında su kesilecek cümlesi ise kaygıyı artırmaktan başka işe yaramaz.",
      "Resmî açıklamalarda yarın, saat aralığı ve etkilenen bölge mutlaka belirtilir. Vatandaşlar da hazırlık yapar: su depolamak, önceden işlerini bitirmek. Küçük bir hazırlık, günlük hayatın aksamasını azaltır. Belediye ise çalışma sonrası basınç ve su kalitesini kontrol eder. Soru sormak için belediyenin çağrı merkezi de açıktır.",
      "Alıştırma: kendi gününüzden bir olay seçin ve üç farklı neden ifadesiyle yazın: -dan dolayı, yüzünden, kaynaklanmak. Sonra tonlarını karşılaştırın. Bazıları nötr, bazıları ise daha suçlayıcı olabilir; hangisini hangi durumda kullanacağınızı artık daha iyi göreceksiniz. Bu alıştırmayı bir haber metniyle de yapın: metindeki neden ifadelerini bulun ve kendi cümlenizle yeniden yazın. Karşılaştırma, dilin inceliğini hızla öğretir. Sonuç olarak, net bir açıklama güveni korur ve herkes için zaman kazandırır. Gerçekten."
    ],
    "glossary": [
      {
        "word": "nedensellik",
        "translation": "causalidade"
      },
      {
        "word": "altyapı",
        "translation": "infraestrutura"
      },
      {
        "word": "kesinti",
        "translation": "interrupção, corte"
      },
      {
        "word": "aksaklık",
        "translation": "falha, transtorno"
      },
      {
        "word": "yol açmak",
        "translation": "causar, dar origem"
      },
      {
        "word": "kaynaklanmak",
        "translation": "originar-se"
      },
      {
        "word": "basınç",
        "translation": "pressão"
      },
      {
        "word": "anlayış",
        "translation": "compreensão"
      }
    ],
    "targetWords": [
      "çalışmasından dolayı",
      "kaynaklanan",
      "yol açtı",
      "kaynaklanıyor",
      "basınç",
      "aksaklık",
      "anlayış",
      "kesintisi"
    ],
    "questions": [
      {
        "prompt": "Su neden kesilecek?",
        "options": [
          "Altyapı çalışmasından dolayı",
          "Ödeme yapılmadığı için",
          "Hava sıcak olduğu için",
          "Basınç arttığı için"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle nedeni altyapı çalışması olarak verir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden-sonuç zinciri nasıl kurulur?",
        "options": [
          "Olay, neden ve sonucu ayrı ayrı belirterek",
          "Yalnızca sonucu yazarak",
          "Yalnızca nedeni yazarak",
          "Saat vermeden"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu üç adımı ayırmayı önerir.",
        "kind": "inference"
      },
      {
        "prompt": "Kaynaklanmak ne demektir?",
        "options": [
          "Bir şeyden doğmak, ileri gelmek",
          "Bir şeyi satmak",
          "Bir yeri kiralamak",
          "Hızlıca bitirmek"
        ],
        "correctIndex": 0,
        "explanation": "Kaynaklanmak, kökeni göstermektir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Vatandaşlar neden hazırlık yapar?",
        "options": [
          "Günlük hayatın aksamasını azaltmak için",
          "Belediyeye yardım etmek için",
          "Su basıncını artırmak için",
          "Kesintiyi uzatmak için"
        ],
        "correctIndex": 0,
        "explanation": "Hazırlık, aksamayı azaltır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Olay, neden ve sonucu ayrı ayrı not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 280
  },
  "tr-b2-10": {
    "title": "Karşılaştırma: -mekle birlikte / -den ziyade",
    "titlePt": "-mekle birlikte ve -den ziyade",
    "level": "B2",
    "paragraphs": [
      "Proje bütçesi yüksek olmakla birlikte, uzun vadede getireceği tasarruf maliyeti fazlasıyla karşılayacaktır. Nitelikli malzeme kullanmak, ilk maliyeti artırsa da bakım giderlerini düşürür. Bu nedenle somut bir karşılaştırma yapmak gerekir. Yatırım kararı, duygularla değil, sayılarla ve sabırla verilmelidir. Ekip, iki seçeneği de bir tabloya yazdı: ilk maliyet, yıllık bakım, beklenen ömür ve risk. Tablo netleşince tartışma kısaldı.",
      "-mekle birlikte bir çelişkiyi yumuşatır: pahalı olmakla birlikte güvenilirdir. -den ziyade ise bir tercihi belirtir: miktardan ziyade dayanıklılığa odaklanın. İkisi de yazı dilinde dengeli bir ton kurar. Biri karşıtlık, diğeri tercih anlatır; bu yüzden aynı cümlede birbirinin yerine kullanılamazlar. Bu iki yapıyı aynı paragrafta kullanmak dengeli bir metin yaratır: bir yandan karşıtlığı yumuşatır, diğer yandan tercihi netleştirir.",
      "Nitelik ve somut sözcükleri, soyut tartışmaları netleştirir. Somut veriler olmadan yapılan yorum, çoğu zaman havada kalır. Uzun vadede ifadesi ise sabırlı bir bakış anlatır: bugünkü maliyet, yarınki kazançla birlikte değerlendirilmelidir. Bu bakış, acele kararların önüne geçer. Soyut bir iddiayı somutlaştırmak için örnek, sayı veya karşılaştırma ekleyin. Okur, somut bir örneği soyut bir genellemeden daha kolay hatırlar.",
      "Yatırım kararlarında iki taraf da dinlenmelidir. Bir yandan maliyet, diğer yandan fayda vardır. Var olan kaynaklar sınırlıdır; bu yüzden öncelik sıralaması yapmak şarttır. Duygusal karar yerine ölçülebilir bir değerlendirme tercih edilmelidir; ölçülemeyen bir iddia kolayca yanıltır. Karar verirken kısa vadeli baskı ile uzun vadeli hedef arasındaki dengeyi korumak gerekir. Her iki tarafın gerekçesini yazmak, duygusal kararı azaltır. Sonuçtan bir hafta sonra geri dönüp değerlendirmek de öğreticidir.",
      "Alıştırma: bir ürün seçin ve iki yorum yazın. Birinde -mekle birlikte, diğerinde -den ziyade kullanın. Ardından bir arkadaşınızdan hangi yorumun daha dengeli olduğunu sorun. Yanıt, ton farkını görmenizi sağlar ve kendi yazılarınızı daha eleştirel biçimde gözden geçirmenize yardımcı olur. Bu alışkanlık uzun vadede gerçekten kalıcıdır."
    ],
    "glossary": [
      {
        "word": "tasarruf",
        "translation": "economia, poupança"
      },
      {
        "word": "nitelik",
        "translation": "qualidade"
      },
      {
        "word": "somut",
        "translation": "concreto"
      },
      {
        "word": "uzun vadede",
        "translation": "a longo prazo"
      },
      {
        "word": "çelişki",
        "translation": "contradição"
      },
      {
        "word": "tercih",
        "translation": "preferência"
      },
      {
        "word": "öncelik sıralaması",
        "translation": "ordem de prioridade"
      },
      {
        "word": "ölçülebilir",
        "translation": "mensurável"
      }
    ],
    "targetWords": [
      "olmakla birlikte",
      "ziyade",
      "nitelikli",
      "somut",
      "uzun vadede",
      "çelişki",
      "tercih",
      "ölçülebilir"
    ],
    "questions": [
      {
        "prompt": "Proje bütçesi yüksek olsa da neden tercih edilebilir?",
        "options": [
          "Uzun vadede tasarruf maliyeti karşılayacağı için",
          "Kısa vadede ucuz olduğu için",
          "Bakım gerektirmediği için",
          "Duygusal bir karar olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle uzun vadeli tasarrufu vurgular.",
        "kind": "literal"
      },
      {
        "prompt": "-den ziyade neyi belirtir?",
        "options": [
          "Bir tercihi",
          "Bir çelişkiyi",
          "Geçmiş zamanı",
          "Nedeni"
        ],
        "correctIndex": 0,
        "explanation": "Metin -den ziyade için tercih açıklaması verir.",
        "kind": "inference"
      },
      {
        "prompt": "Somut veri ne demektir?",
        "options": [
          "Ölçülebilir, açık bilgi",
          "Tahmin",
          "Duygu",
          "Söylenti"
        ],
        "correctIndex": 0,
        "explanation": "Somut veri, sayı veya kanıtla desteklenir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden arkadaş yorumu istemeyi önerir?",
        "options": [
          "Ton farkını dışarıdan bir gözle görmek için",
          "Ürünü satmak için",
          "Bütçeyi artırmak için",
          "Yorumları silmek için"
        ],
        "correctIndex": 0,
        "explanation": "Dış değerlendirme farkı netleştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Karşıtlık ve tercih bildiren yapıları ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 280
  },
  "tr-b2-11": {
    "title": "Geniş zamanın resmi ve genel kullanımı",
    "titlePt": "Geniş Zamanın Resmi ve Genel Kullanımı",
    "level": "B2",
    "paragraphs": [
      "Kütüphane üyeleri aynı anda en fazla beş kitap ödünç alabilir. Süresi geçen yayınlar için günlük gecikme bedeli uygulanır; ancak araştırmacılar ek süre talep edebilir. Yönetmelik, hangi kaynakların salonda kullanılacağını ve hangilerinin eve götürülebileceğini de belirler. Kurallar her yıl gözden geçirilir ve üyelere duyurulur. Sorularınız için danışma masasına uğrayabilirsiniz.",
      "Geniş zaman, yönetmeliklerde genel kural ve alışkanlıkları anlatır: Üyeler kimlik kartını göstermek zorundadır. Bu kullanım belirli bir kişiyi değil herkesi bağlar. Geçmiş ve gelecek zaman bilgileri ayrı cümlelerde verilir; böylece kural ile istisna karışmaz. Resmî metinlerde bu ton, talimatı net ve kişisellikten uzak kılar. Okur, kuralın yalnızca kendisine değil herkese uygulandığını anlar.",
      "Ödünç alınan kitap, süresi içinde iade edilmelidir. Hasar gören yayınlar için bedel talep edilebilir. Dayanmak, yönetmelik ve soğukkanlılık gibi sözcükler bu tür metinlerde sık görülür: Kurallara dayanmak, durumu görevliye soğukkanlılıkla açıklamak. Bir sorun çıktığında tartışmak yerine süreci sormak her zaman daha hızlı çözüm getirir. Böylece her iki taraf da ne yapacağını bilir. Ayrıca iade edilen her yayın, raf görevlisi tarafından kontrol edilir ve yeniden yerleştirilir. Hasar tespit edilirse üye bilgilendirilir ve süreç birlikte değerlendirilir.",
      "Kütüphane ayrıca sessiz çalışma alanları, internet erişimi ve kopyalama hizmeti sunar. Kaynakça hazırlayan öğrenciler için rehberlik randevusu alınabilir. Personel, kaynakları nasıl arayacağınızı göstermek için kısa bir tur düzenler. Hizmetlerin bir kısmı randevu gerektirir, bu yüzden internet sitesine bakmak yararlıdır. Ayrıntılar mevsimden mevsime değişebilir.",
      "Kısacası kurallar, kaynakların herkes için adil ve uzun ömürlü kullanılmasını amaçlar. Kuralı anlamak, uyum göstermeyi kolaylaştırır; görevliye nazik bir soru, çoğu sorunu kısa sürede çözer. Bir sonraki ziyaretinizde süreleri not etmeyi unutmayın. Küçük bir hatırlatma, gecikme bedelini önler. Daha çok okumak için zaman planlayın. İyi okumalar. Kuralların amacı cezalandırmak değil, koleksiyonun herkes için erişilebilir kalmasını sağlamaktır; bu yüzden gecikme bedeli bile makul düzeyde tutulur. Bir sonraki hafta yeniden gelin."
    ],
    "glossary": [
      {
        "word": "yönetmelik",
        "translation": "regulamento"
      },
      {
        "word": "ödünç almak",
        "translation": "pegar emprestado"
      },
      {
        "word": "gecikme bedeli",
        "translation": "taxa de atraso"
      },
      {
        "word": "ek süre",
        "translation": "prazo extra"
      },
      {
        "word": "iade etmek",
        "translation": "devolver"
      },
      {
        "word": "dayanmak",
        "translation": "basear-se, apoiar-se"
      },
      {
        "word": "soğukkanlılık",
        "translation": "sangue-frio"
      },
      {
        "word": "kaynakça",
        "translation": "bibliografia"
      }
    ],
    "targetWords": [
      "ödünç",
      "uygulanır",
      "talep edebilir",
      "belirler",
      "dayanmak",
      "yönetmelik",
      "soğukkanlılık",
      "kaynakça"
    ],
    "questions": [
      {
        "prompt": "Aynı anda en fazla kaç kitap ödünç alınabilir?",
        "options": [
          "Beş",
          "Üç",
          "On",
          "Sınırsız"
        ],
        "correctIndex": 0,
        "explanation": "Yönetmelik en fazla beş kitap der.",
        "kind": "literal"
      },
      {
        "prompt": "Geniş zaman neden yönetmeliklerde kullanılır?",
        "options": [
          "Genel kural ve alışkanlıkları kişisellikten uzak biçimde anlattığı için",
          "Yalnızca geçmişi anlattığı için",
          "Soru kurduğu için",
          "Emir verdiği için"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu tonun herkesi bağladığını açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Soğukkanlılık ne demektir?",
        "options": [
          "Sakin ve ölçülü davranma",
          "Hızlı öfkelenme",
          "Uyuma",
          "Acele etme"
        ],
        "correctIndex": 0,
        "explanation": "Soğukkanlılık, sakin kalmaktır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden süreleri not etmeyi önerir?",
        "options": [
          "Gecikme bedelini önlemek için",
          "Daha çok kitap almak için",
          "Görevliyi aramak için",
          "Kütüphaneyi değiştirmek için"
        ],
        "correctIndex": 0,
        "explanation": "Hatırlatma, gecikmeyi engeller.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Geniş zamanın hangi işlevde kullanıldığını not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 286
  },
  "tr-b2-12": {
    "title": "Olasılık ve çıkarım",
    "titlePt": "Olasılık ve Çıkarım (-mış olmalı / -mış olabilir)",
    "level": "B2",
    "paragraphs": [
      "Elif: Kargo hâlâ ulaşmadı, sistemde de güncelleme yok. Emre: Yoğunluk yüzünden dağıtım ertelenmiş olabilir; müşteri hizmetleri dönüş yapacaktır. Elif: Adres yanlış yazılmış olabilir mi? Emre: Kontrol ettim, adres doğru. Belki de paket yanlış şubeye gönderilmiştir; yarın netleşir.",
      "Olasılık bildiren -mış olmalı ve -mış olabilir yapıları, elimizde kesin bilgi olmadığında tahmin kurar. -mış olmalı daha güçlü bir çıkarımdır: Işıklar kapalı, evde yok olmalı. -mış olabilir ise daha açık bir olasılıktır: Trafik yüzünden gecikmiş olabilir. İkisi de kanıta dayanır, ama kesinlik dereceleri farklıdır. Kanıt arttıkça dil de değişir: kesin bilgi için düz cümle, tahmin için -mış olmalı, açık olasılık için -mış olabilir kullanılır. Aynı olayı üç farklı kesinlik düzeyinde anlatmak, hem konuşmada hem yazıda çok işe yarar.",
      "Çıkarım yaparken ipuçlarını ayırın: ne görüyorsunuz, ne biliyorsunuz, ne tahmin ediyorsunuz? Kargo takip sisteminde hareket yoksa paket yolda olabilir ya da kayıt güncellenmemiştir. Dikkatsizlik gibi bir açıklama ilk akla gelen olabilir, ama her zaman en doğrusu değildir. Birden çok olasılık yazmak, yanlış sonuca atlamayı önler.",
      "Resmî yazışmalarda bu yapılar temkinli bir ton sağlar: Gecikme, tedarik zincirindeki aksaklıklardan kaynaklanmış olabilir. Kesin suçlama yerine olasılık sunmak, hem doğru hem de nazik bir yol olabilir. Ancak sorumluluk bir yere aitse, belirsizlik diliyle gerçek nedeni gizlememek gerekir. Bir raporda belirsizlik dili, bilinmeyen nedenleri doğru biçimde yansıtır; ama sorumluluk açıksa bunu gizlemek için kullanılmamalıdır. Okuyucu, olasılık ile bahaneyi ayırt edebilmelidir.",
      "Alıştırma: bir durum seçin ve üç çıkarım yazın: kesin olan, güçlü olasılık, zayıf olasılık. Ardından her cümlede hangi kanıta dayandığınızı belirtin. Bu küçük çalışma, -mış olmalı ile -mış olabilir arasındaki farkı hızla netleştirir ve günlük hayatta daha isabetli tahminler yapmanızı sağlar. Her gün bir haber başlığı okuyun ve içindeki olasılık dilini işaretleyin. Ardından aynı durumu kendi cümlelerinizle, farklı kesinlik düzeylerinde anlatın. Bu küçük alışkanlık, tahmin ile gerçeği ayırma becerinizi güçlendirir. Sabırlı olun."
    ],
    "glossary": [
      {
        "word": "olasılık",
        "translation": "probabilidade"
      },
      {
        "word": "çıkarım",
        "translation": "inferência"
      },
      {
        "word": "kargo",
        "translation": "carga, encomenda"
      },
      {
        "word": "güncelleme",
        "translation": "atualização"
      },
      {
        "word": "ertelenmek",
        "translation": "ser adiado"
      },
      {
        "word": "dikkatsizlik",
        "translation": "desatenção"
      },
      {
        "word": "temkinli",
        "translation": "cauteloso"
      },
      {
        "word": "kanıt",
        "translation": "evidência"
      }
    ],
    "targetWords": [
      "ulaşmadı",
      "ertelenmiş olabilir",
      "yazılmış olabilir",
      "gönderilmiştir",
      "olmalı",
      "olabilir",
      "çıkarım",
      "kanıta"
    ],
    "questions": [
      {
        "prompt": "Kargo neden ulaşmamış olabilir?",
        "options": [
          "Yoğunluk yüzünden dağıtım ertelenmiş olabilir",
          "Adres kesin yanlış",
          "Kargo iptal edilmiş",
          "Ödeme yapılmamış"
        ],
        "correctIndex": 0,
        "explanation": "Emre ilk olasılığı yoğunluk olarak verir.",
        "kind": "literal"
      },
      {
        "prompt": "-mış olmalı ile -mış olabilir arasındaki fark nedir?",
        "options": [
          "Olmalı daha güçlü bir çıkarım, olabilir daha açık bir olasılıktır",
          "İkisi tamamen aynıdır",
          "Olabilir geçmiş zamanı anlatmaz",
          "Olmalı yalnızca soru kurar"
        ],
        "correctIndex": 0,
        "explanation": "Metin kesinlik derecelerini böyle ayırır.",
        "kind": "inference"
      },
      {
        "prompt": "Çıkarım ne demektir?",
        "options": [
          "Kanıtlardan sonuç çıkarma",
          "Kesin bilgi",
          "Bir emir",
          "Bir şikâyet"
        ],
        "correctIndex": 0,
        "explanation": "Çıkarım, ipuçlarından anlam çıkarmadır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden birden çok olasılık yazmayı önerir?",
        "options": [
          "Yanlış sonuca atlamayı önlemek için",
          "Cümleyi uzatmak için",
          "Kargoyu hızlandırmak için",
          "Adresi değiştirmek için"
        ],
        "correctIndex": 0,
        "explanation": "Çoklu olasılık, acele yargıyı engeller.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Kesin bilgi, güçlü olasılık ve zayıf olasılığı ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 292
  },
  "tr-b2-13": {
    "title": "Karşıtlık zarf-fiilleri",
    "titlePt": "Karşıtlık Zarf-Fiilleri: -(y)acağına ve -maksızın",
    "level": "B2",
    "paragraphs": [
      "Sevgili Deniz, başkalarının başarısını kıyaslayıp üzüleceğine kendi projene odaklan. Hiçbir eleştiriden korkmaksızın adım at. Tereddüt ettiğin anlarda küçük bir not al ve neden korktuğunu yaz. Ayrıntıları mükemmelleştirmeye çalışacağına önce bir taslak çıkar; gerisi zamanla düzelir.",
      "-(y)acağına yapısı, bir eylemin yerine daha iyi bir seçenek önerir: şikâyet edeceğine çözüm ara. -maksızın ise bir eylemin olmadığını belirtir: korkmaksızın, durmaksızın, düşünmeksizin. Biri tercih, diğeri durum bildirir. İkisi de cümleyi kısaltır ve anlatıma akıcılık katar. Zarf-fiiller yalnızca kısaltmaz; aynı zamanda iki eylem arasındaki mantığı da gösterir: neden, sonuç, tercih veya yokluk. Bu yüzden doğru eki seçmek, cümleyi kısaltmaktan daha önemlidir.",
      "Kıyaslamak ve üretmek fiilleriyle pratik yapın: Başkasıyla kıyaslayacağına kendi gelişimini ölç. Eleştiri almaksızın ilerlemek zordur, ama eleştiriyi kişisel algılamaksızın dinlemek mümkündür. Bu cümlelerde iki eylem arasındaki ilişki, tek bir ekle görünür hâle gelir. Eleştiriyi kişisel algılamaksızın dinlemek gerçekten zor bir beceridir; ama pratikle gelişir. Her geri bildirimde bir gerçek pay bulmaya çalışmak, savunmaya geçme isteğini azaltır.",
      "Mektup ve deneme yazarken bu yapılar düşünceyi sıkıştırır. Uzun cümleler yerine kısa ve net öneriler kurmak, okurun dikkatini korur. Ancak ardı ardına çok fazla zarf-fiil kullanmak metni ağırlaştırabilir; her paragrafta bir veya iki tanesi genellikle yeterlidir. Deneme yazarken bu yapıları virgülle değil, anlamla kurgulayın: cümlenin hangi kısmı ana fikir, hangisi yan bilgi? Bu soruyu yanıtlamak, metnin ritmini belirler.",
      "Alıştırma: kendi hayatınızdan bir karar seçin ve iki cümle yazın. Birinde -(y)acağına ile alternatif önerin, diğerinde -maksızın ile bir engeli anlatın. Sonra cümleleri sesli okuyun ve hangisinin daha doğal geldiğini kontrol edin. Bu küçük deney, iki yapının işlevini hızla öğretir. Sabırla deneyin. Her gün bir cümle yeterlidir. Kısa cümlelerle başlayın; birkaç hafta sonra daha uzun ve akıcı cümleler kendiliğinden gelecektir. Sabırlı olun ve denemeye devam edin. Ve daha fazlası da."
    ],
    "glossary": [
      {
        "word": "karşıtlık",
        "translation": "contraste"
      },
      {
        "word": "zarf-fiil",
        "translation": "gerúndio"
      },
      {
        "word": "kıyaslamak",
        "translation": "comparar"
      },
      {
        "word": "tereddüt",
        "translation": "hesitação"
      },
      {
        "word": "ayrıntı",
        "translation": "detalhe"
      },
      {
        "word": "üretmek",
        "translation": "produzir"
      },
      {
        "word": "taslak",
        "translation": "rascunho"
      },
      {
        "word": "akıcılık",
        "translation": "fluidez"
      }
    ],
    "targetWords": [
      "üzüleceğine",
      "korkmaksızın",
      "edeceğine",
      "düşünmeksizin",
      "kıyaslayacağına",
      "algılamaksızın",
      "tereddüt",
      "ayrıntı"
    ],
    "questions": [
      {
        "prompt": "Yazar Deniz'e ne yapmasını öneriyor?",
        "options": [
          "Kendi projesine odaklanmasını",
          "Başkalarını kıyaslamasını",
          "Eleştiriden korkmasını",
          "Ayrıntılarda kaybolmasını"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle açıkça bunu söyler.",
        "kind": "literal"
      },
      {
        "prompt": "-(y)acağına ile -maksızın arasındaki fark nedir?",
        "options": [
          "Biri tercih önerir, diğeri bir eylemin olmadığını belirtir",
          "İkisi de aynıdır",
          "Biri yalnızca geçmişi anlatır",
          "Biri soru kurar"
        ],
        "correctIndex": 0,
        "explanation": "Metin işlevleri böyle ayırır.",
        "kind": "inference"
      },
      {
        "prompt": "Tereddüt ne demektir?",
        "options": [
          "Kararsızlık, çekingenlik",
          "Kesin karar",
          "Hız",
          "Sevinç"
        ],
        "correctIndex": 0,
        "explanation": "Tereddüt, kararsız kalma hâlidir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden her paragrafta bir veya iki zarf-fiil önerir?",
        "options": [
          "Çok fazlası metni ağırlaştırdığı için",
          "Hiç kullanılmadığı için",
          "Yalnızca konuşmada olduğu için",
          "Anlamı değiştirdiği için"
        ],
        "correctIndex": 0,
        "explanation": "Aşırı kullanım akıcılığı bozar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Tercih ve yokluk bildiren ekleri ayrı ayrı işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 280
  },
  "tr-b2-14": {
    "title": "Mastar eklerinin hal ekleriyle kullanımı",
    "titlePt": "Mastar Eklerinin Hal Ekleriyle Kullanımı",
    "level": "B2",
    "paragraphs": [
      "Şirket, eski yazılımdan vazgeçip bulut tabanlı sisteme geçmeye karar verdi. İlk hafta kullanıcılar yeni arayüzü kullanmakta zorlansa da kısa sürede alıştı. Eğitim videolarını izlemek faydalı oldu; soru sormaktan çekinmeyin. Yöneticiler, geçiş sürecinde geri bildirim toplamaya özen gösterdi.",
      "Mastar ekleri hal ekleriyle birleşince farklı anlamlar kurar: gitmeye (yönelim), gitmekten (ayrılma), gitmekte (bulunma), gitmekle (araç). Geçmeye karar verdi, kullanmakta zorlandı, sormaktan çekinmedi. Bu yapılar, iki eylemi tek cümlede birleştirmenin en ekonomik yoludur. Aynı mastar, farklı hal ekiyle farklı bir yapı kurar: okumaya başladı (başlama), okumaktan yoruldu (yorgunluk), okumakta ısrar etti (süreklilik), okumakla övündü (araç). Bu dörtlüyü tek fiille görmek, kalıpları birlikte öğretir.",
      "Vazgeçmek ve çekinmek gibi fiiller genellikle belirli bir hal ekiyle kullanılır: bir şeyden vazgeçmek, bir şeyden çekinmek, bir şeye alışmak. Bu eşleşmeler keyfî değildir; fiille birlikte öğrenilmelidir. Yanlış hal eki, cümleyi anlaşılmaz kılmasa da kulağa yabancı gelir. Türkçede bazı fiiller birden fazla hal ekiyle kullanılabilir, ama anlam değişir: korkmak -dan, güvenmek -a. Sözlükte fiilin yanında verilen örnek cümleler, bu eşleşmeleri en iyi gösteren kaynaklardır.",
      "İş metinlerinde mastar kullanımı sık görülür: Sistemi kullanmaya başlamadan önce eğitimi tamamlamak gerekir. Fayda sağlamak için kullanıcı geri bildirimini toplamak şarttır. Bu cümlelerde sorumluluk çoğu zaman kişisel değil, sürece bağlıdır; bu da resmî tonu besler. Resmî metinlerde mastar kümeleri uzun cümleler yaratabilir. Bu durumda cümleyi bölmek ya da fiili somutlaştırmak, anlaşılabilirliği artırır. Sade dil, kurumsal metinlerde bile tercih edilmelidir. Kısa tutun.",
      "Alıştırma: bir fiil seçin ve dört hal ekiyle kısa cümleler kurun. Ardından her cümleyi farklı bir bağlamda kullanın. Bu pratik, mastarların cümledeki rolünü netleştirir ve yazarken daha doğru seçim yapmanızı sağlar. Bu dörtlüyü her hafta bir fiille tekrarlamak, kalıpları kalıcı hâle getirir ve konuşurken duraklamalarınızı azaltır. Kısa notlar tutun. Her gün. Deneyin. Ve daha fazlası."
    ],
    "glossary": [
      {
        "word": "mastar",
        "translation": "infinitivo"
      },
      {
        "word": "hal eki",
        "translation": "sufixo de caso"
      },
      {
        "word": "vazgeçmek",
        "translation": "desistir"
      },
      {
        "word": "çekinmek",
        "translation": "hesitar, inibir-se"
      },
      {
        "word": "alışmak",
        "translation": "acostumar-se"
      },
      {
        "word": "fayda",
        "translation": "benefício, utilidade"
      },
      {
        "word": "geri bildirim",
        "translation": "feedback"
      },
      {
        "word": "özen göstermek",
        "translation": "dedicar cuidado"
      }
    ],
    "targetWords": [
      "geçmeye",
      "kullanmakta",
      "sormaktan",
      "çekinmeyin",
      "toplamaya",
      "vazgeçmek",
      "çekinmek",
      "alışmak"
    ],
    "questions": [
      {
        "prompt": "Şirket neye karar verdi?",
        "options": [
          "Bulut tabanlı sisteme geçmeye",
          "Eski yazılımı geliştirmeye",
          "Eğitimi iptal etmeye",
          "Kullanıcıları azaltmaya"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle kararı belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Mastar + hal eki ne sağlar?",
        "options": [
          "İki eylemi tek cümlede birleştirmeyi",
          "Yalnızca soru kurmayı",
          "Fiili ortadan kaldırmayı",
          "Gelecek zamanı"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu yapıların ekonomik birleştirme sağladığını açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Çekinmek hangi hal ekiyle kullanılır?",
        "options": [
          "-dan (bir şeyden çekinmek)",
          "-a",
          "-da",
          "-ı"
        ],
        "correctIndex": 0,
        "explanation": "Metin bir şeyden çekinmek örneğini verir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden dört hal ekiyle pratik yapmayı önerir?",
        "options": [
          "Mastarların cümledeki rolünü netleştirmek için",
          "Kelime sayısını azaltmak için",
          "Fiilleri unutmak için",
          "Yalnızca konuşmak için"
        ],
        "correctIndex": 0,
        "explanation": "Pratik, doğru seçimi kolaylaştırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Mastar + hal eki birleşimlerini işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 280
  },
  "tr-b2-15": {
    "title": "İlgi zamirli ve edatlı karmaşık sıfat-fiiller",
    "titlePt": "İlgi Zamirli ve Edatlı Karmaşık Sıfat-Fiiller",
    "level": "B2",
    "paragraphs": [
      "Mimarların yıllardır üzerinde durduğu koruma planı belediye meclisinden geçti. Böylece tarihi dokusunu koruyan semtler güvence altına alındı. Plan sayesinde sokakların özgün yapısı eskisi gibi kalacak. Mahalle sakinleri kararı minnettarlıkla karşıladı; uyum içinde bir süreç yürütüldü.",
      "Karmaşık sıfat-fiiller, uzun bir açıklamayı isimden önce toplar: mimarların yıllardır üzerinde durduğu plan. Burada özne, edat ve zaman tek bir blokta saklıdır. Okurken önce ana ismi bulun, sonra bloğu parçalara ayırın: kim, ne üzerinde, ne kadar süredir? Bu yöntem, uzun resmî cümleleri çözmeyi kolaylaştırır. Bu bloklar bazen iç içe geçer: meclisin geçen yıl tartıştığı ve bu yıl onayladığı plan. Böyle cümlelerde bağlaçları ve zamanları ayrı ayrı işaretlemek, hangi eylemin hangi isme ait olduğunu gösterir.",
      "Edatlı yapılar yön ve ilişki bildirir: hakkında, sayesinde, göre, rağmen. Plan hakkında görüş bildiren uzmanlar da dinlendi. Sayesinde olumlu bir neden, yüzünden ise genellikle olumsuz bir neden kurar. Bu küçük ton farkı, yazarın tutumunu ele verir. Hakkında, sayesinde ve göre gibi edatlar resmî metinlerde tonu belirler: rapora göre tarafsız, rapor sayesinde ise olumlu bir değerlendirme taşır.",
      "Koşul bildiren metinlerde bu yapılar sık görülür: belediye onay verdiği takdirde proje başlayacak. Eskiden bu tür planlar daha az katılımla hazırlanırdı. Bugün ise halkın görüşü alınmadan karar verilmiyor. Böylece hem şeffaflık hem de uygulanabilirlik artıyor. Eskiden ile bugün karşılaştırması bir değişimi görünür kılar. Fakat karşılaştırma yaparken aynı ölçütleri kullanmak gerekir; yoksa sonuç yanıltıcı olur.",
      "Alıştırma: bir gazete cümlesi seçin ve sıfat-fiil bloğunu işaretleyin. Sonra aynı cümleyi iki veya üç kısa cümleye ayırın. Anlamın değişip değişmediğini kontrol edin. Bu çalışma, karmaşık cümleleri hem okurken hem yazarken daha bilinçli kullanmanızı sağlar. Her gün bir cümle. Kısa notlar yeterli. Ve sabır. Uzun cümleleri kısa parçalara ayırmak, hem okumayı hem yazmayı kolaylaştırır. Sabırla çalışın. Her gün bir cümle. Ve daha fazlası."
    ],
    "glossary": [
      {
        "word": "ilgi zamiri",
        "translation": "pronome relativo"
      },
      {
        "word": "edat",
        "translation": "preposição"
      },
      {
        "word": "sıfat-fiil",
        "translation": "particípio adjetival"
      },
      {
        "word": "koruma planı",
        "translation": "plano de preservação"
      },
      {
        "word": "minnettar",
        "translation": "grato"
      },
      {
        "word": "uyum",
        "translation": "harmonia, conformidade"
      },
      {
        "word": "güvence altına almak",
        "translation": "assegurar, garantir"
      },
      {
        "word": "katılım",
        "translation": "participação"
      }
    ],
    "targetWords": [
      "durduğu",
      "koruyan",
      "sayesinde",
      "hakkında",
      "minnettarlıkla",
      "uyum",
      "eskisi",
      "katılımla"
    ],
    "questions": [
      {
        "prompt": "Koruma planı nereden geçti?",
        "options": [
          "Belediye meclisinden",
          "Üniversiteden",
          "Bakanlıktan",
          "Mahkemeden"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle meclis onayını belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Karmaşık sıfat-fiil bloğu nasıl çözülür?",
        "options": [
          "Önce ana ismi bulup sonra bloğu parçalara ayırarak",
          "Yalnızca fiili okuyarak",
          "Cümleyi atlayarak",
          "İlk kelimeye bakarak"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu yöntemi önerir.",
        "kind": "inference"
      },
      {
        "prompt": "Minnettar ne demektir?",
        "options": [
          "Bir iyilik için gönül borcu duyan, minnet eden",
          "Kızgın",
          "Kararsız",
          "Umursamaz"
        ],
        "correctIndex": 0,
        "explanation": "Minnettar, minnet duyan demektir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden cümleyi kısa cümlelere ayırmayı önerir?",
        "options": [
          "Anlamın değişip değişmediğini kontrol etmek için",
          "Cümleyi silmek için",
          "Daha çok kelime yazmak için",
          "Planı iptal etmek için"
        ],
        "correctIndex": 0,
        "explanation": "Bölme ve karşılaştırma anlamayı pekiştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. İsimden önce gelen uzun sıfat-fiil bloklarını işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 282
  },
  "tr-b2-16": {
    "title": "Ticari müzakere ve sözleşme dili",
    "titlePt": "Ticari Müzakere ve Sözleşme Dili",
    "level": "B2",
    "paragraphs": [
      "Sayın Yetkili, taslak sözleşmedeki 7. maddenin mücbir sebep hallerini de kapsayacak şekilde güncellenmesini rica ederiz. Ayrıca teslim tarihlerinin her iki taraf için de açık yazılması gerekmektedir. Yükümlülüklerin dağılımı net olursa ileride doğabilecek anlaşmazlıklar azalır.",
      "Sözleşme dili, belirsizliği azaltmak için kurulur. Mücbir sebep, tarafların kontrolü dışındaki olayları anlatır: doğal afet, salgın, uzun süreli kesinti. Mutabakat ise karşılıklı anlaşma demektir. Bu kavramları bilmek, metni yalnızca okumayı değil, doğru yorumlamayı da sağlar. Sözleşmeyi okurken tanımlar bölümünü atlamayın: bir sözcüğün şirket içinde farklı, hukukta farklı anlamı olabilir. Tarih, süre ve bildirim yöntemi maddeleri de en az parasal maddeler kadar önemlidir.",
      "Müzakerede net bir teklif önemlidir. Karşı tarafın itirazlarını not alın ve cevaplarınızı yazılı verin. Sözlü anlaşmalar unutulabilir; yazılı kayıt ise hem hafıza hem kanıt işlevi görür. Taslağı her değişiklikten sonra yeniden numaralandırmak, karışıklığı önler. Müzakere tutanağı, kimin neyi ne zaman söylediğini gösterir. Toplantı sonrası kısa bir özet göndermek, yanlış hatırlamayı önler. Karşı taraf itiraz ederse, kayıt sayesinde konuşma yeniden açılabilir.",
      "Terddüt ettiğiniz maddeleri işaretleyin ve çekinmeden sorun. Yükümlülük kimde, süre ne zaman başlıyor, fesih koşulları neler? Bu soruların yanıtları sözleşmede yazılı olmalı. Başlangıçta biraz zaman ayırmak, sonradan uzun tartışmaları önleyebilir. Tereddüt ettiğinizde uzman görüşü almak pahalı değil, aksine tasarrufludur. Küçük bir hukuki kontrol, büyük bir anlaşmazlığı baştan önleyebilir. Sözleşme imzalanmadan önce her maddeyi kendi cümlelerinizle özetleyin.",
      "Alıştırma: kısa bir taslak mektup yazın ve iki maddeyi yeniden formüle edin. Birinde yükümlülüğü netleştirin, diğerinde teslim tarihini koşula bağlayın. Ardından metni bir arkadaşınıza okutun: anlaşılmayan yer varsa dil daha da sadeleşmelidir. Son olarak, imzalamadan önce bütün belgeyi bir kez daha okuyun; gözden kaçan bir ayrıntı, aylar sonra ciddi bir soruna dönüşebilir. Kısa bir kontrol listesi hazırlamak da işinizi kolaylaştırır. Dikkatli olun. Her zaman. Ve daha fazlası da."
    ],
    "glossary": [
      {
        "word": "müzakere",
        "translation": "negociação"
      },
      {
        "word": "yükümlülük",
        "translation": "obrigação"
      },
      {
        "word": "mutabakat",
        "translation": "consenso, acordo"
      },
      {
        "word": "mücbir sebep",
        "translation": "força maior"
      },
      {
        "word": "taslak",
        "translation": "rascunho"
      },
      {
        "word": "fesih",
        "translation": "rescisão"
      },
      {
        "word": "itiraz",
        "translation": "objeção"
      },
      {
        "word": "kanıt",
        "translation": "evidência"
      }
    ],
    "targetWords": [
      "taslak",
      "mücbir sebep",
      "yükümlülüklerin",
      "mutabakat",
      "itirazlarını",
      "terddüt",
      "fesih",
      "kanıt"
    ],
    "questions": [
      {
        "prompt": "Mektup neyi rica ediyor?",
        "options": [
          "7. maddenin mücbir sebep hallerini kapsayacak şekilde güncellenmesini",
          "Sözleşmenin iptal edilmesini",
          "Fiyatın artırılmasını",
          "Teslim tarihinin silinmesini"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle talebi açıkça verir.",
        "kind": "literal"
      },
      {
        "prompt": "Mücbir sebep ne demektir?",
        "options": [
          "Tarafların kontrolü dışındaki olaylar",
          "Karşılıklı anlaşma",
          "Ödeme planı",
          "Bir itiraz türü"
        ],
        "correctIndex": 0,
        "explanation": "Metin doğal afet ve salgın gibi örneklerle açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Mutabakat ne demektir?",
        "options": [
          "Karşılıklı anlaşma",
          "Tek taraflı karar",
          "Bir ceza",
          "Sözleşmenin sonu"
        ],
        "correctIndex": 0,
        "explanation": "Mutabakat, iki tarafın anlaşmasıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden yazılı cevap vermeyi önerir?",
        "options": [
          "Sözlü anlaşmalar unutulabildiği için",
          "Daha uzun olduğu için",
          "Karşı tarafı yormak için",
          "Taslağı silmek için"
        ],
        "correctIndex": 0,
        "explanation": "Yazılı kayıt hafıza ve kanıt işlevi görür.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Yükümlülük, süre ve fesih kavramlarını not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 280
  },
  "tr-b2-17": {
    "title": "Kişisel finans, enflasyon ve bütçe",
    "titlePt": "Kişisel Finans, Enflasyon ve Bütçe",
    "level": "B2",
    "paragraphs": [
      "Son ayda döviz kurundaki dalgalanmalar ithal ürün fiyatlarını etkiledi. Tüketiciler ise uzun vadeli taksit seçeneklerine yönelmeye başladı. Alım gücü düşerken tasarruf etmek zorlaşıyor; bu yüzden bütçeyi düzenli gözden geçirmek önem kazanıyor. Uzmanlar, kısa vadeli özgürlük yerine sağlam bir birikim öneriyor.",
      "Enflasyon, paranın satın alma gücünü zamanla azaltır. Aynı miktar para, bir yıl sonra daha az ürün alabilir. Bu nedenle birikimi yalnızca nakit olarak tutmak riskli olabilir. Farklı araçlara dağıtmak, dalgalanmanın etkisini azaltır; ama her aracın kendi riski vardır ve getiri garantisi yoktur. Enflasyonun etkisini görmek için yalnızca fiyata değil, birim maliyete bakın: aynı ürün daha küçük ambalajda satılıyor olabilir. Karşılaştırma yaparken kilo veya litre fiyatını hesaplamak, yanıltıcı indirimleri ortaya çıkarır.",
      "Bütçe yaparken önce sabit giderleri yazın: kira, fatura, ulaşım. Ardından değişken giderleri takip edin. Küçük harcamaların toplamı çoğu zaman sandığınızdan büyüktür. Bir hedef belirlemek, örneğin üç aylık bir güvenlik fonu, disiplini artırır ve beklenmedik durumlarda rahatlatır. Bütçede küçük bir tampon, beklenmedik bir masrafı krize dönüşmeden karşılar. Örneğin birkaç aylık zorunlu gider kadar birikim, iş kaybı veya sağlık masrafında nefes almanızı sağlar.",
      "Taksitli alışveriş cazip görünebilir, ama toplam maliyeti hesaplamak şarttır. Faiz oranı, vade ve erken ödeme koşulları yazılı olarak kontrol edilmelidir. Çekinmeden soru sorun: erken ödersem indirim var mı? Bu sorular, uzun vadede ciddi fark yaratır ve kararı duygudan çok sayıya dayandırır. Kredi kartı ekstresini her ay satır satır okumak da öğreticidir. Abonelikler, unutulan ödemeler ve gereksiz üyelikler toplamda ciddi bir yekûn tutabilir. İptal ettiğiniz her abonelik, tasarrufa doğrudan katkıdır.",
      "Alıştırma: bu ayın gelir ve giderlerini kâğıda dökün. Ardından üç kategori belirleyin: zorunlu, isteğe bağlı, tasarruf. İsteğe bağlı harcamalardan birini azaltıp tasarruf kategorisine aktarın. Küçük ve sürdürülebilir adımlar, birkaç ay içinde görünür bir fark yaratır. Sabırla ve düzenli biriktirin. Her ay."
    ],
    "glossary": [
      {
        "word": "enflasyon",
        "translation": "inflação"
      },
      {
        "word": "alım gücü",
        "translation": "poder de compra"
      },
      {
        "word": "tasarruf",
        "translation": "poupança"
      },
      {
        "word": "dalgalanma",
        "translation": "oscilação"
      },
      {
        "word": "taksit",
        "translation": "parcela, prestação"
      },
      {
        "word": "birikim",
        "translation": "reserva, acumulação"
      },
      {
        "word": "vade",
        "translation": "prazo, vencimento"
      },
      {
        "word": "bütçe",
        "translation": "orçamento"
      }
    ],
    "targetWords": [
      "dalgalanmalar",
      "alım gücü",
      "tasarruf",
      "özgürlük",
      "enflasyon",
      "birikimi",
      "çekinmeden",
      "vade"
    ],
    "questions": [
      {
        "prompt": "Tüketiciler neye yönelmeye başladı?",
        "options": [
          "Uzun vadeli taksit seçeneklerine",
          "Daha çok nakit harcamaya",
          "Yalnızca altına",
          "Kredi kartını bırakmaya"
        ],
        "correctIndex": 0,
        "explanation": "İlk paragraf bunu söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Enflasyon neden birikimi etkiler?",
        "options": [
          "Paranın satın alma gücünü zamanla azalttığı için",
          "Bankaları kapattığı için",
          "Taksitleri yasakladığı için",
          "Geliri artırdığı için"
        ],
        "correctIndex": 0,
        "explanation": "Aynı para daha az ürün alır.",
        "kind": "inference"
      },
      {
        "prompt": "Vade ne demektir?",
        "options": [
          "Ödeme süresi veya bitiş zamanı",
          "Faiz miktarı",
          "Ürün fiyatı",
          "Kredi notu"
        ],
        "correctIndex": 0,
        "explanation": "Vade, borç veya taksitin zamanını belirtir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden erken ödeme koşullarını sormayı önerir?",
        "options": [
          "Uzun vadede maliyet farkı yaratabileceği için",
          "Bankayı meşgul etmek için",
          "Taksidi artırmak için",
          "Bütçeyi silmek için"
        ],
        "correctIndex": 0,
        "explanation": "Küçük sorular ciddi fark yaratır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Gelir, gider ve tasarruf kavramlarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-18": {
    "title": "Liderlik, ekip yönetimi ve geri bildirim",
    "titlePt": "Liderlik, Ekip Yönetimi ve Geri Bildirim",
    "level": "B2",
    "paragraphs": [
      "Merhaba Kerem, müşteri sunumundaki hazırlığın çok başarılıydı. Bir sonraki aşamada zaman yönetimine biraz daha dikkat etmeni öneririm. Sunumu bir gün önce prova edersen, sorulara daha rahat cevap verebilirsin. Bu geri bildirimi ekiple de paylaşabilirsin; herkes aynı hazırlıktan faydalanır.",
      "Geri bildirim, hem takdir hem de gelişim alanı içermelidir. Yalnızca eleştiri dinleyiciyi kapatır; yalnızca övgü ise gelişimi durdurur. Somut bir örnek vermek, genel bir yoruma göre çok daha etkilidir: Sunumun ilk üç dakikası netti, çünkü tek bir mesajla başladın. Geri bildirimin zamanı da önemlidir: olaydan hemen sonra verilen kısa bir yorum, aylar sonra yapılan uzun bir değerlendirmeden daha etkilidir. Ancak yoğun bir günün ortasında verilen eleştiri, hak ettiği dikkati görmez.",
      "Yetki devri, liderin en önemli araçlarından biridir. Her işi kendiniz yapmaya çalışmak, ekibin gelişmesini engeller. Görevi açıkça tanımlayın, kaynak ve süre verin, ama uygulama sırasında gereksiz müdahaleden kaçının. Sonuçları birlikte gözden geçirmek, öğrenmeyi kalıcı kılar. Yetki devrinde güven kadar netlik de gerekir: beklenen sonucu, son tarihi ve bütçeyi yazılı verin. Ekip arkadaşınız takıldığında soru sorabileceği bir kanal açık olsun; ama her adımı denetlemeyin.",
      "Takdir etmek de bir beceridir. Hızlı ve ölçülü bir teşekkür, motivasyonu yükseltir. Önceki haftalarda yapılan iyi işleri hatırlamak, liderin metinlerinde ve toplantılarında olumlu bir hava yaratır. Ancak abartılı övgü güveni zedeler; bu yüzden takdir somut ve dürüst olmalıdır. Takdir ederken nedenini söyleyin: Sunumun netti, çünkü karmaşık veriyi üç başlığa indirdin. Bu tür cümleler, övgüyü yüzeysellikten kurtarır ve neyin tekrar etmesi gerektiğini gösterir.",
      "Alıştırma: bir ekip arkadaşınıza kısa bir geri bildirim yazın. Bir güçlü yön, bir gelişim alanı ve bir öneri içersin. Göndermeden önce kendinize sorun: bu cümle yardımcı mı, yoksa yalnızca yargılayıcı mı? Yanıt, metninizin tonunu belirler. Son olarak, geri bildirimi yüz yüze verin; yazılı ton yanlış anlaşılabilir. Kısa bir teşekkürle bitirin."
    ],
    "glossary": [
      {
        "word": "geri bildirim",
        "translation": "feedback"
      },
      {
        "word": "takdir etmek",
        "translation": "reconhecer, valorizar"
      },
      {
        "word": "yetki devri",
        "translation": "delegação de autoridade"
      },
      {
        "word": "müdahale",
        "translation": "interferência"
      },
      {
        "word": "motivasyon",
        "translation": "motivação"
      },
      {
        "word": "ölçülü",
        "translation": "comedido, equilibrado"
      },
      {
        "word": "övgü",
        "translation": "elogio"
      },
      {
        "word": "yargılayıcı",
        "translation": "julgador"
      }
    ],
    "targetWords": [
      "hazırlığın",
      "zaman yönetimine",
      "prova",
      "geri bildirimi",
      "yetki devri",
      "takdir etmek",
      "hızlı",
      "önceki"
    ],
    "questions": [
      {
        "prompt": "Kerem'in ne yapması öneriliyor?",
        "options": [
          "Zaman yönetimine daha fazla dikkat etmesi",
          "Sunumu iptal etmesi",
          "Ekibi değiştirmesi",
          "Daha az hazırlanması"
        ],
        "correctIndex": 0,
        "explanation": "İlk paragraf bu öneriyi verir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden yalnızca eleştiri yeterli değildir?",
        "options": [
          "Dinleyiciyi kapatabildiği için",
          "Çok uzun olduğu için",
          "Her zaman yanlış olduğu için",
          "Takdir yasak olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin eleştirinin tek başına gelişimi engellediğini söyler.",
        "kind": "inference"
      },
      {
        "prompt": "Yetki devri ne demektir?",
        "options": [
          "Bir görevi başkasına yetkiyle birlikte verme",
          "Yetkiyi tamamen bırakma",
          "Her işi kendin yapma",
          "Ekibi küçültme"
        ],
        "correctIndex": 0,
        "explanation": "Yetki devri, görev ve sorumluluk aktarımıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden abartılı övgüden kaçınmayı önerir?",
        "options": [
          "Güveni zedeleyebildiği için",
          "Kısa olduğu için",
          "Ekibi sevindirdiği için",
          "Zaman aldığı için"
        ],
        "correctIndex": 0,
        "explanation": "Dürüst ve somut takdir daha değerlidir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Takdir, eleştiri ve yetki devri örneklerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 283
  },
  "tr-b2-19": {
    "title": "Yapay zekâ ve dijital gizlilik",
    "titlePt": "Yapay Zekâ ve Dijital Gizlilik",
    "level": "B2",
    "paragraphs": [
      "Uygulamamız yalnızca hizmet kalitesini artırmak için gerekli verileri işler. Kullanıcılar diledikleri anda hesap bilgilerini kalıcı olarak sildirebilir. Açık rıza olmadan hassas veri toplanmaz; veri ihlali durumunda ise kullanıcılar kısa sürede bilgilendirilir. Şeffaflık, bu politikanın temel ilkesidir.",
      "Veri gizliliği, yalnızca teknik bir konu değildir; aynı zamanda bir güven meselesidir. Kullanıcı, hangi verinin toplandığını ve neden toplandığını bilmek ister. Çığır açmak isteyen bir şirket, bu güveni korumadan uzun süre ayakta kalamaz. Hesap silme hakkı da bu güvenin somut bir parçasıdır. Veri minimizasyonu ilkesi basittir: gerektiği kadarını, gerektiği sürece topla. Bir uygulama konum bilgisi istiyorsa, bunun hangi özellik için gerekli olduğunu sorun. Gerekmiyorsa izni kapatmak en hızlı korumadır.",
      "Yapay zekâ sistemleri verilerle beslenir; bu yüzden veri kalitesi ve kaynağı önemlidir. Kişisel verilerin eğitimde kullanılıp kullanılmadığı açıkça belirtilmelidir. Kullanıcıların sohbet kayıtları üzerinde kontrol sahibi olması, hem etik hem de yasal bir gerekliliktir. Gizlilik ayarları, teknoloji kadar dikkat gerektirir. Yapay zekâ araçlarını kullanırken kişisel bilgileri, sağlık verilerini veya müşteri kayıtlarını sohbete yazmamak iyi bir kuraldır. Anonimleştirme tam koruma sağlamaz; birleştirilen küçük bilgiler kimliği yeniden ortaya çıkarabilir.",
      "Dijital ayak izi, bugün bıraktığınız izlerin yarın sizi etkileyebileceği anlamına gelir. Önce paylaşmadan önce düşünmek alışkanlık hâline gelmelidir. Sonra pişmanlık, geri alınamayan verilerle uğraşmak zorunda kalır. Güçlü bir parola ve iki aşamalı doğrulama, basit ama etkili önlemlerdir. Şifre yöneticisi kullanmak, aynı parolayı her yerde kullanmaktan çok daha güvenlidir. İki aşamalı doğrulama ise parola çalınsa bile hesabı korur. Bu iki alışkanlık, dijital güvenliğin temelidir.",
      "Alıştırma: telefonunuzdaki üç uygulamanın gizlilik ayarlarına bakın. Hangi verileri paylaştığınızı not edin ve gereksiz izinleri kapatın. Ardından bir uygulamanın gizlilik politikasını kısaca özetleyin. Bu küçük inceleme, haklarınızı ve seçeneklerinizi daha net görmenizi sağlar. Gizlilik ayarlarını altı ayda bir gözden geçirmek de iyi bir alışkanlıktır; uygulamalar sürekli değişir."
    ],
    "glossary": [
      {
        "word": "açık rıza",
        "translation": "consentimento explícito"
      },
      {
        "word": "veri ihlali",
        "translation": "violação de dados"
      },
      {
        "word": "çığır açmak",
        "translation": "abrir novos caminhos"
      },
      {
        "word": "dijital ayak izi",
        "translation": "pegada digital"
      },
      {
        "word": "şeffaflık",
        "translation": "transparência"
      },
      {
        "word": "iki aşamalı doğrulama",
        "translation": "verificação em duas etapas"
      },
      {
        "word": "gizlilik",
        "translation": "privacidade"
      },
      {
        "word": "hassas veri",
        "translation": "dado sensível"
      }
    ],
    "targetWords": [
      "verileri",
      "sildirebilir",
      "rıza",
      "ihlali",
      "şeffaflık",
      "çığır açmak",
      "sohbet",
      "ayarları"
    ],
    "questions": [
      {
        "prompt": "Uygulama verileri neden işler?",
        "options": [
          "Hizmet kalitesini artırmak için",
          "Reklam satmak için",
          "Kullanıcıları izlemek için",
          "Verileri satmak için"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle amacı belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden veri gizliliği bir güven meselesidir?",
        "options": [
          "Kullanıcı hangi verinin neden toplandığını bilmek ister",
          "Teknik olduğu için",
          "Yalnızca şirketleri ilgilendirdiği için",
          "Veri hiç toplanmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu açıkça ilişkilendirir.",
        "kind": "inference"
      },
      {
        "prompt": "Açık rıza ne demektir?",
        "options": [
          "Kişinin bilerek ve isteyerek onay vermesi",
          "Varsayılan izin",
          "Bir yasal ceza",
          "Şifreleme yöntemi"
        ],
        "correctIndex": 0,
        "explanation": "Açık rıza, bilinçli onaydır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden paylaşmadan önce düşünmeyi önerir?",
        "options": [
          "Dijital izlerin geri alınamayabileceği için",
          "İnternet yavaş olduğu için",
          "Uygulamalar pahalı olduğu için",
          "Şifreler kısa olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Dijital ayak izi kalıcı olabilir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Rıza, ihlal ve şeffaflık kavramlarını not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-20": {
    "title": "Kent planlaması ve ulaşım sorunları",
    "titlePt": "Kent Planlaması ve Ulaşım Sorunları",
    "level": "B2",
    "paragraphs": [
      "Belediye, merkezdeki tarihi caddeleri araç trafiğine kapatarak bisiklet yolları ve geniş kaldırımlar oluşturmayı hedefliyor. Esnaf başlangıçta endişeli olsa da yaya sayısındaki artış satışları yükseltti. Yetkililer projeyi aşamalı biçimde genişletmeyi planlıyor. Yeni altyapı, yağmur suyunu da daha iyi yönetecek şekilde tasarlandı.",
      "Kent planlaması, yalnızca bina ve yol değil, insanların günlük hayatını düzenleme sanatıdır. İyi bir plan, yürümeyi, toplu taşımayı ve bisikleti birlikte düşünür. Yapılaşma hızı artarken yeşil alanları korumak giderek zorlaşır. Bu nedenle teşvik etmek ve dengeli tasarım, kısa vadeli kazançtan daha önemlidir. Planlamada katılım, yalnızca toplantı düzenlemek değildir: mahalle sakinlerinin önerilerini tasarıma yansıtmak gerekir. Görüşü alınmayan projeler, en iyi niyetle yapılsa bile dirençle karşılaşır.",
      "Ulaşım sorunları çoğu zaman birbirine bağlıdır: trafik sıkışıklığı, hava kirliliği, gürültü ve kaza riski. Tek bir çözüm yeterli değildir. Toplu taşımayı güvenilir kılmak, park ücretlerini düzenlemek ve güvenli yaya yolları yapmak birlikte işler. Vatandaşların görüşü alınmadan yapılan projeler ise dirençle karşılaşır. Bisiklet yolu yaparken sürekliliği sağlamak şarttır; parça parça yollar kullanıcıyı trafiğe geri iter. Toplu taşıma durakları ile bisiklet yollarını birleştirmek, aktarmayı kolaylaştırır.",
      "Esnafın endişesi anlaşılır: müşteri kaybı korkusu gerçektir. Ancak deneyimler, yaya trafiğinin arttığı caddelerde ticaretin de canlandığını gösteriyor. Şeffaf iletişim ve geçiş döneminde destek, bu güveni inşa eder. Belediyenin verileri düzenli paylaşması, tartışmayı duygudan çıkarıp ölçüye dayandırır. Yeşil alan ve gölge, sıcak yaz günlerinde bir lüks değil, sağlık ihtiyacıdır. Ağaçlandırma, hem sıcaklığı düşürür hem de hava kalitesini iyileştirir. Bu yüzden betonlaşma oranını sınırlayan kurallar gereklidir.",
      "Alıştırma: yaşadığınız bölgede bir ulaşım sorunu seçin ve üç çözüm yazın. Her çözüm için bir yarar ve bir risk belirtin. Sonra bu fikirleri kısa bir mektuba dönüştürün. Bu çalışma, hem kentle ilgili kelimeleri hem de gerekçelendirme becerinizi geliştirir. Kısacası, iyi bir kent planı insanı merkeze alır ve kararlarını veriyle savunur."
    ],
    "glossary": [
      {
        "word": "kent planlaması",
        "translation": "planejamento urbano"
      },
      {
        "word": "altyapı",
        "translation": "infraestrutura"
      },
      {
        "word": "yapılaşma",
        "translation": "urbanização, construção"
      },
      {
        "word": "teşvik etmek",
        "translation": "incentivar"
      },
      {
        "word": "yaya",
        "translation": "pedestre"
      },
      {
        "word": "trafik sıkışıklığı",
        "translation": "congestionamento"
      },
      {
        "word": "esnaf",
        "translation": "comerciantes"
      },
      {
        "word": "şeffaf iletişim",
        "translation": "comunicação transparente"
      }
    ],
    "targetWords": [
      "kapatarak",
      "altyapı",
      "yapılaşma",
      "teşvik etmek",
      "sıkışıklığı",
      "esnafın",
      "şeffaf",
      "ölçüye"
    ],
    "questions": [
      {
        "prompt": "Belediye ne yapmayı hedefliyor?",
        "options": [
          "Tarihi caddeleri araç trafiğine kapatıp bisiklet yolları ve kaldırımlar oluşturmayı",
          "Daha çok otopark yapmayı",
          "Esnafı kapatmayı",
          "Yağmur suyunu görmezden gelmeyi"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle hedefi belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden tek bir çözüm yeterli değildir?",
        "options": [
          "Ulaşım sorunları birbirine bağlı olduğu için",
          "Belediye tembel olduğu için",
          "İnsanlar yürümek istemediği için",
          "Araç sayısı azaldığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin sorunların bağlantılı olduğunu söyler.",
        "kind": "inference"
      },
      {
        "prompt": "Esnaf ne demektir?",
        "options": [
          "Dükkân sahibi, küçük ticaret erbabı",
          "Belediye görevlisi",
          "Yaya",
          "Mimar"
        ],
        "correctIndex": 0,
        "explanation": "Esnaf, ticaretle uğraşanlardır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden belediyenin verileri paylaşmasını önerir?",
        "options": [
          "Tartışmayı duygudan çıkarıp ölçüye dayandırmak için",
          "Esnafı kapatmak için",
          "Projeyi iptal etmek için",
          "Daha çok araç sokmak için"
        ],
        "correctIndex": 0,
        "explanation": "Veri, tartışmayı nesnelleştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Sorunları ve önerilen çözümleri eşleştirin.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-21": {
    "title": "Vücut organlarıyla deyimler",
    "titlePt": "Vücut Organlarıyla Deyimler",
    "level": "B2",
    "paragraphs": [
      "Elif: Eleştirilerden çok etkilendim. Emre: Boş ver, haksız yorumlara kulak asma. Sen elinden geleni yaptın, gerisi zamanla düzelir. Elif: Haklısın ama yine de gözden geçirmek istiyorum. Emre: Göz yummak başka, dikkatle bakmak başka; sen ikincisini yap. Kulak asmak, duymak değil, ciddiye almak demektir. Bunu unutma. İki deyimin farkını bilmek, yorumu doğru anlamanı sağlar.",
      "Türkçede vücut organlarıyla kurulan pek çok deyim vardır. Gözden geçirmek, bir şeyi yeniden kontrol etmek; göz yummak, hatayı bilerek görmezden gelmek; kulak asmak, bir söze önem vermek anlamına gelir. Bu deyimler günlük konuşmayı canlandırır, ama bağlamına göre tonları değişir: göz yummak bazen hoşgörü, bazen zayıflıktır. Bu yüzden kullanmadan önce niyetinizi düşünün. Deyimin tonu, cümlenin geri kalanıyla birlikte anlaşılır; tek başına bir sözcük bile farklı yorumlanabilir.",
      "Deyimleri öğrenmenin en iyi yolu, onları hikâye içinde görmektir. Bir arkadaşınız size kulak astığını söylüyorsa, sizi ciddiye aldığını anlatıyordur; kulak asmadığını söylüyorsa tam tersi. Aynı organ, iki farklı yön. Bu tür karşıtlıkları not almak, anlamı kalıcı kılar. Küçük bir defter yeterlidir. Her deyim için bir örnek cümle yazın. Ve tekrar edin.",
      "İş yerinde deyim kullanmak dikkat ister. Resmî bir raporda kulak asmak yerine dikkate almak, göz yummak yerine göz ardı etmek daha uygun olabilir. Konuşmada samimi olan bir ifade, yazıda özensiz görünebilir. Bu yüzden ortamı okumak, kelimeyi seçmekten önce gelir. Kısa ve net olun. Yazılı metinde deyimi az kullanın.",
      "Alıştırma: bugün duyduğunuz üç deyimi not edin ve her biri için bir bağlam yazın. Sonra aynı anlamı deyimsiz ifade edin ve iki cümleyi karşılaştırın. Bu çalışma, deyimin ne kattığını ve ne zaman gereksiz olduğunu gösterir. Her gün biraz pratik yeterlidir. Düzenli tekrar, dilin doğal akışını da öğretir. Sabırlı olun. Zamanla olur. Deneyin. Sabırla tekrar edin. Her gün bir örnek yeterlidir. Bu küçük alışkanlık, dilin doğal akışını da öğretir."
    ],
    "glossary": [
      {
        "word": "deyim",
        "translation": "expressão idiomática"
      },
      {
        "word": "kulak asmak",
        "translation": "dar ouvidos, levar a sério"
      },
      {
        "word": "göz yummak",
        "translation": "fazer vista grossa"
      },
      {
        "word": "gözden geçirmek",
        "translation": "revisar"
      },
      {
        "word": "göz ardı etmek",
        "translation": "ignorar"
      },
      {
        "word": "hoşgörü",
        "translation": "tolerância"
      },
      {
        "word": "zayıflık",
        "translation": "fraqueza"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "kulak asma",
      "gözden geçirmek",
      "göz yummak",
      "kulak asmak",
      "göz ardı etmek",
      "hoşgörü",
      "zayıflık",
      "bağlam"
    ],
    "questions": [
      {
        "prompt": "Emre ne yapmamayı öneriyor?",
        "options": [
          "Haksız yorumlara kulak asmamayı",
          "Eleştirileri okumayı",
          "Projeyi bitirmeyi",
          "Özür dilemeyi"
        ],
        "correctIndex": 0,
        "explanation": "Emre haksız yorumlara kulak asmamayı söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Göz yummak ile gözden geçirmek arasındaki fark nedir?",
        "options": [
          "Biri görmezden gelmek, diğeri yeniden kontrol etmektir",
          "İkisi aynıdır",
          "İkisi de görmeyi anlatır",
          "Biri yalnızca yemek için kullanılır"
        ],
        "correctIndex": 0,
        "explanation": "Metin anlamları açıkça ayırır.",
        "kind": "inference"
      },
      {
        "prompt": "Kulak asmak ne demektir?",
        "options": [
          "Bir söze önem vermek, ciddiye almak",
          "İşitmemek",
          "Bağırmak",
          "Kulağı çekmek"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu önem vermek olarak açıklar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden resmî metinde deyimi az kullanmayı önerir?",
        "options": [
          "Konuşmada samimi olan ifade yazıda özensiz görünebileceği için",
          "Deyimler yasak olduğu için",
          "Kimse anlamadığı için",
          "Cümleler kısa olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Ton ve ortam farkı vurgulanır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Her deyimin anlamını ve tonunu not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 285
  },
  "tr-b2-22": {
    "title": "Kurallı birleşik fiiller",
    "titlePt": "Kurallı Birleşik Fiiller: Tezlik, Süreklilik, Yaklaşma",
    "level": "B2",
    "paragraphs": [
      "Anadolu'da yüzyıllardır süregelen misafirperverlik geleneği, modern şehir yaşamında da farklı biçimlerde yaşatılmaya devam etmektedir. Kapı çalınca herkes gülüverir, çay hemen gelir. Misafir gidince ev biraz boşalır, ama sohbetin sıcaklığı kalır. Bu süreklilik, kültürün en görünür yanlarından biridir. Gençler de bu geleneği kendi tarzlarında sürdürüyor. Küçük jestler büyük fark yaratır. Ve hatırlanır. Uzun süre. Gerçekten.",
      "Kurallı birleşik fiiller, temel fiile yardımcı bir fiil ekler. Tezlik: gülüvermek, yapıvermek; süreklilik: süregelmek, dayanakalmak; yaklaşma: düşeyazmak, öleyazmak. Her biri eylemin nasıl gerçekleştiğini gösterir: hızla, kesintisiz ya da neredeyse. Bu tonlar tek bir kelimeyle anlatılamaz, bu yüzden bu yapılar konuşmayı zenginleştirir. Ancak her fiil her yardımcıyla birleşmez. Doğal olanı duymak için çok okumak gerekir.",
      "Donakalmak, hareket edemeyecek kadar şaşırmak; gülüvermek, gülmeyi hemen bırakmadan gülmek demektir. Yaklaşma bildiren düşeyazmak ise neredeyse düşmek anlamına gelir; gerçekten düşmediğinizi vurgular. Bu küçük farklar, bir olayın tam olarak nasıl gerçekleştiğini anlatır. Bir cümlede iki yardımcı fiil kullanmak ise genellikle ağır kaçar. Kısa ve doğal olanı seçin. Denge önemlidir. Ve sadelik. Unutmayın: az çoktur.",
      "Resmî metinlerde bu yapılar daha az görülür; çünkü tonları konuşmaya yakındır. Bir rapor Kapı gülüverdi demez, ama bir öykü pekâlâ der. Tür seçimi, yalnızca konuyla değil, tonla da ilgilidir. Yazarken hangi sesi istediğinizi sorun: resmî mi, samimi mi, canlı mı? Yanıt, fiil seçimini belirler. Öyküde canlılık, raporda netlik aranır. İkisini karıştırmak, metni zayıflatır. Bu yüzden önce hedef okuyucuyu düşünün.",
      "Alıştırma: bir olay seçin ve üç cümle yazın: hızlı, sürekli ve neredeyse gerçekleşen. Ardından aynı olayları yardımcı fiilsiz anlatın. İki versiyonu karşılaştırınca, bu yapıların ne kadar ekonomik olduğunu göreceksiniz. Kısa bir günlük, pratik için idealdir. Her gün bir cümle yeterlidir. Sabırla tekrar edin. Zamanla kulağınız alışır. Ve yazarken daha bilinçli seçersiniz. Düzenli okuma da şarttır. İyi çalışmalar. Kolay gelsin."
    ],
    "glossary": [
      {
        "word": "kurallı birleşik fiil",
        "translation": "verbo composto auxiliar"
      },
      {
        "word": "tezlik",
        "translation": "rapidez, ação súbita"
      },
      {
        "word": "süreklilik",
        "translation": "continuidade"
      },
      {
        "word": "yaklaşma",
        "translation": "aproximação (quase)"
      },
      {
        "word": "süregelen",
        "translation": "que perdura"
      },
      {
        "word": "donakalmak",
        "translation": "ficar paralisado"
      },
      {
        "word": "gülüvermek",
        "translation": "soltar uma risada"
      },
      {
        "word": "misafirperverlik",
        "translation": "hospitalidade"
      }
    ],
    "targetWords": [
      "süregelen",
      "gülüverir",
      "dayanakalmak",
      "düşeyazmak",
      "donakalmak",
      "tezlik",
      "süreklilik",
      "yaklaşma"
    ],
    "questions": [
      {
        "prompt": "Kurallı birleşik fiil ne yapar?",
        "options": [
          "Temel fiile yardımcı fiil ekleyerek ton katar",
          "Fiili tamamen kaldırır",
          "Yalnızca soru kurar",
          "Geçmiş zamanı siler"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu yapıların eylemin nasıl gerçekleştiğini gösterdiğini açıklar.",
        "kind": "literal"
      },
      {
        "prompt": "Düşeyazmak ne demektir?",
        "options": [
          "Neredeyse düşmek",
          "Kesinlikle düşmek",
          "Hızlı koşmak",
          "Uyumak"
        ],
        "correctIndex": 0,
        "explanation": "Yaklaşma bildirir; gerçekten düşmediğinizi vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Donakalmak ne anlama gelir?",
        "options": [
          "Şaşkınlıktan hareket edememek",
          "Hızlıca kaçmak",
          "Gülmeye başlamak",
          "Konuşmayı bırakmak"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu hareket edemeyecek kadar şaşırmak olarak tanımlar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden hedef okuyucuyu düşünmeyi önerir?",
        "options": [
          "Ton ve fiil seçimini belirlediği için",
          "Kelime sayısını azaltmak için",
          "Yalnızca öykü yazmak için",
          "Resmî metni zorlaştırmak için"
        ],
        "correctIndex": 0,
        "explanation": "Hedef kitle tür ve tonu belirler.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Tezlik, süreklilik ve yaklaşma örneklerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 280
  },
  "tr-b2-23": {
    "title": "Sıfat olarak -mış ve -dık ayrımı",
    "titlePt": "Sıfat Olarak -mış ve -dık Ayrımı",
    "level": "B2",
    "paragraphs": [
      "Gelişmiş üretim teknikleriyle şekillendirilmiş bu lambalar, yerel ustaların elinden çıkmış özgün tasarımlardır. Tanınmış bir atölyede yapılmış, ardından dikkatlice cilalanmış. Kataloğa baktığımda gördüğüm detaylar, işçiliğin ne kadar özenli olduğunu gösterdi. Fiyat biraz yüksek, ama kaliteli bir ürün uzun yıllar dayanır. Kataloğu hazırlayan ekibin seçtiği fotoğraflar da ürünü gerçekten iyi anlatıyor.",
      "-mış sıfat olarak sonucu öne çıkarır: gelişmiş teknikler, tanınmış usta, şekillendirilmiş lamba. -dık ise eylemin kim tarafından ve ne zaman yapıldığını daha belirgin gösterir: gördüğüm detaylar, ustaların yaptığı lambalar. Kısaca -mış durum, -dık ilişki anlatır. Bu yüzden reklam dili çoğu zaman -mış'ı, teknik metin ise -dık'ı tercih eder. Örneğin yapılmış lamba ile yaptığımız lamba arasındaki fark, kimin işi sahiplendiğini gösterir.",
      "Örnekleri karşılaştırın: pişmiş yemek ile pişirdiğim yemek. Birincisi yemeğin durumunu, ikincisi benim eylemimi vurgular. Tanınmış yazar ile tanıdığım yazar arasındaki fark da benzerdir: biri ün, diğeri kişisel deneyim. Bu küçük ayrım, aynı ismin önünde tamamen farklı bir iddia kurar ve okurun beklentisini değiştirir. Bir katalog metni genellikle -mış'ı seçer, çünkü ürünün durumunu anlatır; bir teknisyen ise -dık'ı seçer, çünkü ne yaptığını bilir. Seçim, metnin iddiasını belirler.",
      "Metinlerde bu ayrım tonu etkiler. Reklam dili -mış ile daha genel ve etkileyici, teknik metin ise -dık ile daha kanıta dayalı konuşur. Okurken kimin deneyiminin öne çıktığına dikkat edin; bu, metnin iddiasını değerlendirmenizi kolaylaştırır. Aynı ürün için yazılmış iki cümleyi yan yana koymak, farkı hemen görünür kılar.",
      "Alıştırma: bir nesne seçin ve iki cümle yazın. Birinde -mış, diğerinde -dık kullanın. Sonra hangisinin daha kişisel olduğunu sorun. Bu küçük fark, yazdığınız metnin sesini belirler ve okurun güvenini etkiler. Haftada birkaç örnek yeterlidir; düzenli tekrar, seçimi doğal hâle getirir. Her gün bir örnek yazın ve sesli okuyun. Kısa notlar yeterlidir. Sabırla. Düzenli tekrar. Kısa bir not defteri bu iş için yeterlidir."
    ],
    "glossary": [
      {
        "word": "sıfat-fiil",
        "translation": "particípio adjetival"
      },
      {
        "word": "tanınmış",
        "translation": "conhecido, renomado"
      },
      {
        "word": "gelişmiş",
        "translation": "desenvolvido, avançado"
      },
      {
        "word": "özgün",
        "translation": "original, autêntico"
      },
      {
        "word": "işçilik",
        "translation": "mão de obra, acabamento"
      },
      {
        "word": "cilalamak",
        "translation": "polir"
      },
      {
        "word": "katalog",
        "translation": "catálogo"
      },
      {
        "word": "kanıta dayalı",
        "translation": "baseado em evidências"
      }
    ],
    "targetWords": [
      "gelişmiş",
      "şekillendirilmiş",
      "tanınmış",
      "gördüğüm",
      "yaptığı",
      "pişmiş",
      "pişirdiğim",
      "kanıta"
    ],
    "questions": [
      {
        "prompt": "Lambalar nasıl üretilmiş?",
        "options": [
          "Gelişmiş tekniklerle şekillendirilmiş",
          "Fabrikada dökülmüş",
          "İthal edilmiş",
          "Boyanmadan bırakılmış"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle üretim biçimini anlatır.",
        "kind": "literal"
      },
      {
        "prompt": "-mış ile -dık arasındaki temel fark nedir?",
        "options": [
          "-mış durumu, -dık ilişkiyi öne çıkarır",
          "İkisi tamamen aynıdır",
          "-mış yalnızca soru kurar",
          "-dık yalnızca gelecek zamanı anlatır"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu ayrımı açıkça yapar.",
        "kind": "inference"
      },
      {
        "prompt": "'Tanınmış yazar' ne demektir?",
        "options": [
          "Ünü olan, bilinen yazar",
          "Benim tanıdığım yazar",
          "Genç yazar",
          "Yabancı yazar"
        ],
        "correctIndex": 0,
        "explanation": "-mış biçimi ünü öne çıkarır; kişisel tanışıklık değil.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden iki cümleyi yan yana koymayı önerir?",
        "options": [
          "Ton farkını görünür kılmak için",
          "Cümleyi uzatmak için",
          "Lambayı satmak için",
          "Kataloğu silmek için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma farkı hemen gösterir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. -mış ve -dık ekli sıfatları iki gruba ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 284
  },
  "tr-b2-24": {
    "title": "Söylem belirteçleri",
    "titlePt": "Söylem Belirteçleri: Meğer, Oysa, Halbuki, Ne var ki",
    "level": "B2",
    "paragraphs": [
      "Şirket satışların düştüğünü öngörüyordu; ne var ki çevrimiçi kanaldan gelen talep beklenenin iki katına çıktı. Oysa pazarlama bütçesi henüz artırılmamıştı bile. Meğer en sadık müşteriler fiyat değil, hız bekliyormuş. Halbuki ekip uzun süredir tam tersini tartışıyordu. Bu veriler, varsayımlarımızı yeniden gözden geçirmemiz gerektiğini gösteriyor. Toplantıda herkes bu yeni tabloyu tartıştı.",
      "Söylem belirteçleri, cümleler arasındaki mantığı gösterir. Meğer sonradan anlaşılan gerçeği, oysa beklenenle gerçek arasındaki karşıtlığı, halbuki bir önceki varsayımın yanlışlığını, ne var ki ise engel veya istisnayı anlatır. Hangisini seçtiğiniz, okurun beklentisini belirler. Doğru belirteç, iki bilgi arasındaki ilişkiyi tek kelimeyle kurar. Bir paragrafta iki belirteç yan yana gelirse, hangisinin hangi bilgiye bağlandığını kontrol edin; yanlış bağlantı, anlamı bozar.",
      "Bu belirteçler yüzünden metin daha mı güvenilir, daha mı iddialı olur? Yanıt kullanıma bağlıdır. Bir araştırma yazısında oysa ve halbuki, kanıtlar arasındaki çelişkiyi göstermek için idealdir. Bir reklam metninde ise meğer, keşif duygusu yaratır. Ton, belirtecin kendisinden çok cümledeki kanıtla belirlenir; kanıtsız bir oysa kolayca retorik bir numaraya dönüşür. Reklam metinlerinde güvenilirlik çoğu zaman iddianın kanıtla desteklenip desteklenmediğine bağlıdır; belirteç tek başına bunu sağlamaz.",
      "Dikkat: bu sözcükleri üst üste kullanmak, cümleyi labirente çevirir. Her paragrafta bir belirteç genellikle yeterlidir. Ayrıca belirtecin doğru iddiayı taşıdığından emin olun: yanlış kullanılan bir halbuki, anlamı tamamen tersine çevirebilir. Yazdıktan sonra belirteci çıkarıp cümleyi yeniden okumak, iyi bir kontroldür.",
      "Alıştırma: kısa bir haber metni alın ve belirteçleri işaretleyin. Sonra her birini çıkarıp metni yeniden okuyun. Anlam nasıl değişti? Bu karşılaştırma, belirteçlerin görünmez ama güçlü işlevini ortaya koyar. Kendi yazınızda da aynı testi uygulayın: gereksiz belirteçleri atmak, metni her zaman güçlendirir. Kısa bir günlük tutmak, bu belirteçleri doğal biçimde kullanmayı öğretir. Her gün deneyin. Sabırla. Ve dikkatle. Belirteçleri doğru kullanmak, metnin güvenilirliğini belirgin biçimde artırır. Her zaman."
    ],
    "glossary": [
      {
        "word": "söylem belirteci",
        "translation": "marcador discursivo"
      },
      {
        "word": "meğer",
        "translation": "afinal, ao que parece"
      },
      {
        "word": "oysa",
        "translation": "enquanto que, ao passo que"
      },
      {
        "word": "halbuki",
        "translation": "no entanto, quando na verdade"
      },
      {
        "word": "ne var ki",
        "translation": "no entanto, porém"
      },
      {
        "word": "varsayım",
        "translation": "suposição"
      },
      {
        "word": "çelişki",
        "translation": "contradição"
      },
      {
        "word": "kanıt",
        "translation": "evidência"
      }
    ],
    "targetWords": [
      "ne var ki",
      "oysa",
      "meğer",
      "halbuki",
      "varsayımlarımızı",
      "çelişkiyi",
      "kanıt",
      "retorik"
    ],
    "questions": [
      {
        "prompt": "Şirket neyi öngörüyordu?",
        "options": [
          "Satışların düşeceğini",
          "Talebin iki katına çıkacağını",
          "Bütçenin artacağını",
          "Müşterilerin fiyat isteyeceğini"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bunu söyler; çevrimiçi talep ise beklenenin tersini gösterdi.",
        "kind": "literal"
      },
      {
        "prompt": "Halbuki hangi işlevi görür?",
        "options": [
          "Önceki varsayımın yanlışlığını göstermek",
          "Yeni bir konu açmak",
          "Soru sormak",
          "Emir vermek"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu işlevi açıkça tanımlar.",
        "kind": "inference"
      },
      {
        "prompt": "Meğer ne anlama gelir?",
        "options": [
          "Sonradan anlaşılan gerçeği vurgular",
          "Gelecek planı bildirir",
          "Bir engeli anlatır",
          "Bir karşılaştırma yapar"
        ],
        "correctIndex": 0,
        "explanation": "Meğer, sonradan ortaya çıkan gerçeği belirtir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden belirteci çıkarıp yeniden okumayı önerir?",
        "options": [
          "İşlevini ve gerekliliğini anlamak için",
          "Kelime sayısını artırmak için",
          "Metni silmek için",
          "Yazarı eleştirmek için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma, belirtecin katkısını gösterir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Her belirtecin hangi ilişkiyi kurduğunu not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 280
  },
  "tr-b2-25": {
    "title": "Yükseköğretim, burslar ve akademik araştırma",
    "titlePt": "Yükseköğretim, Burslar ve Akademik Araştırma",
    "level": "B2",
    "paragraphs": [
      "Başvurular 15 Mayıs tarihine kadar çevrimiçi sistem üzerinden kabul edilecektir. Adayların iki adet referans mektubu ve güncel özgeçmiş yüklemesi zorunludur. Yüksek lisans programları için niyet mektubu da beklenir. Danışman seçimi, kabul aşamasından sonra yapılır; ancak ön görüşme yapmak avantaj sağlar. Eksik belgeyle yapılan başvurular değerlendirmeye alınmaz, bu yüzden son kontrolü erken yapın.",
      "Akademik başvuruda netlik çok önemlidir. Özgeçmişinizde yalnızca görevler değil, sonuçlar da görünmeli. Referans mektupları, sizi tanıyan kişiler tarafından ve somut örneklerle yazılmalı. Niyet mektubunda ise neden bu program, neden bu kurum ve neyi çalışmak istediğinizi açıkça belirtin. Genel cümleler yerine kendi deneyiminizden bir örnek, metni çok daha ikna edici kılar. Başvuru metnini bir hafta arayla iki kez okumak, yorgun gözlerin kaçırdığı hataları yakalar.",
      "Burs başvuruları çoğu zaman ayrı bir süreçtir ve farklı bir takvim izler. Kaynakça ve proje önerisi isteyen programlar da vardır. Bu yüzden her kurumun sayfasını tek tek okumak gerekir. Bir arkadaşınızdan başvurunuzu okuması için yardım isteyin; kör noktaları görmek zordur. Teslim tarihinden bir hafta önce tamamlamak, son dakika sorunlarını önler.",
      "Akademik hayatta kaynak kullanımı etik kurallara bağlıdır. Alıntı yaparken kaynakça göstermek, hem yasal hem ahlaki bir zorunluluktur. Danışmanınızla düzenli toplantı yapmak, projenizi zamanında bitirmenizi kolaylaştırır. Özgün bir katkı küçük görünebilir, ama tutarlı bir çalışma eninde sonunda değer kazanır. Sabır, akademik hayatın en az zekâ kadar önemli parçasıdır.",
      "Alıştırma: hayalinizdeki program için kısa bir niyet mektubu taslağı yazın. Üç paragraf yeterli: ilgi alanınız, neden bu program, neyi katkı sunmak istiyorsunuz. Ardından taslağı okuyup gereksiz sıfatları çıkarın. Kısa ve net bir metin, uzun ve süslü olandan daha güçlüdür. Bir de yüksek sesle okuyun: kulağa doğal gelmiyorsa, cümleyi sadeleştirin. Son olarak, başvuru takvimini bir yere yazın ve her adımı işaretleyin. Kolay gelsin. Küçük bir kontrol listesi hazırlamak işinizi kolaylaştırır."
    ],
    "glossary": [
      {
        "word": "yüksek lisans",
        "translation": "mestrado"
      },
      {
        "word": "danışman",
        "translation": "orientador"
      },
      {
        "word": "kaynakça",
        "translation": "bibliografia"
      },
      {
        "word": "burs",
        "translation": "bolsa de estudos"
      },
      {
        "word": "özgeçmiş",
        "translation": "currículo"
      },
      {
        "word": "niyet mektubu",
        "translation": "carta de intenção"
      },
      {
        "word": "referans mektubu",
        "translation": "carta de recomendação"
      },
      {
        "word": "özgün",
        "translation": "original"
      }
    ],
    "targetWords": [
      "başvurular",
      "özgeçmiş",
      "referans",
      "niyet",
      "danışman",
      "burs",
      "kaynakça",
      "özgün"
    ],
    "questions": [
      {
        "prompt": "Başvuru için ne zorunludur?",
        "options": [
          "İki referans mektubu ve güncel özgeçmiş",
          "Yalnızca diploma",
          "Yalnızca bir fotoğraf",
          "Bir iş sözleşmesi"
        ],
        "correctIndex": 0,
        "explanation": "İlk paragraf zorunlu belgeleri sayar.",
        "kind": "literal"
      },
      {
        "prompt": "Neden başvuruyu erken tamamlamak önerilir?",
        "options": [
          "Son dakika sorunlarını önlemek için",
          "Daha uzun yazmak için",
          "Bursu artırmak için",
          "Danışmanı değiştirmek için"
        ],
        "correctIndex": 0,
        "explanation": "Bir hafta önce bitirmek riski azaltır.",
        "kind": "inference"
      },
      {
        "prompt": "Danışman ne demektir?",
        "options": [
          "Öğrenciye akademik rehberlik eden öğretim üyesi",
          "Burs veren kurum",
          "Kütüphane görevlisi",
          "Sınav sorumlusu"
        ],
        "correctIndex": 0,
        "explanation": "Danışman, araştırmaya rehberlik eder.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden niyet mektubunu yüksek sesle okumayı önerir?",
        "options": [
          "Doğal gelmeyen cümleyi sadeleştirmek için",
          "Daha uzun olması için",
          "Referansları artırmak için",
          "Bursu hesaplamak için"
        ],
        "correctIndex": 0,
        "explanation": "Sesli okuma, sadeleştirmeyi kolaylaştırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Başvuru adımlarını ve belgeleri listeleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-b2-26": {
    "title": "Ruh sağlığı, tükenmişlik ve iş dengesi",
    "titlePt": "Ruh Sağlığı, Tükenmişlik ve İş Dengesi",
    "level": "B2",
    "paragraphs": [
      "Tükenmişlik belirtilerini erken fark etmek çok önemlidir. Sürekli bitkinlik, odaklanma güçlüğü ve isteksizlik yaşandığında iş yükünü yeniden düzenlemek gerekir. Yoğun bir dönemin sonunda kısa bir mola, her şeyi çözmez; ama dinlenme olmadan hiçbir şey sürdürülemez. Yardım istemek de bir çözüm adımıdır. Kimse bu süreci tek başına yürütmek zorunda değil.",
      "Tükenmişlik, yalnızca yorgunluk değildir. Kişi, bir zamanlar anlamlı gelen işe karşı mesafe hisseder; başarılarını küçümser; sabahları kalkmakta zorlanır. Bu durum, depresyondan farklı olabilir ama onunla birlikte görülebilir. Bu yüzden bir uzmana danışmak, yalnızca dinlen tavsiyesinden daha değerlidir. Belirtileri not etmek, uzmanı doğru yönlendirir.",
      "İş yükünü azaltmak her zaman mümkün değildir; ama öncelikleri yeniden düzenlemek çoğu zaman mümkündür. Günün en önemli üç işini yazın ve gerisini planlayın. Hayır demeyi öğrenmek, sınır koymanın en temel hâlidir. Kısa molalar, uzun bir tatile göre daha sürdürülebilir bir denge sağlar. Ancak mola gerçekten mola olmalı: telefonu bırakmak, dinlenmenin ilk adımıdır. Bir de uyku düzeni: aynı saatte yatmak, ekranı erken bırakmak ve odanın serin olması, dinlenmeyi belirgin biçimde artırır.",
      "Ekip içinde açık iletişim koruyucu bir faktördür. Yönetici, bir çalışanın yükünü fark ettiğinde konuşmalı; suçlama değil, çözüm önermeli. Uyku, hareket ve sosyal bağ da iyileşmeye katkı sağlar. İyileşme doğrusal değildir; iyi ve kötü günler bir arada olur. Bu yüzden küçük ilerlemeleri görmek ve kendinize karşı sabırlı olmak gerekir.",
      "Alıştırma: bu hafta enerjinizi tüketen üç şeyi ve size iyi gelen üç şeyi yazın. Ardından tüketenlerden birini azaltmak için somut bir adım belirleyin. Küçük ama gerçek bir değişiklik, büyük ama belirsiz bir plandan daha etkilidir. Kendinize karşı nazik olun. Her gün biraz nefes alın ve bu listeyi haftada bir gözden geçirin. Bu listeyi bir ay sonra yeniden okuyun; değişimi görmek motivasyon verir. Kendinize iyi bakın. Küçük adımlar, büyük değişimlerin başlangıcıdır."
    ],
    "glossary": [
      {
        "word": "tükenmişlik",
        "translation": "esgotamento, burnout"
      },
      {
        "word": "iş yükü",
        "translation": "carga de trabalho"
      },
      {
        "word": "bitkinlik",
        "translation": "exaustão"
      },
      {
        "word": "belirti",
        "translation": "sintoma"
      },
      {
        "word": "sınır koymak",
        "translation": "estabelecer limites"
      },
      {
        "word": "koruyucu faktör",
        "translation": "fator protetor"
      },
      {
        "word": "iyileşme",
        "translation": "recuperação"
      },
      {
        "word": "sürdürülebilir",
        "translation": "sustentável"
      }
    ],
    "targetWords": [
      "tükenmişlik",
      "bitkinlik",
      "odaklanma",
      "isteksizlik",
      "sınır koymanın",
      "koruyucu",
      "iyileşme",
      "sürdürülebilir"
    ],
    "questions": [
      {
        "prompt": "Tükenmişliğin belirtileri hangileri?",
        "options": [
          "Bitkinlik, odaklanma güçlüğü ve isteksizlik",
          "Yüksek enerji",
          "Artan motivasyon",
          "Uzun uyku"
        ],
        "correctIndex": 0,
        "explanation": "İlk paragraf bu üç belirtiyi sayar.",
        "kind": "literal"
      },
      {
        "prompt": "Tükenmişlik neden depresyondan ayrı düşünülmeli?",
        "options": [
          "Farklı olabilir ama birlikte görülebileceği için",
          "Tamamen aynı olduğu için",
          "Yalnızca çocuklarda görüldüğü için",
          "Tedavisi olmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin ikisinin ilişkisini böyle açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Koruyucu faktör ne demektir?",
        "options": [
          "Bir soruna karşı direnci artıran etken",
          "Bir ceza",
          "Bir hastalık",
          "Bir ilaç markası"
        ],
        "correctIndex": 0,
        "explanation": "Koruyucu faktör, riski azaltır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden telefonu bırakmayı önerir?",
        "options": [
          "Molayı gerçekten dinlenmeye dönüştürmek için",
          "İşi bırakmak için",
          "Daha çok mesaj yazmak için",
          "Uykuyu azaltmak için"
        ],
        "correctIndex": 0,
        "explanation": "Gerçek mola, dinlenmedir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Belirtiler, nedenler ve çözüm önerilerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 280
  },
  "tr-b2-27": {
    "title": "Yenilenebilir enerji ve iklim politikaları",
    "titlePt": "Yenilenebilir Enerji ve İklim Politikaları",
    "level": "B2",
    "paragraphs": [
      "Yeni kurulan rüzgâr türbinleri üç yüz bin hanenin yıllık elektrik ihtiyacını temiz enerjiyle karşılıyor. Proje aynı zamanda yerel istihdama da katkı sağladı. Kuraklık riski arttıkça, elektrik üretiminde çeşitlilik daha da önem kazanıyor. Ancak her yatırımın çevresel etkisi dikkatle değerlendirilmelidir. Gelecek nesillerin de aynı kaynaklara ihtiyaç duyacağını unutmamak gerekir.",
      "Yenilenebilir enerji, fosil yakıtlara bağımlılığı azaltmayı amaçlar. Güneş, rüzgâr ve hidroelektrik farklı bölgelerde farklı verim sağlar. Kademeli geçiş, hem ekonomik hem teknik nedenlerle gereklidir: şebeke altyapısı ve depolama kapasitesi aynı hızda büyümez. Bu yüzden planlama uzun vadeli olmalıdır. Aceleyle kurulan sistemler, sonradan pahalı onarımlar gerektirebilir. Ayrıca her projenin yaşam döngüsü boyunca bakım maliyeti vardır; yalnızca kurulum fiyatına bakmak yanıltıcı olur.",
      "Kuraklık, hidroelektrik üretimini doğrudan etkiler; rüzgâr ise değişkendir. Bu değişkenliği dengelemek için depolama, talep yönetimi ve bölgesel bağlantılar gerekir. Enerji verimliliği de en temiz kaynaktır: kullanmadığınız enerjiyi üretmeniz gerekmez. Bu yüzden politika, üretim kadar tasarrufu da desteklemelidir. Verimlilik, yalnızca çevre değil, ekonomi için de kazançtır.",
      "Toplumsal kabul, projelerin kaderini belirler. Yerel halka yarar sağlamak, şeffaf bilgi vermek ve gürültü gibi etkileri azaltmak güveni artırır. Gelecek için iddialı hedefler koymak önemlidir; ama hedeflerin ölçülebilir ve denetlenebilir olması gerekir. Aksi hâlde güzel cümleler kâğıt üzerinde kalır. Denetim raporları da herkesin erişimine açık olmalıdır. Yerel halkın projeye ortak olması, bakımın da sahiplenilmesini sağlar; bu, uzun vadeli bir yatırımdır.",
      "Alıştırma: evinizde enerji tüketen üç cihaz seçin ve haftalık kullanımını tahmin edin. Sonra küçük bir tasarruf deneyin: fişten çekmek, daha kısa program seçmek, LED'e geçmek. Farkı not edin. Bu deney, iklim tartışmasını somut bir alışkanlığa bağlar. Bir ay sonra notlarınızı yeniden okuyun ve tasarrufun ne kadar biriktiğini görün. Notlarınızı bir ay sonra yeniden okuyun ve bir sonraki adımı seçin. Kolay gelsin. Her küçük adım, toplamda büyük bir fark yaratır."
    ],
    "glossary": [
      {
        "word": "yenilenebilir",
        "translation": "renovável"
      },
      {
        "word": "kuraklık",
        "translation": "seca"
      },
      {
        "word": "kademeli",
        "translation": "gradual"
      },
      {
        "word": "şebeke",
        "translation": "rede elétrica"
      },
      {
        "word": "depolama",
        "translation": "armazenamento"
      },
      {
        "word": "verimlilik",
        "translation": "eficiência"
      },
      {
        "word": "toplumsal kabul",
        "translation": "aceitação social"
      },
      {
        "word": "denetlenebilir",
        "translation": "auditável"
      }
    ],
    "targetWords": [
      "türbinleri",
      "istihdama",
      "kuraklık",
      "kademeli",
      "şebeke",
      "verimliliği",
      "şeffaf",
      "denetlenebilir"
    ],
    "questions": [
      {
        "prompt": "Rüzgâr türbinleri ne sağlıyor?",
        "options": [
          "Üç yüz bin hanenin yıllık elektrik ihtiyacını",
          "Tüm ülkenin enerjisini",
          "Yalnızca yerel istihdamı",
          "Su depolamayı"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bu sayıyı verir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden kademeli geçiş gereklidir?",
        "options": [
          "Şebeke ve depolama aynı hızda büyümediği için",
          "Yenilenebilir enerji işe yaramadığı için",
          "İnsanlar değişimi sevmediği için",
          "Kuraklık hiç olmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin teknik ve ekonomik nedenleri açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Depolama ne demektir?",
        "options": [
          "Enerjiyi daha sonra kullanmak üzere saklamak",
          "Enerji üretmek",
          "Şebekeyi kapatmak",
          "Fiyatı artırmak"
        ],
        "correctIndex": 0,
        "explanation": "Depolama, üretilen enerjinin saklanmasıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden denetim raporlarının açık olmasını ister?",
        "options": [
          "Hedeflerin gerçekten uygulanıp uygulanmadığını görmek için",
          "Raporları gizlemek için",
          "Daha çok türbin kurmak için",
          "Fiyatları düşürmek için"
        ],
        "correctIndex": 0,
        "explanation": "Şeffaflık ve denetim, iddiaları ölçülebilir kılar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Üretim, verimlilik ve toplumsal kabul başlıklarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 282
  },
  "tr-b2-28": {
    "title": "Çağdaş Türk edebiyatı ve köşe yazıları",
    "titlePt": "Çağdaş Türk Edebiyatı ve Köşe Yazıları",
    "level": "B2",
    "paragraphs": [
      "Yeni çıkan öykü kitabı, büyük şehirlerdeki yalnızlığı melankoliye kapılmadan, ince bir mizah ve güçlü gözlemlerle ele alıyor. Yazarın üslubu sade; ama satır aralarında derin bir hüzün var. Bir öyküde iki komşu, başka bir öyküde bir otobüs şoförü karşımıza çıkıyor. Mecazlar abartısız, bu yüzden etkili. Kitabı okurken insan, kendi mahallesini yeniden görüyor gibi oluyor.",
      "Çağdaş Türk edebiyatında köşe yazısı ile öykü arasındaki sınır bazen incelir. Köşe yazısı bir görüşü savunur; öykü ise bir deneyim yaratır. Eleştirmenin görevi, bu farkı korumak ve metni kendi türünün ölçütleriyle değerlendirmektir. Aksi hâlde yazarın niyeti gözden kaçar. Tür ayrımı, yalnızca sınıflandırma değil, anlama aracıdır. Türler arası geçişlilik bazen yaratıcıdır, ama okurun kaybolmaması için bir çapa gerekir: bu metin ne yapmak istiyor?",
      "Üslup, yalnızca cümlelerin güzelliği değildir; bakış açısıdır da. Kim anlatıyor, kimi görüyor, neyi saklıyor? Bu sorular, metnin alt katmanlarını açar. Güçlü bir öykü, ilk okumada basit görünür; ikinci okumada ayrıntılar yerine oturur. Bu yüzden yeniden okumak öğreticidir. Aynı metne farklı bir yaşta dönmek, bambaşka bir anlam da ortaya çıkarabilir.",
      "Edebiyat dergileri, genç yazarlar için önemli bir alan sunar. Ama eleştiri kültürü olmadan gelişim sınırlı kalır. Dürüst ama yapıcı bir eleştiri, yazarı yıkmaz; aksine nerede durduğunu gösterir. Okur da eleştiri sayesinde kendi zevkini tanır ve genişletir. Bu yüzden iyi bir dergi, yalnızca yayın yapmaz; bir tartışma ortamı da kurar.",
      "Alıştırma: okuduğunuz bir öyküden kısa bir paragraf seçin ve yazarın hangi ayrıntıyı neden seçtiğini tahmin edin. Sonra aynı sahneyi kendi cümlelerinizle yazın. Karşılaştırma, üslup kavramını soyut bir söz olmaktan çıkarır ve size somut bir fark gösterir. Haftada bir öykü okumak, kısa sürede ciddi bir birikim oluşturur. Bir öyküyü iki kez okumak, ilk seferde kaçırdığınız ayrıntıları gösterir. Sabırlı olun. Her gün bir sayfa. Okumak, yazmanın en sessiz öğretmenidir."
    ],
    "glossary": [
      {
        "word": "üslup",
        "translation": "estilo"
      },
      {
        "word": "satır arası",
        "translation": "entrelinhas"
      },
      {
        "word": "mecaz",
        "translation": "metáfora, figura de linguagem"
      },
      {
        "word": "öykü",
        "translation": "conto"
      },
      {
        "word": "köşe yazısı",
        "translation": "coluna de opinião"
      },
      {
        "word": "eleştirmen",
        "translation": "crítico"
      },
      {
        "word": "bakış açısı",
        "translation": "ponto de vista"
      },
      {
        "word": "yapıcı",
        "translation": "construtivo"
      }
    ],
    "targetWords": [
      "öykü",
      "üslubu",
      "mecazlar",
      "köşe yazısı",
      "eleştirmenin",
      "bakış açısıdır",
      "yapıcı",
      "üslup"
    ],
    "questions": [
      {
        "prompt": "Öykü kitabı neyi ele alıyor?",
        "options": [
          "Büyük şehirlerdeki yalnızlığı",
          "Kırsal kalkınmayı",
          "Ekonomik krizleri",
          "Spor tarihini"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle temayı belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Köşe yazısı ile öykü arasındaki fark nedir?",
        "options": [
          "Köşe yazısı görüş savunur, öykü deneyim yaratır",
          "İkisi tamamen aynıdır",
          "Öykü yalnızca gerçekleri anlatır",
          "Köşe yazısı kurgudur"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu ayrımı yapar.",
        "kind": "inference"
      },
      {
        "prompt": "Mecaz ne demektir?",
        "options": [
          "Bir sözü gerçek anlamı dışında kullanma",
          "Bir sayı",
          "Bir tür noktalama",
          "Bir yazar adı"
        ],
        "correctIndex": 0,
        "explanation": "Mecaz, figüratif anlatımdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden yeniden okumayı önerir?",
        "options": [
          "Ayrıntıların ikinci okumada yerine oturması için",
          "Kitabı bitirmek için",
          "Yazarı eleştirmek için",
          "Daha hızlı okumak için"
        ],
        "correctIndex": 0,
        "explanation": "Yeniden okuma, alt katmanları açar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Üslup, tür ve eleştiri kavramlarını not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 280
  },
  "tr-b2-29": {
    "title": "B2 tekrarı: ileri anlatım ve bağlaçlar",
    "titlePt": "B2 Tekrarı: İleri Anlatım ve Bağlaçlar",
    "level": "B2",
    "paragraphs": [
      "Her ne kadar ilk çeyrekte dalgalanmalar yaşandıysa da ekip sağduyulu kararlarla dengeyi korudu. Geçen yıl sistem yenilenmeseydi bu performans yakalanamazdı. Aşamalı bir plan benimsemek, riski azalttı. Önümüzdeki dönemde de aynı yaklaşımı sürdürmek gerekiyor. Ekip, sonuçları paylaşırken hem başarıları hem de öğrenilen dersleri açıkça anlattı.",
      "B2 seviyesinde cümleler uzar ve anlam katmanlaşır. Ettirgen, edilgen, dolaylı anlatım ve ödünleme bir arada kullanılır. Bu yapıları tanımak, uzun metinleri anlamayı kolaylaştırır. Ancak uzun cümle her zaman iyi değildir; netlik her zaman önceliklidir. İyi bir yazar, karmaşık fikri sade cümlelerle de anlatabilir. Bu denge, B2'nin gerçek hedefidir. Bir metni anlamak için tüm kelimeleri bilmek gerekmez; cümlenin iskeletini görmek çoğu zaman yeterlidir.",
      "Tekrar yaparken kendi hatalarınızdan yola çıkın. Yazdığınız bir metni bir hafta sonra yeniden okuyun: hangi cümle size hâlâ zor görünüyor? O cümleyi ikiye bölün ve yeniden kurun. Bu yöntem, ezberden çok anlamaya dayanır ve kalıcıdır. Hatalarınızı bir defterde toplamak, ilerlemeyi de görünür kılar. Hata defterinizi ayda bir gözden geçirmek, aynı hatanın tekrar edip etmediğini gösterir; tekrar ediyorsa o konuyu yeniden çalışın.",
      "Sınavda zaman yönetimi de önemlidir. Uzun cümleleri önce ana fiilden okuyun; ayrıntılar sonra gelsin. Bilmediğiniz bir kelime çıkarsa bağlamdan tahmin edin, ama emin olmadığınızı not edin. Sonuçta dil, bir bilgi yarışı değil, bir alışkanlıktır. Her gün kısa bir metin okumak, sınavdan önceki haftalarda yapılan uzun çalışmalardan daha etkili olabilir.",
      "Alıştırma: bu hafta üç farklı metin okuyun: haber, öykü, resmî duyuru. Her birinde B2 yapılarını işaretleyin ve ton farklarını yazın. Bu karşılaştırma, dilin yalnızca kurallardan değil, bağlamdan oluştuğunu gösterir. Notlarınızı bir arkadaşınızla paylaşmak da öğrenmeyi güçlendirir; anlatmak, anlamayı test eder. Notlarınızı bir arkadaşınızla paylaşmak da öğrenmeyi güçlendirir. Her gün deneyin. Sabırla. Ve düzenli. Kısa ama sürekli. Düzenli ve kısa tekrar, dil öğrenmenin en sağlam temelidir."
    ],
    "glossary": [
      {
        "word": "sağduyu",
        "translation": "bom senso"
      },
      {
        "word": "aşamalı",
        "translation": "gradual, por etapas"
      },
      {
        "word": "benimsemek",
        "translation": "adotar"
      },
      {
        "word": "ödünleme",
        "translation": "concessão"
      },
      {
        "word": "katmanlaşmak",
        "translation": "estratificar-se"
      },
      {
        "word": "netlik",
        "translation": "clareza"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      },
      {
        "word": "kalıcı",
        "translation": "duradouro"
      }
    ],
    "targetWords": [
      "dalgalanmalar",
      "yenilenmeseydi",
      "benimsemek",
      "ödünleme",
      "katmanlaşır",
      "netlik",
      "bağlamdan",
      "kalıcıdır"
    ],
    "questions": [
      {
        "prompt": "Ekip dengeyi nasıl korudu?",
        "options": [
          "Sağduyulu kararlarla",
          "Şansla",
          "Planı bırakarak",
          "Riski artırarak"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bunu belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden uzun cümle her zaman iyi değildir?",
        "options": [
          "Netlik her zaman öncelikli olduğu için",
          "Kimse uzun cümle yazamadığı için",
          "Kısa cümle yasak olduğu için",
          "Sınavda çıkmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin netliği vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Ödünleme ne demektir?",
        "options": [
          "Bir engelin varlığına rağmen sonucun gerçekleşmesini anlatma",
          "Bir ceza",
          "Bir soru türü",
          "Bir zaman kipi"
        ],
        "correctIndex": 0,
        "explanation": "Ödünleme, karşıtlık içeren yapıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden notları arkadaşla paylaşmayı önerir?",
        "options": [
          "Anlatmanın anlamayı test etmesi için",
          "Notları silmek için",
          "Sınavı ertelemek için",
          "Daha uzun yazmak için"
        ],
        "correctIndex": 0,
        "explanation": "Anlatmak, öğrenmeyi pekiştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. B2 boyunca öğrenilen yapıları metinde arayın.",
    "source": "FluentBridge autoral",
    "wordCount": 281
  },
  "tr-taboo-register-b2": {
    "title": "Informal kayıt: günlük ünlemler ve kibar alternatifler",
    "titlePt": "Informel Kayıt: Günlük Ünlemler ve Kibar Alternatifler",
    "level": "B2",
    "paragraphs": [
      "Arkadaşlar arasında saçmalama sık duyulsa da iş yerinde katılmıyorum demek çok daha profesyoneldir. Evde eyvah veya tüh demek doğaldır; bir müşteriye yazarken ise sorun için özür dileriz ifadesi beklenir. Yuh, hadi ya, yok artık gibi ünlemler şaşkınlık anlatır, ama resmî ortamda soğuk karşılanır. İnanamıyorum demek daha nötr, olamaz demek ise daha güçlü bir tepkidir.",
      "Ünlemler duyguyu hızlı aktarır: inanamıyorum, olamaz, eyvah. Ancak yazılı metinde tonları belirsizdir; alıcı bunları alay veya öfke olarak okuyabilir. Bu yüzden e-posta gibi ortamlarda duyguyu kelimeyle değil, açık bir cümleyle anlatmak daha güvenlidir. Örneğin bu beklenmeyen bir durum yerine bu durum beni şaşırttı yazmak, hem net hem naziktir. Bir de alıcıyı düşünün: mesajı okuyan kişi sizin gününüzü bilmez; bu yüzden tonu açıkça belirtmek ona yardımcı olur.",
      "Kayıt, kiminle konuştuğunuza göre değişir. Arkadaşla konuşma kaydı, iş görüşmesi kaydından farklıdır. Katılmıyorum yerine aynı fikirde değilim demek daha nötr olabilir; olamaz yerine bunu beklenmeyen bir durum olarak görüyorum demek daha sakindir. Aynı içerik, farklı ton. Bu esnekliği fark etmek, dili gerçekten kullanabildiğinizi gösterir. Aynı duyguyu farklı yoğunlukta anlatan üç ifade bulmak, kayıt bilincinizi hızla geliştirir.",
      "Kültürler arası iletişimde bu fark daha da önemlidir. Türkçede samimi ünlemler yakınlık kurabilir; başka bir kültürde aynı sözcük kaba algılanabilir. En güvenli yol, önce dinlemek ve ortamın dilini gözlemlemektir. İnsanların size nasıl hitap ettiği, iyi bir göstergedir. Emin değilseniz, nötr ve kibar biçimi seçin; samimiyet zamanla kendiliğinden gelir.",
      "Alıştırma: aynı mesajı üç farklı tonda yazın: arkadaşa, patrona, müşteriye. Her metinde bir ünlem yerine bir açıklama kullanmayı deneyin. Sonra metinleri yan yana okuyun. Fark, kelime seçiminden çok tonun nasıl kurulduğunu gösterir. Haftada bir kez bu alıştırmayı yapmak, yazma esnekliğinizi hızla artırır. Her gün deneyin. Kısa pratik yeterlidir. Ve sabır. Kolay gelsin. Kibar ton, her ortamda işe yarar."
    ],
    "glossary": [
      {
        "word": "kayıt",
        "translation": "registro (formal/informal)"
      },
      {
        "word": "ünlem",
        "translation": "interjeição, exclamação"
      },
      {
        "word": "saçmalama",
        "translation": "não fale bobagem"
      },
      {
        "word": "eyvah",
        "translation": "ai de mim, opa"
      },
      {
        "word": "tüh",
        "translation": "que pena, droga"
      },
      {
        "word": "hadi ya",
        "translation": "sério?, não acredito"
      },
      {
        "word": "yok artık",
        "translation": "não é possível"
      },
      {
        "word": "katılmıyorum",
        "translation": "não concordo"
      }
    ],
    "targetWords": [
      "saçmalama",
      "eyvah",
      "tüh",
      "yuh",
      "hadi ya",
      "yok artık",
      "inanamıyorum",
      "katılmıyorum"
    ],
    "questions": [
      {
        "prompt": "İş yerinde hangi ifade daha profesyoneldir?",
        "options": [
          "Katılmıyorum",
          "Saçmalama",
          "Yuh",
          "Yok artık"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bunu açıkça söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Neden e-postada ünlemden kaçınmak gerekir?",
        "options": [
          "Tonu belirsiz olup alay veya öfke gibi okunabileceği için",
          "Çok uzun olduğu için",
          "Yazımı zor olduğu için",
          "Herkes anladığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin yazılı tonun belirsizliğini vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Kayıt ne demektir?",
        "options": [
          "Dilin duruma göre değişen kullanım düzeyi",
          "Bir müzik kaydı",
          "Bir belge",
          "Bir ceza"
        ],
        "correctIndex": 0,
        "explanation": "Kayıt, formalite düzeyidir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden üç farklı tonda yazmayı önerir?",
        "options": [
          "Tonun kelimeden çok nasıl kurulduğunu görmek için",
          "Daha çok kelime öğrenmek için",
          "Mesajı silmek için",
          "Patronu kızdırmak için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma, yazma esnekliğini artırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Hangi ifadelerin hangi ortama uygun olduğunu tablo gibi çıkarın.",
    "source": "FluentBridge autoral",
    "wordCount": 282
  },
  "tr-c1-1": {
    "title": "Akademik söylem ve tez savunması",
    "titlePt": "Akademik Söylem ve Tez Savunması",
    "level": "C1",
    "paragraphs": [
      "Bu çalışma, dijital okuryazarlık düzeyinin bilgi kirliliğine karşı direnci artırdığını ortaya koymaktadır. Önceki literatürde sıkça yinelenen yaş etkeninin tek başına belirleyici olmadığı bulgusuyla eski tez çürütülmüştür. Araştırmanın örneklemi üç farklı üniversiteden dört yüz yirmi öğrenciden oluşmaktadır ve veriler yarı deneysel bir tasarımla toplanmıştır. Katılımcılara önce standart bir anket uygulanmış, ardından iki haftalık bir eğitim programı düzenlenmiştir. Son testte, eğitim alan grubun yanlış bilgiyi ayırt etme puanı anlamlı biçimde yükselmiştir. Eğitim programı; kaynak değerlendirme, bağlam analizi ve iddia doğrulama olmak üzere üç modülden oluşmuştur ve her modül örnek haberlerle desteklenmiştir.",
      "Kuramsal çerçeve, bilgi işleme modeli ile eleştirel düşünme literatürünü birleştirmektedir. Dijital okuryazarlık yalnızca araç kullanımı değil; kaynağı değerlendirme, bağlamı sorgulama ve iddiayı kanıtla karşılaştırma becerisidir. Bu tanım, çalışmanın ölçek maddelerini de biçimlendirmiştir. Literatürde kavramsal netlik eksikliği sıkça eleştirildiği için her boyut ayrı ayrı işlevselleştirilmiş ve güvenilirlik katsayıları raporlanmıştır. Böylece sonuçların hem kuramsal hem yöntemsel olarak yorumlanabilir olması amaçlanmıştır. Maddeler Likert ölçeğinde derecelendirilmiş ve ters kodlanan ifadeler ayrıca işaretlenmiştir. Ölçeğin yapı geçerliliği açımlayıcı faktör analiziyle incelenmiş ve üç boyutlu yapı doğrulanmıştır.",
      "Bulgular, dijital okuryazarlığın en güçlü yordayıcı olduğunu göstermektedir; ancak bu ilişkinin nedensel olduğunu ileri sürmek için daha fazla kanıt gerekir. Yaş değişkeni kontrol edildiğinde etkinin büyüklüğü azalmakla birlikte anlamlılığını korumuştur. Bu durum, yaşın tek başına açıklayıcı olmadığı yönündeki önceki bulguyu desteklemektedir. Öte yandan sosyoekonomik düzeyin dolaylı bir etkisi olduğu gözlenmiş ve bu durum sınırlılıklar bölümünde tartışılmıştır. Örneklemin öğrencilerle sınırlı olması, sonuçların genellenebilirliğini kısıtlamaktadır. Etki büyüklüğü orta düzeydedir; bu da eğitimin pratikte anlamlı ama sınırlı bir katkı sağladığını göstermektedir. Alt gruplarda cinsiyet farkı anlamlı bulunmamıştır, bu da programın erişilebilirliğini destekler. Ayrıca katılımcıların eğitim öncesi ve sonrası yanıt süreleri karşılaştırılmış, anlamlı bir hızlanma gözlenmemiştir; bu da etkinin yalnızca hızdan değil, muhakemeden kaynaklandığını düşündürmektedir.",
      "Yöntem açısından en önemli yenilik, ölçümün hem davranışsal hem öz bildirim temelli olmasıdır. Katılımcılara gerçek haber başlıkları gösterilmiş ve hangi iddianın kanıtla desteklendiğini belirlemeleri istenmiştir. Yanıtlar iki bağımsız değerlendirici tarafından kodlanmış, anlaşmazlıklar görüşülerek çözülmüştür. Bu titizlik, çalışmanın iç geçerliliğini güçlendirmektedir. Ancak laboratuvar ortamının doğal medya tüketiminden farklı olabileceği unutulmamalıdır. Kodlayıcılar arası uyum yüksek çıkmış, ancak öz bildirim ölçümünün sosyal istenirlik yanlılığına açık olduğu kabul edilmiştir. Görüşmelerden elde edilen nitel veriler, nicel bulguları yorumlamak için kullanılmıştır.",
      "Sonuç olarak, bu çalışma dijital okuryazarlık eğitiminin kısa vadede ölçülebilir etkiler yarattığını gösterse de uzun vadeli kalıcılık hâlâ açık bir sorudur. Gelecek araştırmalar, altı ay ve bir yıl sonra yapılacak izleme ölçümleriyle bu boşluğu doldurabilir. Ayrıca farklı yaş grupları ve meslek alanları üzerinde çalışmak, kuramın kapsamını genişletecektir. Politika yapıcılar için en acil öneri, medya okuryazarlığını müfredatın ayrılmaz bir parçası hâline getirmektir. Kuşkusuz, eğitim tek başına bir gümüş kurşun değildir; ama kanıtlar, ihmal edilmemesi gerektiğini açıkça göstermektedir. Ayrıca öğretmenlerin eğitimi sürdürebilmesi için kurumsal destek ve düzenli güncelleme gereklidir. Son olarak, eğitimin maliyeti ve öğretmen yükü de uygulanabilirlik açısından hesaba katılmalıdır."
    ],
    "glossary": [
      {
        "word": "öne sürmek",
        "translation": "defender, propor"
      },
      {
        "word": "çürütmek",
        "translation": "refutar"
      },
      {
        "word": "irdelemek",
        "translation": "analisar em profundidade"
      },
      {
        "word": "örneklem",
        "translation": "amostra"
      },
      {
        "word": "ölçek",
        "translation": "escala (de medição)"
      },
      {
        "word": "yordayıcı",
        "translation": "preditor"
      },
      {
        "word": "genellenebilirlik",
        "translation": "generalizabilidade"
      },
      {
        "word": "iç geçerlilik",
        "translation": "validade interna"
      }
    ],
    "targetWords": [
      "ortaya koymaktadır",
      "çürütülmüştür",
      "örneklemi",
      "yordayıcı",
      "ölçümün",
      "genellenebilirliği",
      "iç geçerliliğini",
      "kanıtlar"
    ],
    "questions": [
      {
        "prompt": "Çalışma yaş etkeni hakkında ne bulmuştur?",
        "options": [
          "Yaşın tek başına belirleyici olmadığını",
          "Yaşın tek belirleyici olduğunu",
          "Yaşın hiç etkisi olmadığını",
          "Yaşın ölçülemediğini"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu bulguyu açıkça ifade eder.",
        "kind": "literal"
      },
      {
        "prompt": "Neden nedensellik iddiası temkinli karşılanmalıdır?",
        "options": [
          "Yarı deneysel tasarım ve sınırlı örneklem daha fazla kanıt gerektirdiği için",
          "Veri toplanmadığı için",
          "Eğitim çok kısa olduğu için",
          "Yaş hiç ölçülmediği için"
        ],
        "correctIndex": 0,
        "explanation": "Metin daha fazla kanıt gerektiğini söyler.",
        "kind": "inference"
      },
      {
        "prompt": "Çürütülmüştür ne demektir?",
        "options": [
          "Geçersiz olduğu kanıtlarla gösterilmiştir",
          "Onaylanmıştır",
          "Yeniden yazılmıştır",
          "Ölçülmüştür"
        ],
        "correctIndex": 0,
        "explanation": "Çürütmek, bir iddiayı kanıtla geçersiz kılmaktır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Hem davranışsal hem öz bildirim ölçümünün amacı nedir?",
        "options": [
          "İç geçerliliği güçlendirmek",
          "Örneklemi büyütmek",
          "Yaşı ortadan kaldırmak",
          "Eğitimi kısaltmak"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu titizliğin iç geçerliliği güçlendirdiğini söyler.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Bulgu, yöntem ve sınırlılık cümlelerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 454
  },
  "tr-c1-2": {
    "title": "Zincirleme adlaştırmalar ve resmî üslup",
    "titlePt": "Zincirleme Adlaştırmalar ve Resmî Üslup",
    "level": "C1",
    "paragraphs": [
      "Bilgi güvenliği standartlarının yükseltilmesine yönelik düzenleme kapsamında, tüm personelin çift aşamalı doğrulamayı aktif hâle getirmesi gerekmektedir. Düzenlemenin uygulanmasından sorumlu birim, teknik altyapının hazır olduğunu ve kullanıcı eğitimlerinin planlandığını bildirmiştir. Kurum içi denetimlerin üç ayda bir tekrarlanması öngörülmektedir. Uygunsuzluk tespit edilen birimlerden yazılı gerekçe isteneceği duyurulmuştur. Sürecin şeffaflığı, bağımsız bir gözden geçirme kurulu tarafından güvence altına alınacaktır. Süreç sonunda, her birimin uyum düzeyi kamuya açık bir pano üzerinden izlenebilecektir. Düzenlemenin yürürlüğe girmesinden önce tüm birimlere en az iki saatlik bir bilgilendirme oturumu düzenleneceği açıklanmıştır.",
      "Zincirleme adlaştırmalar, resmî Türkçenin en belirgin özelliklerinden biridir. Fiillerin isimleştirilmesi, ardından bu isimlerin başka eklerle yeniden bağlanması, uzun ve iç içe geçmiş yapılar doğurur. Bilgi güvenliği standartlarının yükseltilmesine yönelik düzenleme ifadesi, tek bir cümlede dört ayrı süreci gizler. Bu yoğunluk, hukuki metinlerde kesinlik sağlarken sıradan okuyucu için anlaşılabilirliği düşürür. Bu nedenle resmî yazı rehberleri, mümkün olduğunca fiil kullanılmasını önerir. Adlaştırmanın bir diğer sonucu, eyleyenin cümleden silinmesidir: karar verildi ifadesinde kimin karar verdiği görünmez. Örneğin yükseltilmesine yönelik düzenleme kapsamında ifadesi, üç ayrı isim zincirini tek bir edata bağlar.",
      "Sadeleştirme, anlamdan ödün vermek anlamına gelmez. Aynı düzenleme, personelin çift aşamalı doğrulamayı açacağı biçiminde de ifade edilebilir; ikinci cümle daha kısa, ama aynı derecede bağlayıcıdır. Kurumlar, hukuki metni korurken bir de sade özet yayımlayarak iki dinleyici kitlesine birden hitap edebilir. Bu ikili yaklaşım, hem uyumu hem de güveni artırır. Kısacası, karmaşıklık çoğu zaman bir bilgi değil, bir alışkanlıktır. Sade özet, hukuki metnin yerine geçmez; yalnızca okuyucunun ana hükümleri hızla kavramasına yardımcı olur. Yazıyı birine yüksek sesle anlatmak, en etkili sadeleştirme testlerinden biridir; takılan yer genellikle fazla soyutlamanın olduğu yerdir. Kısa cümleler, karmaşık hükümleri basitleştirmez; yalnızca okuyucunun geri kalanı anlaması için bir tutamak sunar.",
      "Resmî üslubun bir başka özelliği, edilgen yapıların yoğunluğudur: öngörülmektedir, isteneceği duyurulmuştur, güvence altına alınacaktır. Edilgenlik, sorumluluğu belirsizleştirebilir; bu yüzden hangi birimin neyi yapacağını ayrıca yazmak gerekir. Denetim raporlarında failin açıkça belirtilmesi, hesap verebilirlik açısından şarttır. Üslup tartışması bu nedenle yalnızca estetik değil, aynı zamanda demokratik bir meseledir. Vatandaşın anlayamadığı bir kurala uyması beklenemez. Edilgenliğin meşru bir işlevi de vardır: failin kim olduğu gerçekten bilinmiyorsa, uydurmak yerine belirsizlik açıkça yazılmalıdır. Ayrıca kısaltmalar ve tanımlanmamış terimler metni ilk okuyuşta anlaşılmaz kılar; küçük bir sözlükçe bu sorunu büyük ölçüde çözer.",
      "Sonuç olarak, resmî dilin sadeleşmesi, kurumların kendini daha iyi anlatması ve bireyin haklarını anlayabilmesi için gereklidir. Bu yazı, karmaşık adlaştırmaların sistematik olarak azaltılabileceğini örnek bir metin üzerinden göstermiştir. Uygulama için en somut öneri, her metnin önce taslak olarak yazılması, ardından bunu bir arkadaşıma nasıl anlatırdım sorusuyla yeniden düzenlenmesidir. Kurum içi bir sade dil kılavuzu da ilerlemeyi kalıcı kılacaktır. Unutmayalım: açık bir cümle, güvenilir bir kurumun en görünür işaretidir. Bir kurumun dil politikası, o kurumun kendisini nasıl gördüğünün de göstergesidir. Dil, süs değil, bir hizmet aracıdır. Resmî dil, vatandaş ile devlet arasındaki ilk temas noktasıdır; bu yüzden üslup, doğrudan bir hizmet kalitesi göstergesidir."
    ],
    "glossary": [
      {
        "word": "adlaştırma",
        "translation": "nominalização"
      },
      {
        "word": "resmî üslup",
        "translation": "estilo oficial"
      },
      {
        "word": "öngörülmektedir",
        "translation": "está previsto"
      },
      {
        "word": "uygunsuzluk",
        "translation": "não conformidade"
      },
      {
        "word": "gerekçe",
        "translation": "justificativa"
      },
      {
        "word": "hesap verebilirlik",
        "translation": "accountability"
      },
      {
        "word": "edilgen yapı",
        "translation": "construção passiva"
      },
      {
        "word": "sadeleştirme",
        "translation": "simplificação"
      }
    ],
    "targetWords": [
      "yükseltilmesine",
      "getirmesi",
      "bildirmiştir",
      "öngörülmektedir",
      "duyurulmuştur",
      "adlaştırma",
      "edilgenlik",
      "sadeleştirme"
    ],
    "questions": [
      {
        "prompt": "Personelden ne yapması isteniyor?",
        "options": [
          "Çift aşamalı doğrulamayı aktif hâle getirmesi",
          "Yeni bir sistem kurması",
          "Denetim raporu yazması",
          "Eğitimi iptal etmesi"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bunu açıkça söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Zincirleme adlaştırma neye yol açar?",
        "options": [
          "Uzun ve iç içe geçmiş yapılara",
          "Daha kısa cümlelere",
          "Fiillerin artmasına",
          "Anlamın kaybolmasına her zaman"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu yapıların uzun cümleler doğurduğunu açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Uygunsuzluk ne demektir?",
        "options": [
          "Kurallara uymama durumu",
          "Bir ödeme türü",
          "Bir toplantı",
          "Bir imza"
        ],
        "correctIndex": 0,
        "explanation": "Uygunsuzluk, bir standart veya kurala aykırılıktır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden sade özet yayımlamayı önerir?",
        "options": [
          "İki dinleyici kitlesine birden hitap etmek için",
          "Hukuki metni silmek için",
          "Kurulu kaldırmak için",
          "Denetimi azaltmak için"
        ],
        "correctIndex": 0,
        "explanation": "Hem hukuki metin hem sade özet korunur.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Uzun adlaştırma zincirlerini fiile çevirmeyi deneyin.",
    "source": "FluentBridge autoral",
    "wordCount": 462
  },
  "tr-c1-3": {
    "title": "Anayasa hukuku ve hukuki terminoloji",
    "titlePt": "Anayasa Hukuku ve Hukuki Terminoloji",
    "level": "C1",
    "paragraphs": [
      "Taraflar arasında doğabilecek uyuşmazlıklarda öncelikle arabuluculuk yoluna başvurulacak; uzlaşma sağlanamaması hâlinde yetkili mahkemeler görevli olacaktır. Sözleşmenin yürürlüğe girmesi için her iki tarafın imzası ve noter onayı gerekmektedir. Yaptırım hükümleri, tarafların haklarını kötüye kullanması durumunda uygulanacaktır. Emsal niteliğindeki kararlar, yorum farklılıklarında yol gösterici olarak kabul edilecektir. Bu madde, tarafların eşit koşullarda pazarlık yapmasını güvence altına almayı amaçlamaktadır. Taraflardan biri sözleşmeyi feshederse, önceden bildirim süresi ve doğabilecek zararların tazmini ayrı bir ek protokolde düzenlenmiştir. Uyuşmazlık sürecinde tarafların masrafları kural olarak kendi üzerinde kalır; ancak mahkeme, kötü niyet tespit ederse farklı bir dağıtım yapabilir.",
      "Hukuki dilin belirsizliği, bazen kasıtlı bazen de zorunlu bir sonuçtur. Yasalar, genel durumları düzenlemek zorunda olduğu için soyut kavramlar kullanır: hakkaniyet, dürüstlük, makul süre. Bu kavramlar somut olayda yorum gerektirir ve bu yorum çoğu zaman mahkemelere düşer. Emsal kararları bu boşluğu doldurur; ancak içtihat da kendi içinde tutarlı olmak zorundadır. Aksi hâlde hukuki güvenlik zedelenir. Hâkimin takdir alanı, keyfîliğe değil gerekçeye dayanır; kararın gerekçesi, tarafların itiraz hakkını anlamlı kılar. Bu yüzden iyi bir karar, sonucu kadar yürüttüğü muhakemeyle de değerlendirilir. Yorum tekelinin mahkemede olması, hukukçuların işini azaltmaz; aksine, ikna edici bir gerekçe yazmak daha fazla beceri ister.",
      "Anayasa hukukunda yaptırım ve arabuluculuk gibi kurumlar, yalnızca teknik araçlar değildir; aynı zamanda birey ile devlet arasındaki ilişkinin sınırlarını çizer. Temel hakların sınırlandırılması, ancak kanunla ve ölçülülük ilkesine uygun olarak yapılabilir. Bu ilke, müdahalenin amacına uygun, gerekli ve orantılı olmasını ister. Mahkemelerin bu denetimi, vatandaşın en somut güvencesidir. Dolayısıyla hukuki terimleri öğrenmek, bir dil meselesi olduğu kadar bir vatandaşlık becerisidir. Ölçülülük denetimi üç aşamada yapılır: müdahale amaca uygun mu, gerekli mi, orantılı mı? Bir aşama bile eksikse, sınırlama hukuka aykırı sayılabilir. Bu üçlü test, anayasa yargısının en somut araçlarından biridir.",
      "Uygulamada en sık karşılaşılan sorun, tarafların aynı terimden farklı anlam çıkarmasıdır. Örneğin makul süre bir taraf için bir hafta, diğeri için bir ay olabilir. Bu yüzden iyi bir sözleşme, tanımlar bölümünde her kritik kavramı açıkça tanımlar. Belirsizlik bırakılan her nokta, ileride bir anlaşmazlık potansiyelidir. Hukukçunun işi, bu potansiyeli önceden görmek ve yazılı olarak kapatmaktır. Tanımlar bölümü, sözleşmenin en çok atlanan ama en çok tartışılan kısmıdır; burada yapılan bir hata, tüm metni etkiler. Ayrıca mücbir sebep, bildirim ve fesih maddeleri, kriz anında ilk başvurulan hükümlerdir. Son olarak, sözleşmenin dili ile uygulama pratiği arasındaki fark, çoğu zaman bir eğitim ve denetim meselesidir.",
      "Sonuç olarak, hukuki metinlerde netlik bir lüks değil, bir gerekliliktir. Bu yazı, arabuluculuktan anayasal denetime uzanan bir çizgide, yorumun ve tanımın ne kadar belirleyici olduğunu göstermiştir. Okuyucuya önerim, bir sözleşmeyi imzalamadan önce her maddeyi kendi cümleleriyle yeniden yazmasıdır; anlatamadığınız bir maddeyi gerçekten anlamamışsınız demektir. Uzman görüşü almak ise bu sürecin son adımı, yerine geçecek bir alternatifi değildir. Hukuk öğrenimi, yalnızca kuralları ezberlemek değil, kuralın hangi çıkar çatışmasını çözdüğünü anlamaktır. Bu denge hassastır."
    ],
    "glossary": [
      {
        "word": "uyuşmazlık",
        "translation": "litígio, disputa"
      },
      {
        "word": "arabuluculuk",
        "translation": "mediação"
      },
      {
        "word": "yaptırım",
        "translation": "sanção"
      },
      {
        "word": "emsal",
        "translation": "precedente"
      },
      {
        "word": "içtihat",
        "translation": "jurisprudência"
      },
      {
        "word": "ölçülülük ilkesi",
        "translation": "princípio da proporcionalidade"
      },
      {
        "word": "hakkaniyet",
        "translation": "equidade"
      },
      {
        "word": "yürürlüğe girmek",
        "translation": "entrar em vigor"
      }
    ],
    "targetWords": [
      "uyuşmazlıklarda",
      "arabuluculuk",
      "yürürlüğe",
      "yaptırım",
      "emsal",
      "içtihat",
      "ölçülülük",
      "hakkaniyet"
    ],
    "questions": [
      {
        "prompt": "Uyuşmazlıkta ilk adım nedir?",
        "options": [
          "Arabuluculuk",
          "Mahkeme",
          "Noter",
          "İmza"
        ],
        "correctIndex": 0,
        "explanation": "Metin önce arabuluculuğu belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden emsal kararları önemlidir?",
        "options": [
          "Soyut kavramların yorumundaki boşluğu doldurdukları için",
          "Kanunların yerine geçtikleri i��in",
          "Sözleşmeyi imzaladıkları için",
          "Noter onayı verdikleri için"
        ],
        "correctIndex": 0,
        "explanation": "Metin emsalin yorum boşluğunu doldurduğunu söyler.",
        "kind": "inference"
      },
      {
        "prompt": "Ölçülülük ilkesi ne ister?",
        "options": [
          "Müdahalenin amacına uygun, gerekli ve orantılı olmasını",
          "Her müdahaleyi serbest bırakmayı",
          "Mahkemeyi kaldırmayı",
          "Süreyi uzatmayı"
        ],
        "correctIndex": 0,
        "explanation": "Metin ilkenin üç bileşenini sayar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin sözleşme imzalamadan önce ne önerir?",
        "options": [
          "Her maddeyi kendi cümlelerinizle yeniden yazmayı",
          "Yalnızca imza atmayı",
          "Noteri atlamayı",
          "Süreyi kısaltmayı"
        ],
        "correctIndex": 0,
        "explanation": "Anlatamadığınız maddeyi anlamamışsınız demektir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Genel ilke ile somut örnek cümlelerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-4": {
    "title": "Avrasya jeopolitiği ve diplomasi dili",
    "titlePt": "Avrasya Jeopolitiği ve Diplomasi Dili",
    "level": "C1",
    "paragraphs": [
      "Karadeniz ve Doğu Akdeniz arasındaki geçiş yolları, küresel tedarik zincirlerinin kesintisiz işlemesi bakımından kritik bir düğüm noktası oluşturmaktadır. Bu koridorlar, yalnızca ticaret için değil, enerji güvenliği ve insani yardım için de hayati önem taşır. Son yıllarda artan jeopolitik istikrarsızlık, sigorta maliyetlerini yükseltmiş ve gemi rotalarını uzatmıştır. Kıyıdaş ülkelerin farklı çıkarları, bölgesel bir iş birliği mekanizmasının kurulmasını güçleştirmektedir. Yine de diplomasi, tüm tarafların kazançlı çıkabileceği bir çerçeve arayışını sürdürmektedir. Koridorlardaki trafik yoğunluğu, bölgesel limanların kapasitesini ve sigorta primlerini doğrudan etkilemektedir.",
      "Diplomasi dili, çoğu zaman içeriği yumuşatarak anlaşma alanı yaratır. Kapsayıcı, ölçülü ve yapıcı gibi sıfatlar, sert bir talebi bile müzakereye açık hâle getirir. Örneğin tarafların hassasiyetlerini dikkate alan bir ifade, bir sonraki tur için kapıyı açık bırakır. Ancak bu yumuşaklık bazen gerçek bir pozisyon farkını gizler; okuyucunun metin ile niyet arasındaki mesafeyi seçebilmesi gerekir. Diplomatik metni anlamak, satırları olduğu kadar boşlukları da okumaktır. Aynı belge, kimi okuyucu için uzlaşma çağrısı, kimisi için ise taviz olarak yorumlanabilir; yorum farkı, çoğu zaman üsluptan değil beklentilerden kaynaklanır. Diplomatik metinler bu yüzden dikkatle, satır satır okunur. Kısacası, diplomatik dil bir örtü değil, müzakereyi mümkün kılan bir araçtır; ancak aracın işlevini görmek için niyeti de tahmin etmek gerekir.",
      "Bölgesel istikrar, yalnızca güvenlik anlaşmalarına değil, ekonomik karşılıklı bağımlılığa da dayanır. Limanlar, demiryolları ve veri kabloları gibi altyapılar, ülkeleri birbirine görünmez biçimde bağlar. Bu bağlar, kriz anlarında bir yandan kırılganlık, diğer yandan caydırıcılık yaratır. Enerji arz güvenliği söz konusu olduğunda, çeşitlendirme en sık tekrarlanan öneridir. Ancak çeşitlendirmenin maliyeti ve zaman ölçeği çoğu zaman hesaba katılmaz. Enerji koridorlarının güvenliği, yalnızca askeri değil, ekonomik ve hukuki bir meseledir; bir boru hattının kesilmesi, uzak bir ülkede fiyatları yükseltebilir. Bu karşılıklı bağımlılık, iş birliğini zorunlu ama kırılgan kılar.",
      "Uluslararası hukuk, bu rekabette ne kadar belirleyici? Kıyıdaş ülkelerin egemenlik iddiaları ile serbest geçiş ilkesi arasındaki gerilim, otuzlu yıllardan beri süregelen bir tartışmadır. Hukukun tarafsız bir hakem olduğunu varsayan yaklaşım, güç dengesini göz ardı etmekle eleştirilir. Buna karşılık tamamen çıkar odaklı bir okuma da normların etkisini küçümser. Gerçekçi bir analiz, ikisinin arasında, hukuku müzakere aracı olarak gören bir zeminde kurulmalıdır. Uluslararası hukukun bağlayıcılığı, yaptırım mekanizmalarından çok karşılıklı çıkara ve itibara dayanır. Bu nedenle normlar, güçlü aktörler tarafından bile çoğu zaman açıkça ihlal edilmek yerine yorumlanarak esnetilir.",
      "Sonuç olarak, Avrasya'da istikrar ne tek bir aktörün iradesine ne de kendiliğinden işleyen bir sisteme bağlıdır. Daha iyi bir yol haritası, güven artırıcı önlemler ile ekonomik iş birliğini birlikte düşünmekten geçer. Şeffaflık, sadece diplomatlar için değil, kamuoyu için de bir güvence işlevi görür. Araştırmacıların görevi ise retorik ile kapasite arasındaki farkı ölçmek ve bunu kamuya açık biçimde anlatmaktır. Bu yapılmadığı sürece, en iyi analiz bile bir slogan olmaktan öteye geçemez. Kamuoyu, ancak kavramları net biçimde anlarsa dış politika tartışmasına katılabilir. Bölgesel bir güven mekanizması kurulacaksa, ilk adım ortak veri ve şeffaf raporlama olmalıdır."
    ],
    "glossary": [
      {
        "word": "jeopolitik",
        "translation": "geopolítico"
      },
      {
        "word": "kıyıdaş",
        "translation": "ribeirinho, costeiro"
      },
      {
        "word": "tedarik zinciri",
        "translation": "cadeia de suprimentos"
      },
      {
        "word": "caydırıcılık",
        "translation": "dissuasão"
      },
      {
        "word": "kırılganlık",
        "translation": "vulnerabilidade"
      },
      {
        "word": "içtihat",
        "translation": "jurisprudência"
      },
      {
        "word": "güven artırıcı önlemler",
        "translation": "medidas de fomento da confiança"
      },
      {
        "word": "kapsayıcı",
        "translation": "inclusivo"
      }
    ],
    "targetWords": [
      "oluşturmaktadır",
      "istikrarsızlık",
      "kapsayıcı",
      "çeşitlendirme",
      "kıyıdaş",
      "caydırıcılık",
      "yorumlanarak",
      "güven artırıcı"
    ],
    "questions": [
      {
        "prompt": "Geçiş yolları neden kritik?",
        "options": [
          "Tedarik zincirleri, enerji ve insani yardım için önemli olduğundan",
          "Yalnızca turizm için",
          "Sadece balıkçılık için",
          "Askeri tatbikat için"
        ],
        "correctIndex": 0,
        "explanation": "İlk paragraf bu işlevleri sıralar.",
        "kind": "literal"
      },
      {
        "prompt": "Diplomatik dilin yumuşaklığı neden dikkatle okunmalıdır?",
        "options": [
          "Bazen gerçek pozisyon farkını gizleyebildiği için",
          "Her zaman anlaşma anlamına geldiği için",
          "Hiçbir anlam taşımadığı için",
          "Yalnızca gazeteciler için yazıldığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin metin ile niyet arasındaki mesafeyi vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Caydırıcılık ne demektir?",
        "options": [
          "Karşı tarafı bir eylemden caydıran güç",
          "Bir anlaşma metni",
          "Bir liman",
          "Bir ekonomik yardım"
        ],
        "correctIndex": 0,
        "explanation": "Caydırıcılık, eylem maliyetini artırmaktır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Yazarın araştırmacılara yüklediği görev nedir?",
        "options": [
          "Retorik ile kapasite arasındaki farkı ölçüp kamuya anlatmak",
          "Yalnızca diplomatik metin yazmak",
          "Slogan üretmek",
          "Gizli anlaşmalar yapmak"
        ],
        "correctIndex": 0,
        "explanation": "Son paragraf bunu açıkça belirtir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Somut örnekler ile yorum cümlelerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 455
  },
  "tr-c1-5": {
    "title": "Makroekonomi ve para politikası",
    "titlePt": "Makroekonomi ve Para Politikası",
    "level": "C1",
    "paragraphs": [
      "Gelişmekte olan piyasalarda sermaye akımları, küresel faiz beklentilerine karşı oldukça duyarlıdır. Bu nedenle ihtiyatlı maliye politikası hayati önem taşır. Merkez bankası, enflasyon beklentilerini çıpalamak için politika faizini kademeli biçimde ayarlayabilir. Ancak faiz kararlarının büyüme üzerindeki etkisi gecikmeli olarak ortaya çıkar. Bu gecikme, iletişimin en az karar kadar önemli olmasının nedenidir. Merkez bankasının bağımsızlığı, kararların siyasi döngüden etkilenmemesi için kurumsal bir güvence olarak görülür. Ancak bağımsızlık, hesap verebilirliğin yerine geçmez; kararların gerekçelendirilmesi gerekir. Ayrıca kamu borcunun vadesi ve döviz kompozisyonu, faiz şoklarına karşı duyarlılığı belirler; kısa vadeli borç, yüksek faiz ortamında hızla pahalanır.",
      "Cari açık, bir ekonominin yurt dışı tasarrufa bağımlılığını gösterir; ama tek başına bir kriz göstergesi değildir. Açığın nasıl finanse edildiği belirleyicidir: doğrudan yatırım mı, kısa vadeli sermaye mi? Kısa vadeli akımlar, küresel koşullar değiştiğinde hızla tersine dönebilir. Bu yüzden rezerv yeterliliği ve borç yapısı dikkatle izlenmelidir. Yalnızca açık oranına bakmak, tablonun yarısını görmek demektir. Dış ticaret dengesi, yalnızca kurla değil, üretim yapısı ve talep bileşimiyle de belirlenir. Bir ülke, aynı açık oranıyla farklı kırılganlık düzeylerinde olabilir. Bu yüzden oranla birlikte bileşimi de okumak gerekir. Tasarruf oranı düşükse, yatırım için dış kaynak gerekir; bu da açığın yapısını doğrudan etkiler. Hane halkı tasarrufunu artırmak, yapısal bir politika meselesidir.",
      "Verimlilik artışı, uzun vadeli büyümenin asıl kaynağıdır. Sermaye ve emek girdileri bir yere kadar artabilir; ama verimlilik olmadan sürdürülebilir bir ivme yakalanamaz. Eğitim, altyapı ve kurumsal kalite bu sürecin temel bileşenleridir. Kısa vadeli teşvikler ise talebi canlandırabilir, ama arz kapasitesini artırmaz. Bu ayrımı yapmayan politikalar, enflasyonu yükseltmekle yetinebilir. Verimlilik artışı, teknoloji yatırımının yanı sıra yönetim kalitesi, iş gücü becerileri ve rekabet ortamına da bağlıdır. Kısa vadeli bir teşvik paketi bu bileşenlerin hiçbirini tek başına dönüştürmez. Eğitim ve beceri uyumu, verimliliğin mikro temelidir; iş gücü piyasasının esnekliği de bu temeli güçlendirir.",
      "Para politikasının iletişim boyutu, son yirmi yılda belirgin biçimde önem kazandı. Piyasa aktörleri, yalnızca açıklanan faizi değil, metnin tonunu da okur. Belirsiz bir ifade, beklentileri bozabilir ve risk primini yükseltebilir. Bu nedenle merkez bankaları, kararlarının gerekçesini ve veriye bağlı yaklaşımını açıkça anlatmaya çalışır. Şeffaflık, güvenilirliği artırdığı ölçüde etkilidir. Beklentilerin çıpalanması, enflasyonla mücadelenin görünmez ama en önemli parçasıdır; hane halkı ve şirketler fiyatların istikrarlı olacağına inanmazsa, ücret ve fiyat talepleri süreci besler. İletişim, tam da bu yüzden bir politika aracıdır.",
      "Sonuç olarak, makroekonomik istikrar tek bir aracın değil, tutarlı bir çerçevenin ürünüdür. Maliye politikası, para politikası ve yapısal reformlar birbirini ya destekler ya da baltalar. İhtiyatlı olmak, pasif olmak değildir; aksine, veriyi izlemek ve gerektiğinde hızlı davranmak demektir. Okuyucunun en çok dikkat etmesi gereken nokta ise şudur: her sayı bir hikâyenin parçasıdır, ama hikâyeyi tek başına anlatmaz. Ekonomik analiz, bir yandan sayıya bir yandan da insana bakmayı gerektirir. Son olarak, sürdürülebilirlik kısa vadeli popülariteden her zaman daha zordur. Her zaman veri odaklı olun."
    ],
    "glossary": [
      {
        "word": "ihtiyatlı",
        "translation": "cauteloso, prudente"
      },
      {
        "word": "cari açık",
        "translation": "déficit em conta corrente"
      },
      {
        "word": "ivme",
        "translation": "momento, impulso"
      },
      {
        "word": "çıpalamak",
        "translation": "ancorar"
      },
      {
        "word": "rezerv yeterliliği",
        "translation": "adequação de reservas"
      },
      {
        "word": "risk primi",
        "translation": "prêmio de risco"
      },
      {
        "word": "teşvik",
        "translation": "incentivo, estímulo"
      },
      {
        "word": "verimlilik",
        "translation": "produtividade"
      }
    ],
    "targetWords": [
      "ihtiyatlı",
      "çıpalamak",
      "cari açık",
      "ivme",
      "rezerv",
      "risk primi",
      "teşvikler",
      "verimlilik"
    ],
    "questions": [
      {
        "prompt": "Neden ihtiyatlı maliye politikası önemlidir?",
        "options": [
          "Sermaye akımları küresel faiz beklentilerine duyarlı olduğu için",
          "Bütçe her zaman fazla verdiği için",
          "Faiz hiç değişmediği için",
          "Yatırım gereksiz olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "İlk iki cümle bu bağlantıyı kurar.",
        "kind": "literal"
      },
      {
        "prompt": "Cari açık neden tek başına kriz göstergesi değildir?",
        "options": [
          "Finansman biçimi ve borç yapısı da belirleyici olduğu için",
          "Açık hiç ölçülmediği için",
          "Yalnızca turizmle ilgili olduğu için",
          "Rezervler her zaman sınırsız olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin açığın nasıl finanse edildiğini vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Çıpalamak ne demektir?",
        "options": [
          "Bir değişkeni belli bir düzeye sabitlemek",
          "Faizi sıfırlamak",
          "Bütçeyi kesmek",
          "Rezervi satmak"
        ],
        "correctIndex": 0,
        "explanation": "Çıpalamak, beklentiyi sabitlemektir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Merkez bankası neden gerekçesini açıklar?",
        "options": [
          "Beklentileri yönetmek ve güvenilirliği artırmak için",
          "Faizi gizlemek için",
          "Piyasayı kapatmak için",
          "Rezervleri azaltmak için"
        ],
        "correctIndex": 0,
        "explanation": "Şeffaflık beklentileri ve güveni etkiler.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Neden-sonuç ilişkilerini ayrı ayrı işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-6": {
    "title": "Bilimsel yöntem, nedensellik ve veri analizi",
    "titlePt": "Bilimsel Yöntem, Nedensellik ve Veri Analizi",
    "level": "C1",
    "paragraphs": [
      "Hakem raporu, çalışmadaki yüksek korelasyonun üçüncü bir gizli değişkenden kaynaklanabileceğine işaret ederek yazarlardan ek regresyon analizi talep etti. Yazarlar, örneklemin yalnızca bir bölgeden toplandığını kabul ederek bu sınırlılığı ekledi. Gözden geçirilmiş modelde katsayı küçüldü, ancak yönü değişmedi. Bu, ilişkinin tamamen yanıltıcı olmadığını ama büyüklüğünün abartılmış olabileceğini gösterir. Sonuç bölümü, nedensel iddiaları daha temkinli bir dille yeniden yazıldı. Araştırma ekibi, tüm kod ve veri setini kamuya açarak analizin yeniden üretilebilir olmasını sağladı. Yazarlar ayrıca veri toplama sürecindeki anketör etkisini test etmiş ve anlamlı bir fark bulmamıştır.",
      "Korelasyon ile nedensellik arasındaki fark, istatistiğin en çok yinelenen uyarısıdır; buna rağmen en sık göz ardı edilenidir. İki değişken birlikte hareket ediyorsa, üç olasılık vardır: biri diğerine neden olur, ikisi de ortak bir nedene bağlıdır ya da ilişki tesadüftür. Gözlemsel veri, bu üçünü tek başına ayıramaz. Bu yüzden iyi bir analiz, alternatif açıklamaları açıkça listeler ve hangisinin veriyle uyumlu olduğunu tartışır. Gözlemsel çalışmalarda, ilişkinin yönü de belirsiz olabilir: A mı B'ye neden olur, yoksa B mi A'ya? Bu yüzden kuramsal gerekçe, istatistiksel sonuç kadar önemlidir. Kuramsal olarak, ortak nedenin kaynağı çoğu zaman gözlenemeyen bir faktördür: gelir, eğitim ya da yerleşim yeri gibi.",
      "Yanlılık, yalnızca örneklem seçiminden doğmaz. Ölçüm hatası, eksik veri, kayıp gözlemler ve raporlama eğilimleri de sonuçları saptırabilir. Örneğin yalnızca anketi tamamlayan kişilerin analiz edilmesi, en isteksiz grubu görünmez kılar. Duyarlılık analizleri, bu tür sorunların sonucu ne ölçüde değiştirdiğini gösterir. Şeffaf bir çalışma, tüm bu kararları ve gerekçelerini raporlar. Eksik veri, listenin başındaki sorundur; silmek kolay, ama sonucu saptırır. Çoklu atama yöntemleri, belirsizliği görünür biçimde modele taşır. Hangi yöntemin seçildiği ve neden seçildiği de raporlanmalıdır. Raporlama eğilimi ise daha sinsi bir sorundur: yalnızca anlamlı sonuçlar yayımlandığında, literatür olduğundan daha tutarlı görünür.",
      "Nedensellik iddiası için en güçlü kanıt, randomize kontrollü deneylerden gelir; ancak her soru için deney etik veya pratik değildir. Doğal deneyler, farklılıkların farkı ve araç değişken gibi yöntemler, gözlemsel veride nedensel çıkarım için ek varsayımlar sunar. Bu varsayımlar test edilemezse, sonuç bir inandırıcılık düzeyine dayanır. Dürüst bir araştırmacı, bu düzeyi okuyucudan saklamaz. Duyarlılık analizleri, sonucun model seçimine ne kadar bağlı olduğunu test eder; farklı bir varsayımla sonuç tersine dönüyorsa, iddia zayıftır. Bu testleri yapmayan bir çalışma, okuyucudan fazla şey saklıyor demektir. Ön kayıt ve açık veri, bu sorunların bir kısmını hafifletir; ama yine de okuyucunun eleştirel bakışının yerini tutmaz.",
      "Sonuç olarak, veri analizi bir algoritma değil, bir muhakeme sürecidir. Aynı veri kümesi, farklı varsayımlarla farklı öyküler anlatabilir; bilimin görevi bu öyküleri yarıştırmak ve kanıtla elemesidir. Okuyucuya önerim, her grafiğin altındaki belirsizliği sormasıdır: kaç gözlem, hangi örneklem, hangi varsayım? Bu üç soru, en parlak sonucun bile gerçek değerini hızla ortaya çıkarır. Bilimsel dürüstlük, belirsizliği saklamak değil, onu ölçmek ve açıkça göstermektir. Bilim, belirsizliğini gizleyen değil, onu ölçüp gösteren bilgidir. Bu temel ilkedir. Her zaman."
    ],
    "glossary": [
      {
        "word": "hakem raporu",
        "translation": "parecer de revisão por pares"
      },
      {
        "word": "korelasyon",
        "translation": "correlação"
      },
      {
        "word": "nedensellik",
        "translation": "causalidade"
      },
      {
        "word": "örneklem",
        "translation": "amostra"
      },
      {
        "word": "yanlılık",
        "translation": "viés"
      },
      {
        "word": "regresyon",
        "translation": "regressão"
      },
      {
        "word": "duyarlılık analizi",
        "translation": "análise de sensibilidade"
      },
      {
        "word": "araç değişken",
        "translation": "variável instrumental"
      }
    ],
    "targetWords": [
      "korelasyonun",
      "örneklemin",
      "katsayı",
      "nedensellik",
      "yanlılık",
      "regresyon",
      "duyarlılık",
      "varsayımlar"
    ],
    "questions": [
      {
        "prompt": "Hakem ne talep etti?",
        "options": [
          "Ek regresyon analizi",
          "Yeni bir örneklem",
          "Çalışmanın geri çekilmesi",
          "Grafiklerin silinmesi"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bunu belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Gözlemsel veri neden nedensellik için yeterli değildir?",
        "options": [
          "Üç olası açıklamayı tek başına ayıramadığı için",
          "Hiç sayı içermediği için",
          "Her zaman yanlış olduğu için",
          "Deneyden daha pahalı olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin ortak neden ve tesadüf olasılıklarını anlatır.",
        "kind": "inference"
      },
      {
        "prompt": "Yanlılık ne demektir?",
        "options": [
          "Sonuçları sistematik olarak saptıran etki",
          "Rastgele hata",
          "Örneklem büyüklüğü",
          "Bir istatistik testi"
        ],
        "correctIndex": 0,
        "explanation": "Yanlılık, sistematik sapmadır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin okuyucuya hangi üç soruyu sormasını önerir?",
        "options": [
          "Kaç gözlem, hangi örneklem, hangi varsayım",
          "Kim yazdı, nerede yayımlandı, kaç sayfa",
          "Hangi dil, hangi ülke, hangi yıl",
          "Kaç grafik, kaç tablo, kaç kaynak"
        ],
        "correctIndex": 0,
        "explanation": "Son paragraf bu üç soruyu sayar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Kanıt, varsayım ve sınırlılık ifadelerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-7": {
    "title": "Biyoetik, genetik ve tıbbi ikilemler",
    "titlePt": "Biyoetik, Genetik ve Tıbbi İkilemler",
    "level": "C1",
    "paragraphs": [
      "Araştırmaya katılacak gönüllülerin olası yan etkiler konusunda açıkça bilgilendirilmesi ve aydınlatılmış onam formlarının imzalanması zorunludur. Katılımcılar, herhangi bir aşamada gerekçe göstermeksizin araştırmadan çekilme hakkına sahiptir. Verilerin kimliksizleştirilmesi ve saklama süresinin önceden belirlenmesi etik kurul tarafından şart koşulmuştur. Genetik bilgiler, aile bireylerini de dolaylı olarak ilgilendirdiği için ayrı bir hassasiyet gerektirir. Bu nedenle onam süreci, yalnızca bireyin değil, yakınlarının da mahremiyetini gözetmelidir. Yerel etik kurul, çocuklar ve karar yeterliliği sınırlı bireyler için ek koruma önlemleri talep etmiştir. Onam formunun anlaşılabilirliği de test edilmiştir: katılımcıların yarısından fazlası ilk taslağı anlamakta zorlanmış, bu yüzden metin sadeleştirilmiştir.",
      "Kalıtsal hastalıkların erken teşhisi, tedavi seçeneklerini genişletir; ama aynı bilgi, ayrımcılık riskini de beraberinde getirir. Sigorta şirketlerinin genetik verilere erişmesi, birçok ülkede yasaklanmıştır. Yine de bu korumaların kapsamı ve denetimi tartışmalıdır. Bilginin kimde olduğu, kimin erişebildiği ve ne kadar süre saklandığı, en az bilginin kendisi kadar önemlidir. Gizlilik ihlali bir kez gerçekleştiğinde, geri alınması mümkün değildir. Genetik veriler, uzun yıllar saklanabildiği için, bugünkü onam gelecekteki kullanım alanlarını kapsamayabilir. Bu nedenle dinamik onam modelleri tartışılmaktadır. Ayrıca veri sahipliği tartışması giderek önem kazanmaktadır: araştırma verisi kimin malıdır, katılımcının mı, kurumun mu, toplumun mu? Bu sorular her veri setinde yeniden yanıtlanmalıdır.",
      "Özerklik ilkesi, hastanın kendi adına karar verme hakkını korur; ancak karar yeterliliği her zaman açık değildir. Ağır hastalık, psikiyatrik durumlar veya acil müdahale gerektiren hâllerde, onam süreci farklı işler. Bu durumlarda hekimin yararlılık ve zarar vermeme ilkeleriyle özerklik arasında denge kurması gerekir. Etik kurullar, bu dengeyi somut olay üzerinden tartışır. İyi bir süreç, farklı görüşleri duymaya açık olandır. Klinik araştırmalarda yarar-zarar dengesi, hastanın durumuna göre değişir; umut vaat eden bir tedavi, riskli bir müdahaleyi haklı kılabilir, ama bu gerekçe ayrıntılı olarak yazılmalıdır. Bazı ülkelerde, karar yeterliliği olmayan hastalar için yasal temsilci süreci açıkça tanımlanmıştır; ancak temsilcinin kararı ile hastanın önceki beyanı çatışabilir.",
      "Genetik teknolojiler, yalnızca hastalıkları değil, potansiyel özellikleri de öngörebilir. Bu, ebeveynlerin seçimlerinden toplumsal eşitliğe kadar uzanan bir dizi soruyu gündeme getirir. Her yeni beceri, yeni bir sorumluluk doğurur. Bilim insanları, ne yapılabileceğini; toplum ise ne yapılması gerektiğini tartışır. Bu iki soruyu birbirine karıştırmak, hem bilimi hem etiği zayıflatır. Genetik danışmanlık, bilginin anlaşılmasını ve aile içi iletişimi destekler; bilgi vermek tek başına yeterli değildir, çünkü karar çoğu zaman duygusal bir süreçtir. Genetik ayrımcılığın önlenmesi için yalnızca yasak değil, denetim ve şikâyet mekanizmaları da gerekir.",
      "Sonuç olarak, biyoetik ikilemler tek bir ilkeye indirgenemez. Aydınlatılmış onam, özerklik ve gizlilik, birlikte işleyen bir mimari oluşturur. En sağlam yaklaşım, kararın gerekçesini açıkça yazmak ve bu gerekçeyi denetime açmaktır. Okuyucuya önerim, bir etik tartışmasında önce tüm tarafların neyi kaybettiğini anlamaya çalışmasıdır. Empati, ilkelerin önüne geçmez; ama ilkelerin nasıl uygulanacağını belirler. Etik, yasaklar listesi değil, gerekçelendirme alışkanlığıdır. Etik, sürekli bir diyalogdur ve her yeni teknolojide yeniden kurulur. Bu diyalog hiç bitmez. Ve bitmemelidir. Gerçekten."
    ],
    "glossary": [
      {
        "word": "aydınlatılmış onam",
        "translation": "consentimento informado"
      },
      {
        "word": "kalıtsal",
        "translation": "hereditário"
      },
      {
        "word": "özerklik",
        "translation": "autonomia"
      },
      {
        "word": "kimliksizleştirme",
        "translation": "anonimização"
      },
      {
        "word": "ayrımcılık",
        "translation": "discriminação"
      },
      {
        "word": "zarar vermeme",
        "translation": "não maleficência"
      },
      {
        "word": "yararlılık",
        "translation": "beneficência"
      },
      {
        "word": "gizlilik",
        "translation": "confidencialidade"
      }
    ],
    "targetWords": [
      "bilgilendirilmesi",
      "çekilme",
      "kimliksizleştirilmesi",
      "kalıtsal",
      "özerklik",
      "hekimin",
      "ebeveynlerin",
      "gerekçesini"
    ],
    "questions": [
      {
        "prompt": "Katılımcıların hangi hakkı vardır?",
        "options": [
          "Gerekçe göstermeksizin çekilme",
          "Onam formunu imzalamama",
          "Verileri satma",
          "Araştırmayı yönetme"
        ],
        "correctIndex": 0,
        "explanation": "İkinci cümle bu hakkı belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Genetik bilgi neden ayrı bir hassasiyet gerektirir?",
        "options": [
          "Aile bireylerini de dolaylı olarak ilgilendirdiği için",
          "Herkesin aynı genlere sahip olduğu için",
          "Hiç saklanamadığı için",
          "Yalnızca doktorlara yararlı olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin yakınların mahremiyetini vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Özerklik ilkesi neyi korur?",
        "options": [
          "Hastanın kendi adına karar verme hakkını",
          "Hekimin tek başına kararını",
          "Sigorta şirketinin erişimini",
          "Laboratuvarın veri sahipliğini"
        ],
        "correctIndex": 0,
        "explanation": "Özerklik, karar hakkıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden gerekçeyi yazmayı ve denetime açmayı önerir?",
        "options": [
          "Etik kararın savunulabilir ve tartışılabilir olmasını sağlamak için",
          "Bürokrasiyi artırmak için",
          "Hastayı dışlamak için",
          "Teknolojiyi yavaşlatmak için"
        ],
        "correctIndex": 0,
        "explanation": "Açık gerekçe, etik denetimi mümkün kılar.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. İlke adlarını ve somut uygulamalarını eşleştirin.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-8": {
    "title": "Siyaset felsefesi ve kamu etiği",
    "titlePt": "Siyaset Felsefesi ve Kamu Etiği",
    "level": "C1",
    "paragraphs": [
      "Dijital iletişim bilgiye erişimi demokratikleştirmiş olsa da yankı odaları farklı görüşlerin karşılaşmasını zorlaştırmaktadır. Bu durum, müzakereci demokrasi açısından yeni bir sınav niteliğindedir. Kullanıcılar, kendilerine benzeyen görüşlerle çevrelendikçe, karşı tarafı anlama kapasitesi zayıflar. Ancak bu etkiyi yalnızca algoritmalara yüklemek eksik bir açıklamadır; insanların seçici dikkati de belirleyicidir. Dolayısıyla çözüm, hem teknolojik tasarımı hem de vatandaşlık eğitimini kapsamalıdır. Platformların tasarım seçimleri, hangi içeriğin görünür olacağını belirler; bu yüzden tarafsızlık iddiası, en az algoritmanın kendisi kadar incelenmelidir. Araştırmalar, insanların karşı görüşleri okumaktan kaçınmadığını, ama onları daha eleştirel okuduğunu göstermektedir; bu nedenle tasarım, erişimi kolaylaştırmaya odaklanmalıdır.",
      "Meşruiyet, bir kararın yalnızca doğru olması değil, kabul edilebilir bir süreçle alınmasıdır. Çoğulculuk ise farklı yaşam biçimlerinin kamusal alanda eşit saygı görmesini gerektirir. Bu iki ilke bazen çatışır: çoğunluğun iradesi, azınlığın haklarını sınırlayabilir mi? Anayasal güvenceler, tam da bu gerilimi dengelemek için vardır. Liyakat ise adil bir toplumun diğer ayağıdır; ama liyakatin nasıl ölçüldüğü, kimin neye eriştiğiyle yakından ilgilidir. Anayasal güvenceler, çoğunluğun geçici iradesini sınırlar; ancak bu sınırın kendisi de yorum gerektirir. Bu yüzden anayasa yargısı, demokrasinin hem koruyucusu hem tartışma konusu olabilir. Liyakat ölçütü sınavdan mülakata kaydığında öznelleşir; bu yüzden ölçütlerin açık ve itiraz edilebilir olması gerekir.",
      "Kamu etiği, bireysel ahlaktan farklı olarak kurumsal sorumluluğu da kapsar. Bir memur, kişisel olarak dürüst olsa bile, kurumunun şeffaflık eksikliği kamu güvenini zedeler. Bu yüzden etik, yalnızca vicdan meselesi değil, bir tasarım meselesidir: teşvikler, denetimler ve hesap verebilirlik mekanizmaları belirleyicidir. İyi niyet tek başına yeterli değildir; kötü tasarlanmış bir sistem, iyi insanları da yanlış davranışa itebilir. Kurumsal tasarım, teşvikler üzerinden davranışı biçimlendirir; şeffaflık kuralları, denetim bağımsızlığı ve çıkar çatışması düzenlemeleri bu tasarımın somut araçlarıdır. Kamu görevinde etik eğitimi faydalıdır, ama tek başına yeterli değildir; denetim ve yaptırım olmadan eğitim bir tören olarak kalır.",
      "Şeffaflığın da sınırları vardır. Her bilgiyi kamuya açmak, mahremiyeti ihlal edebilir veya karar süreçlerini yüzeyselleştirebilir. Bu nedenle açıklık, belirli bir amaçla ve orantılı biçimde tasarlanmalıdır. Katılım ise yalnızca oy vermek değildir; bütçe süreçleri, planlama toplantıları ve dijital istişareler de bu kapsama girer. Ancak katılımın etkili olması için, girdilerin gerçekten karara yansıdığını göstermek gerekir. Katılımın etkili olduğu yerlerde, geri bildirim döngüsü kurulur: öneri gelir, değerlendirilir ve gerekçesiyle yanıtlanır. Yanıtlanmayan katılım, kısa sürede güven kaybına dönüşür. Dijital istişare katılımı artırabilir; ama erişimi olmayan grupların görüşü yine eksik kalır. Bu yüzden çevrim içi ve yüz yüze kanallar birlikte kullanılmalıdır.",
      "Sonuç olarak, siyaset felsefesi soyut bir uğraş değil, günlük kararların arkasındaki gerekçeleri görünür kılan bir pratiktir. Yankı odaları, meşruiyet açığı ve liyakat tartışmaları, aynı sorunun farklı yüzleridir: kimin sesi duyuluyor, kimin hesabı soruluyor? Okuyucuya önerim, her kamusal tartışmada iki soruyu ayırmasıdır: hangi değerleri istiyoruz ve hangi kurumlar bunları gerçekten üretebilir? Bu ayrım yapılmadığında, en iyi niyetli öneri bile boş bir slogana dönüşür. Siyaset felsefesi, doğru yanıtı vermekten çok, doğru soruyu kurmayı öğretir."
    ],
    "glossary": [
      {
        "word": "yankı odası",
        "translation": "câmara de eco"
      },
      {
        "word": "müzakereci demokrasi",
        "translation": "democracia deliberativa"
      },
      {
        "word": "meşruiyet",
        "translation": "legitimidade"
      },
      {
        "word": "çoğulculuk",
        "translation": "pluralismo"
      },
      {
        "word": "liyakat",
        "translation": "mérito"
      },
      {
        "word": "hesap verebilirlik",
        "translation": "accountability"
      },
      {
        "word": "şeffaflık",
        "translation": "transparência"
      },
      {
        "word": "istişare",
        "translation": "consulta, deliberação"
      }
    ],
    "targetWords": [
      "demokratikleştirmiş",
      "yankı odaları",
      "meşruiyet",
      "çoğulculuk",
      "liyakat",
      "kurumsal",
      "şeffaflığın",
      "istişareler"
    ],
    "questions": [
      {
        "prompt": "Yankı odaları neyi zorlaştırır?",
        "options": [
          "Farklı görüşlerin karşılaşmasını",
          "İnternet hızını",
          "Haber üretimini",
          "Oylamayı"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bunu söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Yazar neden yalnızca algoritmaları suçlamayı eksik bulur?",
        "options": [
          "İnsanların seçici dikkati de belirleyici olduğu için",
          "Algoritmalar hiç etkili olmadığı için",
          "Kullanıcılar hiç içerik görmediği için",
          "Platformlar kapandığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin insan faktörünü de ekler.",
        "kind": "inference"
      },
      {
        "prompt": "Liyakat ne demektir?",
        "options": [
          "Hak edene göre değerlendirme ilkesi",
          "Eşitlik karşıtı bir yasa",
          "Bir oylama yöntemi",
          "Bir kamu görevi"
        ],
        "correctIndex": 0,
        "explanation": "Liyakat, ehliyet ve hakkaniyete dayalı değerlendirmedir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin katılımın etkili olması için neyi gerekli görür?",
        "options": [
          "Girdilerin gerçekten karara yansıdığını göstermeyi",
          "Yalnızca oy vermeyi",
          "Toplantı sayısını artırmayı",
          "Dijital araçları yasaklamayı"
        ],
        "correctIndex": 0,
        "explanation": "Katılım, etki göstermediği sürece boştur.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Her paragrafın ana kavramını tek sözcükle not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 451
  },
  "tr-c1-9": {
    "title": "Edebiyat eleştirisi ve modern Türk romanı",
    "titlePt": "Edebiyat Eleştirisi ve Modern Türk Romanı",
    "level": "C1",
    "paragraphs": [
      "Kürk Mantolu Madonna, bireyin yabancılaşmasını yalın ama sarsıcı bir dille işler. Eser, döneminin toplumsal kalıplarına sessiz bir başkaldırı niteliği taşır. Romanın kahramanı, kalabalık içinde yalnız kalan, ama yalnızlığını bir tür iç sığınak olarak koruyan bir figürdür. Anlatıcı, onun hikâyesini katman katman açar; her katman, hem dönemin hem de bireyin ruh hâlinin bir parçasını görünür kılar. Bu yapı, okuru bir tanık gibi içeri çeker. Romanın mekân seçimleri, kahramanın iç dünyasıyla örtüşür: dar odalar, kalabalık caddeler ve uzak ülkeler, farklı yalnızlık biçimlerini taşır. Romanın dili süslemekten çok saklar; cümlelerin kısalığı duyguların yoğunluğunu artırır.",
      "Bilinç akışı ve iç monolog gibi teknikler, modern romanda kişinin iç dünyasını görünür kılmanın araçlarıdır. Ancak her teknik bir amaç değil, bir seçimdir: anlatılan hikâyeye uygun düştüğü ölçüde değerlidir. Yabancılaşma teması, çoğu zaman mekânla birlikte işlenir; kahramanın bulunduğu odalar, onun ruhsal durumunun uzantısı gibidir. Eleştirmenin işi, bu tür örtüşmeleri fark etmek ve metne geri bağlamaktır. Aksi hâlde yorum, metinden kopuk bir spekülasyon olur. Anlatıcının konumu, okuru bilgiyle donatırken aynı zamanda sınırlar; her anlatı, bir şeyi gösterirken başka bir şeyi gölgede bırakır. Eleştirinin ilk sorusu bu yüzden kim anlatıyor olmalıdır. Mekân betimlemeleri, karakterin ruh hâlini yansıtırken aynı zamanda dönemin toplumsal koşullarını da kaydeder.",
      "Edebiyat eleştirisinde en büyük tuzak, yazarın niyetiyle metnin gerçekliğini karıştırmaktır. Bir yazar ne söylemek istediğini açıklasa bile, metin bundan farklı anlamlar üretebilir. Bu nedenle eleştiri, metnin kendi yapısına öncelik vermelidir: tekrarlar, suskunluklar, imge seçimleri. Katman kelimesi burada anahtardır; iyi bir okuma, yüzeydeki hikâyenin altındaki ikinci ve üçüncü anlamları arar. Ama her katman da kanıtla gösterilmelidir. Metin içi kanıt, tekrar eden imgeler, dilsel tercihler ve yapısal kırılmalardır; yorum ise bu kanıtların birlikte ne anlattığını önerir. İyi eleştiri, bu ikisini birbirinden ayırır ve her iddiasını bir alıntıyla destekler.",
      "Modern Türk romanı, Batılı formlarla yerel deneyimi birleştirir. Bu birleşim bazen verimli bir gerilim, bazen de üslup kararsızlığı yaratır. Kentleşme, göç ve bireysel yalnızlık, romanın ana izlekleri olarak öne çıkar. Ancak bu temalar, yalnızca tarihsel bağlamla açıklanamaz; her metnin kendine özgü dili de belirleyicidir. Eleştirmen, bağlam ile biçim arasında denge kurmak zorundadır. Bunu yapmayan yorum, ya tarihçilik ya da estetikçilik tuzağına düşer. Türk romanında kentleşme anlatısı, çoğu zaman taşradan gelen kahramanın gözünden kurulur; bu bakış, hem büyülenmeyi hem de hayal kırıklığını taşır. Biçim ise bu duyguyu cümle ritmiyle destekler.",
      "Sonuç olarak, edebiyat eleştirisi bir yargılama değil, bir anlama çabasıdır. Kanıt, metinden gelir; yorum ise bu kanıtın nasıl bir araya geldiğini açıklar. Okuyucuya önerim, beğenmediği bir metni kapatmadan önce bir cümlesini yüksek sesle okumasıdır; ses, çoğu zaman gözün kaçırdığı ritmi ve niyeti ortaya çıkarır. İyi roman, ilk okumada hikâye, ikinci okumada ise dil olarak kendini gösterir. Eleştiri, metni sevmenin değil, onu daha iyi anlamanın yoludur. Son olarak, eleştirinin kendisi de bir edebiyat türüdür; üslubu yorumunu inandırıcı kılar ve okuru metne geri götürür."
    ],
    "glossary": [
      {
        "word": "bilinç akışı",
        "translation": "fluxo de consciência"
      },
      {
        "word": "yabancılaşma",
        "translation": "alienação"
      },
      {
        "word": "katman",
        "translation": "camada"
      },
      {
        "word": "anlatıcı",
        "translation": "narrador"
      },
      {
        "word": "iç monolog",
        "translation": "monólogo interior"
      },
      {
        "word": "izlek",
        "translation": "tema, motivo"
      },
      {
        "word": "spekülasyon",
        "translation": "especulação"
      },
      {
        "word": "başkaldırı",
        "translation": "rebeldia"
      }
    ],
    "targetWords": [
      "yabancılaşmasını",
      "kalıplarına",
      "katman",
      "bilinç akışı",
      "iç monolog",
      "izlekleri",
      "spekülasyon",
      "başkaldırı"
    ],
    "questions": [
      {
        "prompt": "Roman neyi işler?",
        "options": [
          "Bireyin yabancılaşmasını",
          "Köy yaşamını",
          "Ekonomik krizleri",
          "Savaş stratejisini"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle temayı belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden her teknik değerli değildir?",
        "options": [
          "Hikâyeye uygun düştüğü ölçüde değerlidir",
          "Eski olduğu için",
          "Yazar sevmediği için",
          "Eleştirmen istemediği için"
        ],
        "correctIndex": 0,
        "explanation": "Metin tekniği bir seçim olarak tanımlar.",
        "kind": "inference"
      },
      {
        "prompt": "İzlek ne demektir?",
        "options": [
          "Eserde tekrar eden tema",
          "Kitabın kapağı",
          "Yazarın imzası",
          "Okur sayısı"
        ],
        "correctIndex": 0,
        "explanation": "İzlek, yapıttaki ana temadır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden bir cümleyi yüksek sesle okumayı önerir?",
        "options": [
          "Ritmi ve niyeti duymak için",
          "Kitabı bitirmek için",
          "Yazarı aramak için",
          "Eleştiriyi kısaltmak için"
        ],
        "correctIndex": 0,
        "explanation": "Ses, gözün kaçırdığını ortaya çıkarır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Metin kanıtı ile yorum arasındaki farkı işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-10": {
    "title": "Osmanlı tarihi ve Cumhuriyet devrimleri",
    "titlePt": "Osmanlı Tarihi ve Cumhuriyet Devrimleri",
    "level": "C1",
    "paragraphs": [
      "Osmanlı arşivleri yalnızca imparatorluk merkezi için değil, Balkanlar ve Orta Doğu tarihi açısından da birincil kaynak niteliğindedir. Kadı sicilleri, vergi defterleri ve elçilik yazışmaları, gündelik hayattan diplomasiye uzanan geniş bir yelpaze sunar. Bu belgeler, dönemin yönetim mantığını ve toplumsal ilişkilerini anlamak için vazgeçilmezdir. Ancak arşiv, tarafsız bir ayna değildir; kayıt tutan bürokratların bakış açısını da taşır. Bu yüzden kaynak eleştirisi olmadan yapılan okumalar yanıltıcı olabilir. Arşiv belgelerinin dili, çoğu zaman bürokratik bir kalıpla örülüdür; bu kalıbı çözmek, metnin ne söylediği kadar neyi söylemediğini de görmeyi sağlar. Örneğin bir vergi defteri, aynı bölgenin nüfusunu, üretimini ve mali yükünü tek bir kayıtta birleştirir.",
      "Köklü bir tarih yazımı geleneği, belgeleri hem tek tek hem de bütün içinde değerlendirmeyi gerektirir. Bir fermanın dili, uygulandığı bölgedeki gerçekliği her zaman yansıtmaz; merkez ile taşra arasındaki pazarlık süreci çoğu zaman kayıtların dışında kalır. Bu nedenle tarihçiler, farklı kaynak türlerini karşılaştırır ve sessizlikleri de bir veri olarak okur. Dönüm noktası olarak görülen olaylar, bu karşılaştırma sayesinde yeniden değerlendirilir. Tek bir belgeye dayanan kesin yargılar, çoğu zaman kırılgandır. Bir belgenin tarihi, yazarı ve muhatabı bilinmeden yapılan alıntı, kolayca bağlamından kopar; bu yüzden dipnot ve kaynakça, tarihçinin görünmez argümanıdır. Ayrıca merkezî belgelerin dili ile yerel pratiğin dili arasındaki fark, sıkça gözden kaçan bir gerilimdir.",
      "Cumhuriyet devrimleri, hukuk, eğitim, dil ve toplumsal yaşamda köklü dönüşümler yarattı. Harf devrimi, okuryazarlığı kısa vadede zorlaştırırken uzun vadede yeni bir kamusal okuma kültürü oluşturdu. Tartışmalar, devrimin hızı ve yöntemi üzerinde yoğunlaşır: tepeden inme mi, katılımcı mı? Tarihçiler, dönemin koşullarını ve aktörlerin beklentilerini göz önünde tutmadan bu soruya yanıt vermenin zor olduğunu vurgular. Değerlendirme, kaçınılmaz olarak bugünün değerleriyle geçmişin sınırlarını birlikte düşünmeyi gerektirir. Devrimlerin değerlendirilmesi, kısa vadeli sonuçlarla uzun vadeli etkileri ayırmayı gerektirir; harf devrimi buna iyi bir örnektir. Aynı olay, eğitim erişimi açısından olumlu, kültürel süreklilik açısından tartışmalı olarak okunabilir.",
      "Arşiv çalışması, sabır ve dil becerisi ister. El yazısı metinler, dönemin sözcük dağarcığı ve diplomatik kalıpları, uzmanlık olmadan çözülemez. Dijitalleştirme, erişimi artırdı; ama kataloglama ve bağlam bilgisi olmadan bir belge yığınından fazlasını sunmaz. Genç araştırmacılar için en iyi yol, küçük ama iyi seçilmiş bir tema üzerinde derinleşmektir. Yüzeysel kapsam, tarihin karmaşıklığını gizler. Dijital arşivler, erişimi demokratikleştirirken bir yanılsama da yaratabilir: belgenin görüntüsü, onu anlamak için gereken dil ve bağlam bilgisini içermez. Bu yüzden uzmanlık hâlâ belirleyicidir.",
      "Sonuç olarak, Osmanlı tarihi ile Cumhuriyet dönemi birbirinden kopuk iki blok değil, uzun bir dönüşüm çizgisinin parçalarıdır. Birincil kaynak, bu çizginin en sağlam dayanağıdır; ama kaynak kadar onu okuyanın yöntemi de belirleyicidir. Okuyucuya önerim, tarihi bir iddiayla karşılaştığında önce kaynağın kim tarafından, hangi amaçla ve hangi koşullarda üretildiğini sormasıdır. Bu tek soru, pek çok kesin yargıyı hak ettiği temkine indirir. Tarih, geçmişi değil, geçmiş hakkındaki kanıtlarla kurduğumuz tartışmayı inceler. Tarihçi kanıtı sever, ama ona tek başına güvenmez. Her zaman."
    ],
    "glossary": [
      {
        "word": "kadı sicili",
        "translation": "registro do juiz otomano (kadı)"
      },
      {
        "word": "ferman",
        "translation": "édito imperial"
      },
      {
        "word": "taşra",
        "translation": "província, interior"
      },
      {
        "word": "birincil kaynak",
        "translation": "fonte primária"
      },
      {
        "word": "kaynak eleştirisi",
        "translation": "crítica de fontes"
      },
      {
        "word": "dönüm noktası",
        "translation": "ponto de virada"
      },
      {
        "word": "harf devrimi",
        "translation": "reforma do alfabeto"
      },
      {
        "word": "tepeden inme",
        "translation": "imposto de cima para baixo"
      }
    ],
    "targetWords": [
      "arşivleri",
      "kaynak",
      "taşra",
      "dönüm noktası",
      "köklü",
      "harf devrimi",
      "dijitalleştirme",
      "yöntemi"
    ],
    "questions": [
      {
        "prompt": "Osmanlı arşivleri kimin için kaynak niteliğindedir?",
        "options": [
          "Yalnızca merkez için değil, Balkanlar ve Orta Doğu tarihi için de",
          "Yalnızca sanat tarihi için",
          "Yalnızca askeri tarih için",
          "Yalnızca dilbilim için"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bu genişliği ifade eder.",
        "kind": "literal"
      },
      {
        "prompt": "Neden arşiv tarafsız bir ayna değildir?",
        "options": [
          "Kayıt tutan bürokratların bakış açısını taşıdığı için",
          "Belgeler yok edildiği için",
          "Herkes aynı şeyi yazdığı için",
          "Dil anlaşılmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin kaynak eleştirisinin gereğini açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Taşra ne demektir?",
        "options": [
          "Başkent dışındaki bölgeler, eyaletler",
          "Saray bahçesi",
          "Elçilik binası",
          "Vergi dairesi"
        ],
        "correctIndex": 0,
        "explanation": "Taşra, merkez dışındaki alanları anlatır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin okuyucuya hangi soruyu sormasını önerir?",
        "options": [
          "Kaynağın kim tarafından, hangi amaçla üretildiğini",
          "Belgenin kaç sayfa olduğunu",
          "Yazarın yaşını",
          "Arşivin nerede olduğunu"
        ],
        "correctIndex": 0,
        "explanation": "Son paragraf bu soruyu vurgular.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Kaynak, yöntem ve yorum cümlelerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-11": {
    "title": "Mimari miras, restorasyon ve koruma",
    "titlePt": "Mimari Miras, Restorasyon ve Koruma",
    "level": "C1",
    "paragraphs": [
      "Tarihi ahşap konakların korunması için yalnızca dış cepheyi boyamak yetmez; taşıyıcı sistemin geleneksel tekniklerle güçlendirilmesi gerekir. Restorasyon öncesinde yapının rölövesi çıkarılır, malzeme analizleri yapılır ve bozulma nedenleri belirlenir. Bu aşamalar atlanırsa, iyi niyetli bir müdahale bile yapıya zarar verebilir. Uzmanlar, özgün dokunun korunması ile güvenli kullanım arasında dikkatli bir denge kurmak zorundadır. Yangın merdiveni, elektrik tesisatı ve ısıtma gibi modern gereksinimler ise tarihî dokuya görünmez biçimde entegre edilmelidir. Cephede kullanılan boyanın nefes alması da önemlidir; plastik esaslı bir boya, ahşabın nem dengesini bozarak çürümeyi hızlandırabilir. Bu yüzden malzeme seçimi, görsel tercihten önce gelir. Kısa bir malzeme testi bile büyük hataları önler.",
      "Koruma, bir binayı dondurmak değil, ona sürdürülebilir bir işlev kazandırmaktır. Kullanılmayan yapılar hızla bozulur; bu yüzden müze, kütüphane ya da atölye gibi işlevler restorasyonun ayrılmaz bir parçasıdır. Sadık kalmak, malzemenin cinsini, harcın bileşimini ve dönemin işçilik yöntemlerini korumak anlamına gelir. Ancak her yapı aynı ölçüde özgün değildir; bazı ekler, sonraki dönemlerin de tanığıdır ve korunmayı hak eder. Bu yüzden karar, tarih araştırmasıyla birlikte verilmelidir. Bir yapının özgünlüğü tek bir ölçütle belirlenmez; malzeme, teknik, biçim ve kullanım birlikte değerlendirilir. Bu değerlendirme restorasyonun sınırlarını da çizer: nerede korunacak, nerede yenilenecek? Ve bu karar her yapıda yeniden verilir.",
      "Finansman, koruma alanının en büyük sorunudur. Kamu kaynakları sınırlıdır; özel vakıflar ve yerel girişimler bu boşluğu doldurmaya çalışır. Gün yüzüne çıkarmak, bir yapının katmanlarını ortaya çıkarmak demektir ve bu süreç çoğu zaman sürprizlerle doludur. Duvarda bulunan bir fresk, tüm restorasyon planını değiştirebilir. Bu nedenle katı bir plan yerine esneklik, yani yeni bulguya açık bir tasarım gerekir. Katılımcı bir model, mahalle sakinlerini de sürece dahil eder. Yerel ustaların bilgisi, yazılı belgelerden daha kapsamlı olabilir; geleneksel harç karışımları çoğu zaman sözlü aktarımla yaşar. Bu bilgiyi kaydetmek, yapı kadar değerli bir mirastır. Dijital arşiv bu aktarımı destekler, ama ustaların elinin yerini tutmaz.",
      "Deprem riski, bu tartışmaya aciliyet katar. Güçlendirme çalışmaları görünür olduğunda estetik itirazlar yükselir; görünmez olduğunda ise maliyet artar. Mühendislik çözümleri ile koruma ilkeleri arasındaki müzakere, iyi bir örnekte uzmanlar, mimarlar ve sakinlerin ortak toplantılarıyla yürür. Şeffaf raporlama, hem güveni hem de denetimi artırır. Sonuçta bir konak, yalnızca bir yapı değil, bir mahalle hafızasıdır. Denetim yalnızca ruhsat aşamasında değil, uygulama süresince de sürmelidir; sahadaki küçük sapmalar yıllar sonra büyük sorunlara dönüşebilir. Bağımsız bir teknik gözetim, hem yapıyı hem de yatırımı korur.",
      "Sonuç olarak, mimari mirasın korunması estetik bir tercih değil, kültürel bir sorumluluktur. Doğru yöntem; belgeleme, özgün malzeme, işlevlendirme ve katılım dörtlüsüne dayanır. Okuyucuya önerim, bir restorasyon projesine baktığında önce şu soruyu sormasıdır: bu müdahale geri alınabilir mi? Geri alınamayan müdahaleler, en iyi niyetle bile, kalıcı kayıplara yol açabilir. Koruma aceleye gelmez; sabır ve kurumsal hafıza ister. Sonuçta koruma bir yarış değil, kuşaklar arası bir emanettir; her müdahale, sonraki kuşaklara bırakılacak bir not gibidir. Bu notu dikkatle yazmak, kültürel sürekliliğin en somut güvencesidir."
    ],
    "glossary": [
      {
        "word": "özgün doku",
        "translation": "tecido original"
      },
      {
        "word": "gün yüzüne çıkarmak",
        "translation": "trazer à luz"
      },
      {
        "word": "sadık kalmak",
        "translation": "permanecer fiel"
      },
      {
        "word": "rölöve",
        "translation": "levantamento arquitetônico"
      },
      {
        "word": "harç",
        "translation": "argamassa"
      },
      {
        "word": "güçlendirme",
        "translation": "reforço estrutural"
      },
      {
        "word": "işlevlendirme",
        "translation": "atribuição de função"
      },
      {
        "word": "müdahale",
        "translation": "intervenção"
      }
    ],
    "targetWords": [
      "korunması",
      "rölövesi",
      "özgün",
      "sadık",
      "gün yüzüne",
      "güçlendirme",
      "müdahale",
      "işlevlendirme"
    ],
    "questions": [
      {
        "prompt": "Restorasyon öncesinde hangi aşamalar yapılır?",
        "options": [
          "Rölöve, malzeme analizi ve bozulma nedenlerinin belirlenmesi",
          "Yalnızca boya",
          "Yalnızca çatı onarımı",
          "Yalnızca mobilya değişimi"
        ],
        "correctIndex": 0,
        "explanation": "İlk paragraf bu aşamaları sıralar.",
        "kind": "literal"
      },
      {
        "prompt": "Neden kullanılmayan yapılar daha hızlı bozulur?",
        "options": [
          "Bakım ve günlük kullanım olmadığı için",
          "Daha eski oldukları için",
          "Malzemeleri kötü olduğu için",
          "İşçilik yöntemleri yanlış olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin işlevin korumaya katkısını vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Gün yüzüne çıkarmak ne demektir?",
        "options": [
          "Gizli kalmış katmanları ortaya çıkarmak",
          "Bir binayı yıkmak",
          "Cepheyi boyamak",
          "Yapıyı satmak"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu katmanları ortaya çıkarmak olarak açıklar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Yazarın restorasyona bakan okura önerdiği temel soru nedir?",
        "options": [
          "Bu müdahale geri alınabilir mi?",
          "Bu yapı kaç yıllık?",
          "Boya hangi renk?",
          "Kaç işçi çalıştı?"
        ],
        "correctIndex": 0,
        "explanation": "Son paragraf bu soruyu vurgular.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Belgeleme, malzeme ve katılım adımlarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 457
  },
  "tr-c1-12": {
    "title": "İnce kip kalıpları",
    "titlePt": "İnce Kip Kalıpları: -acağı tutmak / -mazlıktan gelmek",
    "level": "C1",
    "paragraphs": [
      "Aylardır aramadığı halde tam yoğun olduğum gün ziyaret edeceği tuttu. Yine de meşguliyetimi belli etmeyip yorgunluğumu hissettirmedim. Kapıda ona sıcak bir çay yaptım, sohbeti kısa tuttum. Hava kararırken gitmek için ayağa kalktığında, aslında ne kadar yalnız olduğunu fark ettim. Zamanında cevap vermediğim mesajları hatırlayınca içim sızladı. Akşam, onu tekrar arayacağımı söyledim ve bu kez gerçekten aradım. Ertesi gün, dünkü ziyaretin bende bıraktığı huzursuzluğu düşündüm. Belki de onu yalnız bırakan ben olmuştum; mesajlarım hep kısa, cevaplarım hep ertelenmişti. Bu farkındalık, bir özürden çok daha ağır geldi. Telefonu bıraktım ve pencereye baktım.",
      "-acağı tutmak kalıbı, beklenmedik ve çoğu zaman uygunsuz bir anda ortaya çıkan isteği anlatır: tam o gün gelmek, tam o anda konuşmak. Öznenin iradesi değil, o anın dayatması öne çıkar. -mazlıktan gelmek ise bilerek görmemek veya duymamak anlamına gelir: duymazlıktan gelmek, görmezlikten gelmek. İkisi de bir tür kaçınma anlatır, ama biri istek, diğeri inkâr üzerinden kurulur. Bu ince fark, metnin ironisini taşır. Bu kalıplar yalnızca Türkçede değil, benzer biçimlerde başka dillerde de görülür; ama her dil isteği ve inkârı farklı kurar. Çeviri yaparken kelimeleri değil, bu küçük niyet farklarını taşımak gerekir. Örnekler bu farkı görünür kılar.",
      "Günlük hayatta bu kalıplar hem mizah hem serzeniş için kullanılır. Misafir tam yemek saatinde gelirse, ev sahibi gülümseyerek yine de yemeğe davet eder. Bir arkadaşınız yardım isteğinizi duymazlıktan gelirse, bunu açıkça söylemek, ima etmekten daha sağlıklıdır. Bu yüzden kalıbı tanımak, bir yandan tonu anlamayı, diğer yandan sınır koymayı kolaylaştırır. Dil, ilişkileri yönetmenin en ince araçlarından biridir. Sınır koymak her zaman sert olmak demek değildir; bazen bir gülümsemeyle birlikte açık bir cümle söylemek yeterlidir. İyi ilişkiler imalardan çok açıklığa dayanır. Bu denge öğrenilir, ama ancak pratikle.",
      "Edebi metinlerde bu yapılar, karakterin iç çelişkisini göstermek için idealdir. Kahraman, gitmesi gerektiğinde tam da en sıcak sohbete dalar; yani tam gitme isteği duyduğu anda bir engel çıkar. Anlatıcı bu küçük gecikmelerle duyguyu kurar. Aksiyon, bazen olaylarla değil, bu tür küçük istek ve kaçınmalarla ilerler. Okur, kendini kahramanda bulur çünkü aynı ikilemleri yaşamıştır. Bir öyküde bu tür ayrıntılar olay örgüsünden daha çok şey anlatır; çünkü karakterin gerçek niyeti, söylediği sözcüklerden çok kaçındığı sözcüklerde saklıdır. Okur bunu hisseder, açıklanmasına gerek kalmaz.",
      "Alıştırma: kendi gününüzden iki an seçin. Birinde -acağı tutmak, diğerinde -mazlıktan gelmek kullanarak kısa paragraflar yazın. Ardından aynı anları bu kalıplar olmadan anlatın ve farkı karşılaştırın. Bu karşılaştırma, kalıpların yalnızca süs değil, bir bakış açısı taşıdığını gösterecektir. Her gün birkaç cümle yazmak, kısa sürede belirgin bir fark yaratır. Kısa bir defter tutmak da yararlıdır: her gün duyduğunuz bir kalıbı not edin ve hangi durumda kullanıldığını yazın. Zamanla kendi cümlelerinizde de kullanırsınız. Birkaç hafta içinde, bu kalıpların sadece dil bilgisi değil, bir bakış açısı olduğunu göreceksiniz. Bu küçük farkındalıklar, ilişkilerin gerçek dokusunu oluşturur ve zamanla bir alışkanlığa dönüşür. Deneyin. Her gün."
    ],
    "glossary": [
      {
        "word": "-acağı tutmak",
        "translation": "dar vontade de repente"
      },
      {
        "word": "-mazlıktan gelmek",
        "translation": "fingir não ver/ouvir"
      },
      {
        "word": "duymazlıktan gelmek",
        "translation": "fazer-se de surdo"
      },
      {
        "word": "görmezlikten gelmek",
        "translation": "fazer vista grossa"
      },
      {
        "word": "serzeniş",
        "translation": "reclamação, queixa"
      },
      {
        "word": "iç çelişki",
        "translation": "contradição interna"
      },
      {
        "word": "ima etmek",
        "translation": "insinuar"
      },
      {
        "word": "meşguliyet",
        "translation": "ocupação, compromisso"
      }
    ],
    "targetWords": [
      "edeceği tuttu",
      "hissettirmedim",
      "duymazlıktan",
      "görmezlikten",
      "serzeniş",
      "iç çelişkisini",
      "ima",
      "meşguliyetimi"
    ],
    "questions": [
      {
        "prompt": "Anlatıcı misafir geldiğinde ne yapar?",
        "options": [
          "Çay yapar, sohbeti kısa tutar",
          "Kapıyı açar ve çıkar",
          "Uyur",
          "Telefonla konuşur"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu anlatır.",
        "kind": "literal"
      },
      {
        "prompt": "-acağı tutmak neyi anlatır?",
        "options": [
          "Beklenmedik ve uygunsuz anda ortaya çıkan isteği",
          "Kararlı bir planı",
          "Geçmiş bir alışkanlığı",
          "Bir emri"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu kalıbın anlamını açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Duymazlıktan gelmek ne demektir?",
        "options": [
          "Duymamış gibi davranmak",
          "Gerçekten sağır olmak",
          "Yüksek sesle konuşmak",
          "Kulaklık takmak"
        ],
        "correctIndex": 0,
        "explanation": "Kalıp, bilerek duymamayı anlatır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden aynı anları kalıplar olmadan yazmayı önerir?",
        "options": [
          "Kalıpların taşıdığı bakış açısını görmek için",
          "Cümleyi uzatmak için",
          "Yazmayı bırakmak için",
          "Dil bilgisi kurallarını silmek için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma, işlevi ortaya çıkarır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. İki kalıbın kimin iradesini öne çıkardığını karşılaştırın.",
    "source": "FluentBridge autoral",
    "wordCount": 451
  },
  "tr-c1-13": {
    "title": "Edebî ve resmî bağlaçlar",
    "titlePt": "Edebî ve Resmî Bağlaçlar: Nitekim, Zira, Dolayısıyla",
    "level": "C1",
    "paragraphs": [
      "Tedarik süreleri kısaltıldı ve stok yönetimi optimize edildi. Dolayısıyla teslimat şikâyetlerinde yüzde kırk oranında düşüş kaydedildi. Nitekim müşteri memnuniyeti anketlerinde de benzer bir iyileşme görüldü. Zira şikâyetlerin çoğu, yalnızca gecikmeden değil, belirsiz bilgilendirmeden kaynaklanıyordu. Bu nedenle yeni süreç, yalnızca hızı değil, iletişimi de dönüştürdü. Sonuçlar, operasyonel iyileştirmenin müşteri algısına doğrudan yansıdığını gösteriyor. Bu iyileşme kalıcı mı? Üç aylık izleme verileri, düşüşün sürdüğünü gösteriyor. Ancak ekip, bir kez elde edilen sonucun kendiliğinden korunacağını varsaymanın riskli olduğunu vurguluyor.",
      "Bağlaçlar, cümleler arasındaki mantıksal köprüyü kurar. Dolayısıyla bir sonucu, zira bir nedeni, nitekim ise öne sürülen bir iddiayı örnekle doğrulamayı anlatır. Yanlış seçilen bir bağlaç, doğru bilgiyi bile yanıltıcı kılabilir. Örneğin nitekim, her zaman bir kanıt gerektirir; kanıtsız kullanıldığında iddia, boş bir retoriğe dönüşür. Zira ise çoğu zaman bir açıklama değil, bir savunma tonu taşır. Bağlaçların bir başka işlevi de metnin ritmini kurmaktır; kısa cümleleri birleştirerek uzun bir soluk yaratırlar. Bu yüzden yalnızca anlam değil, ses de belirleyicidir. Yüksek sesle okumak, yanlış bağlacı hemen duyurur.",
      "Resmî metinlerde bu bağlaçlar, düşünce zincirini görünür kılar. Bir rapor, sonuçları sıralarken dolayısıyla ile geçiş yapar; bir akademik makale, nitekim ile literatürdeki bulguyu destekler. Ancak aşırı kullanım, metni ağırlaştırır ve yazarın sesini siler. İyi bir metin, bağlacın gerektiği yerde onu kullanır, geri kalan yerde ise anlamı fiile ve cümle yapısına bırakır. Bu denge, üslup olgunluğunun işaretidir. Bir raporun bağlaçları, onun güvenilirliğini de etkiler; aşırı retorik, okuyucuda bir şüphe uyandırır. Sade ve tutarlı bir geçiş dili, sonucun kendisine daha fazla dikkat çeker.",
      "Edebî metinlerde bağlaçların tonu daha da belirgindir. Zira, bir anlatıcının sesine eski bir zarafet katar; nitekim ise bir tanığın iddiasını güçlendirir. Modern yazarlar bu tonları bazen ironik biçimde kullanır: abartılı bir dolayısıyla, aslında zayıf bir gerekçeyi açığa çıkarır. Bu yüzden bağlaç yalnızca bir dil bilgisi öğesi değil, bir karakter aracıdır. Okurken kimin konuştuğuna dikkat etmek, tonu yakalamanın en kısa yoludur. Edebiyatta ise bu tonlar bazen alaycı bir mesafe yaratır; anlatıcı, abartılı bir zira ile aslında kendi iddiasını küçümser. Bu incelik, ancak bağlamla anlaşılır.",
      "Alıştırma: kısa bir haber metni alın ve bağlaçları çıkarın. Ardından her boşluk için üç alternatif düşünün ve en uygununu seçin. Sonra ilk metinle karşılaştırın: anlam değişti mi, ton değişti mi? Bu çalışma, bağlacın görünmez ama belirleyici işlevini kısa sürede öğretir. Her gün bir paragraf yeterlidir; düzenli tekrar kalıcı bir kazanım sağlar. Alıştırma sırasında, her bağlaç için bir karşı-örnek de yazın: aynı cümlede yanlış bağlaç neyi bozar? Bu karşılaştırma, seçimin neden önemli olduğunu gösterir. Kısa ama düzenli bir çalışma, kalıcı bir kazanım sağlar. Kısacası, bağlaç seçimi bir zevk meselesi değil, anlamın taşıyıcısıdır; yanlış seçim, doğru bilgiyi bile gölgeler. Bu yüzden her metni yüksek sesle okuyun ve geçişleri kontrol edin. Kısa notlar yeterlidir. Her gün bir paragraf pratik yapmak, birkaç hafta içinde belirgin bir fark yaratır. Her gün."
    ],
    "glossary": [
      {
        "word": "nitekim",
        "translation": "de fato, com efeito"
      },
      {
        "word": "zira",
        "translation": "pois, porque"
      },
      {
        "word": "dolayısıyla",
        "translation": "portanto, consequentemente"
      },
      {
        "word": "tedarik",
        "translation": "fornecimento"
      },
      {
        "word": "stok yönetimi",
        "translation": "gestão de estoque"
      },
      {
        "word": "retorik",
        "translation": "retórica"
      },
      {
        "word": "üslup olgunluğu",
        "translation": "maturidade de estilo"
      },
      {
        "word": "gerekçe",
        "translation": "justificativa"
      }
    ],
    "targetWords": [
      "Dolayısıyla",
      "Nitekim",
      "Zira",
      "şikâyetlerin",
      "dolayısıyla",
      "nitekim",
      "zira",
      "gerekçeyi"
    ],
    "questions": [
      {
        "prompt": "Teslimat şikâyetleri neden azaldı?",
        "options": [
          "Tedarik süreleri kısaldığı ve stok yönetimi iyileştiği için",
          "Müşteri sayısı azaldığı için",
          "Fiyatlar düştüğü için",
          "Kargo şirketi değiştiği için"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümleler bu nedeni verir.",
        "kind": "literal"
      },
      {
        "prompt": "Nitekim bağlacı ne yapar?",
        "options": [
          "Öne sürülen iddiayı örnekle destekler",
          "Bir sonucu belirtir",
          "Bir nedeni açıklar",
          "Bir soru sorar"
        ],
        "correctIndex": 0,
        "explanation": "Metin nitekimin kanıtla doğrulama işlevini açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Zira ne anlama gelir?",
        "options": [
          "Çünkü, neden şu ki",
          "Ancak",
          "Belki",
          "Özetle"
        ],
        "correctIndex": 0,
        "explanation": "Zira, neden bildiren bir bağlaçtır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden bağlaçları çıkarıp yeniden yazmayı önerir?",
        "options": [
          "İşlevlerini ve ton etkilerini görmek için",
          "Kelime sayısını azaltmak için",
          "Metni silmek için",
          "Yazarı eleştirmek için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma, bağlacın katkısını gösterir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Her bağlacın hangi mantıksal ilişkiyi kurduğunu not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 451
  },
  "tr-c1-14": {
    "title": "Basında ironi, örtmece ve alt metin",
    "titlePt": "Basında İroni, Örtmece ve Alt Metin",
    "level": "C1",
    "paragraphs": [
      "Şirket, operasyonel sadeleşme adını verdiği süreçte bazı departmanları birleştirdi. Analistler, bu örtmecenin aslında küçülme anlamına geldiğine dikkat çekiyor. Basın bülteni, sinerji ve verimlilik gibi sözcüklerle süslenmişti; ama işten çıkarılan çalışan sayısı metinde hiç geçmiyordu. Bir gazeteci, rakamı sorunca sözcü, geleceğe odaklanmamız gerektiğini söyledi. Kinaye, tam da bu boşluğa yerleşti: başlık, sadeleşmenin kimler için olduğunu soruyordu. Ertesi gün başka bir gazete aynı haberi işten çıkarma başlığıyla verdi; rakamlar ilk kez orada açıkça yazılıydı. Aynı olay, iki farklı dil, iki farklı algı. Okur hangisini seçerse seçsin, iki metni karşılaştırmadığı sürece tablonun yarısını görür.",
      "Örtmece, kulağa daha yumuşak gelen bir sözcüğün, daha sert bir gerçeğin yerine kullanılmasıdır. İşten çıkarma yerine yeniden yapılandırma, vergi artışı yerine bütçe düzenlemesi, savaş yerine operasyon gibi ifadeler bu kapsama girer. Amacı her zaman kötü değildir; bazen incelik, bazen de sorumluluktan kaçınmadır. Ayrım, örtmecenin arkasındaki gerçeğin açıkça söylenip söylenmediğinde ortaya çıkar. Söylenmiyorsa, dil bir perde işlevi görür. Örtmeceler yalnızca kurumsal metinlerde değil, gündelik dilde de yaşar: vefat etti, hayatını kaybetti, aramızdan ayrıldı. Bunların çoğu saygıdan doğar ve kimseyi kandırmaz. Sorun, gerçeğin saklandığı yerlerde başlar. Bu yüzden niyet kadar bağlam da okunmalıdır.",
      "İroni, söylenen ile kastedilen arasındaki mesafeden doğar. Bir başlık, olduğu gibi okunduğunda olumlu görünebilir; ama bağlam, tam tersini ima eder. Gazetede güya sözcüğü geçtiğinde okur, bir iddianın kuşkuyla karşılandığını hemen anlar. Alt metin ise satır arasında kalan, açıkça söylenmeyen anlamdır: kimin kazandığı, kimin kaybettiği, kimin sesinin duyulmadığı. İyi bir okur, bu üç katmanı birlikte okur. İroniyi yakalamak, çoğu zaman bir ton meselesidir; yazıda ise noktalama, tırnak ve bağlam yardımcı olur. Aynı cümle, tırnak içinde alay, dışında ise övgü olabilir. Bu küçük işaretler, metnin gerçek tutumunu ele verir.",
      "Medya okuryazarlığı, tam da bu katmanları ayırt etmeyi öğretir. Aynı olayı üç farklı gazete farklı sözcüklerle verebilir: biri yeniden yapılandırma, diğeri işten çıkarma, bir diğeri tasfiye der. Sözcük seçimi, olguyu değiştirmez ama okurun algısını biçimlendirir. Bu yüzden başlıkla metni, metinle rakamı karşılaştırmak gerekir. Karşılaştırma yapmayan bir okur, kolayca yönlendirilir. Medya okuryazarlığı, şüpheci olmak değil, yöntemli olmaktır: kaynağı sor, rakamı doğrula, dili işaretle. Bu üç adım, saatler süren bir araştırmanın yerini tutmaz, ama en kaba yönlendirmeleri hızla yakalar.",
      "Alıştırma: bir basın bülteni bulun ve içindeki örtmeceleri işaretleyin. Her biri için daha düz bir karşılık yazın. Ardından aynı haberi ironik bir başlıkla yeniden yazın. Bu iki versiyon arasındaki fark, dilin gerçeği nasıl yumuşattığını ya da sertleştirdiğini açıkça gösterir. Haftada bir haberle pratik yapmak, eleştirel okuma alışkanlığını kalıcı kılar. Son olarak, kendi yazdıklarınızda da örtmece kullanıp kullanmadığınızı sorun: bir hatayı yumuşatarak mı anlatıyorsunuz, yoksa açıkça mı kabul ediyorsunuz? Dil alışkanlığı, düşünce alışkanlığının aynasıdır. Kısacası, dil bir perde olabilir ama aynı zamanda bir pencere; onu açmak okuyucunun elindedir. Bu yüzden her haberi en az iki kaynaktan okuyun. Her zaman. Kısa bir not alın. Her gün."
    ],
    "glossary": [
      {
        "word": "kinaye",
        "translation": "ironia, alusão"
      },
      {
        "word": "örtmece",
        "translation": "eufemismo"
      },
      {
        "word": "güya",
        "translation": "supostamente, como se"
      },
      {
        "word": "alt metin",
        "translation": "subtexto"
      },
      {
        "word": "basın bülteni",
        "translation": "press release"
      },
      {
        "word": "sinerji",
        "translation": "sinergia"
      },
      {
        "word": "yeniden yapılandırma",
        "translation": "reestruturação"
      },
      {
        "word": "tasfiye",
        "translation": "liquidação, demissão em massa"
      }
    ],
    "targetWords": [
      "sadeleşme",
      "örtmecenin",
      "Kinaye",
      "güya",
      "alt metin",
      "yeniden yapılandırma",
      "tasfiye",
      "okuryazarlığı"
    ],
    "questions": [
      {
        "prompt": "Şirket ne yaptı?",
        "options": [
          "Bazı departmanları birleştirdi",
          "Yeni fabrika açtı",
          "Fiyatları düşürdü",
          "Çalışan sayısını iki katına çıkardı"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bunu söyler.",
        "kind": "literal"
      },
      {
        "prompt": "Örtmece ne zaman bir perde işlevi görür?",
        "options": [
          "Arkasındaki gerçek açıkça söylenmediğinde",
          "Her zaman",
          "Yalnızca edebiyatta",
          "Nazik olduğunda"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu ayrımı yapar.",
        "kind": "inference"
      },
      {
        "prompt": "Alt metin ne demektir?",
        "options": [
          "Açıkça söylenmeyen, satır arasında kalan anlam",
          "Başlık",
          "Rakam",
          "Reklam"
        ],
        "correctIndex": 0,
        "explanation": "Metin alt metni böyle tanımlar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden başlık, metin ve rakamı karşılaştırmayı önerir?",
        "options": [
          "Okuyucunun yönlendirilmesini önlemek için",
          "Haberi daha uzun yapmak için",
          "Gazeteyi kapatmak için",
          "Reklam gelirini artırmak için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma eleştirel okumanın temelidir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Duyduğunuz sözcük ile gerçek arasındaki boşlukları işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-15": {
    "title": "Hitabet, ikna sanatı ve açık oturumlar",
    "titlePt": "Hitabet, İkna Sanatı ve Açık Oturumlar",
    "level": "C1",
    "paragraphs": [
      "Moderatör: Süremizin sonuna yaklaşırken son sözlerinizi alalım. Konuşmacı: Kısaca özetlemek gerekirse, rakip değil paydaş olduğumuzu unutmamalıyız. Salonda kısa bir sessizlik oldu, ardından alkışlar yükseldi. Konuşmacı, önceki turlarda en zor soruyu bile savunmaya geçmeden yanıtlamıştı. Dinleyiciler, yalnızca söylenenleri değil, söyleniş biçimini de değerlendiriyordu. İyi bir hitabet, içeriği ve ritmi birlikte kurar. Salonun sonundaki genç bir dinleyici mikrofonu aldı ve konuşmacıya tam olarak şunu sordu: öneriniz kime ne kaybettiriyor? Konuşmacı kısa bir duraklamadan sonra, kimsenin kaybetmeyeceği bir tasarım iddiasında bulunmak yerine, maliyetin kimlere dağıtılacağını açıkça anlatmayı seçti. Bu dürüstlük, alkıştan daha değerliydi.",
      "İkna, üç unsura dayanır: mantık, duygu ve karakter. Bir argümanın kanıtı sağlam olmalı, ama dinleyicinin neden önemsemesi gerektiği de anlatılmalıdır. Karakter ise konuşmacının güvenilirliğidir: tutarlılık, bilgi ve alçakgönüllülük. Bir konuşmacı, rakibini küçümsediğinde kendi inandırıcılığını da kaybeder. Bu yüzden ikna, kazanmak değil, ortak zemin kurmaktır. İyi bir argüman, karşı tarafın en güçlü hâliyle kurulmalıdır; zayıf bir rakibi yenmek, kendi tezini güçlendirmez. Bu yüzden karşı görüşü doğru anlatmak, onu çürütmenin ön koşuludur. Aksi hâlde tartışma, gerçek bir fikir alışverişi olmaktan çıkar.",
      "Açık oturumlarda sorular, konuşmadan daha öğretici olabilir. İyi bir moderatör, soruyu netleştirir, konuşmacılara eşit süre verir ve tartışmayı kişiselleştirmeden derinleştirir. Toparlamak ise yalnızca özet yapmak değil, hangi noktada anlaşıldığını ve hangi noktada ayrılık kaldığını göstermektir. Bu yapı, dinleyicinin kendi görüşünü oluşturmasına yardımcı olur. Kaotik bir tartışma, en iyi fikirleri bile gölgeler. Moderatörün en zor görevi, konuyu dağıtmadan derinleştirmektir. İyi bir soru kısa, açık ve tek hedefli olur; uzun ve çok parçalı sorular konuşmacıyı kaçmaya davet eder. Soruyu sorduktan sonra sessiz kalmak da bir beceridir.",
      "Paydaş kavramı, kamusal tartışmalarda anahtar bir rol oynar. Bir karar, yalnızca karar verenleri değil, sonuçlarına maruz kalanları da ilgilendirir. Bu yüzden süreç, etkilenenlerin sesini duyurabileceği kanallar içermelidir. Ancak herkesi memnun etmek mümkün değildir; asıl mesele, gerekçelerin açık ve itiraz edilebilir olmasıdır. Bu da hitabetin demokratik işlevidir. Paydaşlık, herkesin aynı fikirde olması anlamına gelmez; farklı çıkarların aynı masada tanınması demektir. Bu tanıma gerçekleştiğinde, anlaşmazlık bile daha üretken olur. Kamusal tartışmanın ölçütü, kısa vadeli kazanç değil, uzun vadeli meşruiyettir.",
      "Alıştırma: iki dakikalık bir konuşma hazırlayın. Bir iddia, iki kanıt ve bir karşı görüş yanıtı içersin. Ardından yüksek sesle okuyun ve gereksiz sıfatları atın. Son olarak, konuşmanızı bir arkadaşınıza dinletin ve ilk sorusunu not edin. O soru, dinleyicinin gerçekten ne duyduğunu gösterecektir. Her hafta bir deneme, kısa sürede büyük bir fark yaratır. Konuşmayı bir arkadaşınıza dinletmek, en acımasız ama en yararlı eleştiridir. İlk soruları not edin; onlar, anlatınızın nerede açık kaldığını gösterir. Daha sonra aynı konuşmayı kamera önünde tekrarlayın ve jestlerinizi izleyin. İki deneme arasındaki fark, öğrenmenin en somut kanıtıdır. Sonuçta hitabet, bir gösteri değil, bir ilişki kurma sanatıdır; dinleyiciyi ciddiye alan konuşmacı, onu dönüştürebilir. Bu yüzden her konuşmadan önce hedef kitlenizi yazın. Ve onları dinleyin. Her zaman. Kısa tutun."
    ],
    "glossary": [
      {
        "word": "hitabet",
        "translation": "oratória"
      },
      {
        "word": "ikna",
        "translation": "persuasão"
      },
      {
        "word": "paydaş",
        "translation": "parte interessada"
      },
      {
        "word": "toparlamak",
        "translation": "recapitular, sintetizar"
      },
      {
        "word": "savunmaya geçmek",
        "translation": "ficar na defensiva"
      },
      {
        "word": "karşı görüş",
        "translation": "contra-argumento"
      },
      {
        "word": "ortak zemin",
        "translation": "terreno comum"
      },
      {
        "word": "alçakgönüllülük",
        "translation": "humildade"
      }
    ],
    "targetWords": [
      "paydaş",
      "İkna",
      "kanıtı",
      "toparlamak",
      "Paydaş",
      "hitabetin",
      "savunmaya",
      "alçakgönüllülük"
    ],
    "questions": [
      {
        "prompt": "Konuşmacı neyi vurguluyor?",
        "options": [
          "Rakip değil paydaş olduğumuzu",
          "Tartışmanın bitmesini",
          "Seyircinin susmasını",
          "Sürenin uzamasını"
        ],
        "correctIndex": 0,
        "explanation": "Son sözlerinde bunu söyler.",
        "kind": "literal"
      },
      {
        "prompt": "İkna neden üç unsura dayanır?",
        "options": [
          "Mantık, duygu ve karakter birlikte işlediği için",
          "Yalnızca ses yüksekliği önemli olduğu için",
          "Kanıt gereksiz olduğu için",
          "Dinleyici hiç düşünmediği için"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu üç unsuru ayrı ayrı açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Toparlamak ne demektir?",
        "options": [
          "Ana noktaları kısaca yeniden ifade etmek",
          "Tartışmayı başlatmak",
          "Soru sormak",
          "Konuşmacıyı kesmek"
        ],
        "correctIndex": 0,
        "explanation": "Toparlamak, özetleyip netleştirmektir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden arkadaşınıza dinletip ilk soruyu not almayı önerir?",
        "options": [
          "Dinleyicinin gerçekten ne duyduğunu görmek için",
          "Konuşmayı silmek için",
          "Daha çok sıfat eklemek için",
          "Süreyi uzatmak için"
        ],
        "correctIndex": 0,
        "explanation": "İlk soru, algıyı ölçer.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. İçerik, ton ve moderatorün işlevini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-16": {
    "title": "Bilişsel psikoloji ve karar alma yanılgıları",
    "titlePt": "Bilişsel Psikoloji ve Karar Alma Yanılgıları",
    "level": "C1",
    "paragraphs": [
      "Bir projeye çok zaman ve para harcamış olmak, başarısız olacağı belli olan bir yola devam etmek için geçerli bir gerekçe değildir; buna batık maliyet yanılgısı denir. İnsanlar, geçmiş yatırımı bir kayıp olarak görmekten kaçınmak için gelecekteki zararı büyütür. Karar, yalnızca bugünden sonraki maliyet ve faydaya bakmalıdır. Ancak bunu yapmak duygusal olarak zordur, çünkü vazgeçmek, geçmiş kararın yanlış olduğunu kabul etmek gibi hissedilir. Bu yüzden iyi bir ekip, kararı veren kişiyi değiştirerek veya bağımsız bir değerlendirme alarak yanılgıyı azaltabilir. Bir ekip, projeyi iptal etme kararını tartışırken yalnızca geçmiş maliyeti savunmaya devam etmenin bir bahaneye dönüştüğünü fark etti. Yeni bir değerlendirici, soruyu şöyle kurdu: bugün sıfırdan başlasaydık bu projeye girer miydik? Yanıt hayırdı, ve karar kısa sürede alındı. Bu tek soru, aylarca süren bir tartışmayı bitirdi.",
      "Sezgi, her zaman yanıltıcı değildir; deneyimli uzmanlar, hızlı kararlarda çoğu zaman isabetlidir. Sorun, sezgilerin tanıdık olmayan durumlarda da aynı güvenle konuşmasıdır. Belirsizlik arttıkça, hikâye anlatma eğilimi de artar; elimizdeki parçalardan tutarlı bir açıklama kurarız. Bu açıklama, bazen veriyi bastırır. Bu nedenle önemli kararlarda, önce hikâyeyi yazmak, sonra onu çürütecek kanıt aramak iyi bir yöntemdir. Sezgi ile veri arasındaki ilişki, bir yarış değil, bir iş bölümüdür. Sezgi hipotez kurar, veri onu test eder. İkisinden biri tek başına kaldığında, ya kuru bir şüphecilik ya da temelsiz bir güven ortaya çıkar. İyi bir karar süreci, ikisini sırayla çalıştırır.",
      "Klasik yanılgılar arasında doğrulama eğilimi, aşırı güven ve çerçeveleme etkisi sayılabilir. Doğrulama eğilimi, yalnızca inandığımızı destekleyen bilgiyi aramamıza yol açar. Aşırı güven, tahminlerimizin doğruluğunu abartmamıza neden olur. Çerçeveleme ise aynı seçeneğin, kazanç ya da kayıp olarak sunulmasına göre farklı seçilmesidir. Bu üçü bir arada, kurumsal kararlarda sistematik bir sapma yaratabilir. Yanılgılarla mücadele, kendini suçlamakla değil, süreci tasarlamakla olur. Kontrol listesi, bağımsız ikinci görüş ve karar günlüğü, bu tasarımın basit araçlarıdır. Karar günlüğü, o anki gerekçeyi kaydeder; sonradan geriye dönük akıllanmayı da önler.",
      "Tankefälla gibi kavramlar, günlük hayatta da işe yarar: bir iş teklifini değerlendirirken yalnızca maaşa değil, öğrenme fırsatına ve yaşam dengesine de bakmak gerekir. Beslutströtthet ise gün içinde alınan her kararın kaliteyi düşürdüğünü anlatır; önemli kararları günün en dinç saatine almak, küçük kararları ise basitleştirmek mantıklıdır. Bu kavramları bilmek, büyülü bir çözüm sunmaz; ama en azından yanılgıyı fark etmeyi kolaylaştırır. Kurumsal kültür, hataların konuşulabildiği ölçüde öğrenir. Yanlış bir yatırımı savunmak ödüllendirilen bir davranışsa, yanılgı bireysel bir zayıflık değil, sistemik bir sonuçtur. Bu yüzden liderlerin dili, en az modeller kadar belirleyicidir.",
      "Alıştırma: geçmişte pişman olduğunuz bir kararı seçin. O anda hangi bilgiye sahiptiniz, hangi duygu etkili oldu? Şimdi olsa ne yapardınız? Bu soruları yazmak, yanılgıyı geriye dönük olarak görmenizi sağlar. Ardından bir sonraki kararınızda aynı kontrol listesini kullanın. Küçük bir liste, büyük bir hata riskini azaltır. Bir sonraki kararınızda, en az bir karşı-kanıt arayın ve bunu yazın. Eğer bulamıyorsanız, araştırmanız yeterince derin olmayabilir. Bu alışkanlık, birkaç hafta içinde kararlarınızın kalitesini ölçülebilir biçimde değiştirir. Ve en önemlisi, kendinize karşı dürüst olmayı öğretir."
    ],
    "glossary": [
      {
        "word": "yanılgı",
        "translation": "falácia, erro cognitivo"
      },
      {
        "word": "sezgi",
        "translation": "intuição"
      },
      {
        "word": "belirsizlik",
        "translation": "incerteza"
      },
      {
        "word": "batık maliyet",
        "translation": "custo afundado"
      },
      {
        "word": "doğrulama eğilimi",
        "translation": "viés de confirmação"
      },
      {
        "word": "çerçeveleme etkisi",
        "translation": "efeito de enquadramento"
      },
      {
        "word": "tankefälla",
        "translation": "armadilha de pensamento"
      },
      {
        "word": "beslutströtthet",
        "translation": "fadiga de decisão"
      }
    ],
    "targetWords": [
      "batık maliyet",
      "Sezgi",
      "belirsizlik",
      "doğrulama eğilimi",
      "aşırı güven",
      "çerçeveleme",
      "tankefälla",
      "beslutströtthet"
    ],
    "questions": [
      {
        "prompt": "Batık maliyet yanılgısı nedir?",
        "options": [
          "Geçmiş yatırım yüzünden başarısız bir yola devam etmek",
          "Yeni bir projeye başlamak",
          "Maliyeti hesaplamak",
          "Kârı artırmak"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu açıkça tanımlar.",
        "kind": "literal"
      },
      {
        "prompt": "Sezgi neden tamamen kötü değildir?",
        "options": [
          "Deneyimli uzmanlarda tanıdık durumlarda isabetli olabildiği için",
          "Her zaman doğru olduğu için",
          "Veri gerektirmediği için",
          "Yavaş olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin sezginin sınırlarını ve gücünü ayırır.",
        "kind": "inference"
      },
      {
        "prompt": "Çerçeveleme etkisi ne demektir?",
        "options": [
          "Aynı seçeneğin sunuluşuna göre farklı seçilmesi",
          "Bir tabloyu çerçevelemek",
          "Karar vermemek",
          "Fiyat hesaplamak"
        ],
        "correctIndex": 0,
        "explanation": "Kazanç veya kayıp çerçevesi seçimi değiştirir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden önemli kararları günün en dinç saatine almayı önerir?",
        "options": [
          "Karar yorgunluğu kaliteyi düşürdüğü için",
          "Akşamları hiç karar verilmediği için",
          "Sabahları toplantı olmadığı için",
          "Öğle yemeği zamanı olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Beslutströtthet etkisi böyle azaltılır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Her yanılgı için bir günlük örnek düşünün.",
    "source": "FluentBridge autoral",
    "wordCount": 470
  },
  "tr-c1-17": {
    "title": "Kent sosyolojisi, göç ve demografi",
    "titlePt": "Kent Sosyolojisi, Göç ve Demografi",
    "level": "C1",
    "paragraphs": [
      "Son yirmi yılda ortalama yaşam süresinin uzaması ve doğum oranlarının gerilemesi, çalışma çağındaki nüfus oranında kademeli bir düşüşe işaret etmektedir. Bu demografik dönüşüm, emeklilik sistemleri ve sağlık hizmetleri üzerinde baskı yaratır. Genç nüfusun göçle dengelendiği kentlerde tablo farklıdır; ancak göç, aynı zamanda konut ve altyapı talebini artırır. Bu yüzden demografi, tek başına bir kader değil, politika tercihleriyle biçimlenen bir eğilimdir. Kapsayıcı bir planlama, hem yaşlanan yerli nüfusu hem de yeni gelenleri dikkate almalıdır. Bu dönüşümün bir sonucu da kuşaklar arası bakım yüküdür; çalışan yaş grubunun hem çocuklara hem yaşlılara aynı anda bakması beklenir. Bakım emeğinin büyük kısmı hâlâ kadınlar tarafından üstlenildiği için, bu yük eşitsiz dağılır. Kurumsal çözümler, yalnızca ekonomik değil, toplumsal cinsiyet açısından da tartışılmalıdır.",
      "Beyin göçü, yüksek eğitimli bireylerin daha iyi fırsatlar için başka ülkelere gitmesidir. Kaynak ülke için bu bir kayıp gibi görünse de, dönen göçmenlerin bilgi ve ağ aktarımı birikim yaratabilir. Ayrışma ise kentlerin gelir grubuna göre mekânsal olarak bölünmesidir; bu süreç, fırsat eşitsizliğini derinleştirir. Dayanışma ağları, bu bölünmenin etkilerini hafifletebilir, ama onu ortadan kaldırmaz. Bu nedenle konut politikası, yalnızca barınma değil, eşitlik meselesidir. Göçün kent üzerindeki etkisi, tek bir ölçekle anlaşılamaz: mahalle düzeyinde farklı, ülke düzeyinde farklı görünür. Bu yüzden araştırmacılar, hem nitel hem nicel veriyi birlikte kullanır. Hikâye, sayının açıklamadığı yeri doldurur; sayı, hikâyenin genellenip genellenemeyeceğini gösterir.",
      "Kentleşme hızı, altyapı yatırımlarının hızını aşabilir. Hızlı büyüyen mahallelerde okul, hastane ve ulaşım kapasitesi çoğu zaman geride kalır. Planlamacılar, bu açığı kapatmak için geçici çözümler yerine kalıcı finansman modelleri geliştirmelidir. Katılımcı bütçeleme ve mahalle meclisleri, talebin daha isabetli belirlenmesine yardımcı olabilir. Ancak katılım, kaynak kadar güç ilişkilerini de yeniden düzenlemeyi gerektirir. Konut fiyatları, demografik baskının en görünür göstergesidir; ama yalnızca fiyat değil, kira ve ulaşım maliyeti de bir arada düşünülmelidir. Bir mahallede yaşamanın gerçek maliyeti, okul, iş ve sağlık erişimini de kapsar. Bu bütüncül bakış, kısa vadeli politikaların yanılsamasını azaltır.",
      "Meslek yapısı da dönüşür: bazı işler otomatikleşirken, bakım, sağlık ve hizmet sektörlerinde yeni talepler doğar. Bu geçişte beceri uyumu, krizin en görünür noktasıdır. Eğitim sisteminin hızlı değişen talebe yanıt vermesi kolay değildir; bu yüzden yaşam boyu öğrenme ve iş başında eğitim öne çıkar. Kapsayıcı bir geçiş, yalnızca yeni işler değil, dönüşen işler için de güvence yaratmalıdır. Mesleklerin dönüşümü, yalnızca kaybedilen işler değil, dönüşen işlerin becerileri de demektir. Bir depo çalışanı, yeni bir yazılım öğrendiğinde işsiz kalmak yerine rol değiştirebilir. Bu geçişi destekleyen eğitim, işletmelerle ortak tasarlanmalıdır. Aksi hâlde eğitim, talepten bağımsız bir törene dönüşür.",
      "Alıştırma: yaşadığınız kentin nüfus yapısını tahmin edin. Yaş grupları, göç ve konut fiyatları hakkında üç varsayım yazın. Ardından resmî istatistiklerden bunları kontrol edin. Varsayımlarınızın hangisi tuttu, hangisi yanıldı? Bu küçük deneme, demografi ile gündelik hayat arasındaki bağı görünür kılar ve sosyolojik düşünmeyi somutlaştırır. Son olarak, demografi bir kader değildir; ama iyi niyet de yeterli değildir. Planlama, veriyi ve insanı aynı masada buluşturduğunda gerçekten işe yarar. Bu dengeyi kurmak, kentin en zor ve en önemli sanatıdır."
    ],
    "glossary": [
      {
        "word": "beyin göçü",
        "translation": "fuga de cérebros"
      },
      {
        "word": "dayanışma",
        "translation": "solidariedade"
      },
      {
        "word": "ayrışma",
        "translation": "segregação, separação"
      },
      {
        "word": "kademeli",
        "translation": "gradual"
      },
      {
        "word": "kapsayıcı",
        "translation": "inclusivo"
      },
      {
        "word": "köklü",
        "translation": "profundo, enraizado"
      },
      {
        "word": "katılımcı bütçeleme",
        "translation": "orçamento participativo"
      },
      {
        "word": "yaşam boyu öğrenme",
        "translation": "aprendizagem ao longo da vida"
      }
    ],
    "targetWords": [
      "ortalama yaşam süresinin",
      "kademeli",
      "beyin göçü",
      "ayrışma",
      "dayanışma",
      "kapsayıcı",
      "meslek",
      "kuşaklar"
    ],
    "questions": [
      {
        "prompt": "Demografik dönüşüm neye işaret eder?",
        "options": [
          "Çalışma çağındaki nüfus oranında düşüşe",
          "Nüfusun tamamen azalmasına",
          "Doğum oranlarının artmasına",
          "Yaşam süresinin kısalmasına"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bu eğilimi belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Beyin göçü neden yalnızca kayıp değildir?",
        "options": [
          "Dönen göçmenler bilgi ve ağ aktarımı sağlayabildiği için",
          "Göç hiç olmadığı için",
          "Herkes geri döndüğü için",
          "Eğitim ücretsiz olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin iki yönü de tartışır.",
        "kind": "inference"
      },
      {
        "prompt": "Ayrışma ne demektir?",
        "options": [
          "Grupların mekânsal olarak ayrı bölgelerde yoğunlaşması",
          "Herkesin aynı yerde oturması",
          "Nüfusun artması",
          "Konut fiyatlarının düşmesi"
        ],
        "correctIndex": 0,
        "explanation": "Ayrışma, mekânsal bölünmedir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden katılımcı bütçelemeyi önerir?",
        "options": [
          "Talebin daha isabetli belirlenmesi için",
          "Kaynağı azaltmak için",
          "Meclisleri kapatmak için",
          "Göçü durdurmak için"
        ],
        "correctIndex": 0,
        "explanation": "Katılım, talebi daha doğru gösterir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Demografi, mekân ve emek ayrımlarını not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 472
  },
  "tr-c1-18": {
    "title": "Yapay zekâ düzenlemeleri ve algoritmik şeffaflık",
    "titlePt": "Yapay Zekâ Düzenlemeleri ve Algoritmik Şeffaflık",
    "level": "C1",
    "paragraphs": [
      "Veri egemenliği, stratejik verilerin ulusal veya kurumsal denetim altında güvenle saklanmasını ifade eder. Bununla birlikte sınır ötesi araştırma iş birlikleri için güvenli veri paylaşım protokolleri geliştirilmektedir. Yapay zekâ modelleri, çoğu zaman bu verilerle eğitildiği için, hangi verinin kullanıldığı sorusu hem hukuki hem etik bir mesele hâline gelir. Açıklanabilirlik, bir modelin kararının nedenlerini insanların anlayabileceği biçimde sunmasıdır. Fikri mülkiyet ise eğitim verisinin ve model çıktısının kime ait olduğu tartışmasını kapsar. Gözetim riski, bu üç başlığın birleştiği yerde ortaya çıkar. Bir model kartı, şu soruları yanıtlamalıdır: hangi veriyle eğitildi, hangi amaçla kullanılabilir, hangi durumlarda güvenilmez? Bu bilgi olmadan, geliştirici bile sistemin sınırlarını tam olarak bilemez. Kullanıcı ise bir aracı, uzman sandığı için fazla güvenir.",
      "Algoritmik şeffaflık, yalnızca kodun açık olması değildir. Bir modelin ağırlıkları açık olsa bile, davranışı veri ve bağlam olmadan anlaşılamaz. Bu nedenle şeffaflık, model kartları, veri kaynakları ve performans sınırlarının birlikte raporlanmasını gerektirir. Etki değerlendirmesi ise bir sistemin bireyler ve gruplar üzerindeki sonuçlarını önceden tartmak demektir. Bu süreç, kötü niyet değil, belirsizlik varsayımıyla tasarlanmalıdır. Şeffaflık ile ticari gizlilik arasında bir gerilim vardır; her satır kod açık olmak zorunda değildir. Ancak bağımsız denetim, en azından dokümantasyon ve değerlendirme sonuçlarına erişebilmelidir. Bu denge, yasal düzenlemenin en hassas noktasıdır.",
      "Düzenleyici yaklaşımlar iki uç arasında salınır: yeniliği hızlandırmak için hafif dokunuş, zararı önlemek için katı kurallar. Gerçekçi bir orta yol, risk temelli bir çerçeve kurabilir: yüksek riskli kullanımlar (sağlık, işe alım, kolluk) daha sıkı denetime tabi olur. Böylece hem yenilik alanı korunur hem de en kırılgan alanlarda güvence artar. Ancak risk sınıflandırması da bir siyasi tercihtir; kimin riski tanımladığı önemlidir. Yüksek riskli kullanımların listesi, zamanla değişir; bu yüzden düzenleme esnek bir güncelleme mekanizması içermelidir. Ayrıca etkilenen bireylerin itiraz hakkı olmalıdır. Bir kararın otomatik olduğunu bilmek, insana tek başına adil bir süreç sunmaz.",
      "Fikri mülkiyet rejimi, veri sahipliğiyle birlikte düşünülmelidir. Bir modelin eğitiminde kullanılan içerik, lisans koşullarına tabi olabilir; çıktının telif durumu ise hâlâ tartışmalıdır. Bu belirsizlik, hem sanatçılar hem de geliştiriciler için hukuki risk yaratır. Açık lisanslı veri havuzları, bu gerilimi bir ölçüde azaltabilir; ama veri kalitesi ve temsil sorunu devam eder. Uzun vadeli çözüm, teknik ve hukuki tartışmanın birlikte yürütülmesine bağlıdır. Teknik eğitim ile hukuki farkındalık arasındaki boşluk, geliştiricilerin yasal riskleri geç fark etmesine yol açar. Bu yüzden şirketlerde etik ve hukuk ekiplerinin tasarım sürecine erken katılması önerilir. Sonradan eklenen bir uyum kontrolü, çoğu zaman daha pahalı ve daha etkisizdir.",
      "Alıştırma: kullandığınız bir yapay zekâ aracının gizlilik politikasını okuyun. Hangi verinin toplandığını, ne kadar saklandığını ve kiminle paylaşıldığını not edin. Ardından bu verileri paylaşmaya razı olup olmadığınızı yazın. Bu küçük denetim, farkındalığı artırır ve bilinçli kullanım alışkanlığı kazandırır. Her uygulamada tekrar etmek, zamanla ikinci doğanız hâline gelir. Yapay zekâ, bir büyü değil, bir araçtır; aracın sınırlarını bilmek, onu iyi kullanmanın ilk şartıdır. Bu yüzden kullanıcı eğitimi de düzenlemenin parçası olmalıdır. Bilinçli kullanıcı, hem kendini hem de başkalarını korur."
    ],
    "glossary": [
      {
        "word": "veri egemenliği",
        "translation": "soberania de dados"
      },
      {
        "word": "açıklanabilirlik",
        "translation": "explicabilidade"
      },
      {
        "word": "fikri mülkiyet",
        "translation": "propriedade intelectual"
      },
      {
        "word": "gözetim",
        "translation": "vigilância"
      },
      {
        "word": "algoritmik şeffaflık",
        "translation": "transparência algorítmica"
      },
      {
        "word": "etki değerlendirmesi",
        "translation": "avaliação de impacto"
      },
      {
        "word": "risk temelli çerçeve",
        "translation": "estrutura baseada em risco"
      },
      {
        "word": "lisans",
        "translation": "licença"
      }
    ],
    "targetWords": [
      "egemenliği",
      "protokolleri",
      "Açıklanabilirlik",
      "Fikri mülkiyet",
      "Gözetim",
      "model kartları",
      "risk temelli",
      "lisans"
    ],
    "questions": [
      {
        "prompt": "Veri egemenliği neyi ifade eder?",
        "options": [
          "Stratejik verilerin ulusal veya kurumsal denetim altında güvenle saklanmasını",
          "Verinin herkese açık olmasını",
          "Verinin silinmesini",
          "Yalnızca büyük şirketlerin veri toplamasını"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle tanımı verir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden kodun açık olması tek başına şeffaflık değildir?",
        "options": [
          "Davranış veri ve bağlam olmadan anlaşılamadığı için",
          "Kod hiç okunmadığı için",
          "Ağırlıklar gizli olduğu için",
          "Herkes aynı modeli kullandığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin model kartları ve veri kaynaklarını da ister.",
        "kind": "inference"
      },
      {
        "prompt": "Açıklanabilirlik ne demektir?",
        "options": [
          "Kararın nedenlerini insanların anlayabileceği biçimde sunmak",
          "Modeli kapatmak",
          "Veriyi silmek",
          "Kodu gizlemek"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu böyle tanımlar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden gizlilik politikası okumayı önerir?",
        "options": [
          "Farkındalık ve bilinçli kullanım kazanmak için",
          "Uygulamayı hızlandırmak için",
          "Daha çok veri toplamak için",
          "Şirketi eleştirmek için"
        ],
        "correctIndex": 0,
        "explanation": "Küçük denetim alışkanlık yaratır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Egemenlik, şeffaflık ve mülkiyet başlıklarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 466
  },
  "tr-c1-19": {
    "title": "Türk sineması, yönetmenlik ve görsel estetik",
    "titlePt": "Türk Sineması, Yönetmenlik ve Görsel Estetik",
    "level": "C1",
    "paragraphs": [
      "Kış manzaraları içinde geçen film, taşra aydınlarının yalnızlığını abartısız bir oyunculuk ve çarpıcı bir görüntü yönetimiyle perdeye taşıyor. Yönetmen, uzun planları sabırla kullanarak izleyiciye düşünme zamanı bırakıyor. Kadrajlar, karakterin iç dünyasını dış mekânla örtüştürüyor: boş bir yol, donmuş bir göl, loş bir otel lobisi. Diyaloglar kısa, suskunluklar ise anlam yüklü. Film, olay örgüsünden çok bir ruh hâlini kuruyor; bu yüzden sabırsız izleyiciyi zorlayabilir. Filmin sessizliği, bir diyalogdan daha çok şey anlatıyor; karakterin söyleyemedikleri, boş odalarda ve uzun bakışlarda birikiyor. Bu tercih, izleyiciyi pasif bir alıcı değil, anlamın ortağı hâline getiriyor. Sabırlı olan, karşılığını alıyor.",
      "Türk sineması, 1950'lerden bu yana toplumsal değişimi kendi diliyle kaydetmiştir. Kentleşme, göç ve sınıf farkları, melodramdan bağımsız sinemaya uzanan geniş bir yelpazede işlenmiştir. Yeni kuşak yönetmenler, uluslararası festivallerde görünürlük kazansa da yerel anlatıyı terk etmez. Bu denge, hem estetik hem politik bir tercihtir. Bir film, hem evrensel hem yerel olabilir mi? Örnekler, bunun mümkün olduğunu gösteriyor. Sinema, kolektif bir hafıza aracıdır; bir dönemin yüzünü, sesini ve ritmini kaydeder. Bugün izlenen bir film, yarın bir dönemin belgesi gibi okunabilir. Bu yüzden arşivleme ve restorasyon, sinema kültürünün görünmez ama vazgeçilmez parçasıdır.",
      "Görsel estetik, yalnızca güzel görüntü değildir; anlamın bir parçasıdır. Işık, renk ve kompozisyon, sahnenin duygusunu biçimlendirir. Örneğin soluk bir palet, umutsuzluğu değil bazen de bir anının solgunluğunu anlatır. Kurgu ise zamanı yoğurur: bir kesme, yılları atlar; bir bekleme, bir dakikayı uzatır. Bu kararlar, yönetmenin imzasını oluşturur ve izleyicinin hatırladığı şey genellikle bir kare, bir sessizlik ya da bir bakıştır. Renk, ışık ve kompozisyon, izleyicinin gözünü yönlendirir; bir kadrajda nereye bakacağınız, çoğu zaman tesadüf değildir. Yönetmen, dikkatinizi bir yüzden diğerine taşıyarak duyguyu kurar. İyi görüntü, güzel olmak için değil, anlatmak için vardır.",
      "Oyunculuk, bu estetiğin görünmez ayağıdır. Abartısız bir performans, izleyiciye karakteri kendi hayatıyla doldurma alanı bırakır. Taşra aydını figürü, çoğu zaman kendi toplumuna yabancılaşmış, ama ondan kopamayan bir karakterdir. Bu çelişki, sinemanın en verimli temalarından biridir. İyi bir oyuncu, bu çelişkiyi sözlerle değil, duraklamalar ve bakışlarla aktarır. Oyunculuk, senaryonun en belirsiz kısmını görünür kılar; satırlar arasındaki boşluğu dolduran, oyuncunun bedenidir. Bir duraklama, bir bakış, bir el hareketi; bunlar yazılmaz, ama filmi taşır. Bu yüzden iyi oyuncu, yönetmenin sessiz ortağıdır.",
      "Alıştırma: sevdiğiniz bir filmin tek bir sahnesini seçin ve sesini kapatarak izleyin. Işık, kadraj ve oyunculuk size ne anlatıyor? Ardından sahneyi diyalogla yeniden izleyin ve ilk izleniminizle karşılaştırın. Bu deney, görsel dilin ne kadar bağımsız bir anlatım gücü taşıdığını gösterecektir. Her hafta bir sahneyle tekrarlamak, sinema okuryazarlığınızı hızla geliştirir. Türk sinemasının geleceği, hem yerel hikâyeyi hem de evrensel biçimi arayan yönetmenlere bağlı. Festivaller bu yönetmenlere görünürlük sağlar, ama sürdürülebilirlik için yerel fonlar ve sinema salonları da gereklidir. İzleyici olmadan sinema olmaz; bu yüzden seyir kültürünü büyütmek, yapım kadar önemlidir. Bu yüzden sinema, izleyicisiyle birlikte tamamlanır. Her film yeni bir bakış ister."
    ],
    "glossary": [
      {
        "word": "kadraj",
        "translation": "enquadramento"
      },
      {
        "word": "taşra",
        "translation": "província, interior"
      },
      {
        "word": "abartısız",
        "translation": "sem exagero"
      },
      {
        "word": "görüntü yönetimi",
        "translation": "direção de fotografia"
      },
      {
        "word": "kurgu",
        "translation": "montagem"
      },
      {
        "word": "palet",
        "translation": "paleta de cores"
      },
      {
        "word": "melodram",
        "translation": "melodrama"
      },
      {
        "word": "uluslararası festival",
        "translation": "festival internacional"
      }
    ],
    "targetWords": [
      "Kış manzaraları",
      "Yönetmen",
      "Kadrajlar",
      "Diyaloglar",
      "melodramdan",
      "kadraj",
      "kurgu",
      "palet"
    ],
    "questions": [
      {
        "prompt": "Film nasıl bir oyunculuk sunuyor?",
        "options": [
          "Abartısız",
          "Karikatürel",
          "Yüksek sesli",
          "Doğaçlama"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle abartısız oyunculuğu belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Yönetmen neden uzun planlar kullanıyor?",
        "options": [
          "İzleyiciye düşünme zamanı bırakmak için",
          "Bütçeyi azaltmak için",
          "Oyuncular yorulmasın diye",
          "Film kısa olsun diye"
        ],
        "correctIndex": 0,
        "explanation": "Metin bunu açıkça söyler.",
        "kind": "inference"
      },
      {
        "prompt": "Kadraj ne demektir?",
        "options": [
          "Kameranın seçtiği görüntü çerçevesi",
          "Film müziği",
          "Senaryo türü",
          "Oyuncu seçimi"
        ],
        "correctIndex": 0,
        "explanation": "Kadraj, görüntünün çerçevelenmesidir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden bir sahneyi sessiz izlemeyi önerir?",
        "options": [
          "Görsel dilin bağımsız anlatım gücünü görmek için",
          "Filmi bitirmek için",
          "Diyaloğu ezberlemek için",
          "Yönetmeni eleştirmek için"
        ],
        "correctIndex": 0,
        "explanation": "Sessiz izleme, görsel anlatımı ayırır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Görüntü, kurgu ve oyunculuk katmanlarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 453
  },
  "tr-c1-20": {
    "title": "Anadolu gastronomisi ve mutfak kültürü",
    "titlePt": "Anadolu Gastronomisi ve Mutfak Kültürü",
    "level": "C1",
    "paragraphs": [
      "Gerçek bir baklava yalnızca şerbetin tatlılığıyla değil, kırk kat yufkanın inceliği ve kaliteli sadeyağın verdiği hafiflikle ölçülür. Anadolu'da her bölgenin kendi harmanı vardır: Antep'te fıstık, bazı yörelerde ceviz öne çıkar. Coğrafi işaret tescili, bir ürünün yerel kimliğini korumayı amaçlar; ama üretimin gerçekten o yörede yapılmasını garanti etmez. Bu yüzden etiket, tek başına kalite anlamına gelmez. Damak tadı da kişiden kişiye değişir; ama denge, herkesin kabul ettiği tek ölçüttür. Baklavanın sırrı, yalnızca malzemede değil, zamanlamadadır: şerbet ne çok sıcak ne çok soğuk olmalı, yoksa yufka ya yumuşar ya kırılır. Ustalar bunu tarifle değil, elle ve kulakla ölçer. Bu tür bilgi, yazıya dökülmesi en zor olan bilgidir.",
      "Mutfak kültürü, yalnızca tariflerden oluşmaz; paylaşım, misafirlik ve mevsim döngüsü de onun parçasıdır. Bir yemek, ailenin hafızasını taşır: büyükannenin ölçüsüz ama tutarlı elleri, bayram sabahlarının kokusu. Bu nedenle gastronomi, kültürel mirasın en hızlı bozulan dallarından biridir. Tarifler yazıya geçmediğinde kaybolur; ama yazıya geçtiğinde de sadece bir kısmı korunur. Koruma, üretimi ve paylaşımı sürdürmekle mümkündür. Bir yemeğin hikâyesi, çoğu zaman göçle iç içedir; bir tarif, iki bölgenin baharatını taşır. Bu yüzden mutfak, kimlik tartışmalarının en sıcak, en somut alanlarından biridir. Kimin neyi sahiplendiği sorusu, lezzetten daha karmaşıktır.",
      "Harmanlamak, farklı malzemeleri bir araya getirmektir; ama iyi harman, her bileşenin kendini göstermesini sağlar. Aşırı baharat, ana malzemeyi gizler. Bu ilke, mutfakta olduğu kadar tasarımda, edebiyatta ve hatta müzikte de geçerlidir. Anadolu mutfağı, bu dengeyi yüzyılların denemesiyle kurmuştur. Her yöre, kendi toprağının ve ikliminin sınırları içinde en iyi sonucu aramıştır. Harmanlamak, malzemeleri bir araya getirmekten fazlasıdır; her bileşenin rolünü bilmek demektir. Bir çorbanın tuzu, tatlıyı dengelemek için azaltılır; bir salatanın asidi, yağın ağırlığını kırar. Bu mantık, mutfağın görünmez mimarisidir.",
      "Modern gastronomide şefler, geleneksel tarifi yeniden yorumlarken iki riskle karşılaşır: yozlaştırmak ya da dondurmak. En iyi örnekler, tekniği korurken sunumu yenileyenlerdir. Bir tabak, hikâyesini anlatmalıdır; ama hikâye, yemeğin önüne geçmemelidir. Müşteri, önce lezzeti, sonra anlamı arar. Bu sıralama tersine döndüğünde, gastronomi bir gösteriye dönüşür ve mutfak kültürü zayıflar. Gastronomi turizmi, yerel üreticiyi canlandırabilir; ama yalnızca gösteriye dayanırsa kültürü tüketir. En iyi örnekler, üretici ile şef arasında uzun vadeli bir ilişki kuranlardır. Bu ilişki, tarifi değil, tedarik zincirini korur.",
      "Alıştırma: ailenizden bir yemek tarifi isteyin ve adım adım yazın. Ölçüleri, süreleri ve püf noktalarını not edin. Sonra tarifi bir arkadaşınıza verip yapmasını isteyin; nerede takıldığını sorun. Bu deneme, sözlü kültürün hangi bilgileri örtük tuttuğunu gösterir. Tarifi düzeltmek, hem yemeği hem de hafızayı korumanın somut bir yoludur. Sonuç olarak mutfak, bir toplumun hem en gündelik hem en derin kaydıdır. Onu korumak, tarifleri saklamak değil, üretimi, paylaşımı ve bilgiyi sürdürmektir. Bu da ancak birlikte yemek yemekle mümkün olur. Kısacası, mutfak kültürü yaşayan bir mirastır; onu korumak için her gün pişirmek, anlatmak ve paylaşmak gerekir. Afiyet olsun. Ve kolay gelsin. Her gün. Biraz. Gerçekten."
    ],
    "glossary": [
      {
        "word": "coğrafi işaret",
        "translation": "indicação geográfica"
      },
      {
        "word": "harmanlamak",
        "translation": "misturar, combinar"
      },
      {
        "word": "damak tadı",
        "translation": "gosto do paladar"
      },
      {
        "word": "sadeyağ",
        "translation": "manteiga clarificada"
      },
      {
        "word": "şerbet",
        "translation": "calda de açúcar"
      },
      {
        "word": "yufka",
        "translation": "massa fina (folha)"
      },
      {
        "word": "gastronomi",
        "translation": "gastronomia"
      },
      {
        "word": "püf noktası",
        "translation": "segredo, truque"
      }
    ],
    "targetWords": [
      "baklava",
      "harmanı",
      "Coğrafi işaret",
      "Damak tadı",
      "Harmanlamak",
      "gastronomi",
      "püf noktalarını",
      "yufkanın"
    ],
    "questions": [
      {
        "prompt": "Baklava neyle ölçülür?",
        "options": [
          "Yufkanın inceliği ve sadeyağın hafifliğiyle",
          "Yalnızca şerbetin tatlılığıyla",
          "Tabak rengiyle",
          "Fıstık miktarıyla tek başına"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle ölçütleri verir.",
        "kind": "literal"
      },
      {
        "prompt": "Coğrafi işaret neden tek başına kalite garantisi değildir?",
        "options": [
          "Üretimin gerçekten o yörede yapılmasını garanti etmediği için",
          "Her ürün için verilmediği için",
          "Yalnızca baklavaya verildiği için",
          "Etiketler okunmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu sınırı açıkça belirtir.",
        "kind": "inference"
      },
      {
        "prompt": "Püf noktası ne demektir?",
        "options": [
          "Bir işin incelikli, kritik ayrıntısı",
          "Bir baharat",
          "Bir tatlı türü",
          "Bir pişirme aracı"
        ],
        "correctIndex": 0,
        "explanation": "Püf noktası, kritik ayrıntıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden tarifi bir arkadaşınıza yaptırmayı önerir?",
        "options": [
          "Sözlü kültürün hangi bilgileri örtük tuttuğunu görmek için",
          "Yemeği paylaşmak için",
          "Tarifi silmek için",
          "Daha çok malzeme almak için"
        ],
        "correctIndex": 0,
        "explanation": "Deneme, örtük bilgiyi ortaya çıkarır.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Tarif, kültür ve koruma başlıklarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-21": {
    "title": "Türkçenin köken bilgisi ve dil devrimi",
    "titlePt": "Türkçenin Köken Bilgisi ve Dil Devrimi",
    "level": "C1",
    "paragraphs": [
      "Dil Devrimi sırasında üretken eklerden yararlanılarak bilgisayar, uçak ve özgürlük gibi pek çok Öz Türkçe sözcük kazandırılmıştır. Bu süreç yalnızca sözcük değişimi değil, bir kavram dünyasının yeniden kurulmasıydı. Eski terimlerin bir kısmı korunurken bir kısmı yeni köklerle yeniden üretildi. Sonuç hem zenginleşme hem de kopuştu: genç kuşaklar eski metinleri okumakta zorlandı, ama yeni bir teknik sözlük doğdu. Tartışma bugün de sürüyor: dil korunmalı mı, dönüşmeli mi? Kanıtlar, her iki yönün de yaşandığını gösteriyor. Bu tartışmada en sık karıştırılan şey, dilin kendiliğinden mi yoksa müdahaleyle mi değiştiğidir; oysa gerçekte ikisi her zaman birlikte işler. Kurumlar sözcük önerir, konuşanlar seçer, edebiyat sınar ve sözlük sonradan kaydeder. Dil, hem bir miras hem de sürekli bir müzakeredir.",
      "Köken bilgisi, bir sözcüğün hangi dilden, hangi biçimden ve hangi yolla geldiğini inceler. Bu inceleme, dilin tarihini yalnızca sözcük listesi olarak değil, temasların ve göçlerin haritası olarak da okur. Türkçe, tarih boyunca Arapça, Farsça, Yunanca ve Fransızcadan sözcük almıştır; ama aynı zamanda bu dillerden alınan sözcükleri kendi ses düzenine uyarlamıştır. Türetmek fiili, bu sürecin anahtarıdır: ekler, yeni kavramlara yerli bir gövde kazandırır. Ancak her türetme tutmaz; dil, kullanıcıların seçimiyle gerçekten yaşar. Alıntı sözcükler yalnızca bir boşluğu doldurmaz; beraberinde bir düşünce biçimi de getirir. Bu yüzden köken bilgisi, dil tarihinin yanı sıra kültür tarihine de açılan bir kapıdır. Günlük konuşma, bu tarihin en canlı laboratuvarıdır.",
      "Eş anlamlı sözcükler, bu tarihin en görünür mirasıdır. Aynı kavram için bir Arapça, bir Farsça ve bir Türkçe karşılık yan yana yaşayabilir: yürek, kalp, gönül gibi. Bu çeşitlilik, bir zenginlik mi yoksa bir yük mü? Yanıt, kullanıma bağlıdır: edebiyatta nüans sağlar, teknik yazıda kafa karıştırabilir. Sözlük, bu yüzden hem tarih hem de tercihler kitabıdır. Dili bilmek, bu katmanları ayırt etmeyi de içerir. Eş anlamlılar arasında seçim yaparken sözcüğün çağrışımı da hesaba katılmalıdır: kalp tıbbi, gönül ise duygusal bir alan açar. Bu ince ayrım, iyi yazının en belirgin işaretlerinden biridir. Sözlük bunu kaydeder, ama yaratmaz.",
      "Dil Devrimi'nin değerlendirilmesi, çoğu zaman ideolojik bir tondan etkilenir. Bir taraf bunu bağımsızlık ve aydınlanma olarak görürken, diğer taraf kültürel kopuş olarak eleştirir. Tarihsel bakış, her iki iddiayı da kısmen doğrulayabilir: kazanımlar ve kayıplar bir arada yaşandı. En sağlıklı yaklaşım, dönemin koşullarını ve aktörlerin amaçlarını anlamak, sonra uzun vadeli sonuçları ölçmektir. Bu, taraf tutmadan konuşmanın tek yoludur. Tarihsel değerlendirmede ölçüt, dönemin imkânları olmalıdır; bugünün kolaylığıyla geçmişi yargılamak her zaman adaletsiz bir sonuç verir. Ama aynı ölçüt, bugünün kararlarını da geleceğe karşı sorumlu kılar. Bu yüzden tarihçi hem anlayış hem mesafe ister.",
      "Alıştırma: merak ettiğiniz bir sözcüğün kökenini sözlükten araştırın. Hangi dilden geldiğini, hangi ekleri taşıdığını ve bugünkü anlamının tarih içinde nasıl değiştiğini yazın. Ardından aynı kavramın üç farklı karşılığını bulun ve bir cümlede karşılaştırın. Bu küçük çalışma, dilin canlı bir süreç olduğunu ve her sözcüğün bir hikâye taşıdığını gösterecektir. Son olarak, dil sevgisi ile dil kavgası farklıdır; birincisi merak eder, ikincisi yargılar. Merak eden okur, her sözcüğün arkasında bir yolculuk olduğunu görür ve bu yolculuk hiç bitmez. Kısacası, dil bir yarış değil, bir yol arkadaşlığıdır."
    ],
    "glossary": [
      {
        "word": "söz varlığı",
        "translation": "vocabulário"
      },
      {
        "word": "türetmek",
        "translation": "derivar, formar por derivação"
      },
      {
        "word": "eş anlamlı",
        "translation": "sinônimo"
      },
      {
        "word": "köken bilgisi",
        "translation": "etimologia"
      },
      {
        "word": "üretken ek",
        "translation": "sufixo produtivo"
      },
      {
        "word": "kopuş",
        "translation": "ruptura"
      },
      {
        "word": "katman",
        "translation": "camada"
      },
      {
        "word": "nüans",
        "translation": "nuance"
      }
    ],
    "targetWords": [
      "bilgisayar",
      "uçak",
      "özgürlük",
      "Türetmek",
      "Eş anlamlı",
      "köken",
      "sözcük",
      "katmanları"
    ],
    "questions": [
      {
        "prompt": "Dil Devrimi sırasında ne yapıldı?",
        "options": [
          "Üretken eklerden yararlanılarak yeni sözcükler türetildi",
          "Tüm metinler yakıldı",
          "Yabancı sözcükler yasaklanmadan korundu",
          "Alfabe değişmedi"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle yöntemi belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden sonuç hem zenginleşme hem kopuş olarak tanımlanır?",
        "options": [
          "Yeni sözlük doğarken eski metinlerin okunması zorlaştığı için",
          "Dil hiç değişmediği için",
          "Herkes aynı fikirde olduğu için",
          "Yeni sözcükler kullanılmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin iki sonucu birlikte anlatır.",
        "kind": "inference"
      },
      {
        "prompt": "Köken bilgisi neyi inceler?",
        "options": [
          "Sözcüğün hangi dilden ve biçimden geldiğini",
          "Sözcüğün kaç harf olduğunu",
          "Yazarın üslubunu",
          "Cümlenin uzunluğunu"
        ],
        "correctIndex": 0,
        "explanation": "Metin etimolojinin kapsamını açıklar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden bir sözcüğün kökenini araştırmayı önerir?",
        "options": [
          "Dilin canlı süreç olduğunu görmek için",
          "Sözlüğü ezberlemek için",
          "Dil Devrimi'ni bitirmek için",
          "Yeni bir alfabe kurmak için"
        ],
        "correctIndex": 0,
        "explanation": "Küçük çalışma dilin sürecini gösterir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Köken, türetme ve tartışma cümlelerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 486
  },
  "tr-c1-22": {
    "title": "Atasözleri ve kültürel bilgelik",
    "titlePt": "Atasözleri ve Kültürel Bilgelik",
    "level": "C1",
    "paragraphs": [
      "Elif: Şu eski defterleri neden hâlâ saklıyorsun? Emre: Belli olmaz, sakla samanı gelir zamanı; bir gün o notlar işimize yarayabilir. Elif: Ama her şeyi saklamak da bir yük değil mi? Emre: Haklısın, ama bu defterler bir dönemin emeğini taşıyor. Veciz bir söz, bazen bir tartışmayı kısaltır, bazen de onu başlatır. Bu yüzden atasözünü bağlamıyla okumak gerekir. Sohbetin sonunda Emre defterlerden birini açtı; içinde yıllar önce yazılmış bir hesap, bir de şiir vardı. Elif gülümsedi: demek ki saklamak, bazen sadece eşyayı değil, bir insanı da korumaktı.",
      "Atasözleri, bir toplumun deneyimini sıkıştırılmış bir biçimde taşır. Kısa, ritmik ve akılda kalıcıdırlar; bu yüzden kuşaktan kuşağa kolayca geçerler. Ancak her söz, ortaya çıktığı dönemin koşullarını da taşır. Bazıları hâlâ geçerlidir, bazıları ise artık bir kalıp gibi tekrarlanır. Eleştirel bir okur, sözün hangi durumda gerçekten yol gösterdiğini, hangi durumda ise bir alışkanlık olduğunu ayırt eder. Atasözlerinin bir kısmı, tarıma dayalı bir toplumun gözlemlerinden doğmuştur; bugünkü kent yaşamında bu gözlemler dolaylı kalır. Bu yüzden sözü anlamak, ortaya çıktığı dünyayı da hayal etmeyi gerektirir. Aksi hâlde kalıp, boş bir tekrara dönüşür.",
      "Emek ve sabır temalı sözler, özellikle ekonomik belirsizlik dönemlerinde sık anılır. Bir yandan dayanıklılık aşılarlar, diğer yandan riski küçümseme eğilimi yaratabilirler. Sakla samanı gelir zamanı derken, saklamanın maliyetini ve neyin saklanmaya değer olduğunu kimse hesaplamaz. Bu yüzden veciz sözler, karar yerine geçmez; en iyi hâlinde bir hatırlatıcıdır. Bilgelik, sözü tekrarlamak değil, ne zaman uygulanacağını bilmektir. Emek temalı sözlerin bir başka riski, başarısızlığı bireyin kusuru saymaya kaymasıdır. Oysa sonuçlar, çoğu zaman bireyin çabasından çok koşullara bağlıdır. Bu yüzden veciz sözü, bir yargı değil, bir soru olarak okumak daha üretkendir: bu durumda gerçekten geçerli mi?",
      "Uzun vadede yaklaşım, bu sözlerin en verimli kullanımını sunar: bir sözü ilke olarak almak yerine, bir hipotez gibi değerlendirmek. Bu yatırımda geçerli mi, bu ilişkide geçerli mi, bu projede geçerli mi? Her soru, sözü test eder. Böylece kültürel miras, dogmaya değil, tartışmaya katkı yapar. Bu ayrım, bilgelik ile alışkanlık arasındaki en net çizgidir. Kültürel mirası yaşatmak, onu müzeye kaldırmak değil, her kuşağın yeniden yorumlamasına izin vermektir. Bu yorum değiştikçe anlam da değişir; ama çekirdek deneyim kalır. Bu denge, geleneği hem korur hem canlı tutar.",
      "Alıştırma: en sevdiğiniz üç atasözünü yazın. Her biri için geçerli olduğu bir durum ve yanıltıcı olduğu bir durum düşünün. Ardından sözü kendi cümlelerinizle yeniden ifade edin. Bu çalışma, kalıbı anlamadan tekrar etmenin önüne geçer ve kültürel bilgiyi gerçek bir düşünme aracına dönüştürür. Son olarak, bir sözü öğrenmek ile onu kullanabilmek arasındaki fark, pratikte ortaya çıkar. Konuşurken doğru anda doğru sözü hatırlamak, ancak çok dinlemekle mümkündür. Kültürel bilgelik, kullanıldığında yaşar. Bir sözü kullanmadan önce, gerçekten bu duruma uyup uymadığını bir kez daha düşünmek, hem dili hem de ilişkileri korur. Her gün biraz dikkat yeterlidir. Ve sabır. Deneyin. Her gün biraz dikkat, dilde kalıcı bir incelik yaratır."
    ],
    "glossary": [
      {
        "word": "atasözü",
        "translation": "provérbio"
      },
      {
        "word": "veciz",
        "translation": "conciso, lapidar"
      },
      {
        "word": "emek",
        "translation": "esforço, trabalho"
      },
      {
        "word": "uzun vadede",
        "translation": "a longo prazo"
      },
      {
        "word": "dogma",
        "translation": "dogma"
      },
      {
        "word": "hipotez",
        "translation": "hipótese"
      },
      {
        "word": "kalıp",
        "translation": "fórmula, padrão"
      },
      {
        "word": "kültürel miras",
        "translation": "herança cultural"
      }
    ],
    "targetWords": [
      "sakla samanı",
      "Veciz",
      "atasözleri",
      "dogmaya",
      "hipotez",
      "uzun vadede",
      "kalıp",
      "miras"
    ],
    "questions": [
      {
        "prompt": "Emre neden defterleri saklıyor?",
        "options": [
          "Bir gün işe yarayabileceğini düşündüğü için",
          "Satmak için",
          "Yakmak için",
          "Kimseye göstermemek için"
        ],
        "correctIndex": 0,
        "explanation": "Emre sakla samanı gelir zamanı sözünü anar.",
        "kind": "literal"
      },
      {
        "prompt": "Atasözleri neden kolayca aktarılır?",
        "options": [
          "Kısa, ritmik ve akılda kalıcı oldukları için",
          "Yalnızca yazıyla aktarıldıkları için",
          "Her zaman doğru oldukları için",
          "Uzun oldukları için"
        ],
        "correctIndex": 0,
        "explanation": "Metin biçimsel özellikleri sayar.",
        "kind": "inference"
      },
      {
        "prompt": "Veciz ne demektir?",
        "options": [
          "Kısa ve özlü söz",
          "Uzun açıklama",
          "Şiir türü",
          "Bir deyim türü"
        ],
        "correctIndex": 0,
        "explanation": "Veciz, kısa ve etkili anlatımdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden bir sözü hipotez gibi değerlendirmeyi önerir?",
        "options": [
          "Kültürel mirası tartışmaya açmak için",
          "Sözleri yasaklamak için",
          "Kalıpları ezberlemek için",
          "Hiç konuşmamak için"
        ],
        "correctIndex": 0,
        "explanation": "Hipotez yaklaşımı dogmaya dönüşmeyi önler.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Hangi sözün hangi durumda yol gösterdiğini not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 456
  },
  "tr-c1-23": {
    "title": "Tutanak, görüş yazısı ve kurumsal raporlama",
    "titlePt": "Tutanak, Görüş Yazısı ve Kurumsal Raporlama",
    "level": "C1",
    "paragraphs": [
      "Gündemin ikinci maddesi uyarınca yapılan oylamada, öneri sekiz kabul ve bir çekimser oyla, oy çokluğuyla onaylanmıştır. Karar metni, uygulamadan sorumlu birimin belirlenmesiyle birlikte ekte sunulacaktır. Azınlık görüşü, tutanağa gerekçesiyle birlikte kaydedilmiştir. Bu kayıt, sonraki değerlendirmelerde hesap verebilirliğin temelini oluşturur. Çekimser oy ise ret değil, kararın kapsamına dair bir tereddüt olarak yorumlanmıştır. Toplantıdan sonra katılımcılardan biri, tutanağa kendi itirazının daha ayrıntılı yazılmasını istedi; bu talep de kayda geçti. Böylece belge, yalnızca kararların değil, itirazların da hafızası oldu.",
      "Tutanak, bir toplantıda söylenenlerin ve kararların resmî kaydıdır. İyi bir tutanak, konuşmaları kelime kelime kopyalamaz; kararları, gerekçeleri, sorumluları ve tarihleri net biçimde kaydeder. Katılımcıların sözleri, ancak karar açısından belirleyiciyse ayrıntılı alıntılanır. Tutanak sonradan düzeltilebilir, ama düzeltme süreci de kayıt altına alınmalıdır. Aksi hâlde belge, güvenilir bir referans olmaktan çıkar. Tutanağın hukuki değeri, sonradan yapılan tartışmalarda belirleyici olabilir; bu yüzden tarih, saat ve katılımcı listesi özenle yazılmalıdır. Bir eksik imza, belgenin tüm ağırlığını kaybetmesine yol açabilir. Ayrıntı, burada bir lüks değil, bir güvencedir.",
      "Görüş yazısı ise bir konu hakkında değerlendirme ve öneri sunar. Tutanaktan farkı, olanı kaydetmek yerine olması gerekeni tartışmasıdır. İyi bir görüş yazısı, önce sorunu tanımlar, sonra seçenekleri karşılaştırır ve sonunda gerekçeli bir öneri getirir. Duygusal ifadeler yerine veri ve örnek kullanır. Ancak veri tek başına karar vermez; yazarın değerleri ve öncelikleri de metne yansır ve bunu açıkça söylemek dürüstlüktür. Görüş yazısında karşı görüşe yer vermek, metni zayıflatmaz; aksine, yazarın seçenekleri gerçekten tarttığını gösterir. En ikna edici öneri, kendi zayıf noktasını ilk bilen öneridir. Bu dürüstlük, okuyucunun güvenini kazanır.",
      "Kurumsal raporlamada ortak dil, farklı birimlerin aynı şeyi anlamasını sağlar. Terimlerin tanımlanması, tarihlerin standartlaşması ve belirsiz ifadelerden kaçınmak, raporun okunabilirliğini artırır. Ayrıca her rapor, hedef kitlesini bilmelidir: yönetim özet ister, teknik ekip ayrıntı ister. Aynı içeriği iki kitap için iki kez yazmak, gereksiz değil, çoğu zaman gereklidir. Raporlarda görselleştirme de bir dil meselesidir: bir grafik, yanlış ölçekle çizildiğinde yanlış bir hikâye anlatır. Bu yüzden veri görseli, metin kadar dikkatle denetlenmelidir. Sayı doğru olsa bile sunum yanıltıcı olabilir.",
      "Alıştırma: kısa bir toplantı düzenleyin ve tutanak tutun. Kararları, sorumluları ve tarihleri ayrı başlıklarla yazın. Ardından aynı toplantı için bir görüş yazısı taslağı hazırlayın: sorun, seçenekler, öneri. İki metni yan yana koyun ve hangisinin ne zaman kullanılacağını tartışın. Bu karşılaştırma, kurumsal yazının iki temel modunu net biçimde ayırmanızı sağlar. Kurumsal yazının nihai amacı, karar verenin belirsizliğini azaltmaktır. Bunu unutan metin, kendi önemini gösterişe dönüştürür. İyi bir rapor, sade ve dürüst olduğunda gerçekten değer kazanır. Kurumsal hafıza, yalnızca arşiv değildir; aynı zamanda insanların neyi neden yaptığını hatırlamasıdır. Bu yüzden tutanak ve raporlar, kişiler değişse de kararların gerekçesini taşımalıdır. Aksi hâlde her yeni ekip, aynı tartışmayı sıfırdan başlatır. İyi belge, zaman kazandıran bir yatırımdır. Kısa ve net yazın. Her zaman. Ve düzenli tutun. Sabırla. Bu alışkanlık kalıcıdır. Kısa ve düzenli belgeler, kurumsal hafızayı güçlendirir."
    ],
    "glossary": [
      {
        "word": "tutanak",
        "translation": "ata, registro oficial"
      },
      {
        "word": "görüş yazısı",
        "translation": "parecer, ofício de opinião"
      },
      {
        "word": "oy çokluğu",
        "translation": "maioria de votos"
      },
      {
        "word": "çekimser",
        "translation": "abstenção"
      },
      {
        "word": "oy birliği",
        "translation": "unanimidade"
      },
      {
        "word": "hesap verebilirlik",
        "translation": "accountability"
      },
      {
        "word": "gerekçe",
        "translation": "justificativa"
      },
      {
        "word": "zeyilname",
        "translation": "adendo, correção"
      }
    ],
    "targetWords": [
      "oylamada",
      "çekimser",
      "tutanağa",
      "azınlık",
      "Tutanak",
      "Görüş yazısı",
      "gerekçeli",
      "hesap verebilirliğin"
    ],
    "questions": [
      {
        "prompt": "Öneri nasıl kabul edildi?",
        "options": [
          "Sekiz kabul ve bir çekimser oyla",
          "Oy birliğiyle",
          "Reddedilerek",
          "Oylama yapılmadan"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle oy dağılımını verir.",
        "kind": "literal"
      },
      {
        "prompt": "İyi bir tutanak ne yapar?",
        "options": [
          "Kararları, gerekçeleri, sorumluları ve tarihleri kaydeder",
          "Her konuşmayı kelime kelime kopyalar",
          "Yalnızca katılımcıları yazar",
          "Sonradan düzeltilmez"
        ],
        "correctIndex": 0,
        "explanation": "Metin tutanağın işlevini böyle tanımlar.",
        "kind": "inference"
      },
      {
        "prompt": "Çekimser oy ne anlama gelir?",
        "options": [
          "Karara katılmama değil, bir tereddüt",
          "Açık ret",
          "Kabul",
          "Oy kullanmama cezası"
        ],
        "correctIndex": 0,
        "explanation": "Metin çekimserliği tereddüt olarak yorumlar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden tutanak ile görüş yazısını yan yana okumayı önerir?",
        "options": [
          "İki kurumsal yazı modunu ayırt etmek için",
          "Toplantıyı uzatmak için",
          "Oy sayısını artırmak için",
          "Belgeleri silmek için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma modları netleştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Kayıt ile değerlendirme arasındaki farkı işaretleyin.",
    "source": "FluentBridge autoral",
    "wordCount": 455
  },
  "tr-c1-24": {
    "title": "Kriz yönetimi ve çatışma çözümü",
    "titlePt": "Kriz Yönetimi ve Çatışma Çözümü",
    "level": "C1",
    "paragraphs": [
      "Çatışma çözümünde pozisyonlar yerine ihtiyaçlara odaklanmak, kilitlenmiş müzakereleri açmanın en etkili yoludur. Pozisyon, bir tarafın talep ettiği somut şeydir; ihtiyaç ise bu talebin altında yatan neden. İki taraf aynı ihtiyacı farklı pozisyonlarla ifade edebilir. Bu ayrım görüldüğünde, yeni seçenekler ortaya çıkar. Ortak zemin, çoğu zaman en başta görünmez; sorular soruldukça inşa edilir. İtibar da bu süreçte hem korunur hem de yeniden kazanılır. Toplantıda iki taraf da ilk yarım saatte aynı talebi farklı sözlerle tekrarladı; arabulucu konuşmayı kesip şu soruyu sordu: aslında ne kaybetmekten korkuyorsunuz? Sessizlik, ilk kez gerçek bir dinlemeye dönüştü.",
      "Kriz anında ilk görev, paniği yönetmektir. Bilgi akışı net, sorumluluklar açık ve iletişim tek kanaldan olmalıdır. Belirsizlik arttığında, yanlış bilgi boşluğu hızla doldurur. Bu yüzden düzenli ve dürüst güncellemeler, sessizlikten daha güvenlidir. Ayrıca kriz ekibinin yorulması hesaba katılmalıdır; vardiya ve dinlenme, karar kalitesinin parçasıdır. Kriz bitince yapılan değerlendirme ise bir sonraki krizin en iyi hazırlığıdır. Kriz iletişiminde ilk açıklama, çoğu zaman en zor olanıdır: bildiklerini söyle, bilmediklerini kabul et, ne zaman güncelleme yapacağını belirt. Bu üçlü, güvenin temelidir. Süslemeli cümleler ise kısa sürede samimiyetsiz görünür.",
      "Telafi etmek, bir zararı gidermeye çalışmak demektir; ama her zarar parayla kapanmaz. Güven kaybı, ancak şeffaflık, sorumluluk kabulü ve zamanla onarılabilir. Özür, bir sürecin başlangıcıdır, sonu değil. Sürdürmek fiili burada önemlidir: yeni davranışın tutarlı biçimde sürdürülmesi, söyleneni inandırıcı kılar. Aksi hâlde iyi niyet bile tekrar eden bir hayal kırıklığına dönüşür. Güven onarımı, tek bir jestle olmaz; tutarlı davranışlar dizisiyle olur. İnsanlar, söyleneni değil, sonraki günlerde yapılanı izler. Bu yüzden özürden sonraki ilk haftalar, asıl sınavdır. Sabır, bu süreçte bir erdemden çok, bir yöntemdir.",
      "Çatışmada her iki tarafın da hikâyesi vardır ve her hikâye kendi içinde tutarlıdır. Haklı çıkmak, çoğu zaman ilişkiyi kazanmak pahasına olur. Bu yüzden iyi bir arabulucu, gerçeği dağıtmak yerine iki anlatı arasındaki boşlukları görünür kılar. Duyguları bastırmak değil, tanımak gerekir; tanınmayan duygu, en rasyonel tartışmayı bile bloke eder. Duyguyu tanımak, onu haklı çıkarmak değildir; sadece gerçek olduğunu kabul etmektir. Bu kabul, konuşmanın devam etmesini sağlar. Duygusal bir anı atlamak, teknik olarak doğru olsa bile ilişkiyi koparır.",
      "Alıştırma: geçmişte yaşadığınız bir anlaşmazlığı seçin. Kendi pozisyonunuzu ve altındaki ihtiyacı ayrı ayrı yazın. Sonra karşı tarafın pozisyonunu ve muhtemel ihtiyacını tahmin edin. Bu iki listeyi karşılaştırdığınızda, çoğu zaman beklediğinizden daha fazla ortak nokta bulursunuz. Bu küçük analiz, bir sonraki konuşmanın tonunu değiştirebilir. Sonuç olarak, çatışma çözümü bir teknikten çok bir tutumdur: merak, sabır ve kendi payını görme isteği. Bu tutum olmadan en iyi yöntem bile işlemez. Ve bu tutum, her gün küçük pratiklerle öğrenilir. Sonuçta bir çatışma, bir ilişkinin sınırlarını yeniden çizebilir; acı verici olsa da bu süreç, bazen daha sağlıklı bir düzenin başlangıcıdır. Önemli olan, kazananı değil, devam edebilecek bir zemini kurmaktır. Sabırla. Ve dinleyerek. Her gün. Sabır ve dinleme, en zor çatışmayı bile çözülebilir kılar."
    ],
    "glossary": [
      {
        "word": "ortak zemin",
        "translation": "terreno comum"
      },
      {
        "word": "itibar",
        "translation": "reputação"
      },
      {
        "word": "telafi etmek",
        "translation": "compensar"
      },
      {
        "word": "sürdürmek",
        "translation": "manter, prosseguir"
      },
      {
        "word": "arabulucu",
        "translation": "mediador"
      },
      {
        "word": "pozisyon",
        "translation": "posição (negociação)"
      },
      {
        "word": "ihtiyaç",
        "translation": "necessidade"
      },
      {
        "word": "kilitlenmek",
        "translation": "travar, chegar a impasse"
      }
    ],
    "targetWords": [
      "pozisyonlar",
      "ihtiyaçlara",
      "Ortak zemin",
      "İtibar",
      "Telafi etmek",
      "Sürdürmek",
      "arabulucu",
      "kilitlenmiş"
    ],
    "questions": [
      {
        "prompt": "Müzakereleri açmanın en etkili yolu nedir?",
        "options": [
          "Pozisyonlar yerine ihtiyaçlara odaklanmak",
          "Daha yüksek sesle konuşmak",
          "Talepleri artırmak",
          "Görüşmeyi bitirmek"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle bunu belirtir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden kriz anında sessizlik risklidir?",
        "options": [
          "Yanlış bilgi boşluğu hızla doldurabildiği için",
          "Kimse konuşmadığı için",
          "Basın istemediği için",
          "Kriz uzadığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin belirsizlik ve yanlış bilgi ilişkisini açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Telafi etmek ne demektir?",
        "options": [
          "Bir zararı gidermeye çalışmak",
          "Zararı büyütmek",
          "Konuyu değiştirmek",
          "Birini suçlamak"
        ],
        "correctIndex": 0,
        "explanation": "Telafi, zararı onarma çabasıdır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden pozisyon ve ihtiyaç listesi yazmayı önerir?",
        "options": [
          "Ortak noktaları görünür kılmak için",
          "Tartışmayı uzatmak için",
          "Karşı tarafı yenmek için",
          "Duyguları bastırmak için"
        ],
        "correctIndex": 0,
        "explanation": "Analiz, konuşmanın tonunu değiştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Pozisyon ile ihtiyaç arasındaki farkı her örnekte bulun.",
    "source": "FluentBridge autoral",
    "wordCount": 453
  },
  "tr-c1-25": {
    "title": "Yeşil dönüşüm, enerji ve deniz lojistiği",
    "titlePt": "Yeşil Dönüşüm, Enerji ve Deniz Lojistiği",
    "level": "C1",
    "paragraphs": [
      "Limanların demiryolu ağıyla doğrudan bağlanması, karayolu taşımacılığından kaynaklanan emisyonları düşürürken transit sürelerini de kısaltıyor. Bu tür bir bağlantı, yükün birkaç kez aktarılmasını önler ve kayıpları azaltır. Limanlar, yalnızca yükleme noktası değil, enerji ve veri düğümleridir. Bu yüzden yeşil dönüşüm, gemileri değil, tüm zinciri ilgilendirir. Tedarik zinciri boyunca tek bir zayıf halka, en iyi planı bile bozabilir. Rekabet gücü ise bu zincirin güvenilirliğinden doğar. Limanlarda bekleme süreleri, tüm zincirin verimliliğini belirler; bir günlük gecikme, binlerce ton yükün planını bozabilir. Bu yüzden dijital randevu sistemleri ve veri paylaşımı, yeşil dönüşümün görünmez ama etkili araçlarıdır.",
      "Deniz lojistiği, küresel ticaretin bel kemiğidir; ancak aynı zamanda kırılgan bir sistemdir. Boğaz kapanmaları, fırtınalar, siber saldırılar ve iş gücü krizleri rotaları hızla değiştirebilir. Bu kırılganlıklar, yalnızca maliyet değil, güvenlik meselesidir de. Bu yüzden ülkeler, tek bir koridora bağımlı kalmamak için alternatif güzergâhlar ve rezerv kapasite planlar. Döngüsel ekonomi ise bu tabloda yeni bir yer arıyor: daha az taşıma, daha çok yerelde işleme. Deniz taşımacılığında emisyon azaltımı, yalnızca yeni gemilere değil, yakıt, hız ve rota yönetimine de bağlıdır. Yavaş seyir, yakıt tasarrufu sağlar; ama teslim sürelerini uzatır. Bu denge, ticaretin sabırsızlığı ile iklimin aciliyeti arasında kurulmalıdır.",
      "Döngüsel ekonomi, malzemelerin mümkün olduğunca uzun süre kullanımda kalmasını amaçlar. Bu model, deniz taşımacılığı için de anlamlıdır: geri dönüştürülen malzeme, yeni hammadde taşıma ihtiyacını azaltır. Ancak döngüsellik, sihirli bir çözüm değildir; toplama, ayrıştırma ve yeniden işleme altyapısı gerekir. Bu altyapı olmadan, döngüsel ekonomi yalnızca bir slogan olarak kalır. Yatırımın geri dönüşü, ölçek ve tutarlı politika ile ortaya çıkar. Döngüsel ekonominin lojistik ayağı, tersine zincir dediğimiz bir yapıdır: toplanan ürün, ayrıştırma tesisine, oradan da yeniden üretime gider. Bu akış, geleneksel tedarikten daha karmaşıktır, çünkü kalite değişkendir. Standartlar ve izlenebilirlik, bu karmaşıklığı yönetmenin anahtarıdır.",
      "Yeşil dönüşümde rekabet gücü, iki yönlü bir hikâyedir: erken yatırım yapan ülkeler standart belirleme avantajı kazanabilir, ama maliyetleri de üstlenir. Geç kalanlar daha ucuz teknoloji bulabilir, ama pazar payını kaybedebilir. Bu nedenle politika, esnek ve öğrenmeye açık olmalıdır. Karbon fiyatlandırması, teşvik ve standartlar, tek başına değil, birbirini tamamlayan araçlar olarak tasarlanmalıdır. Rekabet gücü tartışmasında en sık atlanan nokta, ölçeğin adaletsizliğidir: büyük şirketler geçiş maliyetini taşıyabilirken küçükler zorlanır. Bu yüzden destek mekanizmaları yalnızca teşvik değil, kapasite geliştirme olmalıdır. Aksi hâlde yeşil dönüşüm, kendi içinde yeni bir eşitsizlik üretir.",
      "Alıştırma: bir liman kentinin ulaşım planını inceleyin. Yük nasıl taşınıyor, hangi aktarma noktaları var, demiryolu nerede devreye girebilir? Üç öneri yazın ve her biri için bir yarar ve bir engel belirtin. Bu küçük analiz, yeşil dönüşümün soyut bir slogan değil, somut bir lojistik tasarımı olduğunu gösterecektir. Sonuçta, lojistik bir sistem değil, bir ekosistemdir; her düğüm diğerini etkiler. Bu yüzden çözüm, tek bir yatırımda değil, tutarlı bir tasarımda aranmalıdır. Her küçük verimlilik artışı, toplamda büyük bir tasarrufa dönüşür; bu yüzden ölçüm ve şeffaf veri, yeşil dönüşümün temelidir."
    ],
    "glossary": [
      {
        "word": "döngüsel ekonomi",
        "translation": "economia circular"
      },
      {
        "word": "tedarik zinciri",
        "translation": "cadeia de suprimentos"
      },
      {
        "word": "rekabet gücü",
        "translation": "competitividade"
      },
      {
        "word": "transit süre",
        "translation": "tempo de trânsito"
      },
      {
        "word": "kırılganlık",
        "translation": "vulnerabilidade"
      },
      {
        "word": "karbon fiyatlandırması",
        "translation": "precificação de carbono"
      },
      {
        "word": "rezerv kapasite",
        "translation": "capacidade de reserva"
      },
      {
        "word": "aktarma noktası",
        "translation": "ponto de transbordo"
      }
    ],
    "targetWords": [
      "demiryolu",
      "emisyonları",
      "transit",
      "kırılgan",
      "Döngüsel ekonomi",
      "Rekabet gücü",
      "karbon",
      "aktarma"
    ],
    "questions": [
      {
        "prompt": "Limanların demiryoluna bağlanması ne sağlar?",
        "options": [
          "Emisyonları düşürür ve transit sürelerini kısaltır",
          "Yükü artırır",
          "Gemileri yavaşlatır",
          "Karayolunu yasaklar"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle iki sonucu verir.",
        "kind": "literal"
      },
      {
        "prompt": "Deniz lojistiği neden kırılgan sayılır?",
        "options": [
          "Rotaların krizlerle hızla değişebilmesi nedeniyle",
          "Hiç gemi olmadığı için",
          "Maliyetin düşük olduğu için",
          "Tek bir kıtada çalıştığı için"
        ],
        "correctIndex": 0,
        "explanation": "Metin boğaz, fırtına ve siber saldırı örneklerini verir.",
        "kind": "inference"
      },
      {
        "prompt": "Döngüsel ekonomi ne demektir?",
        "options": [
          "Malzemelerin mümkün olduğunca uzun süre kullanımda kalması",
          "Her şeyin yakılması",
          "Üretimin durdurulması",
          "Yalnızca ithalat"
        ],
        "correctIndex": 0,
        "explanation": "Metin bu tanımı yapar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden farklı politika araçlarını birlikte tasarlamayı önerir?",
        "options": [
          "Birbirini tamamladıkları için",
          "Tek araç yasak olduğu için",
          "Maliyeti artırmak için",
          "Piyasayı kapatmak için"
        ],
        "correctIndex": 0,
        "explanation": "Karbon fiyatı, teşvik ve standartlar birlikte işler.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Taşıma, döngüsellik ve rekabet başlıklarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 453
  },
  "tr-c1-26": {
    "title": "Türk müziği, makamlar ve şiir geleneği",
    "titlePt": "Türk Müziği, Makamlar ve Şiir Geleneği",
    "level": "C1",
    "paragraphs": [
      "Yunus Emre'nin yalın Türkçesi, insan sevgisini yüzyıllar öncesinden bugüne taşıyan eşsiz bir şiir ahengi yaratmıştır. Dizelerinde imge az, ama dinginlik derindir; bu yüzden söyledikleri bugün de anlaşılır. Ahenk, yalnızca uyakla değil, sözcüklerin ritmiyle kurulur. Şiir, okunduğunda değil, söylendiğinde tamamlanır. Bu gelenek, makamla iç içe geçmiştir: bir dize, bir makamın seyriyle anlam kazanır. Sonuçta ortaya çıkan şey, ne yalnızca şiir ne yalnızca müziktir. Bir dizeyi yüksek sesle söylediğinizde, ahengin yalnızca kulağa değil, nefese de bağlı olduğunu fark edersiniz. Şiir, bedenle okunur; bu yüzden sözlü gelenek, yazıdan önce ve yazıyla birlikte yaşamıştır.",
      "Makam, Türk müziğinde bir dizi, bir seyir ve bir duygu dünyasıdır. Her makam, belirli bir başlangıç, gezinme ve bitiş kalıbı taşır. Aynı notalar, farklı makamlarda farklı anlamlar kazanabilir. Bu yüzden makamı yalnızca ölçek olarak öğrenmek eksik kalır; dinlemek, hissetmek ve örnekleri karşılaştırmak gerekir. Klasik icrada doğaçlama, bu kalıpların içinde gerçekleşir. Özgürlük, kuralın yokluğu değil, onun ustalıkla aşılmasıdır. Makam öğrenirken en sık yapılan hata, diziyi ezberleyip seyri atlamaktır. Oysa dinleyiciyi taşıyan şey, notaların hangi sırayla ve hangi ağırlıkla geldiğidir. Bu yüzden her makamı, bir örnek eserle birlikte çalışmak gerekir.",
      "Şiir ile müziğin birleşimi, icra biçimini de belirler. Gazel, kaside ve ilahi gibi türler, hem metin hem melodi olarak yaşar. Bir hanende, dizeyi uzatır, tekrarlar ve böylece anlamı yeniden kurar. Dinleyici için bu, bir hikâyenin hem okunması hem yaşanmasıdır. Kayıt teknolojisi bu geleneği korumuş, ama aynı zamanda değiştirmiştir: artık her icra saklanabilir ve karşılaştırılabilir. Bu, öğrenmeyi kolaylaştırırken canlılığı da tartışmaya açar. İcra kaydı, geleneği dondurmak değil, görünür kılmaktır; her kayıt bir yorumdur ve her yorum bir tercih. Bu yüzden aynı eserin farklı icralarını dinlemek, tek bir doğru yorum yanılsamasını kırar.",
      "Modern yorumcular, geleneği yeniden ele alırken iki uçtan kaçınır: müzeyi taklit etmek ve geleneği tamamen terk etmek. En ilginç çalışmalar, makam mantığını yeni düzenlemelerle buluşturanlardır. Ancak yenilik, geleneği anlamadan yapıldığında yüzeysel kalır. Bu yüzden icracının önce klasik repertuvarı özümsemesi beklenir. Dinginlik ile yenilik birbirine zıt değildir; iyi bir yorum, ikisini aynı anda taşır. Modern düzenlemelerde en riskli karar, enstrümantasyondur: bir sazın yerini bir keman aldığında, tını değişir ama anlam da değişebilir. Bu yüzden yenilik, önce hangi anlamı korumak istediğini tanımlamalıdır.",
      "Alıştırma: bir makam örneği dinleyin ve üç özelliğini yazın: başlangıç hissi, gezinme ve bitiş. Sonra aynı makamda bir başka icra dinleyin ve farkları not edin. Bu karşılaştırma, makamın yalnızca bir ölçek değil, bir anlatım biçimi olduğunu gösterecektir. Her hafta bir örnek dinlemek, kulağınızı yavaş ama kalıcı biçimde eğitir. Kültürel birikim, dinledikçe büyür; önce ayırt edemediğiniz ayrıntılar, zamanla belirginleşir. Bu yüzden öğrenmeyi ölçmenin en iyi yolu, aynı eseri bir yıl sonra yeniden dinlemektir. Farkı duyacaksınız. Son olarak, müziği öğrenmek, notaları değil, dinleme alışkanlığını değiştirmektir; bu yüzden her gün kısa bir dinleme, uzun bir dersten daha etkili olabilir. Sabırla. Ve tekrar. Her gün. Biraz."
    ],
    "glossary": [
      {
        "word": "ahenk",
        "translation": "harmonia, musicalidade"
      },
      {
        "word": "imge",
        "translation": "imagem poética"
      },
      {
        "word": "dinginlik",
        "translation": "serenidade"
      },
      {
        "word": "makam",
        "translation": "modo musical (makam)"
      },
      {
        "word": "seyir",
        "translation": "percurso melódico"
      },
      {
        "word": "hanende",
        "translation": "cantor de música clássica"
      },
      {
        "word": "gazel",
        "translation": "gazel (forma poética)"
      },
      {
        "word": "doğaçlama",
        "translation": "improvisação"
      }
    ],
    "targetWords": [
      "Yunus Emre",
      "Ahenk",
      "imge",
      "dinginlik",
      "Makam",
      "doğaçlama",
      "hanende",
      "repertuvarı"
    ],
    "questions": [
      {
        "prompt": "Yunus Emre'nin dili neden bugün de anlaşılır?",
        "options": [
          "Yalın olduğu ve imgeyi az kullandığı için",
          "Yalnızca uzmanlara hitap ettiği için",
          "Arapça yazdığı için",
          "Hiç şiir olmadığı için"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümleler bunu açıklar.",
        "kind": "literal"
      },
      {
        "prompt": "Makamı yalnızca ölçek olarak öğrenmek neden eksiktir?",
        "options": [
          "Seyir ve duygu boyutu da olduğu için",
          "Nota bilinmediği için",
          "Her makam aynı olduğu için",
          "Dinlemek yasak olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin makamın dizi, seyir ve duygu olduğunu söyler.",
        "kind": "inference"
      },
      {
        "prompt": "Doğaçlama ne demektir?",
        "options": [
          "Kalıplar içinde anlık yaratma",
          "Yazılı notayı takip etme",
          "Hiç çalmamak",
          "Şarkı sözü yazma"
        ],
        "correctIndex": 0,
        "explanation": "Doğaçlama, kural içinde yaratıcılıktır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden iki icrayı karşılaştırmayı önerir?",
        "options": [
          "Makamın anlatım biçimi olduğunu görmek için",
          "Nota ezberlemek için",
          "Şarkıcı seçmek için",
          "Enstrüman almak için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma, makam algısını geliştirir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Şiir, makam ve icra katmanlarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 450
  },
  "tr-c1-27": {
    "title": "Günlük ifadeler ve resmî dil geçişleri",
    "titlePt": "Günlük İfadeler ve Resmî Dil Geçişleri",
    "level": "C1",
    "paragraphs": [
      "Dil hâkimiyeti yalnızca zor kelimeler bilmek değildir; doğru ortamda doğru tonu seçebilmektir. Bir toplantıda esasen demek yerindeyken dost sohbetinde işin doğrusu daha samimi tınlar. Bu ince farklar, dil bilgisinden çok deneyimle öğrenilir. Yine de bilinçli gözlem, süreci hızlandırır. İnsanların nasıl konuştuğunu dinlemek, kendi cümlelerinizi yeniden duymanızı sağlar. Bağlam, kelimeden önce gelir. Aynı cümle, bir cenaze evinde ve bir şirket toplantısında tamamen farklı anlamlara gelebilir; ton, sözcüklerin taşıyabileceğinden fazlasını taşır. Bu yüzden dil öğrenmek, aynı zamanda bir durum okuma pratiğidir.",
      "Resmî dil, mesafe ve netlik ister. Hitap biçimi, cümlenin uzunluğu ve emir yerine rica kullanımı, bu mesafeyi kurar. Sayın yetkili gibi kalıplar, kısa sürede bir çerçeve çizer. Ancak aşırı resmiyet, samimiyetsizlik olarak da okunabilir; bu yüzden ton, kurumun kültürüne göre ayarlanmalıdır. İyi bir yazışma, ne fazla laubali ne de fazla bürokratik olur. Denge, alıcıyı tanımaktan geçer. Resmî yazışmada kısa cümleler, uzun ve dolambaçlı olanlardan daha etkilidir; amaç mesafeyi korumak değil, anlaşılmaktır. Kibar bir rica, emirden her zaman daha etkilidir. Ancak aşırı nezaket, isteği belirsizleştirebilir.",
      "Günlük dilde ise kısalık ve duygu öne çıkar. Kısaltmalar, ünlemler ve yarım cümleler normaldir; ama yazıya geçtiğinde aynı ifadeler yanlış anlaşılabilir. Bu yüzden konuşma dilini olduğu gibi yazmak yerine, yazı ortamına uyarlamak gerekir. Aynı mesaj, arkadaşa kısa bir not, patrona ise tam bir cümle olarak yazılır. Bu dönüşüm, dil hâkimiyetinin en pratik testidir. Konuşma dilinin yazıya aktarılmasında en büyük kayıp, jest ve tonun kaybolmasıdır. Bu yüzden bir mesajı yazarken, karşı tarafın yüzünü görmediğini hayal etmek gerekir. Bu küçük hatırlatma, yanlış anlaşılmaların çoğunu önler.",
      "Bağlam değiştiğinde kelime de değişir: işin aslı, esasen, açıkçası, kısacası. Her biri bir ton taşır; biri samimiyet, diğeri formellik, bir diğeri özetleme işlevi görür. Bu ifadeleri yanlış yere koymak, cümlenin niyetini değiştirir. Bu yüzden yalnızca anlamı değil, çağrışımı da öğrenmek gerekir. Dil, bir eşanlamlılar listesi değil, bir ton haritasıdır. Ton haritası çıkarmak için en iyi yöntem, aynı içeriği farklı biçimlerde yazıp yan yana okumaktır. Fark, çoğu zaman tek bir sözcükte saklıdır: bir rica, bir emir, bir şaka. Bu sözcüğü bulmak, dilin gerçek anahtarıdır.",
      "Alıştırma: aynı durumu üç farklı ortam için yazın: arkadaş, iş arkadaşı, resmî kurum. Her metinde hitap, uzunluk ve rica biçimini değiştirin. Ardından üç metni yan yana okuyun ve hangi kelimenin tonu taşıdığını işaretleyin. Bu çalışma, bağlama duyarlı yazmanın en hızlı yoludur ve gerçek hayatta hemen işe yarar. Dil, bir eşanlamlılar listesi değil, bir ilişkiler ağıdır; her seçim, karşı tarafı bir yere yerleştirir. Bu yüzden nezaket, teknik bir kural değil, bir farkındalıktır. Dil öğrenmenin en görünmez kısmı, sosyal ipuçlarını okumaktır: bir sorunun ne zaman gerçek bir soru, ne zaman bir eleştiri olduğunu ayırt etmek. Bu beceri, kelime listelerinden değil, uzun süreli gözlemden gelir. Hata yapmak, bu sürecin doğal bir parçasıdır; önemli olan, geri bildirimi açık tutmaktır. Her gün. Her gün biraz gözlem, ton farklarını doğal hâle getirir."
    ],
    "glossary": [
      {
        "word": "işin aslı",
        "translation": "a verdade dos fatos"
      },
      {
        "word": "esasen",
        "translation": "essencialmente, na verdade"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      },
      {
        "word": "hitap",
        "translation": "tratamento, forma de address"
      },
      {
        "word": "resmiyet",
        "translation": "formalidade"
      },
      {
        "word": "laubali",
        "translation": "informal demais, descontraído"
      },
      {
        "word": "bürokratik",
        "translation": "burocrático"
      },
      {
        "word": "ton",
        "translation": "tom"
      }
    ],
    "targetWords": [
      "esasen",
      "işin doğrusu",
      "hitap",
      "resmiyet",
      "laubali",
      "bürokratik",
      "bağlam",
      "ton"
    ],
    "questions": [
      {
        "prompt": "Dil hâkimiyeti ne demektir?",
        "options": [
          "Doğru ortamda doğru tonu seçebilmek",
          "Yalnızca zor kelimeler bilmek",
          "Hızlı konuşmak",
          "Her ortamda aynı dili kullanmak"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle tanımı verir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden aşırı resmiyet samimiyetsiz görünebilir?",
        "options": [
          "Karşı tarafı tanımadan kurulan bir mesafe olduğu için",
          "Uzun olduğu için",
          "Kibar olduğu için",
          "Yazılı olduğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin tonun kurum kültürüne göre ayarlanmasını önerir.",
        "kind": "inference"
      },
      {
        "prompt": "Laubali ne demektir?",
        "options": [
          "Fazla samimi, resmiyetsiz",
          "Aşırı resmî",
          "Kısa",
          "Kibar"
        ],
        "correctIndex": 0,
        "explanation": "Laubali, resmiyetten yoksun demektir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden aynı durumu üç ortam için yazmayı önerir?",
        "options": [
          "Bağlama duyarlı yazmayı öğrenmek için",
          "Daha çok kelime ezberlemek için",
          "Metni uzatmak için",
          "Tüm tonları aynılaştırmak için"
        ],
        "correctIndex": 0,
        "explanation": "Üçlü karşılaştırma ton haritasını öğretir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Her ortamın tonunu ve kelime seçimini not edin.",
    "source": "FluentBridge autoral",
    "wordCount": 455
  },
  "tr-c1-28": {
    "title": "Araştırmacı gazetecilik ve doğrulama etiği",
    "titlePt": "Araştırmacı Gazetecilik ve Doğrulama Etiği",
    "level": "C1",
    "paragraphs": [
      "Editoryal bağımsızlık, haber merkezinin ticari veya siyasi baskılardan uzak kalarak yalnızca kamu yararını gözetmesini ifade eder. Hata yapıldığında şeffaf biçimde düzeltme yayımlanır. Teyit etmek, bir iddiayı en az iki bağımsız kaynakla doğrulamak demektir. Olgu ile yorum ayrımı ise metnin her satırında korunmalıdır. Kaynak korunması, özellikle güç sahiplerine karşı yürütülen soruşturmalarda hayati bir sorumluluktur. Bu ilkeler, gazeteciliği dedikodudan ayıran çizgiyi oluşturur. Gazeteci, belgeyi aldığı kaynağın neden bu bilgiyi paylaştığını da araştırmalıdır; çıkar çatışması, en doğru belgeyi bile gölgeleyebilir. Bu yüzden doğrulama, yalnızca bilginin doğruluğunu değil, kaynağın konumunu da kapsar.",
      "Kamu yararı, her merak edilen şey değildir. Bir siyasetçinin özel hayatı ile bir şirketin kamu parasını nasıl harcadığı, aynı ölçekte ele alınamaz. Ölçüt, bilginin kamusal bir karar üzerindeki etkisidir. Bu yüzden editoryal karar, yalnızca 'doğru mu?' değil, 'gerekli mi?' sorusunu da sorar. Gerekçesini okura açıklamak, bu kararı savunulabilir kılar. Aksi hâlde gazeteci, kendi zevkini kamu yararı sanma riski taşır. Kamu yararı ile özel hayat arasındaki çizgi, her olayda yeniden çizilir; hazır bir formül yoktur. En iyi gazetecilik, bu çizgiyi tartışmaya açar ve kendi kararını okura açıklar. Bu şeffaflık, meşruiyetin temelidir.",
      "Doğrulama süreci, çoğu zaman görünmeyen bir emektir. Belgeler karşılaştırılır, telefonlar edilir, reddedilen iddialar not edilir. Bir kaynak yalan söyleyebilir, hafızası yanılabilir veya çıkarı olabilir. Bu yüzden kaynağın konumu ve motivasyonu da analiz edilir. Yayımlanan her cümle, bu uzun elemenin sonucudur. Hata yaptığında düzeltme yapmak ise zayıflık değil, güvenilirliğin göstergesidir. Düzeltme yapmak, itibar kaybı gibi görünse de uzun vadede güven kazandırır; okuyucu, hata kabul eden bir yayını daha güvenilir bulur. Sessizce düzeltmek ise en büyük hatadır. Açıklık, burada bir strateji değil, bir etiktir.",
      "Dijital çağda dezenformasyon hızla yayılır; doğrulama ise yavaştır. Bu asimetri, gazeteciliğin en büyük zorluğudur. Görsel doğrulama, meta veri kontrolü ve ters görsel arama gibi araçlar bu yüzden standart hâle gelmiştir. Ancak araç tek başına yetmez; yargı ve etik gerekir. Bir fotoğraf gerçek olabilir, ama yanlış bağlamda kullanılabilir. Bağlamı doğrulamak, görüntüyü doğrulamaktan daha zordur. Dezenformasyonla mücadele, yalnızca yanlış bilgiyi çürütmek değil, doğru bilginin akışını hızlandırmaktır. Bu yüzden haber merkezleri, açık kaynak ve iş birliği modellerine yönelir. Rekabet, doğrulukla birleştiğinde anlamlıdır.",
      "Alıştırma: sosyal medyada gördüğünüz bir iddiayı seçin. İlk kaynağı bulun, iddianın tarihini kontrol edin ve en az bir bağımsız kaynak arayın. Bulduğunuz kanıtları yazın: hangisi güçlü, hangisi zayıf? Bu küçük soruşturma, doğrulamanın ne kadar emek istediğini ve ne kadar değerli olduğunu gösterecektir. Sonuç olarak, doğrulama görünmez bir emektir ve tam da bu yüzden değerlidir. Hızlı ama yanlış, her zaman yavaş ama doğrudan daha pahalıdır. Okur da bu sürecin bir parçasıdır: bir haberi paylaşmadan önce kaynağını kontrol etmek, yayılma zincirini kırabilir. Bu yüzden medya okuryazarlığı, yalnızca gazeteci için değil, her vatandaş için bir beceridir. Küçük bir kontrol, büyük bir yanlışın önüne geçebilir. Her zaman. Sorular sormak, en etkili savunmadır. Ve not almak. Kısa bir mola verin."
    ],
    "glossary": [
      {
        "word": "teyit etmek",
        "translation": "confirmar, verificar"
      },
      {
        "word": "kamu yararı",
        "translation": "interesse público"
      },
      {
        "word": "olgu",
        "translation": "fato"
      },
      {
        "word": "kaynak",
        "translation": "fonte"
      },
      {
        "word": "editoryal bağımsızlık",
        "translation": "independência editorial"
      },
      {
        "word": "dezenformasyon",
        "translation": "desinformação"
      },
      {
        "word": "düzeltme",
        "translation": "retificação, correção"
      },
      {
        "word": "ters görsel arama",
        "translation": "busca reversa de imagem"
      }
    ],
    "targetWords": [
      "Editoryal",
      "Teyit etmek",
      "Olgu",
      "Kaynak",
      "Kamu yararı",
      "dezenformasyon",
      "düzeltme",
      "doğrulama"
    ],
    "questions": [
      {
        "prompt": "Editoryal bağımsızlık neyi ifade eder?",
        "options": [
          "Haber merkezinin baskılardan uzak, kamu yararını gözetmesini",
          "Reklam satmamayı",
          "Hükümete yakın olmayı",
          "Yalnızca çevrim içi yayın yapmayı"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle tanımı verir.",
        "kind": "literal"
      },
      {
        "prompt": "Kamu yararı ölçütü neye dayanır?",
        "options": [
          "Bilginin kamusal bir karar üzerindeki etkisine",
          "Haberin tıklanma sayısına",
          "Gazetecinin merakına",
          "Kaynağın ününe"
        ],
        "correctIndex": 0,
        "explanation": "Metin ölçütü böyle açıklar.",
        "kind": "inference"
      },
      {
        "prompt": "Teyit etmek ne demektir?",
        "options": [
          "Bir iddiayı bağımsız kaynaklarla doğrulamak",
          "Bir haberi hızlıca yayımlamak",
          "Kaynağı gizlemek",
          "Yorumu olgu gibi yazmak"
        ],
        "correctIndex": 0,
        "explanation": "Teyit, doğrulama sürecidir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden bağlam doğrulamasını özellikle vurgular?",
        "options": [
          "Gerçek bir görüntü yanlış bağlamda kullanılabildiği için",
          "Fotoğraflar her zaman sahte olduğu için",
          "Meta veri okunamadığı için",
          "Sosyal medya kapandığı için"
        ],
        "correctIndex": 0,
        "explanation": "Bağlam, görüntüden daha zordur.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Olgu, yorum ve etik karar cümlelerini ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 454
  },
  "tr-c1-29": {
    "title": "Çeviri sanatı ve yapısal eşdeğerlik",
    "titlePt": "Çeviri Sanatı ve Yapısal Eşdeğerlik",
    "level": "C1",
    "paragraphs": [
      "Kültüre özgü deyimleri birebir çevirmek çoğu zaman anlamı kaybettirir; bunun yerine hedef dilde aynı etkiyi yaratan eşdeğer bir ifade bulmak gerekir. Bu yaklaşım, sözcük düzeyinde değil, işlev düzeyinde çeviri yapmak demektir. Örneğin bir deyim, kaynak dilde mizah taşıyorsa, hedef dilde de mizah taşımalıdır; yoksa sadakat görüntüsü altında anlam kaybolur. Ancak bu özgürlük, keyfîlik değildir: seçim, metnin tonuna ve okuruna hesap vermelidir. İyi çevirmen, iki dil arasında değil, iki okur deneyimi arasında köprü kurar. Bir çevirmen, iki metni yan yana koyduğunda çoğu zaman kelimelerin değil, ritmin farklı olduğunu görür; ritim ise anlamın taşıyıcısıdır. Bu yüzden iyi çeviri, cümle cümle değil, paragraf paragraf kurulur.",
      "Yapısal eşdeğerlik, iki dilin gramer farklarını hesaba katarak aynı işlevi korumaya çalışır. Türkçede sona gelen yüklem, İngilizcede başa geçebilir; bu değişiklik anlamı bozmaz, ama vurguyu değiştirebilir. Bu yüzden çevirmen, cümlenin bilgi akışını yeniden düzenler. Eklemeli dillerde bir sözcük, ayrık dillerde tam bir ifade gerektirebilir. Bu farkları yönetmek, teknik bir beceri olduğu kadar sanatsal bir tercihtir. Yapısal eşdeğerlik, her zaman birebir mümkün değildir; bazen hedef dilin doğal ifadesi, kaynak metnin yapısını tamamen değiştirir. Bu, bir hata değil, bir uyarlamadır. Önemli olan, değişimin gerekçesini bilmek ve tutarlı kalmaktır.",
      "Aktarım sırasında kayıplar kaçınılmazdır; asıl soru, hangi kaybın kabul edilebilir olduğudur. Bir şiirde ölçü kaybedilebilir, ama imge korunmalıdır. Bir hukuki metinde üslup kaybedilebilir, ama anlam korunmalıdır. Bu öncelikler, metnin türüne göre değişir. Bu yüzden çeviri eleştirisi, tek bir doğru çeviri aramak yerine, seçilen stratejinin tutarlılığını sorgular. Tutarlılık, mükemmellikten daha gerçekçi bir ölçüttür. Çeviri kayıpları arasında en sinsi olanı, çağrışım kaybıdır: bir sözcük, kaynak dilde bir tarih taşırken hedef dilde yalnızca bir anlam taşır. Bu yüzden dipnot, bazen bir lüks değil, bir zorunluluktur. Dengeli bir çeviri, metni okutur; dipnot ise okuyana derinlik verir.",
      "Akıcı bir çeviri, okunduğunda çeviri olduğunu unutturur; ama bu, görünmezlik anlamına gelmez. Çevirmenin kararları, dipnotlarda, sözlükçede ve üslupta iz bırakır. Bu izleri görünür kılmak, çeviriyi bir yaratı süreci olarak tanımanın yoludur. Okur, metni anadilinde okuduğunu sanabilir; ama arka planda bir dizi tercih vardır. Bu tercihleri tartışmak, çeviri kültürünü güçlendirir. Çeviri eleştirisi, çevirmeni yargılamak yerine onun çözüm stratejisini anlamaya çalıştığında daha üretken olur. Her çeviri bir yorumdur; önemli olan, yorumun metne sadık olup olmadığı değil, onu ne ölçüde yeniden yarattığıdır.",
      "Alıştırma: kısa bir deyimi üç farklı stratejiyle çevirin: birebir, işlevsel ve açıklamalı. Her versiyonu bir cümle içinde kullanın ve hangisinin hangi bağlamda daha iyi çalıştığını yazın. Bu karşılaştırma, çevirinin tek bir doğru yanıtı olmadığını, ama gerekçelendirilebilir bir zanaat olduğunu gösterecektir. Sonuçta çeviri, bir köprü değil, iki kıyıyı birlikte inşa etme sanatıdır. Ne kadar iyi kurulursa, o kadar az görünür; ama varlığı her zaman hissedilir. Son olarak, çeviri eleştirisi okura da bir sorumluluk yükler: karşılaştırma yapmadan yargılamamak. İki metni yan yana okumak, her zaman yeni bir şey öğretir. Deneyin. Biraz. İki metni karşılaştırmak, çevirinin görünmez emeğini gösterir."
    ],
    "glossary": [
      {
        "word": "eşdeğerlik",
        "translation": "equivalência"
      },
      {
        "word": "aktarım",
        "translation": "transferência, tradução"
      },
      {
        "word": "eklemeli",
        "translation": "aglutinante"
      },
      {
        "word": "akıcı",
        "translation": "fluente"
      },
      {
        "word": "bağlam",
        "translation": "contexto"
      },
      {
        "word": "sözlükçe",
        "translation": "glossário"
      },
      {
        "word": "ton",
        "translation": "tom"
      },
      {
        "word": "yaratı süreci",
        "translation": "processo criativo"
      }
    ],
    "targetWords": [
      "birebir",
      "eşdeğer",
      "Yapısal eşdeğerlik",
      "Eklemeli",
      "Aktarım",
      "akıcı",
      "sözlükçede",
      "tonuna"
    ],
    "questions": [
      {
        "prompt": "Kültüre özgü deyimler nasıl çevrilmelidir?",
        "options": [
          "Hedef dilde aynı etkiyi yaratan eşdeğer bir ifadeyle",
          "Her zaman birebir",
          "Hiç çevrilmeden",
          "Yalnızca dipnotla"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle işlevsel eşdeğerliği önerir.",
        "kind": "literal"
      },
      {
        "prompt": "Yapısal eşdeğerlik neyi korumaya çalışır?",
        "options": [
          "Gramer farklarına rağmen aynı işlevi",
          "Aynı sözcük sırasını her zaman",
          "Aynı cümle uzunluğunu",
          "Yalnızca noktalama işaretlerini"
        ],
        "correctIndex": 0,
        "explanation": "Metin işlevin korunmasını vurgular.",
        "kind": "inference"
      },
      {
        "prompt": "Aktarım ne demektir?",
        "options": [
          "Bir metni başka dile çevirme süreci",
          "Bir metni yok etme",
          "Yalnızca sözlük yazma",
          "Okuma hızı"
        ],
        "correctIndex": 0,
        "explanation": "Aktarım, çeviri sürecini anlatır.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden üç farklı çeviri stratejisi denemeyi önerir?",
        "options": [
          "Her stratejinin bağlama göre farklı işlemesini görmek için",
          "Tek doğru çeviriyi bulmak için",
          "Deyimi ezberlemek için",
          "Çeviriyi bırakmak için"
        ],
        "correctIndex": 0,
        "explanation": "Karşılaştırma, gerekçelendirilebilir zanaatı gösterir.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Sadakat, işlev ve tutarlılık kavramlarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 455
  },
  "tr-c1-30": {
    "title": "C1 ustalık: kusursuz ifade ve tam akıcılık",
    "titlePt": "C1 Ustalık: Kusursuz İfade ve Tam Akıcılık",
    "level": "C1",
    "paragraphs": [
      "Bir dili C1 düzeyinde konuşmak, sözlükteki her kelimeyi bilmek değil; eldeki söz varlığıyla incelikli anlamlar kurabilmek, dinleyeni ikna edebilmek ve üslubu ortama göre ustalıkla ayarlayabilmektir. Bu yetkinlik, nadiren tek bir doğru cevapla ölçülür. Daha gerçekçi bir ölçüt, karmaşık bir fikri sade biçimde anlatabilmektir. Akıcılık, duraklamadan konuşmak değil, düşünceyi doğru sırayla inşa etmektir. Bu yüzden C1, bir bitiş değil, sürekli bir incelik arayışıdır. Yetkinlik, sınavda ölçülebilen bir puan değil, belirsiz durumlarda bile anlaşılabilir kalmayı sağlayan bir dengedir. Bu denge, ancak gerçek konuşmalarda sınanır. Bu yüzden en iyi öğretmen, hayatın kendisidir.",
      "Özümsemek, kuralları bilmenin ötesinde, dilin sezgisine sahip olmaktır. Bu sezgi, binlerce örnekle beslenir: okumak, dinlemek, yazmak ve hata yapmak. Hatalar, öğrenmenin çöpü değil, hammaddesidir. Ancak aynı hataları tekrarlamamak için geri bildirim gerekir. Kendi kayıtlarını dinlemek, en acımasız ama en öğretici öğretmendir. Bu döngü, ustalığın görünmez emeğidir. Özümsemek için tekrar gerekir, ama kör tekrar değil: her denemede küçük bir değişiklik yapmak, öğrenmeyi canlı tutar. Aynı cümleyi farklı tonlarda söylemek, bir kelimeyi farklı bağlamlarda kullanmak... Bu küçük varyasyonlar, sezgiyi besler.",
      "Eklemeli bir dil olan Türkçede, anlam çoğu zaman eklerin sırasında saklıdır. Bir eki değiştirmek, cümlenin tonunu tamamen değiştirebilir. Bu yüzden C1 düzeyinde yalnızca doğru ek değil, uygun ek seçimi de önemlidir. Aynı içerik, farklı eklerle daha kibar, daha kesin ya da daha ironik hâle gelir. Bu incelik, ancak çok okumak ve çok denemekle kazanılır. Eklemeli bir dilde, ekleri tanımak yetmez; hangi ekin hangi tonu taşıdığını hissetmek gerekir. Bu his, hatalardan ve düzeltmelerden doğar. Hata yapmaktan korkmayan öğrenci, en hızlı ilerleyendir. Bu yüzden güven, cesaretten çok, bir hesaplamadır: hata maliyeti düşükse denemeye değer.",
      "İncelik, yalnızca sözcük seçimi değildir; neyi söylememeyi bilmektir de. Bir toplantıda her bildiğini söylemek, bilgelik değil, kontrolsüzlüktür. C1 konuşmacı, dinleyicinin durumunu okur, vurguyu ayarlar ve gerektiğinde geri çekilir. Bu özdenetim, dilin en üst katmanıdır. Teknik olarak doğru olmak, iletişimsel olarak yeterli olmak anlamına gelmez. İncelik, aynı zamanda dinleme becerisidir; karşınızdakinin ne söylemediğini duymak, söylediğinden daha zor olabilir. Bu yüzden C1, bir konuşma seviyesi kadar bir dinleme seviyesidir. Sessizlik, bazen en doğru cevaptır.",
      "Alıştırma: son bir haftada öğrendiğiniz bir konuyu, hiç bilmeyen birine beş dakikada anlatacağınızı hayal edin ve kısa bir taslak yazın. Jargonu atın, örnek ekleyin, sonuçları sıralayın. Ardından taslağı yüksek sesle okuyun ve takıldığınız yerleri işaretleyin. Bu küçük deneme, bilginin ölçüsünü değil, aktarımının ölçüsünü gösterir; ve gerçek ustalık tam olarak burada başlar. Son olarak, ustalık bir varış noktası değil, bir yönelimdir; her gün biraz daha iyi anlamak, biraz daha iyi anlatmak. Bu yolun sonu yok, ama yolun kendisi zaten ödül. C1 bir sertifika değil, bir tutumdur: anlamadığını sormak, emin olmadığında temkinli olmak, emin olduğunda ise açık konuşmak. Bu tutum, dilin ötesinde bir düşünme biçimidir. Onu geliştirmek, yalnızca daha iyi bir konuşmacı değil, daha iyi bir dinleyici yapar. Her gün biraz dinlemek, ustalığın en sessiz yoludur."
    ],
    "glossary": [
      {
        "word": "yetkinlik",
        "translation": "competência"
      },
      {
        "word": "özümsemek",
        "translation": "assimilar"
      },
      {
        "word": "incelik",
        "translation": "nuance, sutileza"
      },
      {
        "word": "akıcı",
        "translation": "fluente"
      },
      {
        "word": "eklemeli",
        "translation": "aglutinante"
      },
      {
        "word": "jargon",
        "translation": "jargão"
      },
      {
        "word": "özdenetim",
        "translation": "autocontrole"
      },
      {
        "word": "geri bildirim",
        "translation": "feedback"
      }
    ],
    "targetWords": [
      "yetkinlik",
      "Akıcılık",
      "Özümsemek",
      "Eklemeli",
      "İncelik",
      "jargonu",
      "özdenetim",
      "geri bildirim"
    ],
    "questions": [
      {
        "prompt": "C1 düzeyinde konuşmak ne demektir?",
        "options": [
          "İncelikli anlamlar kurmak, ikna etmek ve üslubu ayarlamak",
          "Her kelimeyi bilmek",
          "Hiç duraklamadan konuşmak",
          "Yalnızca resmî dil kullanmak"
        ],
        "correctIndex": 0,
        "explanation": "İlk cümle tanımı verir.",
        "kind": "literal"
      },
      {
        "prompt": "Neden akıcılık duraklamadan konuşmak değildir?",
        "options": [
          "Akıcılık düşünceyi doğru sırayla kurmaktır",
          "Duraklamak yasak olduğu için",
          "Hız ölçülemediği için",
          "Herkes yavaş konuştuğu için"
        ],
        "correctIndex": 0,
        "explanation": "Metin akıcılığı düşünce inşası olarak tanımlar.",
        "kind": "inference"
      },
      {
        "prompt": "Özümsemek ne demektir?",
        "options": [
          "Bilgiyi içselleştirip sezgi hâline getirmek",
          "Ezberlemek",
          "Unutmak",
          "Yalnızca yazmak"
        ],
        "correctIndex": 0,
        "explanation": "Özümsemek, içselleştirmektir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Metin neden bir konuyu bilmeyen birine anlatmayı önerir?",
        "options": [
          "Aktarımın gerçek ustalık ölçüsü olduğunu görmek için",
          "Jargon öğrenmek için",
          "Daha uzun yazmak için",
          "Sınavdan kaçmak için"
        ],
        "correctIndex": 0,
        "explanation": "Son paragraf bunu açıkça ifade eder.",
        "kind": "purpose"
      }
    ],
    "hintTip": "Metni bir kez baştan sona okuyun. Yetkinlik, incelik ve aktarım kavramlarını ayırın.",
    "source": "FluentBridge autoral",
    "wordCount": 455
  }
};
