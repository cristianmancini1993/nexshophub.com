// Consent Mode: advertising storage stays denied until the visitor accepts.
(function () {
  var KEY = 'df_cookie_consent';
  var TXT = {"it": ["Usiamo cookie tecnici e, solo con il tuo consenso, cookie di misurazione pubblicitaria.", "Accetta", "Rifiuta", "Maggiori informazioni"], "en": ["We use technical cookies and, only with your consent, advertising measurement cookies.", "Accept", "Reject", "Learn more"], "es": ["Usamos cookies técnicas y, solo con tu consentimiento, cookies de medición publicitaria.", "Aceptar", "Rechazar", "Más información"], "pt": ["Usamos cookies técnicos e, só com o teu consentimento, cookies de medição publicitária.", "Aceitar", "Recusar", "Mais informações"], "pl": ["Używamy technicznych plików cookie oraz, wyłącznie za Twoją zgodą, plików do pomiaru reklam.", "Akceptuję", "Odrzucam", "Więcej informacji"], "cz": ["Používáme technické cookies a pouze s vaším souhlasem cookies pro měření reklamy.", "Přijmout", "Odmítnout", "Více informací"], "sk": ["Používame technické cookies a len s vaším súhlasom cookies na meranie reklamy.", "Prijať", "Odmietnuť", "Viac informácií"], "hu": ["Technikai sütiket, és csak az Ön hozzájárulásával hirdetésmérési sütiket használunk.", "Elfogadom", "Elutasítom", "További információ"], "ro": ["Folosim cookie-uri tehnice și, numai cu acordul tău, cookie-uri de măsurare publicitară.", "Accept", "Refuz", "Mai multe informații"], "hr": ["Koristimo tehničke kolačiće i, samo uz vašu privolu, kolačiće za mjerenje oglašavanja.", "Prihvaćam", "Odbijam", "Više informacija"], "si": ["Uporabljamo tehnične piškotke in le z vašo privolitvijo piškotke za merjenje oglaševanja.", "Sprejmem", "Zavrnem", "Več informacij"], "lt": ["Naudojame techninius slapukus ir tik jums sutikus – reklamos matavimo slapukus.", "Sutinku", "Atmesti", "Daugiau informacijos"], "lv": ["Izmantojam tehniskās sīkdatnes un tikai ar jūsu piekrišanu reklāmas mērījumu sīkdatnes.", "Piekrītu", "Noraidīt", "Vairāk informācijas"], "de": ["Wir verwenden technische Cookies und, nur mit Ihrer Einwilligung, Cookies zur Werbemessung.", "Akzeptieren", "Ablehnen", "Mehr erfahren"]};
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function set(mode, v) {
    gtag('consent', mode, { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  set('default', saved === 'granted' ? 'granted' : 'denied');
  if (saved === 'granted' || saved === 'denied') return;

  document.addEventListener('DOMContentLoaded', function () {
    var geo = location.pathname.split('/')[1];
    if (!TXT[geo]) geo = 'en';
    var t = TXT[geo];
    var bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#0f172a;color:#fff;padding:1rem;z-index:100000;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1rem;font:0.875rem/1.4 sans-serif';
    var text = document.createElement('span');
    text.textContent = t[0];
    var link = document.createElement('a');
    link.href = '/' + geo + '/cookie-policy.html';
    link.textContent = t[3];
    link.style.cssText = 'color:#86efac;text-decoration:underline';
    bar.appendChild(text);
    bar.appendChild(link);
    [['denied', t[2]], ['granted', t[1]]].forEach(function (choice) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = choice[1];
      b.style.cssText = 'background:#fff;color:#0f172a;border:none;padding:0.5rem 1.25rem;border-radius:0.375rem;cursor:pointer;font-weight:700';
      b.addEventListener('click', function () {
        try { localStorage.setItem(KEY, choice[0]); } catch (e) {}
        set('update', choice[0]);
        bar.remove();
      });
      bar.appendChild(b);
    });
    document.body.appendChild(bar);
  });
})();
