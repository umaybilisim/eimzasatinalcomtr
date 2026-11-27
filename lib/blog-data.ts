export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: "mali-muhur-nedir",
    title: "Mali Mühür Nedir, Nasıl Alınır? 2026 Rehberi",
    excerpt: "Mali mühür nedir, e-imzadan farkı ne, kimler almalı? Artık mali mühür hizmetini de biz veriyoruz — başvurunuzu tamamlıyor, Sakarya ofisimizden elden teslim ediyoruz.",
    date: "2026-11-27",
    readTime: "8 dk",
    category: "Mali Mühür",
  },
  {
    slug: "kagit-fatura-2027-e-arsiv-zorunlulugu",
    title: "1 Ocak 2027: Kağıt Fatura Dönemi Bitiyor — Basit Usul ve İşletme Hesabı Mükellefleri İçin Rehber",
    excerpt: "Basit usul ve işletme hesabı mükellefleri için kağıt fatura istisnası 1 Ocak 2027'de bitiyor. E-Arşiv zorunluluğu kimleri kapsıyor, e-imza gerçekten şart mı? 2026 güncel rehber.",
    date: "2026-10-26",
    readTime: "9 dk",
    category: "E-İmza",
  },
  {
    slug: "e-imza-mobil-imza-mali-muhur-farki",
    title: "E-İmza, Mobil İmza ve Mali Mühür: Farkları Nelerdir, Hangisini Almalısınız?",
    excerpt: "E-imza ve mobil imza kişiye ait, ıslak imzayla aynı hukuki sonucu doğuran imzalardır; mali mühür ise şirkete aittir ve e-fatura, e-arşiv, e-defterde kullanılır. Karşılaştırma tablosu ve seçim rehberi.",
    date: "2026-10-03",
    readTime: "8 dk",
    category: "E-İmza",
  },
  {
    slug: "e-fatura-icin-e-imza-gerekli-mi",
    title: "E-Fatura İçin E-İmza Gerekli mi? 2026 Zorunluluğu ve Başvuru",
    excerpt: "E-faturaya geçiş için e-imza mı mali mühür mü gerekli? 2026 e-fatura zorunluluğu, ciro limitleri, şahıs işletmesi ve şirket farkı, geçiş adımları ve ceza riskleri hakkında güncel rehber.",
    date: "2026-07-05",
    readTime: "9 dk",
    category: "E-İmza",
  },
  {
    slug: "e-imza-nedir",
    title: "E-İmza Nedir? Hukuki Geçerliliği ve Kullanım Alanları",
    excerpt: "5070 sayılı Elektronik İmza Kanunu kapsamında e-imzanın tanımı, nasıl çalıştığı, hukuki dayanağı ve kimler tarafından kullanılabileceğine dair kapsamlı rehber.",
    date: "2026-01-15",
    readTime: "8 dk",
    category: "E-İmza",
  },
  {
    slug: "e-imza-nasil-alinir",
    title: "E-İmza Nasıl Alınır? Adım Adım Başvuru Rehberi",
    excerpt: "E-imza başvuru süreci, gerekli belgeler, e-Devlet üzerinden başvuru ve aktivasyon adımlarını anlatan eksiksiz rehber.",
    date: "2026-01-20",
    readTime: "10 dk",
    category: "E-İmza",
  },
  {
    slug: "kep-nedir-ne-ise-yarar",
    title: "KEP Nedir, Ne İşe Yarar? Kayıtlı Elektronik Posta Rehberi",
    excerpt: "Kayıtlı Elektronik Posta'nın tanımı, normal e-postadan farkları, kimlere zorunlu olduğu ve nasıl kullanıldığına dair kapsamlı rehber.",
    date: "2026-01-25",
    readTime: "7 dk",
    category: "KEP",
  },
  {
    slug: "zaman-damgasi-nedir",
    title: "Zaman Damgası Nedir? TÜBİTAK Onaylı Belge Güvencesi",
    excerpt: "Zaman damgasının tanımı, RFC 3161 standardı, kullanım alanları, hukuki geçerliliği ve API entegrasyonu hakkında bilgiler.",
    date: "2026-02-01",
    readTime: "6 dk",
    category: "Zaman Damgası",
  },
  {
    slug: "mali-musavir-e-imza-rehberi",
    title: "Mali Müşavir ve Muhasebeciler İçin E-İmza Rehberi 2026",
    excerpt: "Mali müşavir ve muhasebecilerin hangi işlemlerde e-imza kullandığı, hangi kurumlarla entegrasyon sağladığı ve nasıl başvuru yapacağına dair özel rehber.",
    date: "2026-02-10",
    readTime: "9 dk",
    category: "E-İmza",
  },
  {
    slug: "e-imza-yenileme",
    title: "E-İmza Yenileme — Süresi Dolanlar İçin Adım Adım Rehber",
    excerpt: "E-imza sertifikasının süresi dolmadan veya dolduktan sonra nasıl yenileneceği, yenileme süreci ve dikkat edilmesi gerekenler.",
    date: "2026-02-15",
    readTime: "7 dk",
    category: "E-İmza",
  },
  {
    slug: "yapi-denetimcisi-e-imza-rehberi",
    title: "Yapı Denetimcileri İçin E-İmza Rehberi 2026 | YDS ve Proje Onayları",
    excerpt: "Yapı denetim şirketleri ve denetimciler için e-imza rehberi. YDS sistemi, proje onayları, hakediş belgeleri ve bireysel/kurumsal e-imza seçimi hakkında kapsamlı bilgi.",
    date: "2026-05-22",
    readTime: "10 dk",
    category: "E-İmza",
  },
  {
    slug: "sakarya-e-imza",
    title: "Sakarya E-İmza Al — Adapazarı'nda Aynı Gün Elden Teslim 2026",
    excerpt: "Sakarya ve Adapazarı'nda e-imza satın alın. Merkezimiz Sakarya'da! Aynı gün elden teslim, yerinde kurulum desteği, TÜBİTAK onaylı e-imza. Toyota tedarikçileri, OSB firmaları ve muhasebecilere özel çözümler.",
    date: "2026-05-22",
    readTime: "8 dk",
    category: "E-İmza",
  },
]
