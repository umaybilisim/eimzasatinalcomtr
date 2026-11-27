import type { Metadata } from "next"
import { pageTitle, ogDefaults } from "@/lib/seo"
import Link from "next/link"
import { ArrowRight, Check, X, Phone, MapPin } from "lucide-react"
import { CtaSection } from "@/components/site/cta-section"
import { Breadcrumbs } from "@/components/seo/breadcrumbs"
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema } from "@/components/seo/json-ld"
import { siteConfig } from "@/lib/site-config"
import { AuthorByline, AuthorBox } from "@/components/blog/author-byline"
import { Sources } from "@/components/blog/sources"
import { blogSources } from "@/lib/blog-sources"
import { getFaqByCategory } from "@/lib/faq-data"

export const metadata: Metadata = {
  title: pageTitle("Mali Mühür Nedir, Nasıl Alınır? 2026 Rehberi"),
  description: "Mali mühür nedir, e-imzadan farkı ne, kimler almalı? Artık mali mühür hizmetini de biz veriyoruz — başvurunuzu tamamlıyor, Sakarya ofisimizden elden teslim ediyoruz.",
  alternates: { canonical: `${siteConfig.url}/blog/mali-muhur-nedir/` },
  openGraph: { ...ogDefaults,
    title: "Mali Mühür Nedir, Nasıl Alınır? 2026 Rehberi",
    description: "Mali mühür nedir, kimler almalı, nasıl teslim alınır? Artık mali mühür hizmetini de biz veriyoruz.",
    url: `${siteConfig.url}/blog/mali-muhur-nedir/`,
  },
}

const faqs = getFaqByCategory("mali-muhur")

export default function MaliMuhurNedirPage() {
  return (
    <>
      <JsonLd data={articleSchema({
        title: "Mali Mühür Nedir, Nasıl Alınır? 2026 Rehberi",
        description: "Mali mühür nedir, e-imzadan farkı ne, kimler almalı ve nasıl teslim alınır rehberi",
        url: `${siteConfig.url}/blog/mali-muhur-nedir/`,
        datePublished: "2026-11-27", dateModified: "2026-11-27",
      })} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([
        { name: "Ana Sayfa", url: siteConfig.url },
        { name: "Blog", url: `${siteConfig.url}/blog/` },
        { name: "Mali Mühür Nedir, Nasıl Alınır?", url: `${siteConfig.url}/blog/mali-muhur-nedir/` },
      ])} />

      <section className="bg-gradient-to-br from-slate-900 to-amber-950 text-white py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: "Mali Mühür Nedir, Nasıl Alınır?" }]} />
          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/30 text-amber-200 border border-amber-500/30">Mali Mühür</span>
            <span className="text-sm text-slate-400">27 Kasım 2026 · 8 dk okuma</span>
          </div>
          <h1 className="mt-4 text-4xl lg:text-5xl font-extrabold text-balance">Mali Mühür Nedir, Nasıl Alınır? 2026 Rehberi</h1>
          <AuthorByline updated="2026-11-27" />
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate prose-lg max-w-none">
            <p className="lead text-xl text-muted-foreground">
              Mali mühür, şirketinizin kaşesinin elektronik karşılığıdır ve e-fatura, e-arşiv fatura ve e-defter gibi
              sistemlerde şirketinizi temsilen kullanılır. Bu rehberde mali mührün ne olduğunu, e-imzadan farkını,
              kimlerin alması gerektiğini ve <strong>artık mali mühür hizmetini de bizim nasıl verdiğimizi</strong> anlatıyoruz.
            </p>

            <div className="my-8 flex gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5 not-prose">
              <MapPin className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-800 mb-1">Artık mali mühür hizmetini de biz veriyoruz</p>
                <p className="text-amber-700 text-sm">
                  Şirket evraklarınızı aldıktan sonra başvurunuzu TÜBİTAK sistemi üzerinden sizin adınıza
                  tamamlıyor, elimizdeki token&apos;ı aktive edip Sakarya Erenler&apos;deki ofisimizden kargo
                  beklemeden elden teslim ediyoruz.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Mali Mühür Nedir?</h2>
            <p className="text-muted-foreground">
              Mali mühür, nitelikli elektronik sertifika altyapısını kullanan, ancak bir <strong>kişiye</strong> değil
              bir <strong>şirkete/işletmeye</strong> ait olan elektronik sertifikadır. Şirketinizin fiziksel kaşesinin
              dijital ortamdaki karşılığı olarak düşünebilirsiniz: e-fatura, e-arşiv fatura, e-defter ve e-irsaliye gibi
              belgeler şirket adına bu mühürle onaylanır.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Mali Mühür ile E-İmza Farkı</h2>
            <p className="text-muted-foreground">
              En sık karışan nokta budur. Kısaca: <strong>e-imza kişiye aittir</strong>, e-Devlet işlemleri, sözleşme
              imzalama ve UYAP gibi kendi adınıza yaptığınız işlemlerde kullanılır. <strong>Mali mühür ise şirkete
              aittir</strong> ve şirketi temsilen düzenlenen mali belgelerde kullanılır. Detaylı karşılaştırma için{" "}
              <Link href="/blog/e-imza-mobil-imza-mali-muhur-farki" className="text-primary underline">
                e-imza, mobil imza ve mali mühür farkları rehberimize
              </Link>{" "}
              göz atabilirsiniz.
            </p>

            <div className="mt-6 overflow-x-auto not-prose">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-secondary">
                    <th className="p-3 text-left font-semibold border">Özellik</th>
                    <th className="p-3 text-left font-semibold border">E-İmza</th>
                    <th className="p-3 text-left font-semibold border">Mali Mühür</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Kime ait", "Gerçek kişiye (bireye)", "Şirkete / işletmeye"],
                    ["Nerede kullanılır", "e-Devlet, sözleşme, UYAP, SGK", "e-Fatura, e-Arşiv, e-Defter, e-İrsaliye"],
                    ["Geçerlilik süresi", "1, 2 veya 3 yıl", "3 yıl"],
                    ["Nereden alınır", "TÜBİTAK onaylı ESHS'lerden", "eimzasatinal.com.tr — artık biz de veriyoruz"],
                  ].map(([f, e, m]) => (
                    <tr key={f}>
                      <td className="p-3 border text-muted-foreground font-medium">{f}</td>
                      <td className="p-3 border text-muted-foreground">{e}</td>
                      <td className="p-3 border text-muted-foreground">{m}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Mali Mühürü Kimler Almalı?</h2>
            <div className="mt-6 grid sm:grid-cols-2 gap-4 not-prose">
              <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-5">
                <h3 className="font-bold text-foreground mb-3">Almalı</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />Şirketler (A.Ş., Ltd. Şti. ve diğer tüzel kişiler)</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />e-Fatura/e-Arşiv sistemine geçen şahıs işletmesi ve esnaf</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />Muhasebe yazılımı veya entegratör üzerinden toplu fatura kesenler</li>
                </ul>
              </div>
              <div className="rounded-xl border-2 border-slate-200 bg-slate-50 p-5">
                <h3 className="font-bold text-foreground mb-3">Gerekmeyebilir</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><X className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />Sadece kendi adına e-Devlet/sözleşme işlemi yapan bireyler (e-imza yeterli)</li>
                  <li className="flex gap-2"><X className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />GİB&apos;in ücretsiz portalından SMS onayıyla az sayıda fatura kesen küçük esnaf</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Mali Mühür Nasıl Alınır? (Bizden Alım Süreci)</h2>
            <div className="space-y-5 mt-4 not-prose">
              {[
                { n: "1", t: "Arayın veya WhatsApp'tan yazın", d: "Şirket/vergi bilgilerinizi önceden iletin, hazırlığa hemen başlarız." },
                { n: "2", t: "Başvurunuzu biz tamamlarız", d: "TÜBİTAK sistemi üzerinden başvurunuzu sizin adınıza tamamlıyoruz." },
                { n: "3", t: "Token'ı aktive ederiz", d: "Siz yola çıkmadan elimizdeki mali mühür token'ını hazırlarız." },
                { n: "4", t: "Ofisten elden teslim", d: "Sakarya Erenler'deki ofisimize gelip aktif token'ınızı alırsınız — kargo yok." },
              ].map((s) => (
                <div key={s.n} className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center text-sm shrink-0">{s.n}</div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{s.t}</h3>
                    <p className="text-muted-foreground text-sm">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground mt-4">
              Trafik ya da park derdi yaşamadan, önceden bilgi verdiğiniz için siz gelene kadar hazır olan
              token&apos;ınızı ofisimizde teslim alıp aynı gün kullanmaya başlayabilirsiniz.
            </p>

            <div className="my-8 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 p-6 sm:p-8 text-white not-prose shadow-lg">
              <h3 className="text-2xl font-bold mb-2">Mali Mühürünüzü Bugün Alın</h3>
              <p className="text-amber-50 text-sm mb-6 max-w-2xl">
                Önceden bilgi verin, siz gelene kadar hazırlayalım. Sakarya Erenler&apos;deki ofisimizden elden teslim, kargo yok.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/mali-muhur" className="inline-flex items-center justify-center gap-2 bg-white text-amber-700 font-bold px-6 py-3 rounded-lg hover:bg-amber-50 transition-colors">
                  Mali Mühür Sayfasını İncele
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Merhaba, mali mühür hakkında bilgi almak istiyorum.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-bold px-6 py-3 rounded-lg hover:bg-green-600 transition-colors">
                  <Phone className="h-4 w-4" />
                  WhatsApp ile Hemen Al
                </a>
              </div>
            </div>

            <div className="mt-10 p-6 rounded-xl bg-secondary border border-primary/20 not-prose">
              <h3 className="font-bold text-foreground mb-3">Özet</h3>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                <li>Mali mühür, şirketinizin kaşesinin elektronik karşılığıdır — e-fatura, e-arşiv, e-defterde kullanılır</li>
                <li>E-imzadan farkı: e-imza kişiye, mali mühür şirkete aittir</li>
                <li>Geçerlilik süresi 3 yıldır</li>
                <li>Artık mali mühür hizmetini de eimzasatinal.com.tr olarak biz veriyoruz</li>
                <li>Teslimat sadece Sakarya Erenler&apos;deki ofisimizden elden yapılır, kargo yok</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-foreground mt-10 mb-6">Sıkça Sorulan Sorular</h2>
            {faqs.map((f) => (
              <div key={f.question} className="mb-6 pb-6 border-b last:border-0">
                <h3 className="font-bold text-foreground mb-2">{f.question}</h3>
                <p className="text-muted-foreground">{f.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t">
            <h2 className="text-xl font-bold text-foreground mb-6">İlgili Sayfalar</h2>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Mali Mühür Satın Al", href: "/mali-muhur" },
                { label: "E-İmza, Mobil İmza, Mali Mühür Farkı", href: "/blog/e-imza-mobil-imza-mali-muhur-farki" },
                { label: "E-Fatura İçin E-İmza Gerekli mi?", href: "/blog/e-fatura-icin-e-imza-gerekli-mi" },
                { label: "Mali Müşavir E-İmza Rehberi", href: "/blog/mali-musavir-e-imza-rehberi" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 px-4 py-2 rounded-full border text-sm hover:border-primary hover:text-primary transition-colors">
                  {l.label} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Sources items={blogSources["mali-muhur-nedir"]} />
          <AuthorBox />
        </div>
      </article>

      <CtaSection
        title="Mali Mühürünüzü Bugün Alın"
        subtitle="Önceden bilgi verin, siz gelene kadar hazırlayalım — ofisimizde elden teslim edelim."
        whatsappMessage="Merhaba, mali mühür hakkında bilgi almak istiyorum."
      />
    </>
  )
}
