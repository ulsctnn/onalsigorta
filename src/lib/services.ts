import {
  Car,
  Shield,
  HeartPulse,
  Plane,
  House,
  Landmark,
  HardHat,
  Truck,
  Umbrella,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  shortDesc: string;
  description: string;
  features: string[];
  details: string;
}

export const services: Service[] = [
  {
    slug: "trafik-sigortasi",
    icon: Car,
    title: "Trafik Sigortası",
    shortDesc: "Zorunlu Mali Sorumluluk Sigortası ile üçüncü şahıslara verdiğiniz zararlar güvence altında.",
    description:
      "Trafik Sigortası (Zorunlu Mali Sorumluluk Sigortası – ZMS), motorlu araç sahipleri için yasal zorunluluktur. Trafikte karışacağınız kazalarda üçüncü şahıslara verdiğiniz bedensel ve maddi zararları karşılar.",
    features: [
      "Üçüncü şahıs bedensel zarar güvencesi",
      "Maddi hasar tazminatı",
      "Tüm araç tipleri için geçerli",
      "Online ve anında poliçe düzenleme",
      "Rekabetçi prim seçenekleri",
      "Yasal zorunluluk şartı karşılanır",
    ],
    details:
      "Trafik sigortası olmadan araç kullananlar trafikte yakalandığında ağır cezai yaptırımlarla karşılaşır. Önal Sigorta olarak 50'den fazla sigorta şirketiyle anlaşmalı yapımız sayesinde size en uygun fiyatı sunuyoruz.",
  },
  {
    slug: "kasko",
    icon: Shield,
    title: "Kasko",
    shortDesc: "Aracınızı kaza, hırsızlık, yangın ve doğal afetlere karşı kapsamlı güvenceye alın.",
    description:
      "Kasko sigortası, zorunlu trafik sigortasının ötesinde aracınızı pek çok riske karşı korur. Tam kasko ve mini kasko seçenekleriyle ihtiyacınıza en uygun güvenceyi belirliyoruz.",
    features: [
      "Tam kasko ve mini kasko seçenekleri",
      "Kaza, hırsızlık, yangın güvencesi",
      "Doğal afet zararları (sel, fırtına, dolu)",
      "Cam ve far kırılması",
      "Yol yardım hizmeti",
      "İkame araç desteği",
    ],
    details:
      "Araç değerinizi korumak için en kapsamlı sigorta ürünü olan kaskoda, 50+ sigorta şirketinin tekliflerini karşılaştırarak size en avantajlı olanı sunuyoruz. Hasar anında yanınızda olacak uzman ekibimizle işlemlerinizi hızla sonuçlandırıyoruz.",
  },
  {
    slug: "tamamlayici-saglik-sigortasi",
    icon: HeartPulse,
    title: "Tamamlayıcı Sağlık Sigortası",
    shortDesc: "SGK güvencenizi özel sağlık hizmetleriyle tamamlayın.",
    description:
      "Tamamlayıcı Sağlık Sigortası, SGK kapsamındaki haklarınızı özel hastane ve klinik hizmetleriyle genişleten bir üst yapı sigortasıdır. SGK'nın karşılamadığı katkı payları ve fark ücretlerini tamamlar.",
    features: [
      "SGK fark ücreti tamamlama",
      "Özel hastane erişimi",
      "Muayene ve tetkik giderleri",
      "Yatarak tedavi desteği",
      "Ameliyat ve anestezi giderleri",
      "Diş tedavisi ek güvencesi",
    ],
    details:
      "SGK'lı çalışanlar için ideal olan bu ürün, özel sağlık hizmetlerinden SGK'lı gibi yararlanmanızı sağlar. Primler tam kapsamlı bireysel sağlık sigortasına kıyasla çok daha uygun olup aile paketleri mevcuttur.",
  },
  {
    slug: "yurtdisi-seyahat-sigortasi",
    icon: Plane,
    title: "Yurtdışı Seyahat Sigortası",
    shortDesc: "Yurt dışı seyahatlerinizde sağlık, bagaj ve uçuş güvencesiyle özgürce seyahat edin.",
    description:
      "Yurtdışı Seyahat Sigortası, yurt dışında yaşanabilecek sağlık acilleri, bagaj kaybı, uçuş iptalleri ve hukuki yardım gibi risklere karşı sizi korur. Schengen vizesi başvuruları için zorunlu olup tüm ülkelere geçerlidir.",
    features: [
      "Acil tıbbi yardım ve hastane giderleri",
      "7/24 asistans hizmeti",
      "Bagaj kayıp ve gecikme tazminatı",
      "Uçuş iptali ve gecikme güvencesi",
      "Hukuki yardım desteği",
      "Schengen vizesi için geçerli",
    ],
    details:
      "Kısa tatillerden uzun süreli yurt dışı konaklamalarına kadar tüm seyahat türleri için özel planlar hazırlıyoruz. Aile grupları ve sık seyahat edenler için yıllık çoklu sefer seçenekleri de bulunmaktadır.",
  },
  {
    slug: "konut-sigortasi",
    icon: House,
    title: "Konut Sigortası",
    shortDesc: "Evinizi ve eşyalarınızı yangın, su baskını, hırsızlık ve depreme karşı güvenceye alın.",
    description:
      "Konut Sigortası, evinizi ve içindeki eşyaları pek çok riske karşı korur. Yapı güvencesi ile DASK'ın ötesinde geniş kapsamlı bir koruma şemsiyesi oluşturur.",
    features: [
      "Yangın ve infilak güvencesi",
      "Su baskını ve sel hasarı",
      "Hırsızlık ve kapı kırma",
      "Ev eşyası ve değerli eşya güvencesi",
      "Kiracı sorumluluk güvencesi",
      "Evden uzak kalma masrafları",
    ],
    details:
      "Hem ev sahipleri hem de kiracılar için ayrı paketler sunan konut sigortamız, yaşam alanınızın tüm risklerini karşılar. Tek bir poliçeyle hem yapı hem de içerik güvencesini bir arada alabilirsiniz.",
  },
  {
    slug: "dask",
    icon: Landmark,
    title: "DASK",
    shortDesc: "Zorunlu Deprem Sigortası ile depremin yarattığı yapı hasarlarına karşı güvende olun.",
    description:
      "DASK (Doğal Afet Sigortaları Kurumu), tapuya kayıtlı konutlar için yasal olarak zorunlu olan deprem sigortasıdır. Deprem sonucu oluşan yapısal hasarları karşılar.",
    features: [
      "Deprem kaynaklı yapı hasarı güvencesi",
      "Yangın, patlama, tsunami güvencesi",
      "Zorunlu yasal yükümlülük karşılanır",
      "Tapu işlemleri için gerekli",
      "Uygun devlet destekli primler",
      "Hızlı hasar tespiti ve ödeme",
    ],
    details:
      "DASK, deprem bölgesinde yaşayan tüm konut sahipleri için olmazsa olmazdır. Önal Sigorta olarak DASK poliçenizi dakikalar içinde düzenliyor, aynı zamanda isteğe bağlı genişletilmiş konut sigortasıyla daha kapsamlı güvence sunuyoruz.",
  },
  {
    slug: "insaat-sigortasi",
    icon: HardHat,
    title: "İnşaat Sigortası",
    shortDesc: "İnşaat sürecindeki yapı, makine ve üçüncü şahıs risklerini tek poliçeyle güvenceye alın.",
    description:
      "İnşaat Sigortası (All Risks – İnşaat), inşaat projenizi başlangıcından teslime kadar tüm aşamalarında korur. Yapı hasarları, makine arızaları ve üçüncü şahıs sorumluluk riskleri tek çatı altında güvenceye alınır.",
    features: [
      "İnşaat All Risk güvencesi",
      "Makine arızası ve kırılma",
      "İşveren sorumluluk güvencesi",
      "Üçüncü şahıs bedensel/maddi hasar",
      "Malzeme ve ekipman güvencesi",
      "Proje bitimine kadar sürekli koruma",
    ],
    details:
      "Küçük konut projelerinden büyük ticari yapılara kadar her ölçekteki inşaat projesi için özelleştirilmiş çözümler sunuyoruz. Proje değerinize ve süresine göre prim hesabı yapılır.",
  },
  {
    slug: "nakliyat-sigortasi",
    icon: Truck,
    title: "Nakliyat Sigortası",
    shortDesc: "Mallarınızı taşıma sürecinde hasar, kayıp ve gecikmelerden kaynaklanan risklere karşı koruyun.",
    description:
      "Nakliyat Sigortası, yurt içi ve yurt dışı taşımalarda mallarınızı kaza, yangın, hırsızlık ve doğal afet kaynaklı hasarlara karşı güvenceye alır. Kara, deniz ve hava taşımacılığı için geçerlidir.",
    features: [
      "Yurt içi ve uluslararası taşıma",
      "Kara, deniz, hava ve kombine taşımacılık",
      "Tam kayıp ve kısmi hasar güvencesi",
      "Kaza ve yangın hasarları",
      "Hırsızlık ve soygun güvencesi",
      "Tekli ve dönemsel (açık poliçe) seçenekler",
    ],
    details:
      "İhracatçı, ithalatçı ve lojistik firmalar için ticari mal nakliyat sigortası düzenliyoruz. Özel eşya ve taşınma sigortası da dahil olmak üzere geniş bir yelpazede hizmet sunulmaktadır.",
  },
  {
    slug: "all-risk-sigorta",
    icon: Umbrella,
    title: "ALL RISK Sigorta",
    shortDesc: "İşletmenizi ve varlıklarınızı geniş kapsamlı All Risk güvencesiyle tüm risklere karşı koruyun.",
    description:
      "All Risk Sigortası, adından da anlaşılacağı gibi poliçede açıkça hariç tutulanlar dışındaki tüm riskleri kapsar. İş yeri, fabrika, depo ve ticari mülkler için ideal kapsamlı bir güvence ürünüdür.",
    features: [
      "Yangın, patlama, su baskını güvencesi",
      "Hırsızlık ve soygun",
      "Makine kırılması ve arıza",
      "Elektronik cihaz hasarları",
      "Cam kırılması",
      "İş durması (kar kaybı) tazminatı",
    ],
    details:
      "All Risk poliçesi, tek tek sigorta ürünleri yerine tüm riskleri tek çatı altında toplar. Özellikle imalat, perakende, depolama ve hizmet sektörlerindeki işletmeler için güçlü bir güvence kalkanı oluşturur.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
