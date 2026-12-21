/* =========================================================
   わんすあぽんあライド (Once Upon a Ride)
   Navigation, Hero Sparkles, Scroll Reveal & Multi-Language (i18n)
   ========================================================= */

(() => {
  'use strict';

  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  const heroSparkles = document.getElementById('heroSparkles');

  /* ---------- Multi-Language Dictionary (Add new languages here!) ---------- */
  const TRANSLATIONS = {
    ja: {
      pageTitle: 'わんすあぽんあライド | マルチプレイ可能 辞書引きライドアトラクション',
      metaDesc:
        '国際宇宙図書館のライドアトラクションに乗車して絵本の世界を大冒険！タブレットで『オバケ大全』を調べ、『ジュモン大全』でルーンを描いて放つ、マルチプレイ可能な辞書引きライドアトラクション「わんすあぽんあライド」公式サイト。',
      navConcept: 'コンセプト',
      navWorld: '世界観',
      navHowto: 'あそびかた',
      teamName: 'チーム419',
      heroEyebrow: '国際宇宙図書館・新作絵本アトラクション「くらいおうちへようこそ」',
      heroTitleSub: 'ONCE UPON A RIDE',
      heroTitleMain:
        '<span class="logo-c1">わ</span><span class="logo-c2">ん</span><span class="logo-c3">す</span><span class="logo-c4">あ</span><span class="logo-c5">ぽ</span><span class="logo-c6">ん</span><span class="logo-c7">あ</span><span class="logo-ride">ライド</span>',
      heroCatch: 'タブレットで <strong>魔導書</strong>っぽいこと<strong>全部</strong>やる!!',
      heroLead:
        '絵本型ライドに乗って、ふしぎなオバケ屋敷へ大冒険！<br />手元のタブレットで<strong>文献を調べて</strong>、<strong>ルーンを描いて</strong>魔法を放つ<br class="pc-only" />新感覚・マルチプレイ可能な辞書引きライドアトラクション。',
      badgePlatform: '🎮 アーケード（Windows画面＋タブレット）',
      badgePlayers: '👥 マルチプレイ可能',
      badgeAges: '🏰 全年齢対象',
      conceptTitle:
        '<span class="title-sub">コンセプトは……</span>タブレットで<span class="hl-yellow">魔導書</span>っぽいこと<span class="hl-yellow">全部</span>やる!!',
      exp01Badge: '体験 01',
      exp01Eyebrow: '敵の弱点をその場で「見っけ！」',
      exp01Heading: '古き良き<span class="hl-underline">攻略本</span>体験！',
      exp01Desc:
        'スクリーンに現れた不思議なオバケやギミックを見て、手元のタブレット魔導書をパラパラ検索！「こいつの弱点はこれだ！」と、その場で答えを見つけ出すワクワク感が味わえます。',
      bubbleEto: 'え〜と<br />あいつは……',
      exp02Badge: '体験 02',
      exp02Eyebrow: '皆一度は憧れる！',
      exp02Heading: '<span class="hl-underline">本を片手に技を放つ</span>体験！',
      exp02Desc:
        '見つけたジュモンのページを開いて、描かれたルーンを指でなぞって詠唱＆発射！ まるで物語の魔導士になったかのように、本を片手に魔法を放つ憧れの瞬間を体験できます。',
      bubbleKurae: 'この攻撃を<br />くらえーーー！',
      worldTitle:
        '<span class="speech-tag">国際宇宙図書館の</span><br /><span class="hl-yellow">ライドアトラクション</span>に乗車して<br /><span class="hl-cyan">絵本の世界</span>を大冒険!!',
      worldCaption: '宇宙に浮かぶ超ド級巨大図書館「国際宇宙図書館」',
      worldCardTitle: '<span class="hand-icon">☞</span> 国際宇宙図書館とは？',
      worldCardP1: '<strong class="text-red">本離れ解消施策</strong>を毎月展開する、宇宙に浮かぶ超ド級巨大図書館。',
      worldCardP2:
        '最新の目玉企画として、絵本の中をそのまま駆け抜ける新しい絵本アトラクション<br /><strong class="text-red story-highlight">「くらいおうちへようこそ」</strong><br />がスタートし、いま銀河じゅうで好評を博している――。',
      howtoTitle: '<span class="hl-yellow">あそびかた</span> &amp; アトラクションの魅力',
      bubbleKansho: '少しだけ<br />本の世界に<br />干渉できるぞ！',
      point01Heading: 'コースは自動で進行！',
      point01Desc:
        '絵本の世界に敷かれたレールに乗って、ライドが自動で進んでいきます。ただ見るだけじゃない、目の前の仕掛けやオバケに魔法で干渉しながら進む、臨場感たっぷりのライド体験！',
      duelBadge1: 'オバケ大全',
      duelText1: '解決の糸口を探して…',
      duelBadge2: 'ジュモン大全',
      duelText2: 'ルーンを描いて発射！',
      point02Heading: '調べて、描いて、狙い撃つ！',
      point02Desc:
        '「弱点は……あのページのジュモンだ！」――オバケ大全で特徴や弱点を見つけ、ジュモン大全でルーンを描いたら、放つ方向をなぞってフィールドやオバケに発射しよう！',
      bubbleShiraberu: '僕が<br />このカベ？を<br />調べる!!',
      bubbleMakasete: 'オッケー！<br />防壁のルーンで<br />守りは任せて！',
      point03Heading: '敵が出たら2人で役割分担！',
      point03Desc:
        '1人が文献で敵の正体や攻略法を調べ、もう1人が防壁のルーンで身を守る――！ マルチプレイだからこそ生まれる、とっさの掛け合いと協力プレイが最高に熱い！',
      finaleText: '🛤️ レールを進んで……<span class="hl-yellow">最深部</span>を目指そう！',
      footerLogo: '📖 わんすあぽんあライド',
      footerSub: '国際宇宙図書館 絵本アトラクション「くらいおうちへようこそ」',
      footerTop: 'トップ',
      footerCopy: '© わんすあぽんあライド Project. All Rights Reserved.'
    },

    en: {
      pageTitle: 'Once Upon a Ride | Multiplayer Grimoire Ride Attraction',
      metaDesc:
        'Board the International Space Library ride attraction and adventure through a living picture book! Look up ghosts in the Ghost Compendium and trace runes from the Spell Compendium on your tablet in the multiplayer grimoire ride attraction "Once Upon a Ride."',
      navConcept: 'Concept',
      navWorld: 'World',
      navHowto: 'How to Play',
      teamName: 'Team 419',
      heroEyebrow: 'International Space Library — New Picture-Book Ride "Welcome to the Dark House"',
      heroTitleSub: 'わんすあぽんあライド',
      heroTitleMain:
        '<span class="logo-c1">O</span><span class="logo-c2">N</span><span class="logo-c3">C</span><span class="logo-c4">E</span> <span class="logo-c5">U</span><span class="logo-c6">P</span><span class="logo-c1">O</span><span class="logo-c3">N</span> <span class="logo-c7">A</span> <span class="logo-ride">RIDE</span>',
      heroCatch: 'Do <strong>EVERYTHING</strong> a real <strong>Grimoire</strong> can do — on a tablet!!',
      heroLead:
        'Hop aboard a picture-book ride into a mysterious haunted mansion!<br /><strong>Flip through your tablet grimoire</strong> to uncover secrets and <strong>trace runes</strong> to cast spells<br class="pc-only" />in a fresh, multiplayer-ready reference-book ride attraction.',
      badgePlatform: '🎮 Arcade (Windows Screen + Tablet)',
      badgePlayers: '👥 Multiplayer Supported',
      badgeAges: '🏰 All Ages',
      conceptTitle:
        '<span class="title-sub">Our concept is...</span>Do <span class="hl-yellow">EVERYTHING</span> a real <span class="hl-yellow">Grimoire</span> can do on a tablet!!',
      exp01Badge: 'EXPERIENCE 01',
      exp01Eyebrow: 'Spot enemy weaknesses on the fly!',
      exp01Heading: 'The Classic <span class="hl-underline">Strategy Guide</span> Thrill!',
      exp01Desc:
        'Watch strange ghosts and gizmos appear on the big screen, then flip through your handheld tablet grimoire! Feel the rush of shouting "Aha! That\'s its weak spot!" right in the heat of the ride.',
      bubbleEto: 'Hmm... what\'s<br />that one...?',
      exp02Badge: 'EXPERIENCE 02',
      exp02Eyebrow: 'Every fantasy fan\'s dream!',
      exp02Heading: 'Cast Spells <span class="hl-underline">Tome in Hand</span>!',
      exp02Desc:
        'Turn to the spell page you found, trace the glowing rune with your finger, and launch your magic! Step into the shoes of a storybook mage and cast spells straight from your grimoire.',
      bubbleKurae: 'Take THIS<br />spell!!',
      worldTitle:
        '<span class="speech-tag">At the International Space Library</span><br />Board the <span class="hl-yellow">Ride Attraction</span> for a<br />Grand <span class="hl-cyan">Picture-Book</span> Adventure!!',
      worldCaption: 'The colossal floating "International Space Library"',
      worldCardTitle: '<span class="hand-icon">☞</span> What is the International Space Library?',
      worldCardP1:
        'A colossal library drifting through outer space, launching bold monthly events to <strong class="text-red">bring back the joy of reading</strong>.',
      worldCardP2:
        'Its newest headline attraction — a thrilling ride that plunges guests straight into a storybook —<br /><strong class="text-red story-highlight">"Welcome to the Dark House"</strong><br />has just opened and is taking the whole galaxy by storm...',
      howtoTitle: '<span class="hl-yellow">How to Play</span> &amp; Ride Highlights',
      bubbleKansho: 'Interact with<br />the storybook<br />world!',
      point01Heading: 'An Automated Track Ride!',
      point01Desc:
        'Your ride glides automatically along rails laid right through a picture book. Don\'t just sit back and watch—use magic to trigger contraptions and take on ghosts right in front of you!',
      duelBadge1: 'Ghost Guide',
      duelText1: 'Find the clue...',
      duelBadge2: 'Spell Book',
      duelText2: 'Trace & fire!',
      point02Heading: 'Look Up, Trace & Aim!',
      point02Desc:
        '"Its weakness is... that spell on page 4!" Discover each ghost\'s traits in the Ghost Compendium, draw the matching rune in the Spell Compendium, and swipe to fire straight at your target!',
      bubbleShiraberu: 'I\'ll look up<br />this weird<br />wall!!',
      bubbleMakasete: 'Got it!<br />I\'ll cast a<br />shield rune!',
      point03Heading: 'Split Roles When Foes Appear!',
      point03Desc:
        'One player flips through the book to uncover the enemy\'s weakness while the other raises a barrier rune to defend! Split-second teamwork makes multiplayer co-op an absolute blast!',
      finaleText: '🛤️ Ride the rails all the way to the <span class="hl-yellow">deepest chamber</span>!',
      footerLogo: '📖 Once Upon a Ride',
      footerSub: 'International Space Library — Picture-Book Attraction "Welcome to the Dark House"',
      footerTop: 'Top',
      footerCopy: '© Once Upon a Ride Project. All Rights Reserved.'
    },

    pt: {
      pageTitle: 'Once Upon a Ride | Atração Interativa de Grimório Multijogador',
      metaDesc:
        'Embarque na atração da Biblioteca Espacial Internacional e aventure-se por um livro ilustrado vivo! Pesquise fantasmas no Guia de Fantasmas e desenhe runas no Livro de Feitiços em seu tablet em "Once Upon a Ride".',
      navConcept: 'Conceito',
      navWorld: 'Mundo',
      navHowto: 'Como Jogar',
      teamName: 'Equipe 419',
      heroEyebrow: 'Biblioteca Espacial Internacional — Nova Atração "Bem-vindos à Casa Escura"',
      heroTitleSub: 'わんすあぽんあライド',
      heroTitleMain:
        '<span class="logo-c1">O</span><span class="logo-c2">N</span><span class="logo-c3">C</span><span class="logo-c4">E</span> <span class="logo-c5">U</span><span class="logo-c6">P</span><span class="logo-c1">O</span><span class="logo-c3">N</span> <span class="logo-c7">A</span> <span class="logo-ride">RIDE</span>',
      heroCatch: 'Faça <strong>TUDO</strong> o que um <strong>Grimório</strong> faz — no tablet!!',
      heroLead:
        'Embarque em um carrinho de livro ilustrado rumo a uma mansão mal-assombrada!<br /><strong>Consulte seu grimório no tablet</strong> para descobrir segredos e <strong>desenhe runas</strong> para lançar magias<br class="pc-only" />em uma atração interativa com suporte a multijogador.',
      badgePlatform: '🎮 Arcade (Tela Windows + Tablet)',
      badgePlayers: '👥 Suporte a Multijogador',
      badgeAges: '🏰 Para Todas as Idades',
      conceptTitle:
        '<span class="title-sub">Nosso conceito é...</span>Fazer <span class="hl-yellow">TUDO</span> o que um <span class="hl-yellow">Grimório</span> faz no tablet!!',
      exp01Badge: 'EXPERIÊNCIA 01',
      exp01Eyebrow: 'Descubra o ponto fraco na hora!',
      exp01Heading: 'A emoção dos antigos <span class="hl-underline">Guias de Estratégia</span>!',
      exp01Desc:
        'Veja fantasmas e mecanismos misteriosos surgirem na telona e folheie seu grimório no tablet! Sinta a empolgação de encontrar a resposta na hora: "Achei! A fraqueza dele é esta!"',
      bubbleEto: 'Hmm... qual é<br />esse aqui...?',
      exp02Badge: 'EXPERIÊNCIA 02',
      exp02Eyebrow: 'O sonho de todo fã de fantasia!',
      exp02Heading: 'Lançar magias <span class="hl-underline">com o livro em mãos</span>!',
      exp02Desc:
        'Abra a página do feitiço que você encontrou, trace a runa brilhante com o dedo e dispare sua magia! Viva o momento mágico de ser um feiticeiro lançando feitiços direto do grimório.',
      bubbleKurae: 'Toma ESSA<br />magia!!',
      worldTitle:
        '<span class="speech-tag">Na Biblioteca Espacial Internacional</span><br />Embarque na <span class="hl-yellow">Atração sobre Trilhos</span> para uma<br />grande aventura no <span class="hl-cyan">Mundo dos Livros</span>!!',
      worldCaption: 'A gigantesca "Biblioteca Espacial Internacional" flutuando no espaço',
      worldCardTitle: '<span class="hand-icon">☞</span> O que é a Biblioteca Espacial Internacional?',
      worldCardP1:
        'Uma biblioteca gigantesca flutuando no espaço que lança eventos mensais para <strong class="text-red">aproximar as pessoas da leitura</strong>.',
      worldCardP2:
        'Sua mais nova atração principal — um passeio incrível que mergulha os visitantes direto dentro de um livro ilustrado —<br /><strong class="text-red story-highlight">"Bem-vindos à Casa Escura"</strong><br />acabou de estrear e já é sucesso em toda a galáxia...',
      howtoTitle: '<span class="hl-yellow">Como Jogar</span> &amp; Destaques da Atração',
      bubbleKansho: 'Interaja com o<br />mundo do livro<br />ilustrado!',
      point01Heading: 'O percurso avança automaticamente!',
      point01Desc:
        'O carrinho desliza sozinho pelos trilhos dentro do mundo do livro ilustrado. Mas você não vai só assistir — use magia para interagir com mecanismos e fantasmas bem diante dos seus olhos!',
      duelBadge1: 'Guia de Fantasmas',
      duelText1: 'Encontre a pista...',
      duelBadge2: 'Livro de Feitiços',
      duelText2: 'Trace e dispare!',
      point02Heading: 'Pesquise, desenhe e mire!',
      point02Desc:
        '"A fraqueza está... no feitiço daquela página!" Descubra as pistas no Guia de Fantasmas, desenhe a runa no Livro de Feitiços e deslize na direção do alvo para disparar!',
      bubbleShiraberu: 'Eu pesquiso<br />esta parede<br />estranha!!',
      bubbleMakasete: 'Beleza!<br />Eu protejo com<br />a runa de escudo!',
      point03Heading: 'Dividam funções quando surgirem inimigos!',
      point03Desc:
        'Enquanto um jogador folheia o livro para descobrir a fraqueza do inimigo, o outro levanta a runa de barreira para defender! O trabalho em equipe no modo multijogador deixa tudo ainda mais emocionante!',
      finaleText: '🛤️ Siga pelos trilhos até alcançar as <span class="hl-yellow">profundezas</span>!',
      footerLogo: '📖 Once Upon a Ride',
      footerSub: 'Biblioteca Espacial Internacional — Atração "Bem-vindos à Casa Escura"',
      footerTop: 'Início',
      footerCopy: '© Once Upon a Ride Project. All Rights Reserved.'
    }
  };

  const langButtons = document.querySelectorAll('.lang-btn');
  const metaDescEl = document.querySelector('meta[name="description"]');

  function applyLanguage(lang) {
    const targetLang = TRANSLATIONS[lang] ? lang : 'ja';
    const dict = TRANSLATIONS[targetLang];

    document.documentElement.lang = targetLang;
    document.title = dict.pageTitle;
    if (metaDescEl) {
      metaDescEl.setAttribute('content', dict.metaDesc);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && key in dict) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && key in dict) {
        el.innerHTML = dict[key];
      }
    });

    // Swap speech bubble images: original JP cut-outs for 'ja', blank spiky silhouettes + overlay text for other languages
    document.querySelectorAll('.bubble-wrap > img[data-ja-src][data-blank-src]').forEach((img) => {
      const nextSrc = targetLang === 'ja' ? img.getAttribute('data-ja-src') : img.getAttribute('data-blank-src');
      if (nextSrc && img.getAttribute('src') !== nextSrc) {
        img.setAttribute('src', nextSrc);
      }
      const textEl = img.parentElement && img.parentElement.querySelector('.bubble-text');
      if (textEl) {
        const key = textEl.getAttribute('data-i18n-html');
        if (key && key in dict) {
          img.setAttribute('alt', dict[key].replace(/<br\s*\/?>/gi, ' '));
        }
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === targetLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try {
      localStorage.setItem('site_lang', targetLang);
    } catch (_) {
      // Ignore storage errors (e.g., restricted file:// contexts)
    }
  }

  // Determine initial language: URL ?lang=... > saved localStorage > default 'ja'
  let initialLang = 'ja';
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    const savedLang = localStorage.getItem('site_lang');
    if (paramLang && TRANSLATIONS[paramLang]) {
      initialLang = paramLang;
    } else if (savedLang && TRANSLATIONS[savedLang]) {
      initialLang = savedLang;
    }
  } catch (_) {
    initialLang = 'ja';
  }
  applyLanguage(initialLang);

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.getAttribute('data-lang');
      if (nextLang) {
        applyLanguage(nextLang);
      }
      if (siteNav && navToggle) {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ---------- Sticky Header Scroll State ---------- */
  if (siteHeader) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 36) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    });
  }

  /* ---------- Mobile Navigation Drawer ---------- */
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Hero Magical Sparkles ---------- */
  if (heroSparkles) {
    for (let i = 0; i < 22; i++) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-particle';
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.setProperty('--dur', `${3.5 + Math.random() * 4.5}s`);
      dot.style.setProperty('--delay', `${Math.random() * 4}s`);
      const size = 4 + Math.random() * 5;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      heroSparkles.appendChild(dot);
    }
  }

  /* ---------- Scroll Reveal Animations ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
