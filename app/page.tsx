"use client";
import { useState, useEffect } from "react";
import { Sun, Moon, ArrowLeftRight, Copy, Check } from "lucide-react";

export default function Home() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [source, setSource] = useState("en");
  const [target, setTarget] = useState("fr");
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(false);
  const [copied, setCopied] = useState(false);

  const handelCopy=()=>{
    navigator.clipboard.writeText(translated)
    setCopied(true)
      setTimeout(() => setCopied(false), 1000);
  }

 const langues = [
  { lib: "Anglais", code: "en" },
  { lib: "Français", code: "fr" },
  { lib: "Espagnol", code: "es" },
  { lib: "Arabe", code: "ar" },
  { lib: "Allemand", code: "de" },
  { lib: "Italien", code: "it" },
  { lib: "Portugais", code: "pt" },
  { lib: "Russe", code: "ru" },
  { lib: "Chinois (Simplifié)", code: "zh-CN" },
  { lib: "Japonais", code: "ja" },
];


 const placeholderTexts: Record<string, string> = {
  fr: "La traduction apparaîtra ici...",
  en: "The translation will appear here...",
  es: "La traducción aparecerá aquí...",
  ar: "ستظهر الترجمة هنا...",
  de: "Die Übersetzung wird hier erscheinen...",
  it: "La traduzione apparirà qui...",
  pt: "A tradução aparecerá aqui...",
  ru: "Перевод появится здесь...",
  "zh-CN": "翻译将在这里显示...",
  ja: "翻訳はここに表示されます...",
};

const loadingTexts: Record<string, string> = {
  fr: "⏳ Traduction en cours...",
  en: "⏳ Translation in progress...",
  es: "⏳ Traducción en curso...",
  ar: "⏳ الترجمة جارية...",
  de: "⏳ Übersetzung wird geladen...",
  it: "⏳ Traduzione in corso...",
  pt: "⏳ Tradução em andamento...",
  ru: "⏳ Перевод загружается...",
  "zh-CN": "⏳ 翻译进行中...",
  ja: "⏳ 翻訳中...",
};

const placeholderTextArea: Record<string, string> = {
  fr: "Tape ta phrase ici...",
  en: "Type your sentence here...",
  es: "Escribe tu frase aquí...",
  ar: "اكتب عبارتك هنا...",
  de: "Geben Sie hier Ihren Satz ein...",
  it: "Digita qui la tua frase...",
  pt: "Digite sua frase aqui...",
  ru: "Введите ваше предложение здесь...",
  "zh-CN": "在这里输入你的句子...",
  ja: "ここに文章を入力してください...",
};



  // 🌍 Traduction auto
  useEffect(() => {
    if (!text.trim()) {
      setTranslated("");
      setLoading(false);
      return;
    }

    const delay = setTimeout(async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
            text
          )}&langpair=${source}|${target}`
        );
        const data = await res.json();
        setTranslated(data.responseData.translatedText);
      } catch {
        setTranslated("❌ Erreur de traduction");
      } finally {
        setLoading(false);
      }
    }, 600);

    return () => clearTimeout(delay);
  }, [text, source, target]);

  // 🔁 Inverser les langues
  const swapLanguages = () => {
    setSource(target);
    setTarget(source);
    // setTranslated(text);
    setText(translated)
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-6 transition-colors duration-300 ${
        dark ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="flex items-center justify-between w-full max-w-5xl mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">🌍 Translate App</h1>
        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition"
        >
          {dark ? <Sun size={22} /> : <Moon size={22} />}
        </button>
      </div>
{/* Sélecteurs langues + swap */}
<div className="flex flex-wrap items-center justify-center gap-3 mb-6">
  <select
    value={source}
    onChange={(e) => setSource(e.target.value)}
    className={`p-2 w-28 sm:w-40 md:w-48 border rounded transition-colors text-sm sm:text-base
      ${dark
        ? "bg-gray-800 border-gray-700 text-gray-100"
        : "bg-white border-gray-300 text-gray-900"
      }`}
  >
    {langues
      .filter((l) => l.code !== target)
      .map((l) => (
        <option
          key={l.code}
          value={l.code}
          className="w-24 xs:w-28 sm:w-40 md:w-48"
        >
          {l.lib}
        </option>
      ))}
  </select>

  <button
    onClick={swapLanguages}
    className="p-2 rounded bg-blue-500 text-white hover:bg-blue-600 transform transition-transform duration-300 hover:rotate-180"
    title="Inverser les langues"
  >
    <ArrowLeftRight size={18} />
  </button>

  <select
    value={target}
    onChange={(e) => setTarget(e.target.value)}
    className={`p-2 w-28 sm:w-40 md:w-48 border rounded transition-colors text-sm sm:text-base
      ${dark
        ? "bg-gray-800 border-gray-700 text-gray-100"
        : "bg-white border-gray-300 text-gray-900"
      }`}
  >
    {langues
      .filter((l) => l.code !== source)
      .map((l) => (
        <option
          key={l.code}
          value={l.code}
          className="w-24 xs:w-28 sm:w-40 md:w-48"
        >
          {l.lib}
        </option>
      ))}
  </select>
</div>



     {/* 🧠 Zone de texte + résultat côte à côte en grand écran */}
<div className="flex flex-col md:flex-row gap-6 w-full max-w-5xl">

  {/* 📝 Zone de saisie */}
  <div className="relative flex-1">
    <textarea
      value={text}
      onInput={(e) => setText((e.target as HTMLTextAreaElement).value)}
      placeholder={placeholderTextArea[source]}
      className={`w-full h-48 p-3 pr-10 border rounded resize-none transition-colors ${
        dark
          ? "bg-gray-800 border-gray-700 text-gray-100"
          : "bg-white border-gray-300 text-gray-900"
      }`}
    />

    {/* ❌ Bouton pour effacer le texte */}
    {text && (
      <button
        onClick={() => setText("")}
        className={`absolute top-3 right-3 text-lg cursor-pointer font-bold transition-colors ${
          dark
            ? "text-gray-400 hover:text-red-400"
            : "text-gray-600 hover:text-red-500"
        }`}
        title="Effacer le texte"
      >
        ×
      </button>
    )}
  </div>

{/* 🌍 Bloc traduction */}
<div
  className={`relative flex-1 p-4 rounded shadow border transition-colors ${
    dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"
  }`}
>
  {translated && (
    <button
      onClick={handelCopy}
      className={`absolute top-2 right-2 text-sm px-3 py-1 rounded cursor-pointer flex items-center justify-center transition ${
        dark
          ? "bg-gray-700 hover:bg-gray-600 text-gray-200"
          : "bg-gray-200 hover:bg-gray-300 text-gray-800"
      }`}
    >
      {copied ?  <Check size={16} /> : <Copy size={16} />}
    </button>
  )}

  {loading ? (
    <p className="text-blue-500 animate-pulse mr-6 ">{loadingTexts[target]}</p>
  ) : translated ? (
    <p className="mr-6">{translated}</p>
  ) : (
    <p className="text-gray-400 italic ">{placeholderTexts[target]}</p>
  )}
</div>


</div>

    </div>
  );
}
