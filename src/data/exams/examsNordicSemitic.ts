/**
 * @file src/data/exams/examsNordicSemitic.ts
 * @description Banco de simulados oficiais cronometrados (NordicSemitic).
 * @exports EXAMS_NORDIC_SEMITIC
 */
import type { MockExam } from '../../types/exams';

export const EXAMS_NORDIC_SEMITIC: MockExam[] = [
  // =========================================================================
  // TÖMER / YDS (tr) — 4 Simulations
  // =========================================================================
  {
    id: 'tomer-sim-1',
    examTypeId: 'tomer',
    languageCode: 'tr',
    simulationNumber: 1,
    title: 'TÖMER B1 — Simulado 1: Günlük Yaşam & İş',
    targetCefr: 'B1',
    durationMinutes: 45,
    questions: [
      {
        id: 'tomer-1-q1',
        section: 'reading',
        passageTitle: 'İstanbul’da Uzaktan Çalışma Kültürü',
        passageText:
          'Son yıllarda İstanbul’daki pek çok teknoloji şirketi hibrit çalışma modeline geçti. Çalışanlar haftanın üç günü evden çalışarak trafikte harcadıkları zamandan tasarruf ediyor. Ancak uzmanlar, iş ve özel yaşam arasındaki sınırın korunması için düzenli çalışma saatleri belirlenmesini öneriyor. Eskiden sabah ve akşam saatlerinde köprülerde veya toplu taşımada geçirilen uzun süreler, çalışanların daha işe başlamadan yorulmasına ve ailelerine yeterince vakit ayıramamasına neden oluyordu.\n\nEvden çalışmanın yaygınlaşmasıyla birlikte şehirdeki günlük alışkanlıklar da yavaş yavaş değişmeye başladı. Bazı çalışanlar gün boyu evde yalnız kalmaktan sıkıldığı için mahallelerindeki sessiz kafelere ya da belediye kütüphanelerine giderek çalışmayı tercih ediyor. Şirketler ise ekip içi iletişimin zayıflamaması amacıyla haftanın belirli günlerinde ofiste yüz yüze toplantılar, ortak proje değerlendirmeleri ve kısa eğitim buluşmaları düzenliyor. Böylece hem bireysel odaklanma korunuyor hem de çalışanlar arasındaki dayanışma devam ediyor.\n\nÖte yandan bu yeni düzen herkes için aynı ölçüde kolay ilerlemiyor. Evde rahat ve sessiz bir çalışma köşesi kurmak, aile bireyleriyle ortak alanı paylaşmak ve akşam saatlerinde gelen e-postalara yanıt vermekten kaçınmak dikkat gerektiriyor. Yine de çalışanların büyük bölümü, gününü daha verimli planlayabildiği ve kendine dinlenme zamanı yaratabildiği için hibrit modelin kalıcı olmasını istiyor.',
        prompt: 'Metne göre hibrit çalışma modelinin en belirgin avantajı nedir?',
        options: [
          'Trafikte geçirilen sürenin azalması',
          'Ofislerin tamamen kapatılması',
          'Maaşların iki katına çıkması',
          'Çalışma saatlerinin tamamen kaldırılması',
        ],
        correctIndex: 0,
        explanation:
          'O texto diz que "trafikte harcadıkları zamandan tasarruf ediyor" (economizam tempo gasto no trânsito).',
      },
      {
        id: 'tomer-1-q2',
        section: 'reading',
        passageTitle: 'İstanbul’da Uzaktan Çalışma Kültürü',
        passageText:
          'Son yıllarda İstanbul’daki pek çok teknoloji şirketi hibrit çalışma modeline geçti. Çalışanlar haftanın üç günü evden çalışarak trafikte harcadıkları zamandan tasarruf ediyor. Ancak uzmanlar, iş ve özel yaşam arasındaki sınırın korunması için düzenli çalışma saatleri belirlenmesini öneriyor. Eskiden sabah ve akşam saatlerinde köprülerde veya toplu taşımada geçirilen uzun süreler, çalışanların daha işe başlamadan yorulmasına ve ailelerine yeterince vakit ayıramamasına neden oluyordu.\n\nEvden çalışmanın yaygınlaşmasıyla birlikte şehirdeki günlük alışkanlıklar da yavaş yavaş değişmeye başladı. Bazı çalışanlar gün boyu evde yalnız kalmaktan sıkıldığı için mahallelerindeki sessiz kafelere ya da belediye kütüphanelerine giderek çalışmayı tercih ediyor. Şirketler ise ekip içi iletişimin zayıflamaması amacıyla haftanın belirli günlerinde ofiste yüz yüze toplantılar, ortak proje değerlendirmeleri ve kısa eğitim buluşmaları düzenliyor. Böylece hem bireysel odaklanma korunuyor hem de çalışanlar arasındaki dayanışma devam ediyor.\n\nÖte yandan bu yeni düzen herkes için aynı ölçüde kolay ilerlemiyor. Evde rahat ve sessiz bir çalışma köşesi kurmak, aile bireyleriyle ortak alanı paylaşmak ve akşam saatlerinde gelen e-postalara yanıt vermekten kaçınmak dikkat gerektiriyor. Yine de çalışanların büyük bölümü, gününü daha verimli planlayabildiği ve kendine dinlenme zamanı yaratabildiği için hibrit modelin kalıcı olmasını istiyor.',
        prompt: 'Uzmanlar evden çalışanlara ne tavsiye ediyor?',
        options: [
          'Gece geç saatlere kadar çalışmalarını',
          'Düzenli çalışma saatleri belirlemelerini',
          'Sadece hafta sonları toplantı yapmalarını',
          'İş arkadaşlarıyla iletişim kurmamalarını',
        ],
        correctIndex: 1,
        explanation:
          'Especialistas recomendam "düzenli çalışma saatleri belirlenmesini" (definir horários regulares de trabalho).',
      },
      {
        id: 'tomer-1-q3',
        section: 'listening',
        audioText:
          'Sayın yolcularımız, Ankara yönüne hareket edecek olan saat 14:30 hızlı treni, teknik bir kontrol nedeniyle on beş dakika gecikmeli olarak 3. perondan kalkacaktır. Anlayışınız için teşekkür ederiz.',
        audioPlaysLimit: 2,
        prompt: 'Anonsa göre Ankara hızlı treni hakkında hangisi doğrudur?',
        options: [
          'Tren iptal edilmiştir.',
          'Tren 15 dakika gecikmeyle 3. perondan kalkacaktır.',
          'Tren zamanında 1. perondan hareket edecektir.',
          'Yolcuların otobüse binmesi gerekmektedir.',
        ],
        correctIndex: 1,
        explanation:
          'O anúncio informa "on beş dakika gecikmeli olarak 3. perondan kalkacaktır" (partirá da plataforma 3 com 15 minutos de atraso).',
      },
      {
        id: 'tomer-1-q4',
        section: 'listening',
        audioText:
          'Selin: Merhaba Emre, yarın akşamki konsere geliyor musun? Emre: Çok isterdim ama yarın sabah İzmir’e iş seyahatine çıkıyorum. Hafta sonu döndüğümde mutlaka kahve içelim.',
        audioPlaysLimit: 2,
        prompt: 'Emre neden yarın akşamki konsere gidemiyor?',
        options: [
          'Müziği sevmediği için',
          'İzmir’e iş seyahatine çıkacağı için',
          'Hasta olduğu için',
          'Bilet bulamadığı için',
        ],
        correctIndex: 1,
        explanation:
          'Emre diz: "yarın sabah İzmir’e iş seyahatine çıkıyorum" (amanhã de manhã viajo a trabalho para İzmir).',
      },
      {
        id: 'tomer-1-q5',
        section: 'language_use',
        prompt: 'Boşluğu doğru ekle doldurun: "Yarın sabah erken kalk___ için bu akşam erken yatacağım."',
        options: ['mak', 'dığım', 'acağımı', 'arak'],
        correctIndex: 0,
        explanation:
          '"kalkmak için" (para levantar) usa o infinitivo -mak antes de "için".',
      },
      {
        id: 'tomer-1-q6',
        section: 'language_use',
        prompt: 'Hangi cümlede ünlü uyumu ve hal eki doğrudur? "İstanbul___ yaşam çok hızlı."',
        options: ['da', 'de', 'ta', 'te'],
        correctIndex: 0,
        explanation:
          'A última vogal de "İstanbul" é "u" (posterior arredondada), então o locativo correto é "-da" (İstanbul’da).',
      },
    ],
    writingTask: {
      prompt:
        'İş arkadaşınız Zeynep’e kısa bir e-posta yazın (yaklaşık 80 kelime). Yarın sabahki proje toplantısına doktor randevunuz nedeniyle katılamayacağınızı bildirin, özür dileyin ve toplantı notlarını ne zaman okuyabileceğinizi belirtin.',
      minWords: 60,
      rubricCriteria: [
        'Saudação e despedida adequadas em turco (Merhaba Zeynep / İyi çalışmalar)',
        'Justificativa clara com posposição (-dığı için / nedeniyle)',
        'Harmonia vocálica e sufixos de caso corretos',
        'Proposta objetiva para revisar as atas da reunião',
      ],
      expectedKeywords: ['toplantı', 'doktor', 'özür', 'notlar', 'yarın'],
      modelAnswer:
        'Merhaba Zeynep, yarın sabahki proje toplantısına katılamayacağım için çok üzgünüm. Saat dokuzda önemli bir doktor randevum var. Öğleden sonra ofise döndüğümde toplantı notlarını hemen okuyup kendi görevlerimle ilgili geri bildirimimi paylaşacağım. Anlayışın için teşekkür ederim. Toplantı sırasında gündeme gelen konuları not edersen ve özetini benimle paylaşırsan çok sevinirim. Böylece hiçbir önemli ayrıntıyı kaçırmadan görevlerime öğleden sonra hızla dönebilirim. İyi çalışmalar, Deniz.',
    },
    speakingTask: {
      title: 'TÖMER Sözlü Sınavı — Günlük Yaşam & İş',
      instructionsPt: 'Apresente-se em turco com naturalidade e responda sobre sua rotina e opinião.',
      parts: [
        {
          id: 'tomer-1-sp1',
          partLabel: 'Bölüm 1 — Tanışma',
          prepSeconds: 20,
          speakSeconds: 60,
          prompt: 'Kendinizi kısaca tanıtın ve neden Türkçe öğrendiğinizi anlatın.',
          bulletPoints: ['Mesleğiniz veya eğitiminiz', 'Günlük rutininiz', 'Türkçe öğrenme amacınız'],
          evaluationCriteria: ['Harmonia vocálica', 'Ordem SOV natural', 'Vocabulário cotidiano'],
        },
      ],
    },
  },
  {
    id: 'tomer-sim-2',
    examTypeId: 'tomer',
    languageCode: 'tr',
    simulationNumber: 2,
    title: 'TÖMER B2 — Simulado 2: Şehir & Çevre',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'tomer-2-q1',
        section: 'reading',
        passageTitle: 'Büyük Şehirlerde Bisiklet Yolları',
        passageText:
          'Belediyeler, şehir merkezlerindeki hava kirliliğini azaltmak amacıyla bisiklet yollarını genişletiyor. Araştırmalar, güvenli bisiklet şeritlerinin bulunduğu semtlerde kısa mesafeli araç kullanımının yüzde yirmi oranında düştüğünü gösteriyor. Bu veriler, uygun ve güvenli altyapı sunulduğunda kent sakinlerinin günlük ulaşım alışkanlıklarını değiştirmeye istekli olduğunu ortaya koyuyor. Özellikle üç ila beş kilometre arasındaki okul, iş veya alışveriş yolculuklarında bisiklet, yoğun trafikte bekleyen otomobile kıyasla hem daha hızlı hem de daha ekonomik bir seçenek sunuyor.\n\nŞehir plancılarına göre yalnızca asfalta çizilen boyalı çizgiler sürücülerle bisikletliler arasında yeterli güveni sağlamıyor. Gerçek bir dönüşüm için fiziksel bariyerlerle araç trafiğinden ayrılmış şeritlere, kavşaklarda görünürlüğü artıran özel trafik ışıklarına ve metro istasyonlarını üniversite kampüslerine bağlayan kesintisiz güzergâhlara ihtiyaç duyuluyor. Birkaç sokak sonra aniden sona eren, daralan ya da park etmiş araçlarla kapanan şeritler kullanıcıların cesaretini kırıyor. Aksine, birbirine entegre bütüncül bir ağ kurulduğunda bisiklet, yalnızca hafta sonu gezileri için kullanılan bir spor aracı olmaktan çıkıp her mevsim tercih edilen güvenilir bir ulaşım seçeneğine dönüşüyor.\n\nBisiklet kullanımının yaygınlaşması çevresel kazanımların yanında toplumsal ve ekonomik faydalar da üretiyor. Kısa yolculuklarda otomobil yerine bisikleti tercih eden hanelerin yakıt, bakım ve otopark giderleri azalırken, okul ve hastane çevrelerindeki gürültü seviyesi belirgin biçimde düşüyor. Ayrıca araç trafiğinin sakinleştiği caddelerde yayaların ve bisikletlilerin hareketliliği arttığı için mahalle esnafı da daha canlı bir müşteri akışından yararlanıyor. Düzenli fiziksel aktivitenin günlük rutine katılması ise uzun vadede kent sakinlerinin genel sağlık göstergelerine ve yaşam kalitesine olumlu yansıyor.\n\nSistemin uzun ömürlü olabilmesi için yolların inşası kadar tamamlayıcı hizmetler de önem taşıyor. Toplu taşıma duraklarının yanında güvenli, aydınlatılmış ve kilitli park alanları oluşturmak, kiralık bisiklet ağlarını şehir içi ulaşım kartlarıyla bütünleştirmek ve yağışlı mevsimlerde zemin bakımını aksatmamak gerekiyor. Bununla birlikte okullarda küçük yaşlardan itibaren verilen uygulamalı sürüş eğitimleri, yeni rota tabelaları ve sürücülere yönelik trafik bilinci kampanyalarıyla yol paylaşımı kültürünün güçlendirilmesi, kent içi hareketliliği herkes için daha güvenli, adil ve davetkâr hale getirecektir.',
        prompt: 'Araştırmalara göre güvenli bisiklet şeritleri neyi sağlamıştır?',
        options: [
          'Kısa mesafeli araç kullanımının yüzde yirmi azalmasını',
          'Toplu taşıma fiyatlarının artmasını',
          'Trafik kazalarının iki katına çıkmasını',
          'Şehir merkezindeki parkların küçülmesini',
        ],
        correctIndex: 0,
        explanation:
          'O texto indica que o uso de carros em curtas distâncias caiu 20% ("yüzde yirmi oranında düştüğünü").',
      },
      {
        id: 'tomer-2-q2',
        section: 'listening',
        audioText:
          'Hava durumu bültenine hoş geldiniz. Hafta sonu Marmara bölgesinde sıcaklıklar mevsim normallerinin biraz üzerinde seyredecek; ancak pazar akşamı hafif sağanak yağış bekleniyor.',
        audioPlaysLimit: 2,
        prompt: 'Pazar akşamı Marmara bölgesinde nasıl bir hava bekleniyor?',
        options: ['Yoğun kar yağışı', 'Hafif sağanak yağış', 'Aşırı fırtına', 'Sıfırın altında soğuk'],
        correctIndex: 1,
        explanation: 'O boletim prevê "hafif sağanak yağış" (chuva leve/pancadas leves) no domingo à noite.',
      },
      {
        id: 'tomer-2-q3',
        section: 'language_use',
        prompt: 'Doğru sıfat-fiili seçin: "Dün akşam ___ film gerçekten çok etkileyiciydi."',
        options: ['izlediğimiz', 'izleyeceğimiz', 'izlemek', 'izlerken'],
        correctIndex: 0,
        explanation:
          'Particípio relativo passado/presente com possuidor "nós" (1pl): "izlediğimiz film" (o filme que assistimos).',
      },
      {
        id: 'tomer-2-q4',
        section: 'language_use',
        prompt: 'Cümleyi tamamlayın: "Yağmur yağmasına ___, yürüyüşe çıktık."',
        options: ['rağmen', 'göre', 'dolayı', 'kadar'],
        correctIndex: 0,
        explanation:
          '"-masına rağmen" significa "apesar de" (apesar de chover, saímos para caminhar).',
      },
    ],
    writingTask: {
      prompt:
        'Büyük şehirlerde toplu taşımanın ücretsiz olması gerekip gerekmediği hakkında 100 kelimelik bir görüş yazısı yazın. Avantajları ve olası maliyetleri değerlendirin.',
      minWords: 80,
      rubricCriteria: [
        'Net bir tez ve tartışma bağlaçları (ancak, buna karşın, sonuç olarak)',
        'Ortaçların (-dığı, -acak) ve ilgeçlerin doğru kullanımı',
        'B2 düzeyine uygun kentsel ve çevresel sözcük dağarcığı',
      ],
      expectedKeywords: ['toplu taşıma', 'trafik', 'çevre', 'maliyet', 'ancak'],
      modelAnswer:
        'Büyük şehirlerde toplu taşımanın ücretsiz olması trafik yoğunluğunu ve hava kirliliğini önemli ölçüde azaltabilir. İnsanlar özel araç yerine metro ve otobüsü tercih ettiğinde şehir yaşamı daha sakin hale gelir. Buna karşın, belediyelerin bu hizmeti sürdürebilmesi için yüksek bir bütçeye ihtiyacı vardır. Sonuç olarak, tamamen ücretsiz ulaşım yerine öğrenciler ve düşük gelirli vatandaşlar için indirimli tarifeler uygulamak daha sürdürülebilir bir çözüm olabilir. Ayrıca, toplu taşımanın iyileştirilmesi, özel araç kullanımını azaltarak yaşam kalitesini artırabilir. Bu sayede şehirler hem daha temiz hem de daha yaşanabilir bir hâle gelecektir.',
    },
  },
  {
    id: 'tomer-sim-3',
    examTypeId: 'tomer',
    languageCode: 'tr',
    simulationNumber: 3,
    title: 'TÖMER B2 — Simulado 3: Teknoloji & Eğitim',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'tomer-3-q1',
        section: 'reading',
        passageTitle: 'Dijital Öğrenme Platformları',
        passageText:
          'Çevrim içi eğitim platformları, farklı şehirlerde yaşayan öğrencilere eşit fırsatlar sunmaktadır. Ancak eğitimciler, dijital araçların yüz yüze etkileşimin yerini tamamen alamayacağını ve sosyal becerilerin sınıf ortamında daha hızlı geliştiğini vurgulamaktadır. Uzmanlık alanlarına göre hazırlanmış video derslere ve güncel akademik kaynaklara erişim her geçen gün kolaylaşsa da nitelikli bir öğrenme süreci yalnızca tek yönlü bilgi aktarımından ibaret değildir; öğrenciler soru sorarak, tartışarak ve deneyim paylaşarak derinlemesine öğrenir.\n\nDijital platformların en belirgin katkısı, zaman ve mekân esnekliği sağlamasıdır. Büyük şehirlerin dışındaki ilçelerde yaşayan, sağlık sorunları nedeniyle okula düzenli gidemeyen ya da eğitimini yarı zamanlı bir işle birlikte sürdüren öğrenciler, ders kayıtlarını istedikleri saatte izleyerek konuları kendi hızlarında pekiştirebiliyor. Anlaşılmayan bölümleri durdurup tekrar izleme imkânı sunan bu içerikler, etkileşimli testler ve anında geri bildirim veren alıştırmalarla birleştiğinde öğrencilerin eksik kaldıkları noktaları sınav gününü beklemeden fark etmesine yardımcı oluyor. Bu özellikler, kendi öğrenme sorumluluğunu üstlenebilen ve çalışma disiplinini koruyan bireyler için önemli bir avantaj yaratıyor.\n\nBuna karşın ekran başındaki eğitimin göz ardı edilemeyecek pedagojik ve sosyal sınırlılıkları bulunmaktadır. Öğretmenin sınıf içindeki beden dilini, ses tonundaki vurguları ve anlık tepkilerini okuyamamak, öğrencilerin dikkatini uzun süre canlı tutmasını zorlaştırabiliyor. Ayrıca ev ortamındaki internet bağlantısı, sessiz çalışma alanı ve cihaz kalitesi her ailede aynı düzeyde olmadığı için dijital uçurum yeni eşitsizliklere yol açabiliyor. Grup içi tartışmalar, laboratuvar uygulamaları, ortak proje üretimi ve akran dayanışması gibi deneyimler sanal ortamlarda aynı sıcaklıkta ve derinlikte kurulamıyor.\n\nBu nedenle pek çok eğitim kurumu, iki yaklaşımın güçlü yönlerini birleştiren karma öğrenme modellerine yöneliyor. Kuramsal anlatımların ve temel konu tekrarlarının çevrim içi modüllere bırakılması, yüz yüze ders saatlerinin ise deneylere, eleştirel tartışmaya ve birebir rehberliğe ayrılması çok daha verimli sonuçlar veriyor. Bu düzende öğretmen yalnızca bilgi aktaran bir anlatıcı olmaktan çıkıp öğrencilerin eleştirel düşünme, kaynak değerlendirme ve iş birliği becerilerini geliştiren bir rehbere dönüşüyor; teknoloji ise eğitimin yerini alan bir rakip değil, pedagojik süreci güçlendiren tamamlayıcı bir araç işlevi görüyor.',
        prompt: 'Eğitimcilere göre dijital araçların sınırı nedir?',
        options: [
          'Yüz yüze etkileşimin yerini tamamen alamamaları',
          'Çok pahalı olmaları',
          'Sadece büyük şehirlerde çalışmaları',
          'Öğrencilerin notlarını düşürmeleri',
        ],
        correctIndex: 0,
        explanation:
          'Eğitimciler, dijital araçların "yüz yüze etkileşimin yerini tamamen alamayacağını", yani yüz yüze etkileşimin yerini tamamen tutamayacağını vurguluyor.',
      },
      {
        id: 'tomer-3-q2',
        section: 'listening',
        audioText:
          'Kütüphane duyurusu: Sınav haftası boyunca ana okuma salonumuz gece saat 23:00’e kadar açık kalacaktır. Grup çalışmaları için lütfen ikinci kattaki sesli odaları kullanınız.',
        audioPlaysLimit: 2,
        prompt: 'Grup çalışması yapmak isteyen öğrenciler nereye gitmelidir?',
        options: [
          'İkinci kattaki sesli odalara',
          'Zemin kattaki kafeteryaya',
          'Ana okuma salonunun dışına',
          'Üçüncü kattaki arşive',
        ],
        correctIndex: 0,
        explanation:
          'Grup çalışması için duyuru, ikinci kattaki sesli odaların kullanılmasını istiyor ("ikinci kattaki sesli odaları").',
      },
      {
        id: 'tomer-3-q3',
        section: 'language_use',
        prompt: 'Doğru edilgen yapıyı seçin: "Yeni eğitim programı gelecek ay ___."',
        options: ['uygulanacak', 'uygulayacak', 'uygulamış', 'uyguluyor'],
        correctIndex: 0,
        explanation:
          '"uygulanmak" é a forma passiva de "uygulamak" (será implementado = uygulanacak).',
      },
      {
        id: 'tomer-3-q4',
        section: 'language_use',
        prompt: 'Hangisi "eğer" anlamında koşul cümlesidir? "Zamanım ___, bu kitabı mutlaka okurdum."',
        options: ['olsaydı', 'oldu', 'olacak', 'olmuş'],
        correctIndex: 0,
        explanation:
          'Condicional irreal no passado/presente usa "-sa/-se + -dı": "olsaydı" (se eu tivesse).',
      },
    ],
    writingTask: {
      prompt:
        'Üniversite eğitiminde çevrim içi derslerin mi yoksa yüz yüze derslerin mi daha verimli olduğunu tartışan 110 kelimelik bir kompozisyon yazın.',
      minWords: 85,
      rubricCriteria: [
        'Estrutura introdução–desenvolvimento–conclusão',
        'Uso de voz passiva e orações condicionais',
        'Registro acadêmico claro',
      ],
      expectedKeywords: ['eğitim', 'çevrim içi', 'yüz yüze', 'verimli', 'sonuç'],
      modelAnswer:
        'Günümüzde yükseköğretimde çevrim içi ve yüz yüze derslerin verimliliği sıkça tartışılmaktadır. Çevrim içi dersler zaman ve mekan esnekliği sağlayarak çalışan öğrencilere büyük kolaylık sunar. Öte yandan, yüz yüze eğitimde öğrenciler öğretim üyeleriyle doğrudan iletişim kurabilir ve tartışmalara aktif biçimde katılabilir. Eğer her iki yöntemin güçlü yönleri birleştirilirse, hibrit eğitim modeli öğrenciler için en verimli öğrenme deneyimini sunacaktır. Özellikle uygulamalı dersler ve laboratuvar çalışmaları, yüz yüze etkileşimin öğrenmeyi nasıl derinleştirdiğini açıkça göstermektedir. Bu nedenle birçok üniversite, çevrim içi içerikleri kampüs içi atölyelerle birleştiren karma modelleri artık tercih etmektedir.',
    },
  },
  {
    id: 'tomer-sim-4',
    examTypeId: 'tomer',
    languageCode: 'tr',
    simulationNumber: 4,
    title: 'YDS / TÖMER C1 — Simulado 4: Ekonomi & Bilim',
    targetCefr: 'C1',
    durationMinutes: 45,
    questions: [
      {
        id: 'tomer-4-q1',
        section: 'reading',
        passageTitle: 'Yenilenebilir Enerji Yatırımları',
        passageText:
          'Küresel enerji dönüşümü kapsamında güneş ve rüzgar santrallerine yapılan yatırımlar son beş yılda rekor düzeye ulaştı. Bununla birlikte, enerji depolama teknolojilerindeki darboğazlar aşılmadığı sürece şebeke istikrarının tam anlamıyla sağlanması güç görünmektedir. Fosil yakıtlara dayalı klasik termik santraller talep artışına veya düşüşüne anında yanıt verebilirken, temiz enerji kaynaklarının hava koşullarına ve günün saatlerine bağlı değişken yapısı elektrik iletim sistemleri üzerinde yeni bir dengeleme baskısı oluşturmaktadır. Dolayısıyla yalnızca kurulu üretim gücünü artırmak yetmemekte, üretilen temiz enerjinin ihtiyaç duyulan anda güvenilir biçimde sisteme verilebilmesi de temel bir mühendislik ve planlama sorununa dönüşmektedir.\n\nBu yapısal sorunun temelinde elektrik üretimi ile tüketim eğrilerinin her zaman örtüşmemesi yatmaktadır. Örneğin güneş enerjisi üretimi öğle saatlerinde en yüksek seviyeye ulaşırken, konutlardaki elektrik talebi genellikle akşam saatlerinde zirveye çıkmaktadır. Benzer şekilde rüzgar santralleri de tüketimin düşük olduğu gece saatlerinde beklenenden fazla elektrik üretebilmektedir. Yeterli kapasiteye sahip depolama tesisleri bulunmadığında, şebekeye aktarılamayan fazla elektrik kesintiye uğrayarak boşa gitmekte ve saatler sonra yeniden geleneksel kaynaklara başvurulması gerekmektedir. Bu dalgalı üretim döngüsü, özellikle sanayi tesislerinin ve hastanelerin kesintisiz güç beklentisiyle birleştiğinde şebeke frekansının hassas biçimde korunmasını zorlaştırmaktadır. Bu nedenle yüksek verimli lityum iyon batarya sistemleri, pompaj depolamalı hidroelektrik santraller, termal depolar ve yeşil hidrojen çözümleri günümüz enerji mühendisliğinin en kritik araştırma ve yatırım alanları haline gelmiştir. Her bir teknolojinin farklı süre ve kapasite ihtiyaçlarına yanıt vermesi, tek bir çözüme bağlı kalmak yerine hibrit depolama portföyleri kurulmasını gerektirmektedir.\n\nTeknolojik gelişmelere paralel olarak finansman modelleri ve düzenleyici çerçeveler de dönüşümün hızını doğrudan belirlemektedir. Güneş panellerinin ve rüzgar türbinlerinin birim kurulum maliyetlerindeki belirgin düşüş, yenilenebilir projeleri kamu teşvikleri olmadan da ekonomik açıdan rekabetçi konuma getirmiştir. Ne var ki eskiyen iletim hatlarının yenilenmesi, yıllarca sürebilen ruhsat ve arazi tahsis süreçleri ve batarya üretiminde kullanılan kritik minerallerin tedarik zincirindeki kırılganlıklar kurumsal yatırımcıların risk algısını etkilemeye devam etmektedir. Öte yandan şebeke yöneticilerinin yüksek çözünürlüklü hava tahmin verilerini yapay zeka tabanlı talep yönetimi yazılımlarıyla birleştirmesi, mevcut kapasiteden daha yüksek verim alınmasına katkı sağlamaktadır. Bunun yanında, yerel ölçekte üretilen elektriğin yine aynı bölgedeki depolama ünitelerinde tutulduğu mikro şebeke uygulamaları da uzun mesafeli iletim kayıplarını azaltarak doğal afet ya da teknik arıza anlarında kentlerin dayanıklılığını güçlendirmektedir. Kamu kurumlarının ve enerji şirketlerinin bu alandaki veri paylaşımını artırması, sistem genelindeki darboğazların erken tespit edilmesini kolaylaştırmaktadır.\n\nUzun vadede yenilenebilir enerji ve depolama yatırımları yalnızca iklim hedeflerine ulaşmayı değil, ulusal ekonomilerin dışa bağımlılığını azaltmayı da mümkün kılmaktadır. İthal fosil yakıt faturalarının hafiflemesi dış ticaret dengelerini güçlendirirken, santral mühendisliği, batarya geri dönüşümü, güç elektroniği ve akıllı şebeke bakımı gibi alanlarda nitelikli istihdam fırsatları doğmaktadır. Ayrıca sanayi üretiminin düşük karbonlu elektrikle beslenmesi, ihracatçı şirketlerin uluslararası pazarlardaki yeni çevre standartlarına uyum sağlamasını kolaylaştırmaktadır. Ancak özel sektör sermayesinin ve uzun vadeli emeklilik fonlarının sürdürülebilir biçimde bu alana akabilmesi için istikrarlı yasal düzenlemelere, şeffaf şebeke bağlantı kurallarına ve dinamik fiyatlandırma mekanizmalarına ihtiyaç vardır. Kısacası enerji dönüşümünün kalıcı başarısı, üretim yatırımları ile depolama ve şebeke modernizasyonunu eş zamanlı ilerleten tutarlı politikalara bağlıdır; aksi halde temiz enerji kapasitesindeki hızlı büyüme beklenen sistem güvenliğini tek başına sağlayamayacaktır.',
        prompt: 'Metne göre şebeke istikrarının sağlanması hangi koşula bağlıdır?',
        options: [
          'Enerji depolama teknolojilerindeki sorunların çözülmesine',
          'Fosil yakıtların tamamen yasaklanmasına',
          'Yatırımların beş yıl durdurulmasına',
          'Rüzgar santrallerinin sayısının azaltılmasına',
        ],
        correctIndex: 0,
        explanation:
          'Metin, enerji depolama teknolojilerindeki darboğazlar aşılmadığı sürece ("enerji depolama teknolojilerindeki darboğazlar aşılmadığı sürece") şebekenin istikrarının zor olduğunu belirtiyor.',
      },
      {
        id: 'tomer-4-q2',
        section: 'listening',
        audioText:
          'Ekonomi sempozyumunun kapanış oturumunda konuşan Prof. Kaya, sürdürülebilir büyümenin yalnızca kısa vadeli teşviklerle değil, Ar-Ge harcamalarının istikrarlı biçimde artırılmasıyla mümkün olacağını belirtti.',
        audioPlaysLimit: 2,
        prompt: 'Prof. Kaya’ya göre sürdürülebilir büyüme nasıl sağlanabilir?',
        options: [
          'Ar-Ge harcamalarını istikrarlı biçimde artırarak',
          'Sadece kısa vadeli teşvikler vererek',
          'Araştırma bütçelerini kısarak',
          'İhracatı tamamen durdurarak',
        ],
        correctIndex: 0,
        explanation:
          'Prof. Kaya destaca o aumento constante dos gastos em P&D ("Ar-Ge harcamalarının istikrarlı biçimde artırılmasıyla").',
      },
      {
        id: 'tomer-4-q3',
        section: 'language_use',
        prompt: 'C1 bağlaç seçimi: "Proje bütçesi kısıtlıydı; ___, ekip hedeflenen tarihten önce teslimatı tamamladı."',
        options: ['buna karşın', 'dolayısıyla', 'nitekim', 'ayrıca'],
        correctIndex: 0,
        explanation:
          '"buna karşın" (apesar disso / em contrapartida) estabelece o contraste concessivo adequado.',
      },
      {
        id: 'tomer-4-q4',
        section: 'language_use',
        prompt: 'Doğru dolaylı anlatım eki: "Başkan, yeni düzenlemenin önümüzdeki yıl yürürlüğe gir___ açıkladı."',
        options: ['eceğini', 'diğinde', 'mekle', 'dikçe'],
        correctIndex: 0,
        explanation:
          'Discurso indireto com referência futura exige "-eceğini" ("yürürlüğe gireceğini açıkladı").',
      },
    ],
    writingTask: {
      prompt:
        'Yapay zekânın iş gücü piyasası üzerindeki uzun vadeli etkilerini değerlendiren 140 kelimelik akademik bir değerlendirme metni yazın.',
      minWords: 110,
      rubricCriteria: [
        'C1 akademik kayıt düzeyi ve adlaştırmalar (-ması, -eceği)',
        'Resmî bağlaçlarla tutarlılık (buna karşın, öte yandan, sonuç itibarıyla)',
        'Riskler ve fırsatlar arasında dengeli tartışma',
      ],
      expectedKeywords: ['yapay zekâ', 'istihdam', 'dönüşüm', 'eğitim', 'buna karşın'],
      modelAnswer:
        'Yapay zekâ teknolojilerinin hızla gelişmesi, küresel iş gücü piyasasında köklü bir dönüşümü beraberinde getirmektedir. Tekrarlayan idari ve teknik görevlerin otomatikleşmesi bazı meslek gruplarında istihdam kaybına yol açma potansiyeli taşımaktadır. Buna karşın, veri analitiği, sistem güvenliği ve yaratıcı problem çözme gibi alanlarda yeni iş kolları doğmaktadır. Bu geçiş sürecinin sağlıklı yönetilebilmesi, çalışanların yaşam boyu öğrenme programlarıyla yeniden nitelik kazanmasına bağlıdır. Sonuç itibarıyla, yapay zekânın toplumsal fayda sağlaması kamu politikaları ve eğitim yatırımlarının uyumuna dayanmaktadır. Bu dönüşümün adil yönetilmesi için mesleki eğitim programlarının iş gücü piyasasının gerçek ihtiyaçlarıyla sürekli uyumlandırılması gerekir. Ayrıca, çalışanların dijital becerilerini geliştirmeye yönelik yaşam boyu öğrenme fırsatları, gelir eşitsizliğini azaltmaya da katkı sağlayacaktır. Sonuç olarak, dengeli politikalar hem verimliliği artırabilir hem de toplumsal uyumu güçlendirebilir.',
    },
  },

  // =========================================================================
  // YAEL / ULPAN (he) — 4 Simulations
  // =========================================================================
  {
    id: 'yael-sim-1',
    examTypeId: 'yael',
    languageCode: 'he',
    simulationNumber: 1,
    title: 'YAEL / Ulpan B1 — Simulado 1: חיי היומיום (Cotidiano)',
    targetCefr: 'B1',
    durationMinutes: 45,
    questions: [
      {
        id: 'yael-1-q1',
        section: 'reading',
        passageTitle: 'עבודה היברידית בתל אביב',
        passageText:
          'בשנים האחרונות חברות הייטק רבות בישראל מאפשרות לעובדים לעבוד מהבית פעמיים בשבוע. העובדים נהנים מחיסכון בזמן הנסיעה, אך מומחים ממליצים לשמור על שעות עבודה קבועות כדי להפריד בין הבית לעבודה. המודל ההיברידי הפך לשגרה מקובלת במשרדים רבים בתל אביב, והוא משנה גם את הרגלי החיים של משפחות צעירות רבות.\n\nעבור תושבים רבים המגיעים מהפרברים ומערים סמוכות, הוויתור על העמידה בפקקים ובחניונים עמוסים מביא להקלה מיידית ביומיום. בבוקר שבו עובדים מהבית אפשר להתחיל את היום ברוגע, ללוות את הילדים לבית הספר ברגל ולהתרכז במשימות הדורשות כתיבה שקטה או תכנון מעמיק. עם זאת, ללא מסגרת ברורה של פתיחת יום וסיומו, חלק מהעובדים ממשיכים לבדוק דואר אלקטרוני ולענות להודעות גם בשעות הערב המאוחרות, מה שגורם לעייפות מצטברת.\n\nבימים שבהם הצוותים נפגשים במשרד במרכז העיר, המוקד עובר לישיבות תכנון אסטרטגיות, לפתרון בעיות משותף ולהיכרות אישית עם עובדים חדשים שהצטרפו לחברה. מנהלים מציינים כי שיחות קצרות במסדרון או ליד מכונת הקפה תורמות ליצירתיות ולתחושת השייכות שקשה לשחזר בשיחות וידאו מתוכננות. כדי להצליח בטווח הארוך, ארגונים רבים משקיעים בכיסאות נוחים, במסכים איכותיים ובציוד ארגונומי לבית, ומגדירים כללי תקשורת ברורים המתאימים לכל חברי הצוות ומכבדים את הזמן הפרטי של כולם.',
        prompt: 'מה ממליצים המומחים לעובדים מהבית?',
        options: [
          'לשמור על שעות עבודה קבועות',
          'לעבוד רק בלילה',
          'לוותר על הפסקות',
          'לנסוע למשרד כל יום',
        ],
        correctIndex: 0,
        explanation:
          'O texto recomenda manter horários fixos de trabalho ("לשמור על שעות עבודה קבועות").',
      },
      {
        id: 'yael-1-q2',
        section: 'reading',
        passageTitle: 'עבודה היברידית בתל אביב',
        passageText:
          'בשנים האחרונות חברות הייטק רבות בישראל מאפשרות לעובדים לעבוד מהבית פעמיים בשבוע. העובדים נהנים מחיסכון בזמן הנסיעה, אך מומחים ממליצים לשמור על שעות עבודה קבועות כדי להפריד בין הבית לעבודה. המודל ההיברידי הפך לשגרה מקובלת במשרדים רבים בתל אביב, והוא משנה גם את הרגלי החיים של משפחות צעירות רבות.\n\nעבור תושבים רבים המגיעים מהפרברים ומערים סמוכות, הוויתור על העמידה בפקקים ובחניונים עמוסים מביא להקלה מיידית ביומיום. בבוקר שבו עובדים מהבית אפשר להתחיל את היום ברוגע, ללוות את הילדים לבית הספר ברגל ולהתרכז במשימות הדורשות כתיבה שקטה או תכנון מעמיק. עם זאת, ללא מסגרת ברורה של פתיחת יום וסיומו, חלק מהעובדים ממשיכים לבדוק דואר אלקטרוני ולענות להודעות גם בשעות הערב המאוחרות, מה שגורם לעייפות מצטברת.\n\nבימים שבהם הצוותים נפגשים במשרד במרכז העיר, המוקד עובר לישיבות תכנון אסטרטגיות, לפתרון בעיות משותף ולהיכרות אישית עם עובדים חדשים שהצטרפו לחברה. מנהלים מציינים כי שיחות קצרות במסדרון או ליד מכונת הקפה תורמות ליצירתיות ולתחושת השייכות שקשה לשחזר בשיחות וידאו מתוכננות. כדי להצליח בטווח הארוך, ארגונים רבים משקיעים בכיסאות נוחים, במסכים איכותיים ובציוד ארגונומי לבית, ומגדירים כללי תקשורת ברורים המתאימים לכל חברי הצוות ומכבדים את הזמן הפרטי של כולם.',
        prompt: 'ממה נהנים העובדים במודל ההיברידי?',
        options: [
          'מחיסכון בזמן הנסיעה',
          'מחופשה של חודש',
          'ממשרד גדול יותר',
          'מארוחות חינם בבית',
        ],
        correctIndex: 0,
        explanation:
          'Eles aproveitam a economia no tempo de deslocamento ("מחיסכון בזמן הנסיעה").',
      },
      {
        id: 'yael-1-q3',
        section: 'listening',
        audioText:
          'נוסעים יקרים, הרכבת לירושלים תצא בעוד עשר דקות מרציף מספר 4 ולא מרציף מספר 2. נא לשים לב לשינוי.',
        audioPlaysLimit: 2,
        prompt: 'מאיזה רציף תצא הרכבת לירושלים?',
        options: ['מרציף 4', 'מרציף 2', 'מרציף 1', 'הרכבת בוטלה'],
        correctIndex: 0,
        explanation: 'O aviso informa que o trem partirá da plataforma 4 ("מרציף מספר 4").',
      },
      {
        id: 'yael-1-q4',
        section: 'listening',
        audioText:
          'דנה: היי יואב, אתה בא לסרט הערב? יואב: מצטער דנה, יש לי מבחן חשוב מחר בבוקר ואני צריך ללמוד. אולי ניפגש לקפה ביום שישי?',
        audioPlaysLimit: 2,
        prompt: 'למה יואב לא יכול לבוא לסרט הערב?',
        options: [
          'כי יש לו מבחן חשוב מחר בבוקר',
          'כי הוא כבר ראה את הסרט',
          'כי הוא נוסע לחוץ לארץ',
          'כי הוא חולה',
        ],
        correctIndex: 0,
        explanation: 'Yoav tem uma prova importante amanhã de manhã ("מבחן חשוב מחר בבוקר").',
      },
      {
        id: 'yael-1-q5',
        section: 'language_use',
        prompt: 'בחרו את מילת היחס הנכונה: "קראתי ___ הספר החדש של הסופר."',
        options: ['את', 'אל', 'על ידי', 'בשביל'],
        correctIndex: 0,
        explanation:
          'Objeto direto definido ("הספר החדש") exige a partícula "את" em hebraico.',
      },
      {
        id: 'yael-1-q6',
        section: 'language_use',
        prompt: 'השלימו בזמן עתיד: "מחר אנחנו ___ למרכז העיר ברכבת."',
        options: ['ניסע', 'נסענו', 'נוסעים', 'לנסוע'],
        correctIndex: 0,
        explanation: '1ª pessoa do plural no futuro de לנסוע é "ניסע".',
      },
    ],
    writingTask: {
      prompt:
        'כתבו הודעה קצרה לעמית לעבודה (כ-60 מילים): הסבירו שמחר לא תוכלו להגיע לפגישה בבוקר בגלל תור לרופא, התנצלו והציעו לקרוא את הסיכום אחר הצהריים.',
      minWords: 45,
      rubricCriteria: [
        'Saudação e encerramento naturais em hebraico',
        'Uso correto de tempos verbais (עבר/עתיד) e partícula את',
        'Clareza na justificativa e proposta de acompanhamento',
      ],
      expectedKeywords: ['פגישה', 'רופא', 'מצטער', 'סיכום', 'מחר'],
      modelAnswer:
        'היי נועה, לצערי לא אוכל להגיע לפגישת הצוות מחר בבוקר כי יש לי תור חשוב לרופא. אני מתנצל על ההודעה המאוחרת. כשאחזור למשרד אחר הצהריים, אקרא את כל הסיכום ואשלח לך את ההערות שלי. אם יהיו שאלות נוספות לגבי הסיכום, אשמח לעזור בכל עת. תודה רבה על ההבנה, דניאל.',
    },
    speakingTask: {
      title: 'YAEL / Ulpan — שיחה והצגה עצמית',
      instructionsPt: 'Apresente-se em hebraico e explique sua motivação e rotina.',
      parts: [
        {
          id: 'yael-1-sp1',
          partLabel: 'חלק 1 — הצגה אישית',
          prepSeconds: 20,
          speakSeconds: 60,
          prompt: 'ספרו על עצמכם, על העבודה או הלימודים שלכם, ומדוע אתם לומדים עברית.',
          bulletPoints: ['שם ומקצוע', 'תחביבים ושגרה', 'מטרת לימוד העברית'],
          evaluationCriteria: ['Concordância de gênero', 'Uso de ב/ל/מ e את', 'Fluência'],
        },
      ],
    },
  },
  {
    id: 'yael-sim-2',
    examTypeId: 'yael',
    languageCode: 'he',
    simulationNumber: 2,
    title: 'YAEL B2 — Simulado 2: תחבורה וסביבה (Transporte & Ambiente)',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'yael-2-q1',
        section: 'reading',
        passageTitle: 'שבילי אופניים בערים גדולות',
        passageText:
          'עיריות רבות משקיעות בשנים האחרונות בהרחבת רשת שבילי האופניים במרכזי הערים ובשכונות המגורים. מחקרים מראים שכאשר יש מסלולים בטוחים ומופרדים ממכוניות, יותר תושבים בוחרים לרכוב לעבודה במקום לעמוד בפקקים הארוכים. שינוי זה אינו נוגע רק לחובבי ספורט צעירים, אלא הופך את האופניים ואת הכלים הדו-גלגליים לכלי תחבורה יומיומי ונגיש למגוון רחב של גילאים וצרכים.\n\nהמרכיב המכריע בהצלחת המדיניות הוא רציפות התשתית וההפרדה הפיזית מן התנועה הממונעת. שביל המופיע פתאום לאורך שדרה רחבה ונעלם בדיוק לפני צומת סואן מרתיע רוכבים לא מנוסים ומחייב אותם להשתלב בבהלה בין אוטובוסים למשאיות. לעומת זאת, מסלולים המופרדים באבני שפה, מסומנים בצבע ברור, מצוידים ברמזורים ייעודיים ובתאורת רחוב טובה, מעניקים תחושת ביטחון מלאה גם בשעות החשכה ובימי חורף. במקומות שבהם הותקנו גם מתקני חניה מקורים ומאובטחים סמוך לתחנות רכבת ולמוסדות חינוך, נרשמה עלייה עקבית במספר היוממים המשלבים רכיבה קצרה מן הבית עם נסיעה ארוכה בתחבורה ציבורית.\n\nלמעבר ההדרגתי מן הרכב הפרטי לדו-גלגלי יש השפעה ניכרת על איכות החיים העירונית ועל התקציב המשפחתי. כל מכונית שנשארת בחניה מפנה מקום יקר ברחוב, מפחיתה פליטות מזהמות ומקטינה את מפלס הרעש סביב בתי ספר וגנים. בנוסף לכך, סוחרים ברחובות מסחריים מגלים כי רוכבים והולכי רגל עוצרים בחנויות השכונתיות ובבתי הקפה בתדירות גבוהה יותר מאשר נהגים הממהרים לחפש חניה פנויה. מעבר להיבט הכלכלי, שילוב של פעילות גופנית מתונה בשגרת הבוקר תורם לבריאות הלב, משפר את הכושר ומקל על הלחץ הנפשי הכרוך בנסיעה יומיומית בכבישים עמוסים.\n\nכמובן, הרחבת שבילי האופניים מחייבת התמודדות מאוזנת ורגישה עם צורכי הולכי הרגל, עם תנועת האוטובוסים ועם עסקים הזקוקים לאזורי פריקה וטעינה של סחורה. מתכנני ערים מדגישים כי אין להקצות נתיב רכיבה על חשבון המדרכה הצפופה, אלא לצמצם נתיב נסיעה למכוניות פרטיות או מקומות חניה בצד הכביש. כאשר ההסדרה התכנונית מלווה באכיפה הוגנת של מהירות הנסיעה, בתחזוקה שוטפת של האספלט, בהצללה נעימה ובהסברה מתמשכת לנהגים ולרוכבים כאחד, הרחוב העירוני הופך למרחב משותף בטוח, שקט ונעים יותר עבור כולם. בנוסף לכך, סדנאות בטיחות בבתי הספר מסייעות לדור הצעיר לרכוש הרגלי רכיבה אחראיים כבר מגיל מוקדם.',
        prompt: 'מה גורם ליותר תושבים לרכוב לעבודה?',
        options: [
          'מסלולים בטוחים ומופרדים ממכוניות',
          'מחירי אופניים גבוהים יותר',
          'סגירת כל תחנות האוטובוס',
          'הגדלת הפקקים במרכז',
        ],
        correctIndex: 0,
        explanation:
          'Quando há ciclovias seguras e separadas dos carros ("מסלולים בטוחים ומופרדים ממכוניות"), mais moradores pedalam.',
      },
      {
        id: 'yael-2-q2',
        section: 'listening',
        audioText:
          'תחזית מזג האוויר: מחר יהיה נעים ובהיר ברוב חלקי הארץ, אך בשעות הערב ייתכן גשם קל בצפון.',
        audioPlaysLimit: 2,
        prompt: 'מתי ייתכן גשם קל בצפון?',
        options: ['בשעות הערב', 'בבוקר המוקדם', 'בצהריים', 'לא יירד גשם כלל'],
        correctIndex: 0,
        explanation: 'התחזית מצביעה על גשם קל בלילה בצפון ("בשעות הערב").',
      },
      {
        id: 'yael-2-q3',
        section: 'language_use',
        prompt: 'בחרו את צורת הסמיכות הנכונה: "___ העיר החדשה מודרנית מאוד."',
        options: ['תחנת הרכבת של', 'התחנה רכבת', 'תחנה הרכבת', 'התחנת רכבת'],
        correctIndex: 0,
        explanation:
          'בסמיכות, המונח הראשון אינו מקבל ה\' הידיעה: "תחנת הרכבת".',
      },
      {
        id: 'yael-2-q4',
        section: 'language_use',
        prompt: 'השלימו את המשפט: "למרות ___ מזג האוויר היה קר, יצאנו לטיול."',
        options: ['ש-', 'כי', 'אם', 'כאשר'],
        correctIndex: 0,
        explanation: '"למרות ש..." significa "apesar de que...".',
      },
    ],
    writingTask: {
      prompt:
        'כתבו חיבור קצר (כ-80 מילים) על היתרונות והחסרונות של תחבורה ציבורית חינמית בערים גדולות.',
      minWords: 65,
      rubricCriteria: [
        'שימוש במילות קישור (מצד אחד, מצד שני, לסיכום)',
        'סמיכות נכונה והתאמה של שמות עצם',
        'טיעון ברור ואובייקטיבי',
      ],
      expectedKeywords: ['תחבורה ציבורית', 'פקקים', 'זיהום', 'תקציב', 'לסיכום'],
      modelAnswer:
        'תחבורה ציבורית חינמית יכולה להפחית משמעותית את הפקקים ואת זיהום האוויר בערים גדולות. מצד אחד, יותר תושבים יעדיפו רכבות ואוטובוסים במקום רכב פרטי. מצד שני, העיריות יצטרכו תקציב גדול כדי לשמור על איכות השירות ותדירות הנסיעות. לסיכום, שילוב של הנחות משמעותיות ותשתית יעילה הוא פתרון מאוזן ובר-קיימא. בנוסף, תחבורה חינמית עשויה לעודד שימוש בתחבורה ציבורית בקרב מבוגרים וסטודנטים כאחד. לכן כדאי לבחון פיילוט ראשוני אחד בערים הגדולות.',
    },
  },
  {
    id: 'yael-sim-3',
    examTypeId: 'yael',
    languageCode: 'he',
    simulationNumber: 3,
    title: 'YAEL B2 — Simulado 3: חינוך וטכנולוגיה',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'yael-3-q1',
        section: 'reading',
        passageTitle: 'למידה מקוונת באוניברסיטאות',
        passageText:
          'הקורסים המקוונים מאפשרים לסטודנטים מאזורים מרוחקים ללמוד במוסדות אקדמיים מובילים בלי להעתיק את מקום מגוריהם או לעזוב את משפחתם. יחד עם זאת, חוקרים בתחום ההשכלה הגבוהה מדגישים כי דיונים פנים אל פנים בכיתה תורמים לפיתוח חשיבה ביקורתית ושיתוף פעולה בין לומדים. לכן עולה היום השאלה כיצד לשלב בחוכמה בין הגמישות הדיגיטלית לבין הערך האנושי והחברתי של החיים בקמפוס.\n\nהיתרון הבולט של הלמידה המקוונת טמון ביכולת לצרוך הרצאות מוקלטות בקצב אישי ולחזור על הסברים מורכבים כמה פעמים לפני הבחינה. עבור סטודנטים העובדים במשרה מלאה, הורים לילדים קטנים או תושבי פריפריה גיאוגרפית, האפשרות להשתתף בקורס איכותי מן הבית פותחת דלתות שבעבר היו סגורות בפניהם. מערכות ניהול הלמידה מאפשרות גם לשלב מבדקים קצרים, משוב מיידי על מטלות שבועיות, תרגולים אינטראקטיביים וספריות מאמרים זמינות בכל שעה ביממה. כך מצטמצמות הוצאות הנסיעה והשכירות הגבוהות, ומוסדות הלימוד מסוגלים להציע קורסי בחירה ייחודיים בהשתתפות מרצים מומחים לקהל רחב ומגוון בהרבה.\n\nאולם כאשר הלמידה מתרחשת רק מול מסך המחשב, מתגלים חסרונות חינוכיים שקשה להתעלם מהם. בסביבה מרוחקת קל יותר להתנתק מן השיעור, להיתקל בהסחות דעת ביתיות, להימנע מהשתתפות פעילה או לאבד משמעת עצמית במהלך הסמסטר הארוך. חשוב מכך, בכיתה הפיזית נוצרת דינמיקה חברתית ואינטלקטואלית של שאלות ספונטניות, ויכוח מנומק בין עמיתים וקריאת שפת גוף של המרצה והקבוצה. תרגולים מעשיים במעבדות, עבודות צוות בספרייה ושיחות מקריות במסדרון אחרי השיעור מפתחים מיומנויות תקשורת ורשת קשרים מקצועית המלווה את הבוגרים שנים רבות לאחר סיום התואר.\n\nבעקבות הלקחים שנצברו בשנים האחרונות, אוניברסיטאות רבות עוברות למודלים משולבים המנסים ליהנות מיתרונות שני העולמות בלי לוותר על העומק האקדמי והחברתי. לפי מודל הכיתה ההפוכה, ההרצאות הפרונטליות הבסיסיות מועברות בסרטונים קצרים וברורים לצפייה עצמאית לפני השיעור, ואילו המפגש בכיתה מוקדש כולו לניתוח מקרים מורכבים, לסדנאות מעשיות ולדיון מעמיק בהנחיית הסגל. חלוקה כזו משמרת את הנגישות הגבוהה לקהלים חדשים ורחבים, אך מעמידה במרכז את האינטראקציה האנושית שהופכת את הלימוד האקדמי לחוויה מעצבת ומשמעותית. מחקרי מעקב מראים כי סטודנטים הלומדים במתכונת זו מגלים מעורבות גבוהה יותר ומפתחים תחושת אחריות משותפת כלפי הצלחת הקבוצה כולה.',
        prompt: 'לפי החוקרים, במה תורמים דיונים פנים אל פנים?',
        options: [
          'בפיתוח חשיבה ביקורתית ושיתוף פעולה',
          'בהארכת שעות הנסיעה',
          'בהקטנת מספר הקורסים',
          'בהחלפת כל המרצים',
        ],
        correctIndex: 0,
        explanation:
          'החוקרים מדגישים את פיתוח החשיבה הביקורתית ושיתוף הפעולה ("חשיבה ביקורתית ושיתוף פעולה").',
      },
      {
        id: 'yael-3-q2',
        section: 'listening',
        audioText:
          'הודעה בספרייה: בתקופת המבחנים אולם הקריאה המרכזי פתוח עד השעה אחת עשרה בלילה. לעבודה בקבוצות, אנא עברו לחדרי הלימוד בקומה השנייה.',
        audioPlaysLimit: 2,
        prompt: 'איפה מתקיימת עבודה בקבוצות?',
        options: ['בקומה השנייה', 'באולם הכניסה', 'מחוץ לבניין', 'בקומה הרביעית'],
        correctIndex: 0,
        explanation: 'Para trabalho em grupo, deve-se ir às salas no segundo andar ("בקומה השנייה").',
      },
      {
        id: 'yael-3-q3',
        section: 'language_use',
        prompt: 'בחרו את הבניין הסביל הנכון: "התוכנית החדשה ___ בחודש הבא."',
        options: ['תיושם', 'תיישם', 'יישמה', 'מיישמת'],
        correctIndex: 0,
        explanation: 'Voz passiva (Pu‘al) no futuro feminino para "התוכנית" é "תיושם".',
      },
      {
        id: 'yael-3-q4',
        section: 'language_use',
        prompt: 'משפט תנאי בעבר: "אילו ___ לי יותר זמן, הייתי קורא את כל המאמר."',
        options: ['היה', 'יהיה', 'יש', 'הייתה'],
        correctIndex: 0,
        explanation: 'Condicional contrafactual com "אילו" usa "היה לי".',
      },
    ],
    writingTask: {
      prompt:
        'השוו בין למידה מקוונת לבין למידה פרונטלית באקדמיה (כ-90 מילים) והציעו מודל משולב.',
      minWords: 70,
      rubricCriteria: [
        'השוואה מאורגנת',
        'שימוש נכון בבניינים ובמילות קישור פורמליות (יחד עם זאת, לעומת זאת)',
        'אוצר מילים אקדמי',
      ],
      expectedKeywords: ['למידה', 'מקוונת', 'פרונטלית', 'סטודנטים', 'שילוב'],
      modelAnswer:
        'למידה מקוונת מעניקה גמישות רבה ומאפשרת לסטודנטים לשלב עבודה ולימודים. לעומת זאת, למידה פרונטלית מעודדת שיח חי בכיתה ומחזקת את הקשר בין המרצים לסטודנטים. יחד עם זאת, נראה כי מודל היברידי המשלב הרצאות מוקלטות עם סדנאות מעשיות בקמפוס מספק את האיזון המיטבי. מודל היברידי מאפשר גם גמישות רבה בלוח הזמנים וגם שמירה על קשר אישי עם המרצים. באותה מידה, סדנאות מעשיות בקמפוס מסייעות לפתח מיומנויות תקשורת ומנהיגות רבות ושימושיות אצל הסטודנטים.',
    },
  },
  {
    id: 'yael-sim-4',
    examTypeId: 'yael',
    languageCode: 'he',
    simulationNumber: 4,
    title: 'YAEL C1 — Simulado 4: כלכלה ומדע (Economia & Ciência)',
    targetCefr: 'C1',
    durationMinutes: 45,
    questions: [
      {
        id: 'yael-4-q1',
        section: 'reading',
        passageTitle: 'מעבר לאנרגיה מתחדשת',
        passageText:
          'ההשקעה באנרגיה סולארית גדלה בקצב חסר תקדים בעשור האחרון, והוזילה באופן דרמטי את עלות ייצור החשמל הנקי ברחבי העולם. עם זאת, ללא התקדמות משמעותית בטכנולוגיות אגירת אנרגיה, יתקשו רשתות החשמל לשמור על יציבות בשעות שיא הביקוש או בימים מעוננים וחסרי רוח. המעבר המלא ממקורות דלק פוסיליים למערכת מתחדשת מחייב חשיבה מחודשת על תכנון התשתית הלאומית, על גמישות הצריכה ועל ניהול ההיצע לאורך היממה והעונות.\n\nהמגבלה הפיזיקלית הבולטת של השמש והרוח היא תלותן הישירה בתנאי מזג אוויר משתנים ובמחזורי היום והעונה הטבעיים. בשעות הצהריים הבהירות מייצרים שדות סולאריים נרחבים עודפי חשמל גדולים, שלעיתים קרובות אינם מנוצלים משום שקווי ההולכה הקיימים אינם מסוגלים לקלוט את כולם בבת אחת. לעומת זאת, בשעות הערב המוקדמות, כאשר השמש שוקעת והתושבים שבים לבתיהם ומפעילים מכשירי חימום, מיזוג ותאורה, הצריכה מזנקת בחדות בתוך דקות ספורות. מצב זה יוצר פער מסוכן בין שיא הייצור לבין שיא הביקוש, ומקשה על מפעילי הרשת לשמור על איזון רציף של ההספק החשמלי. כדי למנוע הפסקות חשמל אזוריות או הפעלה חוזרת של תחנות פחם וגז יקרות ומזהמות, נדרשת יכולת אגירה אמינה וזמינה בקנה מידה רחב. טכנולוגיות שונות מתחרות כיום על המענה היעיל, הבטוח והזול ביותר למשימה מורכבת זו. בין הפתרונות המובילים ניתן למנות סוללות ליתיום מתקדמות לאגירה מהירה של דקות ושעות, סוללות זרימה לאספקה ממושכת לאורך לילה שלם, אגירה שאובה במאגרי מים הרריים ומערכות תרמיות מבוססות מלח מותך האוצרות חום לטורבינות קיטור.\n\nבד בבד עם פיתוח מערכי האגירה, רשת החשמל עצמה עוברת תהליך עמוק של ביזור, אוטומציה ודיגיטציה מתקדמת. בעוד המערכת המסורתית התבססה על מספר קטן של תחנות כוח מרכזיות שהזרימו חשמל בכיוון אחד אל הצרכנים, הרשת המודרנית נדרשת לנהל זרימה דו-כיוונית מאלפי גגות פרטיים, מבני ציבור, חוות רוח ומתקנים תעשייתיים. שינוי מבני זה מציב אתגרים מורכבים של ויסות תדר ומתח, ומחייב שדרוג מסיבי של קווי המתח העליון, שנאים חכמים ותחנות משנה אזוריות. במקביל נכנסים לשימוש נרחב מונים חכמים ותוכנות ניהול עומסים המתמרצות מפעלים, מוסדות ציבור ובעלי רכב חשמלי להסיט חלק מצריכתם לשעות הצהריים שבהן הייצור הסולארי בשיאו. בדרך זו הופכת הצריכה הגמישה עצמה למעין משאב אגירה עקיף, המפחית את העומס בשעות הערב ומקטין את הצורך בהשקעות עתק בתחנות גיבוי מזהמות. בנוסף לכך, שיתופי פעולה אזוריים בין מדינות שכנות מאפשרים להעביר עודפי ייצור מאזורים שטופי שמש או סוערים אל רשתות הסובלות ממחסור זמני.\n\nההיבט הכלכלי והרגולטורי אינו חשוב פחות מן החדשנות ההנדסית והמדעית. פיתוח פתרונות אגירה ארוכי טווח, ובכלל זה הפקת מימן ירוק לתעשייה כבדה, לתחבורה ציבורית כבדה ולספנות, כרוך בהשקעות הון ראשוניות גדולות ובתקופת החזר ממושכת של שנים רבות. ללא ודאות מדינית ארוכת טווח, קיצור הליכי תכנון ורישוי וכללי תמחור המשקפים את העלות האמיתית של פליטות הפחמן, משקיעים פרטיים נרתעים ממימון מתקנים חלוציים עתירי סיכון. כמו כן יש להבטיח את עדכון חוקי החשמל כדי לאפשר למתקני אגירה לקבל תגמול הוגן על מתן שירותי ייצוב לרשת, ולא רק על מכירת אנרגיה גולמית. נוסף על כך יש להבטיח שרשראות אספקה אתיות ואחראיות למתכות נדירות, פיתוח חומרים חלופיים ופתרונות מיחזור יעילים לסוללות שסיימו את חייהן, כדי שלא להחליף משבר אקלים במשבר פסולת תעשייתית. רק שילוב הדוק בין מחקר מדעי, מדיניות עקבית ושדרוג תשתיות יאפשר לבסס משק אנרגיה נקי, אמין ובר-קיימא לדורות הבאים.',
        prompt: 'מהו האתגר המרכזי המוזכר בקטע?',
        options: [
          'הצורך בהתקדמות בטכנולוגיות אגירת אנרגיה',
          'מחסור באור שמש בקיץ',
          'היעדר עניין בהשקעות',
          'עודף תחנות כוח פחמיות',
        ],
        correctIndex: 0,
        explanation:
          'O texto aponta a necessidade de avanço em tecnologias de armazenamento ("טכנולוגיות אגירת אנרגיה").',
      },
      {
        id: 'yael-4-q2',
        section: 'listening',
        audioText:
          'בכנס הכלכלי בירושלים ציינו החוקרים כי צמיחה בת-קיימא תלויה בהשקעה עקבית במחקר ופיתוח ולא רק בצעדים קצרי טווח.',
        audioPlaysLimit: 2,
        prompt: 'במה תלויה צמיחה בת-קיימא לפי החוקרים?',
        options: [
          'בהשקעה עקבית במחקר ופיתוח',
          'בצעדים קצרי טווח בלבד',
          'בהפחתת שיתוף הפעולה הבינלאומי',
          'בביטול תקציבי המדע',
        ],
        correctIndex: 0,
        explanation: 'Depende de investimento consistente em P&D ("השקעה עקבית במחקר ופיתוח").',
      },
      {
        id: 'yael-4-q3',
        section: 'language_use',
        prompt: 'בחרו את מילת הקישור המתאימה: "התקציב היה מצומצם; ___, הצוות עמד ביעדים."',
        options: ['אף על פי כן', 'לפיכך', 'משום כך', 'יתר על כן'],
        correctIndex: 0,
        explanation: '"אף על פי כן" significa "ainda assim / apesar disso".',
      },
      {
        id: 'yael-4-q4',
        section: 'language_use',
        prompt: 'משלב גבוה: "המנכ"ל הודיע כי הרפורמה ___ בחודש ינואר."',
        options: ['תיכנס לתוקף', 'נכנסת לתוקף אתמול', 'תכניס לתוקף', 'נכנסו לתוקף'],
        correctIndex: 0,
        explanation: 'ביטוי מטפורי רשמי: "תיכנס לתוקף" (ייכנס לתוקף).',
      },
    ],
    writingTask: {
      prompt:
        'נתחו את השפעת הבינה המלאכותית על שוק העבודה העתידי (כ-110 מילים) והציעו מדיניות הכשרה מתאימה.',
      minWords: 90,
      rubricCriteria: [
        'רישום פורמלי ברמת C1 (משלב עיוני/אקדמי)',
        'לכידות עם מילות קישור מתקדמות (עם זאת, אף על פי כן, לפיכך)',
        'טיעון ברור על הסבה מקצועית',
      ],
      expectedKeywords: ['בינה מלאכותית', 'שוק העבודה', 'הכשרה', 'מדיניות', 'לפיכך'],
      modelAnswer:
        'התפתחות הבינה המלאכותית מחוללת שינוי עמוק בשוק העבודה המודרני. מחד גיסא, אוטומציה של משימות שגרתיות עלולה לצמצם משרות מסורתיות. מאידך גיסא, נוצרים תפקידים חדשים בתחומי הנתונים, האבטחה והפיתוח. לפיכך, על הממשלות והאקדמיה להשקיע בתוכניות הכשרה מתמשכות כדי לאפשר לעובדים להסתגל לכלכלה המשתנה. תוכניות הכשרה ייעודיות יכולות לצייד עובדים במיומנויות דיגיטליות וביכולת לעבוד לצד מערכות חכמות חדשות. אוניברסיטאות ומכללות צריכות גם לשלב קורסים בין-תחומיים המשלבים חשיבה ביקורתית, אתיקה ושימוש אחראי בכלים טכנולוגיים. כמו כן, מדיניות ממשלתית המעודדת למידה לאורך החיים תצמצם פערים ותבטיח שההזדמנויות החדשות העתידיות יתחלקו בצורה הוגנת יותר בחברה כולה.',
    },
  },

  // =========================================================================
  // NORSKPRØVE / BERGENSTESTEN (nb) — 4 Simulations
  // =========================================================================
  {
    id: 'norskprove-sim-1',
    examTypeId: 'norskprove',
    languageCode: 'nb',
    simulationNumber: 1,
    title: 'Norskprøve B1 — Simulado 1: Hverdag & Arbeidsliv',
    targetCefr: 'B1',
    durationMinutes: 45,
    questions: [
      {
        id: 'norskprove-1-q1',
        section: 'reading',
        passageTitle: 'Fleksibel arbeidstid i Norge',
        passageText:
          'Mange norske bedrifter tilbyr fleksibel arbeidstid og mulighet for hjemmekontor to dager i uken. Ansatte setter pris på kortere reisevei, men eksperter anbefaler faste rutiner slik at fritiden ikke glir inn i arbeidstiden.\n\nI mange kontoryrker finnes det en avtalt kjernetid midt på dagen, for eksempel fra klokken ni til tre, der alle må være tilgjengelige for møter, telefonsamtaler og samarbeid. Utenom dette kan arbeidstakeren ofte velge å starte tidlig om morgenen eller jobbe litt lenger på ettermiddagen. Denne fleksibiliteten gjør det enklere for foreldre å levere og hente barn i barnehagen, eller for pendlere å unngå den verste rushtrafikken på tog og buss. Mange opplever også at de får mer overskudd til trening og familie når de slipper lang reisevei hver eneste dag.\n\nSamtidig peker arbeidsmiljøforskere på at grensen mellom jobb og privatliv kan bli uklar når den bærbare datamaskinen står på kjøkkenbordet hele kvelden. Det hjelper å kle seg som til en vanlig arbeidsdag, ta tydelige pauser og skru av jobbvarsler når arbeidsdagen er over. Da kan man nyte roen på hjemmekontoret og fortsatt glede seg til å møte kollegaene fysisk de andre dagene i uken.',
        prompt: 'Hva anbefaler ekspertene for å skille arbeid og fritid?',
        options: [
          'Faste rutiner',
          'Å jobbe om natten',
          'Å slutte med pauser',
          'Å reise mer med bil',
        ],
        correctIndex: 0,
        explanation:
          'O texto recomenda "faste rutiner" (rotinas fixas) para evitar que o tempo livre se misture ao trabalho.',
      },
      {
        id: 'norskprove-1-q2',
        section: 'reading',
        passageTitle: 'Fleksibel arbeidstid i Norge',
        passageText:
          'Mange norske bedrifter tilbyr fleksibel arbeidstid og mulighet for hjemmekontor to dager i uken. Ansatte setter pris på kortere reisevei, men eksperter anbefaler faste rutiner slik at fritiden ikke glir inn i arbeidstiden.\n\nI mange kontoryrker finnes det en avtalt kjernetid midt på dagen, for eksempel fra klokken ni til tre, der alle må være tilgjengelige for møter, telefonsamtaler og samarbeid. Utenom dette kan arbeidstakeren ofte velge å starte tidlig om morgenen eller jobbe litt lenger på ettermiddagen. Denne fleksibiliteten gjør det enklere for foreldre å levere og hente barn i barnehagen, eller for pendlere å unngå den verste rushtrafikken på tog og buss. Mange opplever også at de får mer overskudd til trening og familie når de slipper lang reisevei hver eneste dag.\n\nSamtidig peker arbeidsmiljøforskere på at grensen mellom jobb og privatliv kan bli uklar når den bærbare datamaskinen står på kjøkkenbordet hele kvelden. Det hjelper å kle seg som til en vanlig arbeidsdag, ta tydelige pauser og skru av jobbvarsler når arbeidsdagen er over. Da kan man nyte roen på hjemmekontoret og fortsatt glede seg til å møte kollegaene fysisk de andre dagene i uken.',
        prompt: 'Hvorfor liker mange ansatte hjemmekontor?',
        options: [
          'De får kortere reisevei',
          'De slipper å bruke datamaskin',
          'De får lengre sommerferie',
          'De trenger ikke å snakke med kolleger',
        ],
        correctIndex: 0,
        explanation: '"Ansatte setter pris på kortere reisevei" (valorizam o trajeto mais curto).',
      },
      {
        id: 'norskprove-1-q3',
        section: 'listening',
        audioText:
          'Melding på Oslo S: Regiontoget til Bergen klokken 14:25 er dessverre ti minutter forsinket på grunn av signalfeil, og går i dag fra spor 6 i stedet for spor 3.',
        audioPlaysLimit: 2,
        prompt: 'Hva får passasjerene vite i meldingen?',
        options: [
          'Toget er 10 minutter forsinket og går fra spor 6.',
          'Toget går presis fra spor 3.',
          'Toget til Bergen er innstilt.',
          'Passasjerene må ta buss fra spor 1.',
        ],
        correctIndex: 0,
        explanation:
          'O anúncio informa 10 minutos de atraso ("ti minutter forsinket") e saída da plataforma 6 ("spor 6").',
      },
      {
        id: 'norskprove-1-q4',
        section: 'listening',
        audioText:
          'Ingrid: Hei Henrik, blir du med på kino i kveld? Henrik: Beklager, Ingrid, jeg må forberede en presentasjon til møtet i morgen tidlig. Kan vi ta en kaffe på lørdag?',
        audioPlaysLimit: 2,
        prompt: 'Hvorfor kan ikke Henrik bli med på kino i kveld?',
        options: [
          'Han må forberede en presentasjon til i morgen.',
          'Han liker ikke filmen.',
          'Han er på ferie i Bergen.',
          'Han skal på konsert.',
        ],
        correctIndex: 0,
        explanation: 'Henrik precisa preparar uma apresentação para amanhã cedo.',
      },
      {
        id: 'norskprove-1-q5',
        section: 'language_use',
        prompt: 'Velg riktig ordstilling (V2): "I morgen ___ vi et nytt prosjekt på kontoret."',
        options: ['starter', 'vi starter', 'starte', 'har starte'],
        correctIndex: 0,
        explanation:
          'Regra V2: quando a frase começa com advérbio de tempo ("I morgen"), o verbo conjugado vem na 2ª posição ("starter vi").',
      },
      {
        id: 'norskprove-1-q6',
        section: 'language_use',
        prompt: 'Leddsetning med "fordi": "Han ble hjemme fordi han ___ syk."',
        options: ['ikke var', 'var ikke', 'ikke er vært', 'var aldri ikke'],
        correctIndex: 0,
        explanation:
          'Em orações subordinadas em Bokmål, "ikke" vem antes do verbo conjugado ("ikke var").',
      },
    ],
    writingTask: {
      prompt:
        'Skriv en kort e-post til kollegaen din Marte (ca. 80 ord). Forklar at du ikke kan delta på møtet i morgen fordi du har legetime, be om unnskyldning, og si når du vil lese referatet.',
      minWords: 60,
      rubricCriteria: [
        'Saudação e despedida adequadas (Hei Marte / Vennlig hilsen)',
        'Ordem V2 correta e negação em subordinadas',
        'Justificativa clara e proposta objetiva',
      ],
      expectedKeywords: ['møtet', 'legetime', 'beklager', 'referatet', 'i morgen'],
      modelAnswer:
        'Hei Marte, jeg beklager, men jeg kan dessverre ikke delta på teammøtet i morgen fordi jeg har en viktig legetime klokken ni. Når jeg kommer tilbake på kontoret på ettermiddagen, skal jeg lese hele referatet og sende deg mine kommentarer med en gang. Takk for forståelsen! Hvis noe endrer seg i dagsordenen, gi meg gjerne beskjed så jeg kan forberede meg godt. Vennlig hilsen, Emil.',
    },
    speakingTask: {
      title: 'Norskprøve Muntlig — Hverdag & Arbeid',
      instructionsPt: 'Apresente-se em norueguês Bokmål e responda sobre sua rotina.',
      parts: [
        {
          id: 'norskprove-1-sp1',
          partLabel: 'Del 1 — Presentasjon',
          prepSeconds: 20,
          speakSeconds: 60,
          prompt: 'Fortell kort om deg selv, hverdagen din og hvorfor du lærer norsk.',
          bulletPoints: ['Yrke eller studier', 'Fritidsinteresser', 'Mål med norsken'],
          evaluationCriteria: ['Regra V2', 'Sufixos definidos (-en/-et/-a)', 'Fluência'],
        },
      ],
    },
  },
  {
    id: 'norskprove-sim-2',
    examTypeId: 'norskprove',
    languageCode: 'nb',
    simulationNumber: 2,
    title: 'Norskprøve B2 — Simulado 2: Miljø & Byutvikling',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'norskprove-2-q1',
        section: 'reading',
        passageTitle: 'Bilfri bykjerne i Oslo',
        passageText:
          'Oslo har gradvis fjernet parkeringsplasser i sentrum for å gi mer plass til fotgjengere, syklister og kollektivtrafikk. Til tross for tidlig skepsis viser undersøkelser at flere besøker sentrum til fots enn før. Utviklingen er en del av en langsiktig strategi for å redusere lokal luftforurensning, dempe trafikkstøy og skape et tryggere og mer levende byrom for både innbyggere og tilreisende. Målet har ikke vært å stenge byen ute, men å bruke verdifullt gateareal på en smartere og mer rettferdig måte.\n\nDa kommunen først la frem planene om å begrense privatbilismen i sentrale gater, fryktet mange næringsdrivende at omsetningen i butikker og serveringssteder ville falle kraftig. Kritikere hevdet at familier fra forstedene ville velge kjøpesentre utenfor byen dersom det ble vanskeligere å parkere i nærheten av handlegatene. Erfaringene fra de første årene tyder imidlertid på at bykjernen ikke har mistet sin tiltrekningskraft. Tvert imot har brede fortau, nye benker og bilfrie torg gjort det hyggeligere å oppholde seg mellom ærendene, noe som også kommer lokale kafeer, bokhandlere og små nisjebutikker til gode.\n\nSamtidig har omleggingen stilt nye krav til hvordan varetransport, håndverkere og tilgjengelighet organiseres i hverdagen. Varebiler har fått egne tidsvinduer tidlig på morgenen for å levere varer til forretninger og restauranter uten å hindre gående midt på dagen. For mennesker med nedsatt funksjonsevne er det dessuten bevart reserverte parkeringsplasser nær viktige målpunkter, og både beboere og servicebiler kan fortsatt benytte nærliggende parkeringshus. Slik forsøker kommunen å balansere hensynet til miljø med praktiske behov i arbeidslivet.\n\nErfaringene fra Oslo følges nå tett av andre nordiske byer som vurderer lignende grep i egne sentrumsområder. Trafikketaten understreker at suksessen ikke bare skyldes færre kantsteinsparkeringer, men også hyppigere avganger på trikk og T-bane samt mer sammenhengende sykkelveier gjennom hele sentrum. Når gatearealet frigjøres fra stillestående kjøretøy, oppstår det nye muligheter for uteservering, små kulturarrangementer og grønne møteplasser som styrker byens sosiale liv gjennom hele året. Faste brukere setter særlig pris på roligere gater med tryggere kryss for både barn og eldre.',
        prompt: 'Hva viser undersøkelsene etter at parkeringsplasser ble fjernet?',
        options: [
          'Flere besøker sentrum til fots enn tidligere.',
          'Ingen handler i sentrum lenger.',
          'Antall biler i sentrum har økt.',
          'Kollektivtrafikken ble lagt ned.',
        ],
        correctIndex: 0,
        explanation:
          'Pesquisas mostram que mais pessoas visitam o centro a pé do que antes ("flere besøker sentrum til fots enn før").',
      },
      {
        id: 'norskprove-2-q2',
        section: 'listening',
        audioText:
          'Værmeldingen for Vestlandet: I morgen blir det oppholdsvær og litt sol på formiddagen, men utover kvelden trekker det inn regnbyger fra vest.',
        audioPlaysLimit: 2,
        prompt: 'Hvordan blir været i Vestlandet utover kvelden?',
        options: ['Regnbyger fra vest', 'Sterk snøstorm', 'Helt skyfritt', 'Kuldegrader'],
        correctIndex: 0,
        explanation: 'À noite chegam pancadas de chuva do oeste ("regnbyger fra vest").',
      },
      {
        id: 'norskprove-2-q3',
        section: 'language_use',
        prompt: 'Velg riktig refleksivt possessiv: "Astrid tok ___ egen sykkel til jobben."',
        options: ['sin', 'hennes', 'sitt', 'sine'],
        correctIndex: 0,
        explanation:
          'Når eieren er subjektet i setningen (Astrid) og substantivet er maskulinum entall ("sykkel"), brukes "sin".',
      },
      {
        id: 'norskprove-2-q4',
        section: 'language_use',
        prompt: 'Fullfør setningen: "Til tross ___ det dårlige været, gikk vi en lang tur."',
        options: ['for', 'av', 'med', 'om'],
        correctIndex: 0,
        explanation: 'Den faste preposisjonen er "til tross for" (det samme som "på tross av").',
      },
    ],
    writingTask: {
      prompt:
        'Bør kollektivtrafikken være gratis i norske byer? Skriv en argumenterende tekst på ca. 100 ord der du drøfter fordeler og ulemper.',
      minWords: 80,
      rubricCriteria: [
        'Balansert argumentasjon (på den ene siden / på den andre siden)',
        'Korrekt bruk av V2-inversjon og refleksive possessiver',
        'By- og miljøvokabular på B2-nivå',
      ],
      expectedKeywords: ['kollektivtrafikk', 'miljø', 'kostnader', 'biler', 'konklusjon'],
      modelAnswer:
        'Gratis kollektivtrafikk i norske byer kan bidra til å redusere biltrafikken og forbedre luftkvaliteten. På den ene siden blir det mer attraktivt for pendlere å la bilen stå hjemme. På den andre siden krever et slikt tiltak store offentlige midler for å opprettholde høy kvalitet og hyppige avganger. Konklusjonen er at rimelige månedskort kombinert med bedre rutetilbud ofte er en mer bærekraftig løsning. I tillegg kan gratis transport også gjøre det sentrale byområdet mer tilgjengelig for besøkende og turister i alle bydelene.',
    },
  },
  {
    id: 'norskprove-sim-3',
    examTypeId: 'norskprove',
    languageCode: 'nb',
    simulationNumber: 3,
    title: 'Norskprøve B2 — Simulado 3: Utdanning & Teknologi',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'norskprove-3-q1',
        section: 'reading',
        passageTitle: 'Digitalisering i skolen',
        passageText:
          'Nettbrett og digitale læremidler gir elever rask tilgang til oppdatert informasjon. Likevel peker flere lærere på at håndskrift og fysiske bøker styrker konsentrasjonen og dybdelesingen hos barn og unge. Debatten om hvordan teknologien bør brukes i klasserommet, har derfor skiftet fokus fra å skaffe nok skjermer til å finne en sunn balanse i skolehverdagen. Spørsmålet er ikke lenger om digitale verktøy skal brukes i skolen, men i hvilke fag og situasjoner de faktisk fremmer læring.\n\nMange skoler opplevde i starten at digitale læringsplattformer gjorde det enklere å tilpasse oppgaver til ulike nivåer og gi raske tilbakemeldinger på innleveringer. Elever med lese- og skrivevansker har for eksempel stor nytte av opplesningsverktøy, stavekontroll og digitale ordbøker som senker terskelen for å delta aktivt i undervisningen. Samtidig har det blitt tydeligere gjennom klasseromsobservasjoner at kontinuerlig skjermbruk også kan føre til overfladisk skumlesing og hyppige avbrytelser når varsler, meldinger og andre nettsider bare er ett klikk unna.\n\nFlere forskere og pedagoger fremhever at det å bla i en trykt bok gir hjernen faste fysiske holdepunkter i teksten, noe som gjør det lettere å huske sammenhenger og argumenter over tid. Når elevene skriver notater for hånd, må de i tillegg bearbeide og oppsummere stoffet i sitt eget tempo i stedet for å kopiere setninger ordrett fra en skjerm. Mange lærere velger derfor å kombinere digitale gruppeprosjekter med faste skjermfrie økter der blyant, papir og lengre sammenhengende lesestykker står i sentrum for timen.\n\nFor skoleeiere, lærere og foreldre handler den videre utviklingen først og fremst om tydeligere retningslinjer og god opplæring i kildekritikk og personvern. Teknologi kan aldri erstatte lærerens faglige veiledning eller den felles samtalen i klasserommet, men fungerer best når den brukes målrettet til oppgaver der digitale verktøy virkelig tilfører noe nytt. Slik kan skolen både forberede elevene på et digitalt arbeidsliv og bevare roen som kreves for ekte fordypning. Erfaringene viser at tydelige rammer gir best utbytte for alle elevgrupper i klassen.',
        prompt: 'Hva peker flere lærere på som fordelen med fysiske bøker?',
        options: [
          'De styrker konsentrasjonen og dybdelesingen.',
          'De er lettere å miste.',
          'De erstatter internett helt.',
          'De gjør skoledagen kortere.',
        ],
        correctIndex: 0,
        explanation: 'Livros físicos fortalecem concentração e leitura profunda ("konsentrasjonen og dybdelesingen").',
      },
      {
        id: 'norskprove-3-q2',
        section: 'listening',
        audioText:
          'Informasjon fra biblioteket: I eksamensperioden holder hovedlesesalen åpent til klokken 23:00. Gruppearbeid skal foregå i stillerommet i andre etasje.',
        audioPlaysLimit: 2,
        prompt: 'Hvor skal gruppearbeid foregå?',
        options: ['I andre etasje', 'I hovedlesesalen', 'I kjelleren', 'Utenfor bygningen'],
        correctIndex: 0,
        explanation: 'Trabalhos em grupo devem ocorrer no segundo andar ("i andre etasje").',
      },
      {
        id: 'norskprove-3-q3',
        section: 'language_use',
        prompt: 'Velg riktig s-passiv: "Dørene ___ klokken ni hver morgen."',
        options: ['åpnes', 'åpner', 'åpnet', 'har åpnet'],
        correctIndex: 0,
        explanation: 'Habitual passiv med -s: "Dørene åpnes" (dørene blir åpnet).',
      },
      {
        id: 'norskprove-3-q4',
        section: 'language_use',
        prompt: 'Hypotetisk betingelse: "Hvis jeg ___ mer tid, ville jeg lært et nytt språk."',
        options: ['hadde', 'har', 'vil ha', 'får'],
        correctIndex: 0,
        explanation: 'Condicional hipotética usa preteritum "hadde" + "ville" + infinitivo.',
      },
    ],
    writingTask: {
      prompt:
        'Sammenlign digital undervisning og fysisk klasseromsundervisning (ca. 110 ord). Hva fungerer best for voksne studenter?',
      minWords: 85,
      rubricCriteria: [
        'Sammenheng med bindeord (likevel, dessuten, derimot)',
        'Ordstilling i hoved- og leddsetninger',
        'Klar konklusjon',
      ],
      expectedKeywords: ['undervisning', 'digital', 'klasserom', 'fleksibilitet', 'derimot'],
      modelAnswer:
        'Digital undervisning gir stor fleksibilitet for voksne studenter som kombinerer jobb og studier. Dessuten sparer man mye tid på reise. I klasserommet får man derimot direkte kontakt med lærere og medstudenter, noe som gjør muntlig trening mye enklere. Derfor gir en kombinasjon av digitale ressurser og fysiske samlinger ofte det beste læringsutbyttet. Korte digitale øvelser mellom de fysiske samlingene kan dessuten holde stoffet friskt i minnet. Samtidig risikerer man at nye emner blir vanskeligere å følge uten personlig kontakt. Derfor bør voksne studenter få et fleksibelt opplegg som kombinerer frihet og fellesskap.',
    },
  },
  {
    id: 'norskprove-sim-4',
    examTypeId: 'norskprove',
    languageCode: 'nb',
    simulationNumber: 4,
    title: 'Bergenstesten C1 — Simulado 4: Samfunn & Økonomi',
    targetCefr: 'C1',
    durationMinutes: 45,
    questions: [
      {
        id: 'norskprove-4-q1',
        section: 'reading',
        passageTitle: 'Grønn omstilling i industrien',
        passageText:
          'Overgangen til fornybar energi i norsk industri krever ikke bare teknologisk innovasjon, men også forutsigbare rammevilkår. Uten langsiktige avtaler om krafttilgang risikerer nye prosjekter å bli utsatt. Etter hvert som tradisjonelle næringer skal kutte klimagassutslipp og nye verdikjeder bygges opp, blir tilgangen på stabil og rimelig elektrisitet en avgjørende flaskehals for både investeringsvilje og fremtidig konkurransekraft. Skal Norge lykkes med å nå sine nasjonale utslippsmål uten å tape viktige industrielle arbeidsplasser, må energipolitikk, nettutbygging og kapitalmarked virke i samme retning over tid.\n\nNorsk prosessindustri har historisk hatt et klart konkurransefortrinn gjennom rikelig regulerbar vannkraft, noe som har gjort det mulig å produsere aluminium, gjødsel og ferrolegeringer med betydelig lavere klimaavtrykk enn i mange andre land. Når stadig flere sektorer nå skal elektrifiseres samtidig som datasentre, landbasert havbruk og batterifabrikker etablerer seg, øker presset på både den samlede kraftbalansen og det regionale overføringsnettet merkbart. Flere industriledere påpeker at selve nettkapasiteten og lange saksbehandlingstider for nye kraftlinjer utgjør en minst like stor hindring som utviklingen av ny renseteknologi. I enkelte regioner må bedrifter allerede stille seg i årelange køer for å få tildelt økt effekt til planlagte utvidelser, noe som skaper usikkerhet rundt både tidslinjer og budsjetter.\n\nI tillegg til ren elektrifisering spiller løsninger som karbonfangst og lagring, produksjon av grønt hydrogen og mer effektiv bruk av biomasse en sentral rolle i avkarboniseringen av tungindustrien og maritim sektor. Slike prosjekter krever imidlertid svært høye kapitalinvesteringer lenge før de gir kommersiell avkastning, og teknologien må ofte skaleres opp fra krevende pilotanlegg til kontinuerlig industriell drift. Dersom skatteregler, støtteordninger eller kraftpriser svinger brått fra år til år, blir det krevende for bedriftsstyrer og internasjonale investorer å binde milliardbeløp for flere tiår fremover. Offentlige risikoavlastningsordninger, kontraktsfestede differanseavtaler og tydelige langsiktige politiske signaler kan dermed være avgjørende for at nye anlegg faktisk blir realisert i Norge og ikke flyttet til land med mer forutsigbare subsidier.\n\nParallelt med nye energikilder krever det grønne skiftet en dypere omlegging til sirkulære forretningsmodeller der både råvarer og energi utnyttes langt mer systematisk enn i dag. Overskuddsvarme fra smelteverk kan for eksempel ledes inn i lokale fjernvarmeanlegg, fiskeoppdrett eller nærliggende veksthus, mens kritiske metaller og kjemiske biprodukter gjenvinnes i lukkede industrielle kretsløp. Denne typen industriell symbiose på tvers av bransjer forutsetter felles tekniske standarder, god kommunal arealplanlegging og reell vilje til å dele driftsdata og infrastruktur mellom ulike aktører. Et vellykket taktskifte avhenger til syvende og sist også av at arbeidstakere og utdanningsinstitusjoner henger med i den teknologiske utviklingen. Fagskoler, høyskoler og universiteter må utdanne ingeniører og fagarbeidere med spesialisert kompetanse innen automasjon, kraftelektronikk og bærekraftig prosessdesign, slik at bedriftene ikke bremses av mangel på kvalifisert personell. Når det offentlige i tillegg stiller klare klima- og miljøkrav gjennom egne innkjøp og samtidig sikrer raskere konsesjonsprosesser og pålitelige kraftavtaler, legges grunnlaget for en industri som både kutter globale utslipp og sikrer varig verdiskaping i distriktene. Dermed kan omstillingen fungere som en motor for både ny eksport og lokal sysselsetting i tiårene som kommer, så lenge stat og næringsliv holder fast ved felles langsiktige prioriteringer.',
        prompt: 'Hva risikerer nye industriprosjekter uten langsiktige kraftavtaler?',
        options: [
          'Å bli utsatt',
          'Å få lavere skatt',
          'Å bruke mer kull',
          'Å bli flyttet til utlandet umiddelbart',
        ],
        correctIndex: 0,
        explanation: 'O texto afirma que novos projetos arriscam ser adiados ("risikerer ... å bli utsatt").',
      },
      {
        id: 'norskprove-4-q2',
        section: 'listening',
        audioText:
          'Under økonomikonferansen i Bergen understreket forskerne at bærekraftig vekst forutsetter jevnlige investeringer i utdanning og kompetanseheving, ikke bare kortsiktige støtteordninger.',
        audioPlaysLimit: 2,
        prompt: 'Hva forutsetter bærekraftig vekst ifølge forskerne?',
        options: [
          'Jevnlige investeringer i utdanning og kompetanseheving',
          'Kun kortsiktige støtteordninger',
          'Kutt i forskningsbudsjettet',
          'Stans i all industri',
        ],
        correctIndex: 0,
        explanation: 'Forskerne fremhever kontinuerlige investeringer i utdanning og kompetanse.',
      },
      {
        id: 'norskprove-4-q3',
        section: 'language_use',
        prompt: 'Formelt bindeord: "Budsjettet var stramt; ___ klarte teamet å levere i tide."',
        options: ['likevel', 'derfor', 'nemlig', 'følgelig'],
        correctIndex: 0,
        explanation: '"likevel" (ainda assim / contudo) expressa concessão formal.',
      },
      {
        id: 'norskprove-4-q4',
        section: 'language_use',
        prompt: 'Uttrykk på C1-nivå: "Det nye regelverket ___ i kraft fra nyttår."',
        options: ['trer', 'går', 'blir', 'setter'],
        correctIndex: 0,
        explanation: 'Formell fast kollokasjon: "tre i kraft" (å begynne å gjelde).',
      },
    ],
    writingTask: {
      prompt:
        'Skriv en drøftende tekst (ca. 140 ord) om hvordan kunstig intelligens påvirker arbeidsmarkedet og hvilke tiltak myndighetene bør iverksette.',
      minWords: 110,
      rubricCriteria: [
        'Akademisk register på C1-nivå (Bergenstesten)',
        'Formelle bindeord (imidlertid, følgelig, til tross for dette)',
        'Presist vokabular om arbeidsmarked og omskolering',
      ],
      expectedKeywords: ['kunstig intelligens', 'arbeidsmarkedet', 'kompetanse', 'omstilling', 'følgelig'],
      modelAnswer:
        'Utviklingen innen kunstig intelligens medfører omfattende endringer i det moderne arbeidsmarkedet. Rutinepregede oppgaver automatiseres i økende grad, hvilket skaper usikkerhet for enkelte yrkesgrupper. Imidlertid vokser det samtidig frem nye stillinger som krever teknologisk forståelse, kritisk tenkning og tverrfaglig samarbeid. Følgelig bør myndighetene og arbeidslivet satse målrettet på etter- og videreutdanning slik at arbeidstakere kan tilegne seg ny kompetanse gjennom hele yrkeskarrieren. Etter- og videreutdanning må dessuten være praktisk forankret, slik at ny kompetanse kan tas i bruk umiddelbart og langsiktig. Forskning viser at blandede læringsforløp med veiledning og praksisplasser gir best effekt for voksne ansatte. Til slutt krever en rettferdig omstilling at både staten og arbeidslivet deler ansvaret og de økonomiske kostnadene.',
    },
  },

  // =========================================================================
  // PRØVE I DANSK 3 / STUDIEPRØVEN (da) — 4 Simulations
  // =========================================================================
  {
    id: 'pd3-sim-1',
    examTypeId: 'pd3',
    languageCode: 'da',
    simulationNumber: 1,
    title: 'Prøve i Dansk 3 (B1) — Simulado 1: Hverdag & Arbejde',
    targetCefr: 'B1',
    durationMinutes: 45,
    questions: [
      {
        id: 'pd3-1-q1',
        section: 'reading',
        passageTitle: 'Hjemmearbejde i Danmark',
        passageText:
          'Flere danske virksomheder giver nu medarbejderne mulighed for at arbejde hjemmefra to dage om ugen. Mange glæder sig over mindre transporttid, men eksperter råder til faste arbejdstider, så arbejde og fritid ikke flyder sammen.\n\nFor mange pendlere betyder hjemmearbejdet, at de sparer over en time i tog eller bil hver eneste gang. Den ekstra tid bruges ofte på at aflevere børn i ro og mag, lave en god morgenmad eller nå en løbetur i parken før dagens første onlinemøde. Samtidig oplever flere kontoransatte, at det er lettere at koncentrere sig om svære skriveopgaver hjemme i stuen, fordi der ikke er samme uro og afbrydelser som i et stort åbent kontorlandskab.\n\nAlligevel peger arbejdsmiljørådgivere og psykologer på vigtige udfordringer ved den nye arbejdsform. Uden faste fysiske rammer kan man hurtigt glemme at holde små pauser, spise frokost væk fra skærmen eller komme til at tjekke arbejdsmail sent om aftenen. Derfor anbefales det at indrette en rolig arbejdsplads derhjemme og lukke computeren helt ned på et aftalt tidspunkt. På den måde bevarer man både en sund balance i hverdagen og den vigtige sociale kontakt til kollegerne på de fælles kontordage.',
        prompt: 'Hvad råder eksperterne medarbejderne til?',
        options: [
          'At have faste arbejdstider',
          'At arbejde hele weekenden',
          'At undgå pauser',
          'At møde på kontoret hver dag',
        ],
        correctIndex: 0,
        explanation:
          'Especialistas aconselham ter horários fixos de trabalho ("faste arbejdstider").',
      },
      {
        id: 'pd3-1-q2',
        section: 'reading',
        passageTitle: 'Hjemmearbejde i Danmark',
        passageText:
          'Flere danske virksomheder giver nu medarbejderne mulighed for at arbejde hjemmefra to dage om ugen. Mange glæder sig over mindre transporttid, men eksperter råder til faste arbejdstider, så arbejde og fritid ikke flyder sammen.\n\nFor mange pendlere betyder hjemmearbejdet, at de sparer over en time i tog eller bil hver eneste gang. Den ekstra tid bruges ofte på at aflevere børn i ro og mag, lave en god morgenmad eller nå en løbetur i parken før dagens første onlinemøde. Samtidig oplever flere kontoransatte, at det er lettere at koncentrere sig om svære skriveopgaver hjemme i stuen, fordi der ikke er samme uro og afbrydelser som i et stort åbent kontorlandskab.\n\nAlligevel peger arbejdsmiljørådgivere og psykologer på vigtige udfordringer ved den nye arbejdsform. Uden faste fysiske rammer kan man hurtigt glemme at holde små pauser, spise frokost væk fra skærmen eller komme til at tjekke arbejdsmail sent om aftenen. Derfor anbefales det at indrette en rolig arbejdsplads derhjemme og lukke computeren helt ned på et aftalt tidspunkt. På den måde bevarer man både en sund balance i hverdagen og den vigtige sociale kontakt til kollegerne på de fælles kontordage.',
        prompt: 'Hvad sætter mange medarbejdere pris på?',
        options: [
          'Mindre transporttid',
          'Flere møder online',
          'Højere husleje',
          'Ingen kontakt med kolleger',
        ],
        correctIndex: 0,
        explanation: '"Mange glæder sig over mindre transporttid" (menos tempo de deslocamento).',
      },
      {
        id: 'pd3-1-q3',
        section: 'listening',
        audioText:
          'Meddelelse på Københavns Hovedbanegård: InterCity-toget mod Aarhus klokken 14:15 er desværre ti minutter forsinket og afgår i dag fra spor 8 i stedet for spor 5.',
        audioPlaysLimit: 2,
        prompt: 'Hvad oplyser meddelelsen om toget til Aarhus?',
        options: [
          'Det er 10 minutter forsinket og kører fra spor 8.',
          'Det kører til tiden fra spor 5.',
          'Det er aflyst på grund af sne.',
          'Passagererne skal tage metroen.',
        ],
        correctIndex: 0,
        explanation: 'O trem está 10 minutos atrasado e parte da plataforma 8 ("spor 8").',
      },
      {
        id: 'pd3-1-q4',
        section: 'listening',
        audioText:
          'Sofie: Hej Kasper, skal vi i biografen i aften? Kasper: Desværre Sofie, jeg skal forberede en præsentation til i morgen tidlig. Skal vi drikke en kop kaffe på lørdag?',
        audioPlaysLimit: 2,
        prompt: 'Hvorfor kan Kasper ikke komme i biografen i aften?',
        options: [
          'Han skal forberede en præsentation til i morgen.',
          'Han er træt af biografen.',
          'Han skal rejse til Odense.',
          'Han er syg.',
        ],
        correctIndex: 0,
        explanation: 'Kasper precisa preparar uma apresentação para amanhã cedo.',
      },
      {
        id: 'pd3-1-q5',
        section: 'language_use',
        prompt: 'Vælg rigtig ordstilling (V2): "I morgen ___ vi det nye projekt på kontoret."',
        options: ['starter', 'vi starter', 'starte', 'startede vi'],
        correctIndex: 0,
        explanation: 'Após advérbio inicial ("I morgen"), o verbo ocupa a 2ª posição ("starter vi").',
      },
      {
        id: 'pd3-1-q6',
        section: 'language_use',
        prompt: 'Ledsætning med "fordi": "Hun blev hjemme, fordi hun ___ komme."',
        options: ['ikke kunne', 'kunne ikke', 'ikke kan kunne', 'kunne aldrig ikke'],
        correctIndex: 0,
        explanation: 'Em subordinadas dinamarquesas, "ikke" precede o verbo ("ikke kunne").',
      },
    ],
    writingTask: {
      prompt:
        'Skriv en kort e-mail til din kollega Freja (ca. 80 ord). Forklar, at du ikke kan deltage i mødet i morgen på grund af en lægetid, undskyld, og fortæl hvornår du læser referatet.',
      minWords: 60,
      rubricCriteria: [
        'Saudação e despedida adequadas (Kære Freja / Venlig hilsen)',
        'Ordem V2 e negação em subordinadas',
        'Justificativa clara e proposta objetiva',
      ],
      expectedKeywords: ['mødet', 'lægetid', 'beklager', 'referatet', 'i morgen'],
      modelAnswer:
        'Kære Freja, jeg beklager meget, men jeg kan desværre ikke deltage i teammødet i morgen formiddag, fordi jeg har en vigtig lægetid klokken ni. Når jeg kommer tilbage til kontoret om eftermiddagen, læser jeg straks referatet og sender dig mine kommentarer. Tak for forståelsen! Hvis der opstår spørgsmål til referatet eller dagsordenen, så skriv endelig til mig, så svarer jeg hurtigst muligt. Venlig hilsen, Mikkel.',
    },
    speakingTask: {
      title: 'Prøve i Dansk 3 — Mundtlig Prøve',
      instructionsPt: 'Apresente-se em dinamarquês e fale sobre sua rotina e objetivos.',
      parts: [
        {
          id: 'pd3-1-sp1',
          partLabel: 'Del 1 — Præsentation',
          prepSeconds: 20,
          speakSeconds: 60,
          prompt: 'Fortæl kort om dig selv, din hverdag og hvorfor du lærer dansk.',
          bulletPoints: ['Arbejde eller studie', 'Fritid', 'Mål med dansk'],
          evaluationCriteria: ['Regra V2', 'Artigos definidos (-en/-et)', 'Clareza'],
        },
      ],
    },
  },
  {
    id: 'pd3-sim-2',
    examTypeId: 'pd3',
    languageCode: 'da',
    simulationNumber: 2,
    title: 'Prøve i Dansk 3 (B2) — Simulado 2: Cykelkultur & By',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'pd3-2-q1',
        section: 'reading',
        passageTitle: 'Cykelstier i København',
        passageText:
          'København investerer løbende i brede cykelstier og grønne bølger i lyskrydsene for cyklister. Resultatet er, at over halvdelen af byens borgere pendler på cykel til arbejde eller uddannelse hver dag.\n\nDen stærke cykelkultur i hovedstaden er ikke opstået af sig selv, men bygger på årtiers målrettet byplanlægning og politisk prioritering. I de fleste store gader er cykelstien hævet over kørebanen med en tydelig kantsten, så cyklisterne er fysisk adskilt fra tunge lastbiler, biler og busser. Desuden har kommunen bygget flere markante cykel- og gangbroer over havneløbet, hvilket har skåret væsentlige minutter af rejsetiden mellem østlige og vestlige bydele. For de mange pendlere, der bor i forstæderne uden for bygrænsen, er der desuden etableret et netværk af supercykelstier med færre stop, ensartet belægning, god belysning og små servicestationer til lapning og oppumpning af dæk langs ruterne.\n\nDen høje andel af cyklister giver mærkbare fordele for både bymiljøet, klimaet og den lokale økonomi. Mindre biltrafik betyder renere luft i gaderummet, et lavere støjniveau og færre lange trafikpropper i myldretiden, samtidig med at regelmæssig fysisk bevægelse i hverdagen styrker folkesundheden og reducerer udgifter i sundhedsvæsenet. Mindre butikker, bagerier og caféer langs de travle cykelruter nyder også godt af udviklingen, fordi cyklister langt lettere kan gøre et spontant stop på vej hjem fra arbejde end bilister, der først skal bruge tid på at lede efter en ledig parkeringsplads.\n\nDen enorme succes skaber dog også nye udfordringer i hovedstadens infrastruktur, som kræver løbende tilpasning. I morgentimerne kan de mest populære indfaldsveje føles næsten lige så tætpakkede som motorveje, og konflikter mellem hurtige elcykler, brede ladcykler med børn og almindelige pendlere opstår hyppigt ved overhalinger. Samtidig mangler der fortsat tusindvis af tidssvarende cykelstativer omkring travle tog- og metrostationer, hvor fortovene ofte blokeres af parkerede cykler. Derfor arbejder byplanlæggere nu på at udvide de smalleste strækninger, indrette moderne parkeringskældre til cykler og udvikle tydeligere kampagner for god adfærd, så den grønne transportform forbliver både tryg, hurtig og effektiv for alle aldersgrupper.',
        prompt: 'Hvad er resultatet af investeringerne i cykelstier?',
        options: [
          'Over halvdelen af borgerne pendler på cykel.',
          'Ingen bruger metroen længere.',
          'Cykelstierne er blevet lukket.',
          'Biltrafikken i centrum er fordoblet.',
        ],
        correctIndex: 0,
        explanation: 'Mere end halvdelen af beboerne cykler på arbejde eller i skole.',
      },
      {
        id: 'pd3-2-q2',
        section: 'listening',
        audioText:
          'Vejrudsigten for Sjælland: Formiddagen starter med sol og let vind, men sidst på eftermiddagen kommer der spredte regnbyger vestfra.',
        audioPlaysLimit: 2,
        prompt: 'Hvornår kommer der regnbyger på Sjælland?',
        options: ['Sidst på eftermiddagen', 'Tidligt om morgenen', 'Hele natten', 'Slet ikke'],
        correctIndex: 0,
        explanation: 'Regnbygerne kommer sidst på eftermiddagen ("sidst på eftermiddagen").',
      },
      {
        id: 'pd3-2-q3',
        section: 'language_use',
        prompt: 'Vælg rigtigt refleksivt ejefald: "Mads tog ___ egen cykel til stationen."',
        options: ['sin', 'hans', 'sit', 'sine'],
        correctIndex: 0,
        explanation: '"sin" henviser til subjektet Mads med et fælleskønssubstantiv i ental ("cykel").',
      },
      {
        id: 'pd3-2-q4',
        section: 'language_use',
        prompt: 'Fuldend sætningen: "På trods ___ det blæsende vejr cyklede vi hele vejen."',
        options: ['af', 'for', 'med', 'om'],
        correctIndex: 0,
        explanation: 'Den faste præpositionsforbindelse på dansk er "på trods af" (til trods for).',
      },
    ],
    writingTask: {
      prompt:
        'Skal offentlig transport være gratis i danske storbyer? Skriv en debattekst på ca. 100 ord om fordele og ulemper.',
      minWords: 80,
      rubricCriteria: [
        'Conectores argumentativos (på den ene side / på den anden side)',
        'Ordem V2 e possessivos reflexivos',
        'Vocabulário urbano B2',
      ],
      expectedKeywords: ['offentlig transport', 'miljø', 'udgifter', 'cykel', 'konklusion'],
      modelAnswer:
        'Gratis offentlig transport i større danske byer kan mindske biltrafikken og reducere CO2-udledningen. På den ene side bliver det lettere for alle borgere at vælge tog og bus i hverdagen. På den anden side kræver det betydelige skatteindtægter at opretholde høj kvalitet og punktlighed. Derfor kan billigere pendlerkort kombineret med bedre cykelstier være en mere bæredygtig løsning. Desuden kan gratis transport øge mobiliteten for unge og ældre, som ellers sjældent har råd til daglige bilrejser. Flere passagerer vil også skabe et mere levende byrum og styrke sammenhængskraften i hverdagen.',
    },
  },
  {
    id: 'pd3-sim-3',
    examTypeId: 'pd3',
    languageCode: 'da',
    simulationNumber: 3,
    title: 'Prøve i Dansk 3 (B2) — Simulado 3: Uddannelse & Digitalisering',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'pd3-3-q1',
        section: 'reading',
        passageTitle: 'Digitale læremidler i folkeskolen',
        passageText:
          'Digitale platforme giver elever adgang til interaktive øvelser og opdateret viden. Samtidig understreger flere undervisere, at trykte bøger og samtaler i klassen fortsat er afgørende for fordybelse.\n\nGennem det seneste årti har næsten alle danske folkeskoler integreret bærbare computere, tablets og digitale læringsportaler i den daglige undervisning på tværs af årgange. I sprogfag, matematik og naturvidenskab kan digitale læremidler hurtigt tilpasse sværhedsgraden til den enkelte elevs faglige niveau og give øjeblikkelig feedback på løste opgaver. For elever med læse- og skrivevanskeligheder har oplæsningsværktøjer, digitale ordbøger og præcise ordforslag desuden åbnet helt nye muligheder for at arbejde selvstændigt og deltage aktivt i klassearbejdet på lige fod med deres kammerater.\n\nPå trods af de tydelige teknologiske gevinster har en voksende gruppe lærere, skoleledere og forskere rejst bekymring over, at skærme fylder alt for meget i børnenes skoledag. Når undervisningen foregår på en enhed med konstant adgang til internettet, bliver selv ellers motiverede elever let distraheret af beskeder, online spil eller videoer, der ligger blot et enkelt klik væk. Flere undersøgelser af læseforståelse tyder desuden på, at mange børn og unge husker længere sammenhængende tekster bedre og læser mere grundigt, når de holder en fysisk bog i hånden og kan tage noter i marginen uden blinkende notifikationer.\n\nDerfor arbejder mange skoler og kommuner nu på at finde en mere bevidst og pædagogisk gennemtænkt balance mellem det digitale og det analoge læringsrum. Flere steder har man indført skærmfri perioder i udvalgte fag, genindkøbt klassesæt af trykte lærebøger og skabt faste retningslinjer for, hvornår computere skal være klappet helt sammen under fælles oplæg og diskussioner. Målet er bestemt ikke at afskaffe de digitale værktøjer eller vende ryggen til den teknologiske udvikling, men at sikre, at teknologien fungerer som et målrettet supplement til menneskeligt nærvær, håndskrift og kritisk samtale i klasseværelset.',
        prompt: 'Hvad er ifølge underviserne fortsat afgørende for fordybelse?',
        options: [
          'Trykte bøger og samtaler i klassen',
          'Flere skærme i frikvarteret',
          'Kortere skoletimer',
          'Afskaffelse af gruppearbejde',
        ],
        correctIndex: 0,
        explanation: 'Livros impressos e conversas em sala continuam essenciais para o aprofundamento ("fordybelse").',
      },
      {
        id: 'pd3-3-q2',
        section: 'listening',
        audioText:
          'Biblioteket meddeler: I eksamensperioden er hovedlæsesalen åben til klokken 23:00. Gruppearbejde bedes foregå i studierummene på anden sal.',
        audioPlaysLimit: 2,
        prompt: 'Hvor skal gruppearbejde foregå?',
        options: ['På anden sal', 'I kælderen', 'Ved hovedindgangen', 'Udendørs'],
        correctIndex: 0,
        explanation: 'O aviso pede que trabalhos em grupo ocorram no segundo andar ("på anden sal").',
      },
      {
        id: 'pd3-3-q3',
        section: 'language_use',
        prompt: 'Vælg s-passiv i nutid: "Dørene ___ klokken ni hver morgen."',
        options: ['åbnes', 'åbner', 'åbnede', 'har åbnet'],
        correctIndex: 0,
        explanation: 'Habitual passiv med -s: "Dørene åpnes" -> på dansk "Dørene åbnes".',
      },
      {
        id: 'pd3-3-q4',
        section: 'language_use',
        prompt: 'Hypotetisk sætning: "Hvis jeg ___ mere tid, ville jeg læse flere bøger."',
        options: ['havde', 'har', 'vil have', 'får'],
        correctIndex: 0,
        explanation: 'Condicional irreal usa datid "havde" + "ville" + infinitiv.',
      },
    ],
    writingTask: {
      prompt:
        'Sammenlign onlineundervisning med fysisk undervisning for voksne kursister (ca. 110 ord).',
      minWords: 85,
      rubricCriteria: [
        'Sammenhæng med bindeord (desuden, derimod, derfor)',
        'Ordstilling i ledsætninger',
        'Klar konklusion',
      ],
      expectedKeywords: ['onlineundervisning', 'fleksibilitet', 'fællesskab', 'derimod', 'kombination'],
      modelAnswer:
        'Onlineundervisning giver stor fleksibilitet for voksne, der skal passe arbejde og familie ved siden af studierne. Desuden sparer man tid på transport. Ved fysisk fremmøde får man derimod et stærkere socialt fællesskab og nemmere ved at øve mundtlig kommunikation. Derfor fungerer en kombination af digitale værktøjer og fysiske møder ofte bedst. Mange voksne kursister oplever desuden, at korte onlineøvelser mellem de fysiske møder holder stoffet friskt i hukommelsen over længere tid. Samtidig risikerer man, at helt nye emner bliver sværere at følge, hvis den personlige kontakt mangler.',
    },
  },
  {
    id: 'pd3-sim-4',
    examTypeId: 'pd3',
    languageCode: 'da',
    simulationNumber: 4,
    title: 'Studieprøven C1 — Simulado 4: Samfund & Forskning',
    targetCefr: 'C1',
    durationMinutes: 45,
    questions: [
      {
        id: 'pd3-4-q1',
        section: 'reading',
        passageTitle: 'Den grønne omstilling i energisektoren',
        passageText:
          'Udbygningen af havvindmøller i Danmark har skabt markante resultater. Ikke desto mindre kræver et fuldt stabilt elnet også avanceret energilagring, så overskudsstrøm kan udnyttes, når vinden stilner af.\n\nI dag dækker vind- og solenergi i mange timer af året langt over hundrede procent af det samlede danske elforbrug, hvilket har gjort landet til et internationalt foregangseksempel inden for vedvarende energi. Denne bemærkelsesværdige udvikling skyldes en kombination af langsigtede politiske aftaler på tværs af partiskel, gunstige vindforhold i Nordsøen og de indre farvande samt en stærk industriel tradition for forskning i vindmølleteknologi. Men i takt med at konventionelle kraftværker baseret på kul og naturgas udfases eller omstilles, ændres selve balancen i elsystemet fundamentalt. Hvor traditionelle værker kunne skrue op og ned for produktionen efter behov, følger den vejrafhængige energiproduktion ikke automatisk befolkningens og industriens daglige forbrugsmønstre. Denne strukturelle forskydning gør styringen af det samlede energisystem langt mere kompleks end tidligere.\n\nNår blæsten er kraftig om natten, mens efterspørgslen i hjem og virksomheder er lav, opstår der ofte et betydeligt strømoverskud, som presser engrospriserne på el ned omkring nul eller endda i minus. Omvendt kan en kold, højtrykspræget og vindstille vinteruge skabe akut knaphed, hvor elnettet må trække på dyr import fra nabolande eller aktivere hurtige reserveanlæg. For at udligne denne markante ubalance investerer energisektoren nu massivt i flere komplementære former for energilagring. Store batteriparker kan reagere på få millisekunder og stabilisere kortvarige udsving i netfrekvensen, mens store varmepumper og termiske lagre gemmer billig overskudsstrøm som varmt vand i det lokale fjernvarmenet til senere brug. Dermed kobles el- og varmesektoren tættere sammen på en måde, der reducerer energispild markant.\n\nPå længere sigt spiller omdannelsen af grøn strøm til brint og andre flydende brændstoffer, ofte betegnet Power-to-X, en helt central rolle i den videre grønne omstilling. Ved hjælp af storskala elektrolyse kan billig overskudsenergi fra havvind lagres kemisk og senere bruges i tunge sektorer, som er teknisk vanskelige at elektrificere direkte, herunder international skibsfart, luftfart og visse former for industriel produktion. Samtidig arbejder forskere, softwareudviklere og netselskaber målrettet på at gøre selve elforbruget langt mere fleksibelt gennem intelligente elmålere og dynamiske tariffer. På den måde kan tusindvis af ladestandere til elbiler og store industrianlæg automatisk skrue op for forbruget, når produktionen af grøn strøm topper, og holde igen i spidsbelastningsperioder. En så omfattende omstilling afhænger dog ikke udelukkende af teknologiske gennembrud, men også af rettidig udbygning af kabler, transformerstationer og stærke grænseoverskridende forbindelser til resten af Europa. Disse infrastrukturprojekter kræver enorme kapitalinvesteringer, smidige godkendelsesprocesser og tilstrækkelig adgang til højt kvalificeret teknisk arbejdskraft. Hvis det lykkes at forene lagringskapacitet, fleksibelt forbrug og et robust elnet, kan Danmark ikke alene indfri sine egne ambitiøse klimamål, men også fungere som en stabil grøn energileverandør og eksportør til det europæiske marked i årtierne fremover.',
        prompt: 'Hvad er nødvendigt for et fuldt stabilt elnet ud over havvindmøller?',
        options: [
          'Avanceret energilagring til vindstille perioder',
          'Flere kulkraftværker i byerne',
          'Mindre internationalt samarbejde',
          'Stop for al vindenergi',
        ],
        correctIndex: 0,
        explanation: 'É necessário armazenamento avançado de energia ("avanceret energilagring").',
      },
      {
        id: 'pd3-4-q2',
        section: 'listening',
        audioText:
          'På erhvervskonferencen i Aarhus fremhævede økonomerne, at langsigtet vækst forudsætter vedvarende investeringer i forskning og efteruddannelse frem for kortsigtede tilskud.',
        audioPlaysLimit: 2,
        prompt: 'Hvad forudsætter langsigtet vækst ifølge økonomerne?',
        options: [
          'Vedvarende investeringer i forskning og efteruddannelse',
          'Kun kortsigtede tilskud',
          'Besparelser på uddannelse',
          'Lukning af universiteter',
        ],
        correctIndex: 0,
        explanation: 'Økonomer fremhæver fortsatte investeringer i forskning og efteruddannelse.',
      },
      {
        id: 'pd3-4-q3',
        section: 'language_use',
        prompt: 'Formelt bindeord: "Budgettet var begrænset; ___ lykkedes det holdet at nå målet."',
        options: ['ikke desto mindre', 'derfor', 'nemlig', 'følgelig'],
        correctIndex: 0,
        explanation: '"ikke desto mindre" (alligevel) markerer en formel kontrast på C1-niveau.',
      },
      {
        id: 'pd3-4-q4',
        section: 'language_use',
        prompt: 'Fast akademisk udtryk: "Den nye lovgivning ___ i kraft den 1. januar."',
        options: ['træder', 'går', 'bliver', 'sætter'],
        correctIndex: 0,
        explanation: 'Formel kollokation: "træde i kraft" (at begynde at gælde).',
      },
    ],
    writingTask: {
      prompt:
        'Skriv en akademisk vurdering (ca. 140 ord) af, hvordan kunstig intelligens påvirker arbejdsmarkedet, og hvilken rolle efteruddannelse spiller.',
      minWords: 110,
      rubricCriteria: [
        'Registro acadêmico C1 (Studieprøven)',
        'Conectores formais (imidlertid, ikke desto mindre, følgelig)',
        'Argumentação estruturada e precisa',
      ],
      expectedKeywords: ['kunstig intelligens', 'arbejdsmarkedet', 'efteruddannelse', 'omstilling', 'følgelig'],
      modelAnswer:
        'Kunstig intelligens ændrer hastigt opgaver og kompetencekrav på det moderne arbejdsmarked. Mens rutineprægede funktioner i stigende grad automatiseres, opstår der nye roller inden for dataanalyse, kvalitetssikring og tværfaglig problemløsning. Ikke desto mindre stiller denne udvikling store krav til arbejdstagernes omstillingsparathed. Følgelig bør både virksomheder og uddannelsesinstitutioner prioritere målrettet efteruddannelse, så samfundet kan høste gevinsterne ved ny teknologi uden at skabe større ulighed. Efteruddannelsen skal desuden være praktisk forankret, så nye færdigheder kan omsættes direkte i konkrete arbejdsopgaver. Forskning viser endvidere, at blandede læringsforløb med både online moduler og fysisk sparring giver den største effekt. Endelig kræver en retfærdig omstilling, at virksomheder og fagforeninger deler både ansvaret og de økonomiske omkostninger.',
    },
  },
];
