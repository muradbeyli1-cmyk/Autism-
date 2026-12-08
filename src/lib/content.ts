// Autism+ daxili məzmun: söz kartları, kateqoriyalar, hekayələr, hisslər və s.

export type Pos = "pronoun" | "verb" | "noun" | "adj" | "social" | "misc";

export type BuiltinCard = {
  id: string;
  label: string;
  emoji: string;
  cat: string;
  pos: Pos;
  phrase?: string; // "Tez cümlələr" üçün tam cümlə
};

export type Category = {
  id: string;
  name: string;
  emoji: string;
  color: string; // tailwind bg class for tab
};

// Fitzgerald açarı: söz növünə görə rəng
export const POS_STYLE: Record<Pos, { border: string; bg: string; name: string }> = {
  pronoun: { border: "border-yellow-400", bg: "bg-yellow-50", name: "Şəxs" },
  verb: { border: "border-green-500", bg: "bg-green-50", name: "Hərəkət" },
  noun: { border: "border-orange-400", bg: "bg-orange-50", name: "Əşya" },
  adj: { border: "border-sky-400", bg: "bg-sky-50", name: "Xüsusiyyət" },
  social: { border: "border-pink-400", bg: "bg-pink-50", name: "Sosial" },
  misc: { border: "border-slate-300", bg: "bg-white", name: "Digər" },
};

// ---------- AAC (Danış) kateqoriyaları ----------
export const TALK_CATEGORIES: Category[] = [
  { id: "cumleler", name: "Tez cümlələr", emoji: "💬", color: "bg-rose-100" },
  { id: "esas", name: "Əsas sözlər", emoji: "⭐", color: "bg-yellow-100" },
  { id: "ehtiyac", name: "Ehtiyaclar", emoji: "🚽", color: "bg-sky-100" },
  { id: "yemek", name: "Yemək-içmək", emoji: "🍎", color: "bg-orange-100" },
  { id: "hisler", name: "Hisslər", emoji: "😊", color: "bg-pink-100" },
  { id: "fealiyyet", name: "Fəaliyyət", emoji: "🏃", color: "bg-green-100" },
  { id: "insanlar", name: "İnsanlar", emoji: "👨‍👩‍👧", color: "bg-purple-100" },
  { id: "yerler", name: "Yerlər", emoji: "🏠", color: "bg-teal-100" },
  { id: "menim", name: "Mənim kartlarım", emoji: "📷", color: "bg-indigo-100" },
];

// ---------- Öyrən kateqoriyaları ----------
export const LEARN_CATEGORIES: Category[] = [
  { id: "yemek", name: "Yeməklər", emoji: "🍎", color: "bg-orange-100" },
  { id: "heyvan", name: "Heyvanlar", emoji: "🐱", color: "bg-amber-100" },
  { id: "reng", name: "Rənglər", emoji: "🎨", color: "bg-pink-100" },
  { id: "beden", name: "Bədən üzvləri", emoji: "🖐️", color: "bg-rose-100" },
  { id: "esya", name: "Əşyalar", emoji: "⚽", color: "bg-sky-100" },
  { id: "neqliyyat", name: "Nəqliyyat", emoji: "🚗", color: "bg-teal-100" },
  { id: "insanlar", name: "İnsanlar", emoji: "👨‍👩‍👧", color: "bg-purple-100" },
  { id: "hisler", name: "Hisslər", emoji: "😊", color: "bg-yellow-100" },
  { id: "menim", name: "Mənim kartlarım", emoji: "📷", color: "bg-indigo-100" },
];

const c = (
  id: string,
  label: string,
  emoji: string,
  cat: string,
  pos: Pos,
  phrase?: string,
): BuiltinCard => ({ id, label, emoji, cat, pos, phrase });

export const BUILTIN_CARDS: BuiltinCard[] = [
  // Tez cümlələr
  c("p-su", "Su istəyirəm", "🥛", "cumleler", "misc", "Mən su istəyirəm"),
  c("p-yemek", "Acam", "🍽️", "cumleler", "misc", "Mən acam, yemək istəyirəm"),
  c("p-tualet", "Tualet", "🚽", "cumleler", "misc", "Mən tualetə getmək istəyirəm"),
  c("p-komek", "Kömək et", "🙋", "cumleler", "misc", "Mənə kömək et, xahiş edirəm"),
  c("p-agri", "Ağrıyır", "🤕", "cumleler", "misc", "Məndə ağrı var"),
  c("p-yorgun", "Yorulmuşam", "😴", "cumleler", "misc", "Mən yorulmuşam, dincəlmək istəyirəm"),
  c("p-istemirem", "İstəmirəm", "🙅", "cumleler", "misc", "Mən bunu istəmirəm"),
  c("p-fasile", "Fasilə", "⏸️", "cumleler", "misc", "Mənə bir az fasilə lazımdır"),
  c("p-oynayaq", "Gəl oynayaq", "🧩", "cumleler", "misc", "Gəl birlikdə oynayaq"),
  c("p-sagol", "Təşəkkür", "🙏", "cumleler", "misc", "Təşəkkür edirəm"),
  c("p-salam", "Salam", "👋", "cumleler", "misc", "Salam"),
  c("p-sagol2", "Hələlik", "👋", "cumleler", "misc", "Hələlik, sağ ol"),
  c("p-sesli", "Çox səs-küylüdür", "🔊", "cumleler", "misc", "Burada çox səs-küy var, mənə xoş deyil"),
  c("p-qucaq", "Qucaqlaşaq", "🤗", "cumleler", "misc", "Məni qucaqla, xahiş edirəm"),

  // Əsas sözlər
  c("e-men", "mən", "🙋", "esas", "pronoun"),
  c("e-sen", "sən", "👉", "esas", "pronoun"),
  c("e-istiyirem", "istəyirəm", "🤲", "esas", "verb"),
  c("e-beli", "bəli", "✅", "esas", "social"),
  c("e-xeyr", "xeyr", "❌", "esas", "social"),
  c("e-daha", "daha çox", "➕", "esas", "adj"),
  c("e-bitdi", "bitdi", "🏁", "esas", "adj"),
  c("e-komek", "kömək", "🆘", "esas", "verb"),
  c("e-beyenirem", "xoşuma gəlir", "👍", "esas", "verb"),
  c("e-beyenmirem", "xoşuma gəlmir", "👎", "esas", "verb"),
  c("e-dayan", "dayan", "✋", "esas", "verb"),
  c("e-gozle", "gözlə", "⏳", "esas", "verb"),
  c("e-ver", "ver", "🫴", "esas", "verb"),
  c("e-ac", "aç", "📂", "esas", "verb"),
  c("e-bu", "bu", "👇", "esas", "misc"),
  c("e-xahis", "xahiş edirəm", "🙏", "esas", "social"),

  // Ehtiyaclar
  c("h-tualet", "tualet", "🚽", "ehtiyac", "noun"),
  c("h-su", "su içmək", "🚰", "ehtiyac", "verb"),
  c("h-ac", "acam", "😋", "ehtiyac", "adj"),
  c("h-susuz", "susuzam", "🥤", "ehtiyac", "adj"),
  c("h-yorgun", "yorğunam", "🥱", "ehtiyac", "adj"),
  c("h-agri", "ağrıyır", "🤕", "ehtiyac", "adj"),
  c("h-isti", "istidir", "🥵", "ehtiyac", "adj"),
  c("h-soyuq", "soyuqdur", "🥶", "ehtiyac", "adj"),
  c("h-yat", "yatmaq", "🛏️", "ehtiyac", "verb"),
  c("h-yuyun", "əl yumaq", "🧼", "ehtiyac", "verb"),
  c("h-geyim", "geyinmək", "👕", "ehtiyac", "verb"),
  c("h-sakit", "sakit yer", "🤫", "ehtiyac", "noun"),

  // Yemək-içmək
  c("y-su", "su", "💧", "yemek", "noun"),
  c("y-sud", "süd", "🥛", "yemek", "noun"),
  c("y-cay", "çay", "🍵", "yemek", "noun"),
  c("y-sire", "şirə", "🧃", "yemek", "noun"),
  c("y-corek", "çörək", "🍞", "yemek", "noun"),
  c("y-alma", "alma", "🍎", "yemek", "noun"),
  c("y-banan", "banan", "🍌", "yemek", "noun"),
  c("y-uzum", "üzüm", "🍇", "yemek", "noun"),
  c("y-yumurta", "yumurta", "🥚", "yemek", "noun"),
  c("y-pendir", "pendir", "🧀", "yemek", "noun"),
  c("y-plov", "plov", "🍚", "yemek", "noun"),
  c("y-sorba", "şorba", "🍲", "yemek", "noun"),
  c("y-makaron", "makaron", "🍝", "yemek", "noun"),
  c("y-peçenye", "peçenye", "🍪", "yemek", "noun"),
  c("y-dondurma", "dondurma", "🍦", "yemek", "noun"),
  c("y-kartof", "kartof", "🥔", "yemek", "noun"),
  c("y-pomidor", "pomidor", "🍅", "yemek", "noun"),
  c("y-xiyar", "xiyar", "🥒", "yemek", "noun"),
  c("y-portagal", "portağal", "🍊", "yemek", "noun"),
  c("y-qarpiz", "qarpız", "🍉", "yemek", "noun"),

  // Hisslər
  c("s-sad", "şadam", "😊", "hisler", "adj"),
  c("s-kedr", "kədərliyəm", "😢", "hisler", "adj"),
  c("s-qezeb", "əsəbiyəm", "😠", "hisler", "adj"),
  c("s-qorx", "qorxuram", "😨", "hisler", "adj"),
  c("s-heyecan", "həyəcanlıyam", "🤩", "hisler", "adj"),
  c("s-teeccub", "təəccübləndim", "😮", "hisler", "adj"),
  c("s-sakit", "sakitəm", "😌", "hisler", "adj"),
  c("s-yorgun", "yorğunam", "😴", "hisler", "adj"),
  c("s-sevirem", "sevirəm", "❤️", "hisler", "verb"),
  c("s-darixdim", "darıxdım", "😑", "hisler", "adj"),

  // Fəaliyyət
  c("f-oyna", "oynamaq", "🧸", "fealiyyet", "verb"),
  c("f-ciz", "rəsm çəkmək", "🖍️", "fealiyyet", "verb"),
  c("f-oxu", "kitab oxumaq", "📖", "fealiyyet", "verb"),
  c("f-dinle", "musiqi dinləmək", "🎵", "fealiyyet", "verb"),
  c("f-mult", "mult izləmək", "📺", "fealiyyet", "verb"),
  c("f-gez", "gəzmək", "🚶", "fealiyyet", "verb"),
  c("f-qac", "qaçmaq", "🏃", "fealiyyet", "verb"),
  c("f-ye", "yemək", "🍴", "fealiyyet", "verb"),
  c("f-ic", "içmək", "🥤", "fealiyyet", "verb"),
  c("f-reqs", "rəqs etmək", "💃", "fealiyyet", "verb"),
  c("f-top", "top oynamaq", "⚽", "fealiyyet", "verb"),
  c("f-yuyun", "çimmək", "🛁", "fealiyyet", "verb"),
  c("f-sali", "yelləncək", "🎠", "fealiyyet", "noun"),
  c("f-puzzle", "tapmaca", "🧩", "fealiyyet", "noun"),

  // İnsanlar
  c("i-ana", "ana", "👩", "insanlar", "noun"),
  c("i-ata", "ata", "👨", "insanlar", "noun"),
  c("i-nene", "nənə", "👵", "insanlar", "noun"),
  c("i-baba", "baba", "👴", "insanlar", "noun"),
  c("i-bacı", "bacı", "👧", "insanlar", "noun"),
  c("i-qardas", "qardaş", "👦", "insanlar", "noun"),
  c("i-muellim", "müəllim", "🧑‍🏫", "insanlar", "noun"),
  c("i-dost", "dost", "🧒", "insanlar", "noun"),
  c("i-hekim", "həkim", "🧑‍⚕️", "insanlar", "noun"),
  c("i-bebek", "körpə", "👶", "insanlar", "noun"),

  // Yerlər
  c("l-ev", "ev", "🏠", "yerler", "noun"),
  c("l-mekteb", "məktəb", "🏫", "yerler", "noun"),
  c("l-park", "park", "🌳", "yerler", "noun"),
  c("l-magaza", "mağaza", "🛒", "yerler", "noun"),
  c("l-hekim", "xəstəxana", "🏥", "yerler", "noun"),
  c("l-masin", "maşın", "🚗", "yerler", "noun"),
  c("l-otaq", "otaq", "🛋️", "yerler", "noun"),
  c("l-hovuz", "hovuz", "🏊", "yerler", "noun"),
  c("l-meydanca", "oyun meydançası", "🛝", "yerler", "noun"),
  c("l-mətbəx", "mətbəx", "🍳", "yerler", "noun"),

  // Öyrən-yalnız kateqoriyalar
  c("a-pisik", "pişik", "🐱", "heyvan", "noun"),
  c("a-it", "it", "🐶", "heyvan", "noun"),
  c("a-qus", "quş", "🐦", "heyvan", "noun"),
  c("a-baliq", "balıq", "🐟", "heyvan", "noun"),
  c("a-at", "at", "🐴", "heyvan", "noun"),
  c("a-inek", "inək", "🐮", "heyvan", "noun"),
  c("a-toyuq", "toyuq", "🐔", "heyvan", "noun"),
  c("a-qoyun", "qoyun", "🐑", "heyvan", "noun"),
  c("a-ayi", "ayı", "🐻", "heyvan", "noun"),
  c("a-dovsan", "dovşan", "🐰", "heyvan", "noun"),
  c("a-fil", "fil", "🐘", "heyvan", "noun"),
  c("a-aslan", "aslan", "🦁", "heyvan", "noun"),

  c("r-qirmizi", "qırmızı", "🔴", "reng", "adj"),
  c("r-mavi", "mavi", "🔵", "reng", "adj"),
  c("r-sari", "sarı", "🟡", "reng", "adj"),
  c("r-yasil", "yaşıl", "🟢", "reng", "adj"),
  c("r-narinci", "narıncı", "🟠", "reng", "adj"),
  c("r-benovse", "bənövşəyi", "🟣", "reng", "adj"),
  c("r-qara", "qara", "⚫", "reng", "adj"),
  c("r-ag", "ağ", "⚪", "reng", "adj"),
  c("r-qehveyi", "qəhvəyi", "🟤", "reng", "adj"),

  c("b-goz", "göz", "👁️", "beden", "noun"),
  c("b-qulaq", "qulaq", "👂", "beden", "noun"),
  c("b-burun", "burun", "👃", "beden", "noun"),
  c("b-agiz", "ağız", "👄", "beden", "noun"),
  c("b-el", "əl", "✋", "beden", "noun"),
  c("b-ayaq", "ayaq", "🦶", "beden", "noun"),
  c("b-dil", "dil", "👅", "beden", "noun"),
  c("b-dis", "diş", "🦷", "beden", "noun"),

  c("z-top", "top", "⚽", "esya", "noun"),
  c("z-kitab", "kitab", "📖", "esya", "noun"),
  c("z-qelem", "qələm", "✏️", "esya", "noun"),
  c("z-stul", "stul", "🪑", "esya", "noun"),
  c("z-canta", "çanta", "🎒", "esya", "noun"),
  c("z-saat", "saat", "⏰", "esya", "noun"),
  c("z-telefon", "telefon", "📱", "esya", "noun"),
  c("z-achar", "açar", "🔑", "esya", "noun"),
  c("z-qasiq", "qaşıq", "🥄", "esya", "noun"),
  c("z-ayaqqabi", "ayaqqabı", "👟", "esya", "noun"),
  c("z-papaq", "papaq", "🧢", "esya", "noun"),
  c("z-cetir", "çətir", "☂️", "esya", "noun"),
  c("z-ulduz", "ulduz", "⭐", "esya", "noun"),
  c("z-balon", "balon", "🎈", "esya", "noun"),

  c("n-masin", "maşın", "🚗", "neqliyyat", "noun"),
  c("n-avtobus", "avtobus", "🚌", "neqliyyat", "noun"),
  c("n-qatar", "qatar", "🚆", "neqliyyat", "noun"),
  c("n-teyyare", "təyyarə", "✈️", "neqliyyat", "noun"),
  c("n-velosiped", "velosiped", "🚲", "neqliyyat", "noun"),
  c("n-gemi", "gəmi", "🚢", "neqliyyat", "noun"),
  c("n-velosiped2", "motosiklet", "🏍️", "neqliyyat", "noun"),
  c("n-traktor", "traktor", "🚜", "neqliyyat", "noun"),
];

// Öyrən bölməsində "insanlar", "hisler", "yemek" kartlarını da göstəririk
export function getLearnCards(cat: string): BuiltinCard[] {
  return BUILTIN_CARDS.filter((x) => x.cat === cat && !x.id.startsWith("p-"));
}

export function getTalkCards(cat: string): BuiltinCard[] {
  return BUILTIN_CARDS.filter((x) => x.cat === cat);
}

// Oyun üçün bütün şəkilli kartlar (şəxs əvəzlikləri və sosial sözlər çıxarılıb)
export const GAME_POOL: BuiltinCard[] = (() => {
  const seen = new Set<string>();
  return BUILTIN_CARDS.filter((x) => {
    if (!["yemek", "heyvan", "reng", "beden", "esya", "neqliyyat", "insanlar"].includes(x.cat)) return false;
    if (seen.has(x.label)) return false;
    seen.add(x.label);
    return true;
  });
})();

// ---------- Hisslər ----------
export type Emotion = {
  id: string;
  name: string;
  emoji: string;
  color: string;
  tips: { text: string; emoji: string }[];
};

export const EMOTIONS: Emotion[] = [
  {
    id: "sad",
    name: "Şad",
    emoji: "😊",
    color: "bg-yellow-100 border-yellow-300",
    tips: [
      { text: "Gülümsəyə bilərəm", emoji: "😁" },
      { text: "Sevdiyim adama danışa bilərəm", emoji: "🗣️" },
      { text: "Rəqs edə bilərəm", emoji: "💃" },
    ],
  },
  {
    id: "kedr",
    name: "Kədərli",
    emoji: "😢",
    color: "bg-blue-100 border-blue-300",
    tips: [
      { text: "Qucaq istəyə bilərəm", emoji: "🤗" },
      { text: "Yavaş-yavaş nəfəs alıram", emoji: "🌬️" },
      { text: "Sevimli oyuncağımı qucaqlayıram", emoji: "🧸" },
    ],
  },
  {
    id: "qezeb",
    name: "Əsəbi",
    emoji: "😠",
    color: "bg-red-100 border-red-300",
    tips: [
      { text: "“Dayan” deyə bilərəm", emoji: "✋" },
      { text: "Dərindən nəfəs alıram", emoji: "🌬️" },
      { text: "Sakit küncə gedirəm", emoji: "🤫" },
      { text: "Yastığı sıxıram", emoji: "🛋️" },
    ],
  },
  {
    id: "qorx",
    name: "Qorxmuş",
    emoji: "😨",
    color: "bg-purple-100 border-purple-300",
    tips: [
      { text: "Böyüyə yaxınlaşıram", emoji: "👩" },
      { text: "Gözlərimi yumuram və nəfəs alıram", emoji: "😌" },
      { text: "“Kömək et” deyirəm", emoji: "🙋" },
    ],
  },
  {
    id: "heyecan",
    name: "Həyəcanlı",
    emoji: "🤩",
    color: "bg-orange-100 border-orange-300",
    tips: [
      { text: "Əllərimi yelləyirəm", emoji: "👋" },
      { text: "Üç dəfə dərin nəfəs alıram", emoji: "🌬️" },
      { text: "Dostumla bölüşürəm", emoji: "🧒" },
    ],
  },
  {
    id: "yorgun",
    name: "Yorğun",
    emoji: "😴",
    color: "bg-indigo-100 border-indigo-300",
    tips: [
      { text: "Dincələ bilərəm", emoji: "🛏️" },
      { text: "Su içirəm", emoji: "🥤" },
      { text: "Sakit musiqi dinləyirəm", emoji: "🎧" },
    ],
  },
  {
    id: "teeccub",
    name: "Təəccüblənmiş",
    emoji: "😮",
    color: "bg-teal-100 border-teal-300",
    tips: [
      { text: "Nə olduğunu soruşa bilərəm", emoji: "❓" },
      { text: "Bir az gözləyirəm", emoji: "⏳" },
    ],
  },
  {
    id: "sakit",
    name: "Sakit",
    emoji: "😌",
    color: "bg-green-100 border-green-300",
    tips: [
      { text: "Bu çox yaxşıdır!", emoji: "👍" },
      { text: "Sevdiyim işi edirəm", emoji: "🧩" },
    ],
  },
];

// ---------- Sosial hekayələr (Carol Gray metodikası əsasında) ----------
export type Story = {
  id: string;
  title: string;
  emoji: string;
  color: string;
  steps: { text: string; emoji: string }[];
};

export const STORIES: Story[] = [
  {
    id: "hekim",
    title: "Həkimə gedirəm",
    emoji: "🏥",
    color: "from-sky-200 to-blue-100",
    steps: [
      { text: "Bu gün mən həkimə gedirəm.", emoji: "🏥" },
      { text: "Həkim mənə kömək edən insandır.", emoji: "🧑‍⚕️" },
      { text: "Növbəmi gözləyirəm. Gözləmək çətin ola bilər, amma mən bacararam.", emoji: "⏳" },
      { text: "Həkim qulağıma və boğazıma baxa bilər. Ağrımır.", emoji: "👂" },
      { text: "Həkim “Afərin” deyəcək.", emoji: "👏" },
      { text: "Sonra evə qayıdıram və özümə qürur duyuram.", emoji: "🏠" },
    ],
  },
  {
    id: "mekteb",
    title: "Məktəbə gedirəm",
    emoji: "🏫",
    color: "from-yellow-200 to-orange-100",
    steps: [
      { text: "Səhər oyanıram və geyinirəm.", emoji: "👕" },
      { text: "Çantamı götürürəm.", emoji: "🎒" },
      { text: "Məktəbə gəlirəm. Müəllimə “Salam” deyirəm.", emoji: "🧑‍🏫" },
      { text: "Sinifdə dostlarım var. Birlikdə öyrənirik.", emoji: "🧒" },
      { text: "Çətin olanda “Kömək et” deyə bilərəm.", emoji: "🙋" },
      { text: "Dərs bitəndə evə gedirəm.", emoji: "🏠" },
    ],
  },
  {
    id: "nobet",
    title: "Növbə gözləyirəm",
    emoji: "⏳",
    color: "from-green-200 to-emerald-100",
    steps: [
      { text: "Bəzən çox adam olur və növbə gözləməliyəm.", emoji: "👥" },
      { text: "Növbə gözləmək adi haldır.", emoji: "🚶" },
      { text: "Gözləyərkən dərindən nəfəs ala bilərəm.", emoji: "🌬️" },
      { text: "Mən sayı sayıram və ya sakit dayanıram.", emoji: "🔢" },
      { text: "Növbə mənə çatanda çox şad oluram!", emoji: "🎉" },
    ],
  },
  {
    id: "salam",
    title: "Salamlaşıram",
    emoji: "👋",
    color: "from-pink-200 to-rose-100",
    steps: [
      { text: "İnsanlarla görüşəndə salamlaşırıq.", emoji: "🧑" },
      { text: "Mən əlimi yellədə bilərəm.", emoji: "👋" },
      { text: "“Salam” deyə bilərəm.", emoji: "💬" },
      { text: "Sonra o da mənə salam verir və mən xoşbəxt oluram.", emoji: "😊" },
      { text: "Getməzdən əvvəl “Hələlik” deyirəm.", emoji: "🤝" },
    ],
  },
  {
    id: "tualet",
    title: "Tualetdən istifadə",
    emoji: "🚽",
    color: "from-teal-200 to-cyan-100",
    steps: [
      { text: "Mənə tualet lazım olanda tualetə gedirəm.", emoji: "🚽" },
      { text: "Qapını bağlayıram.", emoji: "🚪" },
      { text: "Tualetdən istifadə edirəm.", emoji: "✅" },
      { text: "Suyu buraxıram.", emoji: "🚿" },
      { text: "Əllərimi sabunla yuyuram.", emoji: "🧼" },
      { text: "Əllərimi qurulayıram. Afərin!", emoji: "👏" },
    ],
  },
  {
    id: "sacalma",
    title: "Saç kəsdirirəm",
    emoji: "✂️",
    color: "from-purple-200 to-indigo-100",
    steps: [
      { text: "Saçım uzananda bərbərə gedirəm.", emoji: "💈" },
      { text: "Kresloda otururam.", emoji: "💺" },
      { text: "Maşın səs çıxara bilər. Bu normaldır.", emoji: "🔊" },
      { text: "Qulaqlarımı sıxmaq istəsəm, “Fasilə” deyə bilərəm.", emoji: "✋" },
      { text: "Saçım qısa və səliqəli olur. Afərin!", emoji: "😊" },
    ],
  },
  {
    id: "sesler",
    title: "Yüksək səs eşidəndə",
    emoji: "🔊",
    color: "from-red-200 to-orange-100",
    steps: [
      { text: "Bəzən yüksək səslər olur. Məsələn, siren və ya alqış.", emoji: "🔊" },
      { text: "Bu səslər məni qorxuda bilər, amma təhlükəli deyil.", emoji: "😨" },
      { text: "Qulaqlıq taxa bilərəm.", emoji: "🎧" },
      { text: "Sakit yerə gedə bilərəm.", emoji: "🤫" },
      { text: "Dərindən nəfəs alıram və sakitləşirəm.", emoji: "😌" },
    ],
  },
];

// ---------- Gündəlik cədvəl şablonları ----------
export type ScheduleTemplate = { id: string; name: string; items: { title: string; emoji: string; time: string }[] };

export const SCHEDULE_TEMPLATES: ScheduleTemplate[] = [
  {
    id: "seher",
    name: "Səhər rutini",
    items: [
      { title: "Oyanıram", emoji: "⏰", time: "07:30" },
      { title: "Tualet", emoji: "🚽", time: "07:40" },
      { title: "Üzümü yuyuram", emoji: "🧼", time: "07:45" },
      { title: "Dişlərimi fırçalayıram", emoji: "🪥", time: "07:50" },
      { title: "Geyinirəm", emoji: "👕", time: "08:00" },
      { title: "Səhər yeməyi", emoji: "🥣", time: "08:15" },
    ],
  },
  {
    id: "mekteb",
    name: "Məktəb günü",
    items: [
      { title: "Çantamı yığıram", emoji: "🎒", time: "08:30" },
      { title: "Məktəbə gedirəm", emoji: "🏫", time: "09:00" },
      { title: "Dərs", emoji: "📚", time: "09:30" },
      { title: "Fasilə / oyun", emoji: "🛝", time: "11:00" },
      { title: "Nahar", emoji: "🍽️", time: "13:00" },
      { title: "Evə qayıdıram", emoji: "🏠", time: "15:00" },
    ],
  },
  {
    id: "axsam",
    name: "Axşam rutini",
    items: [
      { title: "Şam yeməyi", emoji: "🍲", time: "19:00" },
      { title: "Oyun vaxtı", emoji: "🧩", time: "19:30" },
      { title: "Hamam", emoji: "🛁", time: "20:15" },
      { title: "Pijama geyinirəm", emoji: "🩳", time: "20:40" },
      { title: "Hekayə dinləyirəm", emoji: "📖", time: "20:50" },
      { title: "Yatıram", emoji: "😴", time: "21:00" },
    ],
  },
];

// ---------- Profil avatarları ----------
export const AVATARS = ["🦊", "🐼", "🦁", "🐯", "🐰", "🐨", "🦄", "🐸", "🐙", "🦋", "🚀", "⭐"];

export const EMOJI_PICKER = [
  "⭐", "🧸", "🚗", "🚂", "🐶", "🐱", "🍎", "🍪", "🥛", "🍦",
  "📺", "🎵", "⚽", "🧩", "🎈", "🛝", "🚿", "🛏️", "👕", "👟",
  "🏠", "🏫", "🌳", "👩", "👨", "👵", "👴", "👧", "👦", "❤️",
];

// ---------- Maraqlı məlumat: dünya təcrübəsi ----------
export const METHODS = [
  {
    emoji: "🗣️",
    title: "AAC – Alternativ kommunikasiya",
    text: "Danışmaqda çətinlik çəkən uşaqlar üçün şəkil, simvol və səs vasitəsilə ünsiyyət. Proloquo2Go, TD Snap, Cboard kimi proqramlar dünyada geniş istifadə olunur. Autism+ “Danış” bölməsi bu yanaşmaya əsaslanır.",
  },
  {
    emoji: "🃏",
    title: "PECS – Şəkil mübadiləsi",
    text: "Uşaq istədiyini şəkil kartı ilə təqdim edir. Fitzgerald rəng açarı ilə söz növləri fərqləndirilir (şəxs – sarı, hərəkət – yaşıl, əşya – narıncı, xüsusiyyət – mavi, sosial – çəhrayı).",
  },
  {
    emoji: "📅",
    title: "Vizual cədvəl (TEACCH)",
    text: "Gündəlik fəaliyyətlərin şəkillərlə göstərilməsi gözlənilməzliyi azaldır, narahatlığı və qəzəb tutmalarını minimuma endirir. “Əvvəl – Sonra” lövhəsi bu üsulun sadə formasıdır.",
  },
  {
    emoji: "📖",
    title: "Sosial hekayələr (Carol Gray)",
    text: "Yeni və ya çətin vəziyyətlər (həkim, saç kəsdirmək, növbə) qısa, aydın hekayələrlə əvvəlcədən izah olunur. Uşaq nə olacağını bildikdə daha sakit olur.",
  },
  {
    emoji: "⭐",
    title: "ABA və mükafat sistemi",
    text: "Müsbət təşviq: istənilən davranışdan sonra uşaq ulduz (token) qazanır, kifayət qədər ulduz topladıqda sevdiyi mükafatı əldə edir. Tolkido da ABA metodunu əsas götürür.",
  },
  {
    emoji: "🎙️",
    title: "Doğma səs",
    text: "Tolkido-nun əsas ideyası: uşaq ana-ata və ya müəllimin səsini daha rahat qəbul edir. Autism+ “Mənim kartlarım” bölməsində öz şəklinizi və səsinizi yazaraq xüsusi kart yarada bilərsiniz.",
  },
  {
    emoji: "🌿",
    title: "Duyğu tənzimləməsi",
    text: "Nəfəs məşqləri, sakit künc, vizual taymer və hissləri adlandırmaq – öz-özünü tənzimləmə bacarıqlarını inkişaf etdirir.",
  },
];

export const TIPS = [
  "Hər gün qısa (5–10 dəqiqəlik), amma müntəzəm məşqlər uzun və yorucu dərslərdən daha təsirlidir.",
  "Uşağın səsi çıxmasa da, o ünsiyyət qurur: jest, baxış, şəkil seçmək də ünsiyyətdir. Hər cəhdi qiymətləndirin.",
  "Yeni sözü öyrədərkən kartı göstərin, sözü səsləndirin və real əşyanı da göstərin.",
  "Seçim imkanı verin: “Alma, yoxsa banan?” – bu, müstəqilliyi və motivasiyanı artırır.",
  "Dəyişiklikdən əvvəl xəbərdarlıq edin: vizual cədvəl və “Əvvəl–Sonra” lövhəsi istifadə edin.",
  "Uşaq yorulduqda və ya həddindən artıq stimul aldıqda “Sakit künc” bölməsinə yönləndirin.",
  "Mükafatı uşağın həqiqətən sevdiyi şeylərdən seçin və dərhal verin.",
];

export const DISCLAIMER =
  "Autism+ dəstəkləyici vasitədir və mütəxəssis (loqoped, defektoloq, psixoloq, həkim) tərəfindən aparılan terapiyanı əvəz etmir. Uşağınızın inkişafı ilə bağlı narahatlığınız varsa, mütəxəssisə müraciət edin.";
