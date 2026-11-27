import type { Metadata } from "next"
import { pageTitle, ogDefaults } from "@/lib/seo"
import Link from "next/link"
import { Check, X, Phone, MessageCircle, MapPin } from "lucide-react"
import { PricingTable } from "@/components/site/pricing-table"
import { CtaSection } from "@/components/site/cta-section"
import { Accordion } from "@/components/ui/accordion"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { JsonLd, serviceSchema, faqSchema, breadcrumbSchema } from "@/components/seo/json-ld"
import { getProduct } from "@/lib/products"
import { getFaqByCategory } from "@/lib/faq-data"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: pageTitle("Mali Mühür Satın Al — Sakarya'da Elden Teslim"),
  description:
    "Mali mühürünüzü artık biz veriyoruz. Başvurunuzu sizin adınıza tamamlıyor, aktif token'ı Sakarya Erenler'deki ofisimizden kargo beklemeden elden teslim ediyoruz. Şirketler ve şahıs/esnaf için.",
  alternates: { canonical: `${siteConfig.url}/mali-muhur/` },
  openGraph: { ...ogDefaults,
    title: "Mali Mühür Satın Al — Elden Teslim, Kargo Yok",
    description: "Mali mühürünüzü biz veriyoruz, token'ınızı Sakarya ofisimizden elden teslim alıyorsunuz.",
    url: `${siteConfig.url}/mali-muhur/`,
  },
}

const comparison = [
  { feature: "Kime ait", eimza: "Gerçek kişiye (bireye)", muhur: "Tüzel/gerçek kişi mükellefe (şirkete)" },
  { feature: "Nerede kullanılır", eimza: "e-Devlet, sözleşme, UYAP, SGK", muhur: "e-Fatura, e-Arşiv, e-Defter, e-İrsaliye" },
  { feature: "Kimi imzalar/mühürler", eimza: "İmza sahibi kişiyi", muhur: "Şirketi/işletmeyi temsilen" },
  { feature: "Veren", eimza: "Yetkili ESHS'ler (TÜBİTAK onaylı)", muhur: "eimzasatinal.com.tr (TÜBİTAK altyapılı)" },
  { feature: "Geçerlilik süresi", eimza: "1, 2 veya 3 yıl", muhur: "3 yıl" },
]

const steps = [
  { n: "1", title: "Arayın veya WhatsApp'tan Yazın", desc: "Şirket/vergi bilgilerinizi önceden iletin, hazırlığa hemen başlarız." },
  { n: "2", title: "Başvurunuzu Tamamlıyoruz", desc: "TÜBİTAK sistemi üzerinden başvurunuzu sizin adınıza tamamlıyoruz." },
  { n: "3", title: "Token'ı Hazırlıyoruz", desc: "Siz yola çıkmadan elimizdeki mali mühür token'ını aktive ediyoruz." },
  { n: "4", title: "Ofisten Elden Teslim", desc: "Trafik veya park derdi olmadan ofisimize gelip aktif token'ınızı alırsınız." },
]

export default function MaliMuhurPage() {
  const product = getProduct("mali-muhur")!
  const faqs = getFaqByCategory("mali-muhur")

  return (
    <>
      <JsonLd data={serviceSchema({ name: product.name, description: product.description, url: `${siteConfig.url}/mali-muhur/` })} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Ana Sayfa", url: siteConfig.url }, { name: "Mali Mühür", url: `${siteConfig.url}/mali-muhur/` }])} />

      <section className="bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Mali Mühür" }]} />
          <h1 className="mt-6 text-4xl lg:text-5xl font-extrabold max-w-2xl text-balance">
            Mali Mühür Satın Al —{" "}
            <span className="text-amber-400">Elden Teslim, Kargo Yok</span>
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-xl">{product.description}</p>
        </div>
      </section>

      {/* Positive framing: we are now a mali mühür provider too */}
      <section className="py-10 bg-amber-50 border-b border-amber-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-amber-900">
            <strong>Artık mali mühür hizmetini de biz veriyoruz.</strong> Şirket evraklarınızı aldıktan sonra
            başvurunuzu TÜBİTAK sistemi üzerinden sizin adınıza tamamlıyor, elimizdeki token&apos;ı aktive edip
            Sakarya Erenler&apos;deki ofisimizden çalışır hâlde elden teslim ediyoruz.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-3 text-foreground">Mali Mühür Fiyatı</h2>
          <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
            Fiyat bilgisi için WhatsApp&apos;tan yazın veya arayın — size hızlıca dönüş yapalım.
          </p>
          <div className="max-w-md mx-auto">
            <PricingTable packages={product.packages} />
          </div>
        </div>
      </section>

      {/* Delivery model — the actual differentiator */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Neden Elden Teslim Daha Avantajlı?</h2>
          <p className="text-muted-foreground mb-8">
            Mali mühürü kargoyla göndermiyoruz; sadece Sakarya Erenler&apos;deki ofisimizden elden teslim ediyoruz.
            Gelmeden önce arayıp bilgilerinizi iletirseniz, siz yoldayken token&apos;ınızı hazırlar, ofise
            vardığınızda trafik veya park derdi yaşamadan aktif token&apos;ınızı teslim ederiz.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {steps.map((s) => (
              <div key={s.n} className="flex flex-col items-center text-center p-4 rounded-xl border bg-card">
                <div className="h-10 w-10 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center mb-3 text-sm">
                  {s.n}
                </div>
                <h3 className="font-semibold text-sm text-foreground mb-1">{s.title}</h3>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-3 p-4 rounded-xl border bg-secondary/40">
            <MapPin className="h-5 w-5 text-primary shrink-0" />
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">{siteConfig.address}</strong> — {siteConfig.workingHours}
            </p>
          </div>
        </div>
      </section>

      {/* Comparison with e-imza */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Mali Mühür ile E-İmza Farkı</h2>
          <p className="text-muted-foreground mb-8">
            İkisi de nitelikli elektronik sertifikadır ama amaçları farklıdır. Detaylı anlatım için{" "}
            <Link href="/blog/e-imza-mobil-imza-mali-muhur-farki" className="text-primary underline">
              karşılaştırma rehberimize
            </Link>{" "}
            göz atabilirsiniz.
          </p>
          <div className="rounded-xl border overflow-hidden bg-white">
            <div className="grid grid-cols-3 bg-muted px-4 py-3 text-sm font-semibold text-foreground">
              <span>Özellik</span>
              <span>E-İmza</span>
              <span className="text-amber-700">Mali Mühür</span>
            </div>
            {comparison.map((row) => (
              <div key={row.feature} className="grid grid-cols-3 px-4 py-3 border-t text-sm">
                <span className="text-foreground font-medium">{row.feature}</span>
                <span className="text-muted-foreground">{row.eimza}</span>
                <span className="text-muted-foreground">{row.muhur}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Mali Mühür Nerede Kullanılır?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">Mali mühür, şirketinizi temsilen şu sistemlerde kullanılır:</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {product.useCases.map((u) => (
              <div key={u} className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50 border">
                <Check className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm font-medium">{u}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who can apply */}
      <section className="py-16 bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-6">Kimler Başvurabilir?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 rounded-xl border bg-white">
              <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-foreground">Şirketler (tüzel kişi)</p>
                <p className="text-sm text-muted-foreground">A.Ş., Ltd. Şti. ve diğer tüzel kişi mükellefler.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl border bg-white">
              <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-foreground">Şahıs işletmesi ve esnaf</p>
                <p className="text-sm text-muted-foreground">e-Fatura/e-Arşiv sistemine geçen gerçek kişi mükellefler.</p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3 p-4 rounded-xl border border-dashed bg-white/50">
            <X className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">
              Mali mühür kargoyla gönderilmez — teslimat yalnızca Sakarya Erenler&apos;deki ofisimizde elden yapılır.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-10">Sıkça Sorulan Sorular</h2>
          <Accordion items={faqs} />
        </div>
      </section>

      <section className="py-10 bg-secondary/30 border-t">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <a href={`tel:${siteConfig.phoneTel}`} className="inline-flex items-center gap-2 text-primary font-semibold">
            <Phone className="h-4 w-4" /> {siteConfig.phone}
          </a>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Merhaba, mali mühür hakkında bilgi almak istiyorum.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-green-600 font-semibold"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp&apos;tan Yazın
          </a>
        </div>
      </section>

      <CtaSection
        title="Mali Mühürünüzü Bugün Alın"
        subtitle="Önceden bilgi verin, siz gelene kadar hazırlayalım — ofisimizde elden teslim edelim."
        whatsappMessage="Merhaba, mali mühür hakkında bilgi almak istiyorum."
      />
    </>
  )
}
