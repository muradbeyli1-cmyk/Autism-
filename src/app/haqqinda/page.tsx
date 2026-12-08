import Link from "next/link";
import { DISCLAIMER, METHODS, TIPS } from "@/lib/content";

const INSPIRED = [
  {
    from: "Tolkido: Kendin Yap kartlar – ana-ata səsi ilə seslendirmə",
    to: "“Mənim kartlarım”: şəkil yükləyin və öz səsinizi yazın",
    emoji: "🎙️",
  },
  {
    from: "Tolkido: Gelişim Adımları – yaşa və səviyyəyə uyğun adaptiv məzmun",
    to: "3 səviyyə: oyunlarda variant sayı və çətinlik avtomatik tənzimlənir",
    emoji: "🪜",
  },
  {
    from: "Tolkido: İlk kelimeler, İngilizce, Okuma setləri",
    to: "Kateqoriyalı söz kartları: yemək, heyvan, rəng, bədən, əşya, nəqliyyat, insanlar, hisslər",
    emoji: "🃏",
  },
  {
    from: "Tolkido: Masal arkadaşım – sevdiyi kitabları ana səsi ilə dinləmək",
    to: "Səsli sosial hekayələr: addım-addım şəkil və oxu",
    emoji: "📖",
  },
  {
    from: "Tolkido: Uyku arkadaşım – sakitləşdirici rutin",
    to: "Sakit künc: nəfəs, taymer, baloncuklar, sakit rənglər, axşam rutini",
    emoji: "🌙",
  },
  {
    from: "Tolkido: ABA əsaslı sistem və təhsil müəllimləri üçün izləmə",
    to: "Valideyn/müəllim paneli: hesabat, təkrar tələb edən sözlər, ulduz (token) lövhəsi",
    emoji: "📊",
  },
  {
    from: "Tolkido: ekransız oyun (fiziki oyuncaq + NFC)",
    to: "Autism+ tətbiqdir: telefon/planşetdə işləyir, istənilən yerdə istifadə oluna bilər",
    emoji: "📱",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <header className="rounded-3xl bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-400 p-6 text-white shadow-lg">
        <h1 className="text-3xl font-black sm:text-4xl">Autism+ haqqında</h1>
        <p className="mt-2 max-w-3xl text-lg font-medium">
          Autism+ — autizm spektrində olan və xüsusi qayğıya ehtiyacı olan uşaqlar üçün Azərbaycan dilində hazırlanmış
          ünsiyyət və öyrənmə tətbiqidir. Tətbiq Türkiyənin Tolkido layihəsinin (doğma səslə fərdiləşdirilən söz kartları)
          və dünyada qəbul edilmiş AAC, PECS, ABA, TEACCH və sosial hekayə metodlarının ideyalarından ilhamlanıb.
        </p>
      </header>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-3 text-2xl font-black">🔎 Tolkido-dan nələri götürdük?</h2>
        <p className="mb-4 text-slate-600">
          Tolkido otizmli uşaqlar üçün kartlara toxunduqda ana-ata və ya müəllimin səsini oxudan, ABA əsasında işləyən
          və kartların sonsuz dəfə yenidən istifadə olunmasına imkan verən sistemdir. Autism+ bu fikirləri rəqəmsal
          və Azərbaycan dilində təqdim edir.
        </p>
        <div className="space-y-3">
          {INSPIRED.map((r) => (
            <div key={r.to} className="flex gap-3 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200">
              <span className="text-4xl">{r.emoji}</span>
              <div>
                <div className="text-sm font-semibold text-slate-500">{r.from}</div>
                <div className="font-extrabold text-indigo-900">➜ {r.to}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-3 text-2xl font-black">🌍 Dünya təcrübəsi və istifadə olunan metodlar</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {METHODS.map((m) => (
            <article key={m.title} className="rounded-2xl bg-indigo-50 p-4 ring-1 ring-indigo-100">
              <h3 className="text-lg font-extrabold">
                <span className="mr-2 text-2xl">{m.emoji}</span>
                {m.title}
              </h3>
              <p className="mt-1 text-slate-700">{m.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-3 text-2xl font-black">🧭 Bölmələr</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            ["/danis", "💬 Danış", "Şəkil seçərək cümlə qur və səsləndir. Fitzgerald rəng açarı, tez cümlələr, həmişə əlçatan Bəli/Xeyr/Kömək."],
            ["/ogren", "🃏 Öyrən", "Kateqoriyalı söz kartları. Karta toxun, söz səslənsin."],
            ["/oyunlar", "🎮 Oyunlar", "“Hansıdır?” və “Cüt tap”. Xətasız öyrənmə, ulduz mükafatı."],
            ["/cedvel", "📅 Günüm", "Vizual gündəlik cədvəl və “Əvvəl–Sonra” lövhəsi."],
            ["/hisler", "😊 Hisslərim", "Hissləri adlandır və özünü sakitləşdirmə yollarını gör."],
            ["/sakit", "🌿 Sakit künc", "Nəfəs, vizual taymer, baloncuklar, sakit rənglər."],
            ["/hekayeler", "📖 Hekayələr", "Həkim, məktəb, növbə, saç kəsdirmək kimi vəziyyətlər üçün sosial hekayələr."],
            ["/mukafat", "⭐ Ulduzlarım", "Token lövhəsi: ulduz topla, mükafat qazan."],
          ].map(([href, t, d]) => (
            <li key={href}>
              <Link href={href} className="block rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200 hover:bg-indigo-50">
                <span className="font-extrabold">{t}</span>
                <span className="block text-sm text-slate-600">{d}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-amber-50 p-5 ring-1 ring-amber-200">
        <h2 className="mb-3 text-2xl font-black">💡 Valideyn və müəllimlər üçün məsləhətlər</h2>
        <ul className="list-disc space-y-2 pl-6 text-lg">
          {TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-2 text-2xl font-black">🔐 Məxfilik</h2>
        <p className="text-slate-700">
          Məlumatlar yalnız bu tətbiqin verilənlər bazasında saxlanılır. Valideyn paneli PIN ilə qorunur. Səs yazıları
          və şəkillər yalnız sizin yaratdığınız kartlarda istifadə olunur.
        </p>
      </section>

      <p className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-600">⚠️ {DISCLAIMER}</p>
    </div>
  );
}
