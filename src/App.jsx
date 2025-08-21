import { useState } from "react";
import "./App.css";

function Translator() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [targetLang, setTargetLang] = useState("en");
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    if (!inputText) return;
    setLoading(true);
    try {
      const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        inputText
      )}&langpair=uz|${targetLang}`;

      const res = await fetch(apiUrl);
      const data = await res.json();

      setTranslatedText(data.responseData.translatedText);
    } catch (err) {
      setTranslatedText("⚠️ Translation error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="translator-wrapper">
      <div className="translator-card">
        <h2 className="title">🌐 Uzbek Translator</h2>
        <textarea
          placeholder="Type your text in Uzbek..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        ></textarea>

        <div className="controls">
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
          >
            <option value="en">English</option>
            <option value="ru">Русский</option>
            <option value="uz">O‘zbekcha</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="it">Italiano</option>
            <option value="pt">Português</option>
            <option value="tr">Türkçe</option>
            <option value="kk">Қазақша</option>
            <option value="ky">Кыргызча</option>
            <option value="tg">Тоҷикӣ</option>
            <option value="zh">中文 (Chinese)</option>
            <option value="ja">日本語 (Japanese)</option>
            <option value="ko">한국어 (Korean)</option>
            <option value="ar">العربية (Arabic)</option>
            <option value="fa">فارسی (Persian)</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="bn">বাংলা (Bengali)</option>
            <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
            <option value="ur">اردو (Urdu)</option>
            <option value="he">עברית (Hebrew)</option>
            <option value="el">Ελληνικά (Greek)</option>
            <option value="pl">Polski</option>
            <option value="uk">Українська</option>
            <option value="cs">Čeština (Czech)</option>
            <option value="sk">Slovenčina (Slovak)</option>
            <option value="sr">Српски (Serbian)</option>
            <option value="hr">Hrvatski (Croatian)</option>
            <option value="ro">Română (Romanian)</option>
            <option value="hu">Magyar (Hungarian)</option>
            <option value="sv">Svenska (Swedish)</option>
            <option value="no">Norsk (Norwegian)</option>
            <option value="da">Dansk (Danish)</option>
            <option value="fi">Suomi (Finnish)</option>
            <option value="nl">Nederlands (Dutch)</option>
            <option value="id">Bahasa Indonesia</option>
            <option value="ms">Bahasa Melayu</option>
            <option value="th">ไทย (Thai)</option>
            <option value="vi">Tiếng Việt</option>
          </select>
          <button onClick={handleTranslate}>Translate</button>
        </div>

        {loading ? (
          <p className="loading">⏳ Translating...</p>
        ) : (
          translatedText && <div className="output">{translatedText}</div>
        )}
      </div>
    </div>
  );
}

export default Translator;
