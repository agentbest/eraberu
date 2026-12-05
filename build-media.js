/* eraberusaiyodaiko.com のオウンドメディアを作る。
 *
 *   node build-media.js            … media/_articles/*.md → media/ 以下のHTML
 *   node build-media.js --check    … 書かずに件数と問題だけ出す
 *
 * 記事の原稿（.md）は別リポジトリ eraberu-media で書き、py publish.py がここへコピーする。
 * **media/ 以下の .html を手で編集しないこと。** 次のビルドで消える。
 *
 * ページ構成は www.agent-best.net/media/（agentbest-lp の src/pages/media/）に揃えている。
 *   /media/                 … トップ。検索・タグから探す・柱ごとのハブ・新着8件・CTA
 *   /media/{柱}/            … 柱（採用代行／スカウト代行／人事副業）。ハブの一覧＋全記事（ページ送り /2/）
 *   /media/hub/{ハブ}/      … 柱×series のハブ。記事一覧（ページ送り /2/）
 *   /media/tag/{タグ}/      … 柱をまたぐタグの一覧（ページ送り /2/）
 *   /media/search/          … 記事検索。インデックスは /media/search.json を検索ページだけが読む
 *   /media/{slug}/          … 記事
 * 旧URL（/media/page-N.html・/media/{柱}/page-N.html）は転送用の小さいページだけ残している。
 *
 * ⚠ 外部の依存（npm パッケージ）は使わない。Node だけで動く。
 *   エラベル本体の3ページ（index/partner/members）と同じで、ビルド環境を要求しない作りにしている。
 * ⚠ CSSだけは記事ページから外に出して media/assets/media.css にしてある。
 *   本体3ページは1ファイル完結だが、2,000ページに同じCSSを埋め込むと30MB以上になるため。
 */
'use strict';
const fs = require('fs');
const path = require('path');
const {guideFor, profileFor, personGuideFor, articleAffiliateFor, services: SERVICES} = require('./service-guides');
const OB = require('./own-promo');
const COVER_CONFIG = require('./cover-assets.json');
const COVER_ASSETS = COVER_CONFIG.assets;
const COVER_GROUPS = COVER_CONFIG.groups;
const COVER_DIRECTIONS = require('./cover-directions.json').articles;
for (const asset of Object.values(COVER_ASSETS)) {
  for (const file of [asset.image, asset.social]) {
    if (!fs.existsSync(path.join(__dirname, file.slice(1)))) throw Error(`Missing cover asset: ${file}`);
  }
}

const DIR = __dirname;
const SRC = path.join(DIR, 'media', '_articles');
const OUT = path.join(DIR, 'media');
const SITE = 'https://eraberusaiyodaiko.com';
const PER_PAGE = 40;        /* ハブ・タグ・柱の一覧（agent-best と同じ40件） */
const LATEST = 8;           /* トップの新着 */
const TAG_MIN = 5;          /* これ未満の記事しか無いタグはページを作らない */
/* 計測。既存12サイトと同じプロパティに相乗りし、サイト別はホスト名で分けて見る（[[ga4-operations]]） */
const GA_ID = 'G-1XXMP8Y1B4';

/* 柱（記事の大分類）。URL・パンくず・CTAの元になる。
   ⚠ ここのキーは記事の frontmatter の pillar と一致させること。 */
const PILLARS = [
  { key: 'rpo', name: '採用代行', lead: '採用代行（RPO）に何をどこまで任せられるのか。費用の見方、契約の勘所、媒体・職種ごとの進め方をまとめています。' },
  { key: 'scout', name: 'スカウト代行', lead: 'スカウトの返信率は、送信数を増やす前に決まります。媒体ごとの設計、文面の型、外注する範囲の切り分け方。' },
  { key: 'fukugyo', name: '人事副業', lead: '人事・採用の経験を副業で活かすための既存記事アーカイブ。業務範囲、報酬、契約、働き方を整理します。エラベルでの登録募集・案件紹介は受け付けていません。' },
];
const PILLAR = Object.fromEntries(PILLARS.map(p => [p.key, p]));

/* ハブ＝柱×series。agent-best の「職種・業界ハブ」にあたる。
   ⚠ 記事の series が増えたらここに足す（足さないとビルドが止まる）。slug は公開URLなので変えない。 */
const HUBS = [
  { slug: 'rpo-kadai',      pillar: 'rpo', series: '課題',       name: '採用の課題から考える',  note: '応募が来ない、面接に来ない、辞退が続く。課題を分解して、外に任せる部分を決める。' },
  { slug: 'rpo-erabikata',  pillar: 'rpo', series: '選び方',     name: '採用代行の選び方・比較', note: '会社の比べ方、見積もりの読み方、発注前に確かめること。' },
  { slug: 'rpo-hiyou',      pillar: 'rpo', series: '費用・契約', name: '費用・契約・法務',      note: '料金体系の違い、契約で決めておくこと、職業安定法まわりの線引き。' },
  { slug: 'rpo-phase',      pillar: 'rpo', series: 'フェーズ別', name: '会社のフェーズ別',      note: '創業期・拡大期・人事が1人の会社など、段階ごとの任せ方。' },
  { slug: 'rpo-gyomu',      pillar: 'rpo', series: '業務別',     name: '業務別に任せる',        note: '日程調整、求人票、スカウト、面接代行。工程ごとに切り出す。' },
  { slug: 'rpo-shokushu',   pillar: 'rpo', series: '職種別',     name: '職種別の採用代行',      note: 'エンジニア、営業、看護師、施工管理など。職種ごとの集め方と任せ方。' },
  { slug: 'rpo-gyokai',     pillar: 'rpo', series: '業界別',     name: '業界別の採用代行',      note: 'IT・医療・建設・飲食など、業界ごとの採用の事情。' },
  { slug: 'rpo-chiiki',     pillar: 'rpo', series: '地域別',     name: '地域別の採用代行',      note: '都道府県ごとの採用市場と、地方採用で外注を使うときの勘所。' },
  { slug: 'rpo-baitai',     pillar: 'rpo', series: '媒体別',     name: '媒体別の運用代行',      note: '求人媒体ごとの運用を任せるときの範囲と費用。' },
  { slug: 'scout-unyo',     pillar: 'scout', series: '運用・費用', name: '運用・費用',          note: 'スカウト代行の費用相場、運用の型、外注の範囲。' },
  { slug: 'scout-kaizen',   pillar: 'scout', series: '改善',       name: '返信率の改善',        note: '件名・文面・ターゲティング。返信が来ないときの見直し順。' },
  { slug: 'scout-baitai',   pillar: 'scout', series: '媒体別',     name: '中途媒体別',          note: 'ビズリーチ、doda、Green、Findyなど、媒体ごとの使い方。' },
  { slug: 'scout-shinsotsu', pillar: 'scout', series: '新卒媒体別', name: '新卒媒体別',          note: 'OfferBox、ワンキャリア、dodaキャンパスなど、新卒スカウトの媒体別。' },
  { slug: 'scout-shokushu', pillar: 'scout', series: '職種別',     name: '職種別のスカウト',    note: '職種ごとの検索条件と文面の組み立て方。' },
  { slug: 'fukugyo-hajimekata',   pillar: 'fukugyo', series: '始め方',     name: '人事副業の始め方',  note: '最初の1件の取り方、案件の探し方、準備しておくこと。' },
  { slug: 'fukugyo-hatarakikata', pillar: 'fukugyo', series: '働き方',     name: '働き方・両立',      note: '本業との両立、稼働時間の決め方、続け方。' },
  { slug: 'fukugyo-hoshu',        pillar: 'fukugyo', series: '報酬・契約', name: '報酬・契約・税務',  note: '単価の決め方、契約書、確定申告・インボイス。' },
  { slug: 'fukugyo-seido',        pillar: 'fukugyo', series: '制度・法務', name: '制度・法務',        note: '就業規則、競業避止、労働時間の通算、社会保険。' },
  { slug: 'fukugyo-skill',        pillar: 'fukugyo', series: '実務スキル', name: '実務スキル',        note: '副業先で求められる実務の型と、伝え方。' },
  { slug: 'fukugyo-gyomu',        pillar: 'fukugyo', series: '業務別',     name: '業務別の人事副業',  note: 'スカウト運用、面接代行、制度設計など、業務ごとの受け方。' },
  { slug: 'fukugyo-keireki',      pillar: 'fukugyo', series: '経歴別',     name: '経歴別の人事副業',  note: '人事1年目、エージェント出身、労務出身など、経歴ごとの始め方。' },
];
const hubOf = a => HUBS.find(h => h.pillar === a.pillar && h.series === a.series);

/* タグ。ハブ（柱の中の縦の分類）と直交する、柱をまたぐ横の分類。agent-best の「タグから探す」にあたる。
   記事の tags は自由記述で1,600種以上あるので、一覧ページを作るのはここに挙げたものだけ。
   ⚠ slug は公開URLなので変えない。label は記事の tags の表記と完全一致させる。 */
const TAG_GROUPS = [
  { name: '採用の進め方', note: '母集団形成から定着まで。採用活動のどの工程の話かで探せます。', tags: [
    ['boshu', '母集団形成'], ['yoken', '採用要件'], ['kyujinhyo', '求人票'], ['senko', '選考設計'],
    ['kouhosha', '候補者対応'], ['cx', '候補者体験'], ['koho', '採用広報'], ['teichaku', '定着'],
    ['channel', '採用チャネル'], ['dr', 'ダイレクトリクルーティング'], ['shokai', '人材紹介'], ['ats', 'ATS'],
  ] },
  { name: '採用の対象', note: '誰を採るかで探せます。', tags: [
    ['shinsotsu', '新卒採用'], ['engineer', 'エンジニア採用'], ['it', 'IT採用'], ['gijutsu', '技術職採用'],
    ['chiiki', '地域採用'], ['startup', 'スタートアップ'],
  ] },
  { name: '外注・委託の判断', note: '何を任せるか、どこに頼むか、いくらで頼むか。発注する側の判断材料です。', tags: [
    ['makaseru', '任せる範囲'], ['kotei', '工程の切り分け'], ['gaichu-junban', '外注の順番'], ['erabikata', '選び方'],
    ['hikaku', '比較'], ['sentei', '選定基準'], ['mitsumori', '見積もり'], ['hiyou', '費用'], ['seika', '成果報酬'],
    ['keiyaku', '契約'], ['keiyaku-shuryo', '契約終了'], ['hikitsugi', '引き継ぎ'], ['hacchu', '発注前の確認'],
    ['shippai', '失敗パターン'], ['kinou', '機能する条件'], ['joho', '情報管理'], ['tachiage', '立ち上げ'],
  ] },
  { name: 'スカウト運用', note: 'スカウトの返信率を左右する要素ごとに探せます。', tags: [
    ['bunmen', 'スカウト文面'], ['kenmei', '件名'], ['kensaku', '検索条件'], ['targeting', 'ターゲティング'],
    ['template', 'テンプレート'], ['unyo-sekkei', '運用設計'], ['kaizen', '改善'], ['kyujin-search', '求人検索エンジン'],
  ] },
  { name: '人事副業', note: '人事・採用の経験を副業で活かしたい方向けです。', tags: [
    ['hajimekata', '副業の始め方'], ['anken', '案件獲得'], ['first', '最初の1件'], ['nagare', '案件の流れ'],
    ['fukugyo-anken', '副業案件'], ['skill', '実務スキル'], ['ryoritsu', '両立'], ['tanka', '単価'], ['hoshu', '報酬'],
    ['itaku', '業務委託'], ['kado', '稼働管理'], ['roki', '労働基準法'], ['shugyo', '就業規則'], ['faq', 'よくある質問'],
  ] },
];
const TAGS = TAG_GROUPS.flatMap(g => g.tags.map(([slug, label]) => ({ slug, label, group: g.name })));
const TAG_BY_LABEL = new Map(TAGS.map(t => [t.label, t]));

/* 読者ごとのCTA。company＝採用したい企業、person＝副業したい個人。
   ⚠ 記事の読者と違うCTAを出すと問い合わせが噛み合わなくなる。frontmatter の reader で必ず出し分ける。
   ⚠ 企業向けの打合せ予約（Timerex）はフォーム送信後に案内する方針。ここから直リンクしない。 */
const CTA = {
  company: { href: '/compare/', label: '課題に合うサービスを記事で探す',
             lead: '困りごとから、任せられるサービスを知る', sub: '応募不足、日程調整、スカウトの改善。課題ごとの記事で、頼める業務とサービス候補を紹介しています。',
             alt: { href: 'https://scout.agent-best.net/?utm_source=eraberu&utm_medium=cta&utm_campaign=navy', label: '運営会社のスカウト代行（月額0円〜）' } },
  person:  { href: '/media/fukugyo/', label: '人事副業の実務記事を探す',
             lead: '人事副業の進め方を、記事で整理する', sub: '業務範囲、報酬、契約、働き方についてまとめた既存記事のアーカイブです。担当者登録や案件紹介を申し込むページではありません。',
             alt: { href: '/media/fukugyo/', label: '人事副業の記事を読む' } },
};

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const escAttr = esc;

/* ---------- frontmatter ----------
   YAML の全部は解釈しない。使うのは「key: 値」「key: [a, b]」と sources の - name/url だけ。
   仕様を増やすときは check.py（原稿側の検査）と合わせること。 */
function parseFM(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(raw);
  if (!m) return { fm: null, body: raw };
  const fm = {}; const lines = m[1].split(/\r?\n/);
  let key = null, list = null;
  const unq = v => {
    v = v.trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) return v.slice(1, -1);
    return v;
  };
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    if (!ln.trim()) continue;
    const item = /^\s+-\s*(.*)$/.exec(ln);
    if (item && list) {                          /* sources: の - name: / url: */
      const kv = /^([A-Za-z_]+)\s*:\s*(.*)$/.exec(item[1]);
      if (kv) { const o = {}; o[kv[1]] = unq(kv[2]); list.push(o); }
      else if (list.length && typeof list[list.length - 1] === 'object') { /* 続き行 */ }
      else list.push(unq(item[1]));
      continue;
    }
    const cont = /^\s{2,}([A-Za-z_]+)\s*:\s*(.*)$/.exec(ln);
    if (cont && list && list.length && typeof list[list.length - 1] === 'object') {
      list[list.length - 1][cont[1]] = unq(cont[2]); continue;
    }
    const kv = /^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$/.exec(ln);
    if (!kv) continue;
    key = kv[1]; const val = kv[2].trim(); list = null;
    if (val === '') { fm[key] = []; list = fm[key]; continue; }
    if (val.startsWith('[')) {
      fm[key] = val.replace(/^\[|\]$/g, '').split(',').map(s => unq(s)).filter(Boolean);
      continue;
    }
    fm[key] = unq(val);
  }
  return { fm, body: m[2] };
}

/* ---------- markdown（使う記法だけ） ----------
   見出し(##〜####) / 段落 / 箇条書き / 番号付き / 表 / 引用 / 水平線 /
   強調・リンク・コード / <aside> などの生HTMLブロック。
   ⚠ 記事側で新しい記法を使いたくなったら、ここに足してから使う（黙って崩れるため）。 */
function inline(s) {
  s = esc(s);
  s = s.replace(/`([^`]+)`/g, (_, c) => `<code>${c}</code>`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) =>
    /^https?:\/\//.test(u) && !u.includes('eraberusaiyodaiko.com')
      ? `<a href="${escAttr(u)}" target="_blank" rel="noopener">${t}</a>`
      : `<a href="${escAttr(u)}">${t}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return s;
}
function mdToHtml(src) {
  const lines = String(src).replace(/\r\n/g, '\n').split('\n');
  const out = [];
  const heads = [];              /* 目次用の H2 */
  let i = 0;
  const isTableSep = s => /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(s) && s.includes('-');
  while (i < lines.length) {
    let ln = lines[i];
    if (!ln.trim()) { i++; continue; }

    /* 生HTMLブロック（<aside> の中間CTAなど）。空行まで素通し */
    if (/^\s*<(aside|div|figure|table|blockquote)\b/.test(ln)) {
      const buf = [];
      const tag = /^\s*<([a-z]+)/.exec(ln)[1];
      const close = new RegExp('</' + tag + '>');
      while (i < lines.length) { buf.push(lines[i]); if (close.test(lines[i])) { i++; break; } i++; }
      out.push(buf.join('\n')); continue;
    }
    /* 見出し */
    let h = /^(#{2,4})\s+(.*)$/.exec(ln);
    if (h) {
      const lv = h[1].length, txt = h[2].trim();
      if (lv === 2) { const id = 'h' + (heads.length + 1); heads.push({ id, text: txt });
        out.push(`<h2 id="${id}">${inline(txt)}</h2>`); }
      else out.push(`<h${lv}>${inline(txt)}</h${lv}>`);
      i++; continue;
    }
    /* 水平線 */
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(ln)) { out.push('<hr>'); i++; continue; }
    /* 表 */
    if (ln.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = cells(ln); i += 2;
      const body = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) { body.push(cells(lines[i])); i++; }
      out.push('<div class="tw"><table><thead><tr>'
        + head.map(c => `<th>${inline(c)}</th>`).join('')
        + '</tr></thead><tbody>'
        + body.map(r => '<tr>' + r.map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('')
        + '</tbody></table></div>');
      continue;
    }
    /* 箇条書き */
    if (/^\s*[-*]\s+/.test(ln)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
      out.push('<ul>' + items.map(x => `<li>${inline(x)}</li>`).join('') + '</ul>');
      continue;
    }
    /* 番号付き */
    if (/^\s*\d+\.\s+/.test(ln)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
      out.push('<ol>' + items.map(x => `<li>${inline(x)}</li>`).join('') + '</ol>');
      continue;
    }
    /* 引用 */
    if (/^\s*>\s?/.test(ln)) {
      const buf = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
      out.push('<blockquote>' + buf.map(x => `<p>${inline(x)}</p>`).join('') + '</blockquote>');
      continue;
    }
    /* 段落（次の空行まで） */
    const buf = [];
    while (i < lines.length && lines[i].trim()
           && !/^(#{2,4})\s/.test(lines[i]) && !/^\s*[-*]\s+/.test(lines[i])
           && !/^\s*\d+\.\s+/.test(lines[i]) && !/^\s*>/.test(lines[i])
           && !/^\s*</.test(lines[i]) && !(lines[i].includes('|') && isTableSep(lines[i + 1] || ''))) {
      buf.push(lines[i]); i++;
    }
    if (buf.length) out.push(`<p>${buf.map(inline).join('<br>')}</p>`);
  }
  return { html: out.join('\n'), heads };
}

/* ---------- ページの外枠 ---------- */
const BRAND = `<a class="brand" href="/">
      <span class="mk"><svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true"><path d="M22 19h23M22 32h18M22 45h23M22 19v26" fill="none" stroke="#d6ec95" stroke-width="6"/></svg></span>
      <span class="nm">エラベル<small>ERABERU</small></span>
    </a>`;

function head(o) {
  const canon = SITE + o.url;
  const ld = [].concat(o.jsonld || []);
  const cover = o.cover || COVER_ASSETS['rpo-erabikata'];
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(o.title)}</title>
<meta name="description" content="${escAttr(o.desc)}">
<meta name="robots" content="${o.noindex ? 'noindex,follow' : 'index,follow'}">
<meta name="theme-color" content="#0B1A32">
<link rel="canonical" href="${escAttr(canon)}">
<meta property="og:type" content="${o.ogType || 'website'}">
<meta property="og:site_name" content="エラベル">
<meta property="og:title" content="${escAttr(o.title)}">
<meta property="og:description" content="${escAttr(o.desc)}">
<meta property="og:url" content="${escAttr(canon)}">
<meta property="og:locale" content="ja_JP">
<meta property="og:image" content="${escAttr(SITE + cover.social)}">
<meta property="og:image:width" content="${cover.width}">
<meta property="og:image:height" content="${cover.height}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:alt" content="${escAttr(o.title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${escAttr(SITE + cover.social)}">
${o.cover ? `<link rel="preload" as="image" href="${escAttr(cover.image)}" fetchpriority="high">` : ''}
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230B1A32'/%3E%3Cpath d='M20 20h24M20 32h18M20 44h24' stroke='%23E4572E' stroke-width='6' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="stylesheet" href="/media/assets/media.css">
${ld.map(x => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
<!-- Google アナリティクス（既存12サイトと同じプロパティ。サイト別はホスト名で分ける） -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  gtag('js',new Date());
  gtag('config','${GA_ID}');
</script>
</head>
<body>
<header class="nav">
  <div class="wrap nav-in">
    ${BRAND}
    <nav class="nav-links">
      <a href="/media/">メディア</a>
      ${PILLARS.map(p => `<a href="/media/${p.key}/">${esc(p.name)}</a>`).join('\n      ')}
      <a href="/compare/">課題別サービスガイド</a>
    </nav>
    <a class="btn btn-primary cta-mini" href="/compare/">課題からサービスを探す</a>
  </div>
</header><div class="wrap" style="padding-top:12px;font-size:11px;color:#4C566A">採用代行・RPO比較メディア。運営会社のスカウト代行も紹介しています。<a href="/editorial.html" style="text-decoration:underline">掲載・広告ポリシー</a></div>`;
}

function foot() {
  return `<footer>
  <div class="wrap">
    <div class="foot-in">
      <div>
        <div class="foot-brand">エラベル</div>
        <div style="margin-top:6px">採用代行・RPO比較メディア</div>
      </div>
      <div class="foot-links">
        <a href="/media/">メディア</a>
        ${PILLARS.map(p => `<a href="/media/${p.key}/">${esc(p.name)}</a>`).join('\n        ')}
        <a href="/media/all/">記事一覧</a>
        ${PILLARS.map(p => `<a href="/media/all/${p.key}/">記事一覧（${esc(p.name)}）</a>`).join('\n        ')}
        <a href="/media/search/">記事を検索</a>
        <a href="/compare/">課題別サービスガイド</a>
        <a href="/compare/">課題からサービスを探す</a>
        <a href="/editorial.html">掲載・広告ポリシー</a>
        <a href="/media/fukugyo/">人事副業の実務情報</a>
        <a href="/privacy.html">プライバシーポリシー</a>
        <a href="https://www.agent-best.net/" target="_blank" rel="noopener">運営会社</a>
      </div>
    </div>
    <div class="foot-copy">運営：株式会社エージェントベスト（厚生労働大臣許可 13-ユ-316964）</div>
  <!-- ab-network:start --><nav class="abn" aria-label="エージェントベストのサイト一覧"><style>.abn{margin:32px 0 0;padding:24px 0 0;border-top:1px solid rgba(127,127,127,.28);font-size:13px;line-height:1.6;text-align:left;color:inherit}.abn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:20px 32px}.abn-h{margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.06em;opacity:.9}.abn ul{list-style:none;margin:0;padding:0}.abn li{margin:0 0 4px;padding:0}.abn li:before{content:none}.abn a{color:inherit;opacity:.78;text-decoration:none;border:0;background:none}.abn a:hover,.abn a:focus-visible{opacity:1;text-decoration:underline}.abn-op{margin:16px 0 0;font-size:12px;opacity:.75}</style><div class="abn-grid"><div><p class="abn-h">転職のご相談（特化サイト）</p><ul><li><a href="https://lp.pmtenshoku.com/" target="_blank" rel="noopener">PM・プロジェクトマネージャーの転職</a></li><li><a href="https://eng.agent-best.net/" target="_blank" rel="noopener">エンジニアからコンサルへの転職</a></li><li><a href="https://lp.matenshoku.com/" target="_blank" rel="noopener">未経験からM&amp;A業界へ</a></li><li><a href="https://lp.consultenshoku.com/" target="_blank" rel="noopener">未経験からコンサルへ</a></li><li><a href="https://engineertenshoku.com/" target="_blank" rel="noopener">未経験からエンジニアへ</a></li><li><a href="https://lp.kumikomitenshoku.com/" target="_blank" rel="noopener">IoT・組込みエンジニアの転職</a></li><li><a href="https://fde.agent-best.net/" target="_blank" rel="noopener">FDE（フォワードデプロイドエンジニア）</a></li><li><a href="https://consultingcareerchange50.agent-best.net/" target="_blank" rel="noopener">コンサルファーム出身者の次のキャリア</a></li><li><a href="https://student.agent-best.net/" target="_blank" rel="noopener">学生のキャリア支援</a></li><li><a href="https://skill.agent-best.net/genba/" target="_blank" rel="noopener">医療・介護・現場の仕事からの転職</a></li><li><a href="https://n1.agent-best.net/" target="_blank" rel="noopener">日本在住・日本語N1の外国籍の方の転職</a></li></ul></div><div><p class="abn-h">求人・情報を探す</p><ul><li><a href="https://jobs.agent-best.net/" target="_blank" rel="noopener">中途・ハイクラスの求人</a></li><li><a href="https://skill.agent-best.net/" target="_blank" rel="noopener">未経験・第二新卒の求人</a></li><li><a href="https://shinsotsu.agent-best.net/" target="_blank" rel="noopener">新卒・インターンの求人</a></li><li><a href="https://freelanceanken.com/" target="_blank" rel="noopener">フリーランス案件（エンジニア・コンサル）</a></li><li><a href="https://www.pmtenshoku.com/" target="_blank" rel="noopener">PM転職の求人検索</a></li><li><a href="https://www.consultenshoku.com/" target="_blank" rel="noopener">コンサル転職の求人検索</a></li><li><a href="https://www.matenshoku.com/" target="_blank" rel="noopener">M&amp;A転職の求人検索</a></li><li><a href="https://www.eigyotenshoku.com/" target="_blank" rel="noopener">営業転職の求人検索</a></li><li><a href="https://www.kumikomitenshoku.com/" target="_blank" rel="noopener">IoT・組込み転職の求人検索</a></li><li><a href="https://zaiseikatenshoku.com/" target="_blank" rel="noopener">財政課・自治体経験を活かす転職</a></li><li><a href="https://www.agent-best.net/media/" target="_blank" rel="noopener">転職メディア</a></li><li><a href="https://www.agent-best.net/cases/" target="_blank" rel="noopener">転職事例集</a></li><li><a href="https://www.agent-hi-kaku.com/" target="_blank" rel="noopener">転職エージェント比較</a></li></ul></div><div><p class="abn-h">採用ご担当者さまへ</p><ul><li><a href="https://www.agent-best.net/business/" target="_blank" rel="noopener">人材紹介（求人のご依頼）</a></li><li><a href="https://scout.agent-best.net/" target="_blank" rel="noopener">スカウト代行</a></li><li><a href="https://offerboxapp.com/" target="_blank" rel="noopener">OfferBox運用代行</a></li><li><a href="https://green.agent-best.net/" target="_blank" rel="noopener">Green運用代行</a></li><li><a href="https://infra.agent-best.net/" target="_blank" rel="noopener">長期インターン採用（Infra）</a></li><li><a href="https://saiyo-media.agent-best.net/" target="_blank" rel="noopener">求人広告代理店（求人媒体の比較・申込）</a></li></ul></div></div><p class="abn-op">運営：<a href="https://www.agent-best.net/" target="_blank" rel="noopener">株式会社エージェントベスト</a></p></nav><!-- ab-network:end --></div>
</footer>
<!-- ab-chat:start --><script src="/ab-chat.js" defer data-ab-chat data-site="eraberu" data-mode="business" data-label="エラベル"></script><!-- ab-chat:end -->
${OB.JS}
</body>
</html>`;
}

/* パンくず。画面の表示と構造化データ（BreadcrumbList）を同じ配列から作る */
function crumbs(items) {
  return `<nav class="crumb" aria-label="パンくず">`
    + items.map(x => x.url
        ? `<a href="${escAttr(x.url)}">${esc(x.name)}</a>`
        : `<span>${esc(x.name)}</span>`).join('<i aria-hidden="true">/</i>')
    + `</nav>`;
}
function crumbLd(items, selfUrl) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((x, n) => ({ '@type': 'ListItem', position: n + 1, name: x.name, item: SITE + (x.url || selfUrl) })),
  };
}

function searchBox(placeholder) {
  return `<form class="msearch" action="/media/search/" method="get" role="search">
    <label class="sr-only" for="media-q">記事を検索</label>
    <input id="media-q" type="search" name="q" placeholder="${escAttr(placeholder || 'キーワードで検索（例：スカウト 返信率、費用相場、確定申告）')}" autocomplete="off">
    <button type="submit">検索</button>
  </form>`;
}

/* シェア。共有先で解決できるよう絶対URLを渡す */
function share(url, title, label) {
  const u = encodeURIComponent(SITE + url), t = encodeURIComponent(title);
  return `<div class="share">
    <p class="share__t">${esc(label || 'この記事をシェア')}</p>
    <ul>
      <li><a href="https://twitter.com/intent/tweet?url=${u}&amp;text=${t}" target="_blank" rel="noopener">X</a></li>
      <li><a href="https://www.facebook.com/sharer/sharer.php?u=${u}" target="_blank" rel="noopener">Facebook</a></li>
      <li><a href="https://www.linkedin.com/sharing/share-offsite/?url=${u}" target="_blank" rel="noopener">LinkedIn</a></li>
      <li><a href="https://b.hatena.ne.jp/add?mode=confirm&amp;url=${u}&amp;title=${t}" target="_blank" rel="noopener">はてブ</a></li>
    </ul>
  </div>`;
}

/* 締めのCTA（濃紺の帯）。トップ・柱・ハブ・タグ・記事で共通 */
function ctaBlock(reader, h2) {
  const c = CTA[reader] || CTA.company;
  const other = reader === 'person'
    ? `<p class="cta__other">採用でお困りの企業さまは <a href="/compare/">課題別のサービス紹介記事へ →</a></p>`
    : `<p class="cta__other">人事副業の情報をお探しの方は <a href="/media/fukugyo/">実務記事のアーカイブへ →</a></p>`;
  return `<aside class="cta">
    <h2>${esc(h2 || c.lead)}</h2>
    <p>${esc(c.sub)}</p>
    <div class="cta__actions">
      <a class="cta__btn" href="${escAttr(c.href)}">${esc(c.label)}</a>
      <a class="cta__btn cta__btn--sub" href="${escAttr(c.alt.href)}">${esc(c.alt.label)}</a>
    </div>
    ${other}
  </aside>`;
}

const AUTHOR = `<aside class="author">
  <p class="author__t">編集・運営</p>
  <p class="author__n">エラベル編集部 / 株式会社エージェントベスト</p>
  <p class="author__b">採用代行・RPOの比較と、採用実務の判断材料を紹介しています。運営会社はスカウト代行も提供しています。<a href="/editorial.html">掲載・広告ポリシー</a></p>
</aside>`;

/* 記事の一覧（タイトル＋説明＋柱・テーマのチップ）。agent-best の art-list と同じ見せ方 */
function artItem(a, opt = {}) {
  const p = PILLAR[a.pillar] || PILLARS[0];
  return `<li><a href="/media/${esc(a.slug)}/">
      ${thumb(a, 'list')}
      <span class="art__copy">
      <span class="art__t">${esc(a.title)}</span>
      <span class="art__d">${esc(a.description || '')}</span>
      <span class="art__m">${opt.noPillar ? '' : `<span class="chip chip--p">${esc(p.name)}</span>`}${a.target ? `<span class="chip">${esc(a.target)}</span>` : ''}</span>
      </span>
    </a></li>`;
}
function artList(items, opt) { return `<ul class="art">${items.map(a => artItem(a, opt)).join('')}</ul>`; }

/* ---------- ポータル風の部品（記事トップ・記事ページ） ----------
   アイキャッチは21ハブのAI生成イラストと記事ごとの見出しを組み合わせる。画像の記録は cover-assets.json。
   色はハブの並び（HUBS）で決まる固定表。柱ごとに色の系統を分けている（採用代行＝緑系、スカウト代行＝朱系、人事副業＝紺系）。
   ⚠ アクセス数のデータは無い。「人気」「ランキング」「よく読まれている」とは書かない。 */
const THUMB_COLORS = {
  rpo:     ['#24584B', '#1E4E5C', '#3B5D3A', '#365E73', '#2D5A48', '#4A5A2E', '#2B4F6B', '#3E6156', '#2F6B5C'],
  scout:   ['#B5452A', '#9C3D2E', '#A0522D', '#8A4B1F', '#B04A3A'],
  fukugyo: ['#3D4A6B', '#4A3F66', '#2F4858', '#5A4A6B', '#38506B', '#47506A', '#3A3F5C'],
};
const thumbCss = () => HUBS.map(h => {
  const list = THUMB_COLORS[h.pillar];
  const n = HUBS.filter(x => x.pillar === h.pillar).indexOf(h);
  return `.th--${h.slug}{--th:${list[n % list.length]}}`;
}).join('\n');
function thumb(a, size) {
  const hub = hubOf(a);
  const cover = coverFor(a);
  const direction = coverDirectionFor(a);
  const eager = size === 'hero' || size === 'lg';
  return `<span class="th th--image th--${hub.slug} th--layout-${direction.layout}${size ? ' th--' + size : ''}" data-cover-art="${esc(direction.asset)}" aria-hidden="true"><img class="th__image" src="${cover.image}" width="${cover.width}" height="${cover.height}" alt="" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}><span class="th__shade"></span><span class="th__copy"><span class="th__c">${esc(hub.name)}</span><span class="th__k">${esc(coverHeadline(a))}</span><span class="th__brand">エラベル <span>ERABERU</span></span></span></span>`;
}
function coverDirectionFor(a) {
  const hub = hubOf(a);
  const group = hub && COVER_GROUPS[hub.slug];
  if (!group?.length) throw Error(`Missing cover category: ${a.slug}`);
  let hash = 0;
  for (const c of a.slug) hash = (Math.imul(hash, 31) + c.codePointAt(0)) >>> 0;
  const direction = COVER_DIRECTIONS[a.slug] || {asset:group[hash % group.length], layout:Math.floor(hash / group.length) % 3};
  if (!group.includes(direction.asset) || ![0,1,2].includes(direction.layout)) throw Error(`Invalid cover direction: ${a.slug}`);
  return direction;
}
function coverFor(a) {
  const cover = COVER_ASSETS[coverDirectionFor(a).asset];
  if (!cover) throw Error(`Missing article cover: ${a.slug}`);
  return cover;
}
function coverHeadline(a) {
  return a.title.split(/[｜|]/)[0].trim();
}
/* カード（サムネ＋カテゴリ＋タイトル＋日付）。日付は記事にある pubDate をそのまま出す */
function card(a, opt = {}) {
  const hub = hubOf(a);
  return `<li class="card${opt.cls ? ' ' + opt.cls : ''}"><a href="/media/${esc(a.slug)}/">${thumb(a, opt.size)}<span class="card__b">`
    + `<span class="card__m"><span class="card__cat">${esc(hub.name)}</span>${a.pubDate ? `<time datetime="${escAttr(a.pubDate)}">${esc(a.pubDate)}</time>` : ''}</span>`
    + `<span class="card__t">${esc(a.title)}</span>`
    + (opt.desc ? `<span class="card__d">${esc(a.description || '')}</span>` : '')
    + `</span></a></li>`;
}
function cardGrid(items, cls) { return `<ul class="cards${cls ? ' ' + cls : ''}">${items.map(a => card(a)).join('')}</ul>`; }
/* サイドバー用の小さいカード（横並び：小サムネ＋タイトル） */
function miniList(items) { return `<ul class="minis">${items.map(a => card(a, { size: 'sm', cls: 'card--mini' })).join('')}</ul>`; }
/* カテゴリのタブ列。スマホはこの列の中だけ横スクロールする */
function catTabs(current) {
  const items = [{ href: '/media/', name: 'すべて', key: 'all' }]
    .concat(PILLARS.map(p => ({ href: `/media/${p.key}/`, name: p.name, key: p.key })))
    .concat(HUBS.filter(h => h.pillar !== 'fukugyo').map(h => ({ href: `/media/hub/${h.slug}/`, name: h.name, key: h.slug })));
  return `<nav class="tabs" aria-label="カテゴリ"><ul>${items.map(x =>
    `<li><a href="${x.href}"${x.key === current ? ' aria-current="page"' : ''}>${esc(x.name)}</a></li>`).join('')}</ul></nav>`;
}
/* カテゴリ一覧（件数つき）。柱ごとにハブを並べる */
function catList(counts, only) {
  return PILLARS.filter(p => !only || p.key === only).map(p =>
    `<p class="side__p"><a href="/media/${p.key}/">${esc(p.name)}</a></p><ul class="side__cats">${HUBS.filter(h => h.pillar === p.key && counts.get(h.slug)).map(h =>
      `<li><a href="/media/hub/${h.slug}/"><span>${esc(h.name)}</span><span class="count">${counts.get(h.slug)}</span></a></li>`).join('')}</ul>`).join('');
}
/* サイドバーの相談CTA（既存CTAと同じリンク先） */
function sideCta(reader) {
  const c = CTA[reader] || CTA.company;
  return `<div class="side__box side__cta"><p class="side__h">${esc(c.lead)}</p><p class="side__l">${esc(c.sub)}</p>
    <a class="cta__btn" href="${escAttr(c.href)}">${esc(c.label)}</a></div>`;
}

/* ページ送り。agent-best と同じ「← 前へ ｜ n / N ｜ 次へ →」。2ページ目以降は {base}{n}/ */
function pager(base, page, pages) {
  if (pages <= 1) return '';
  const href = n => n === 1 ? base : `${base}${n}/`;
  return `<nav class="pager" aria-label="ページ送り">
    ${page > 1 ? `<a href="${href(page - 1)}" rel="prev">← 前へ</a>` : `<span class="off">← 前へ</span>`}
    <span class="now">${page} / ${pages}</span>
    ${page < pages ? `<a href="${href(page + 1)}" rel="next">次へ →</a>` : `<span class="off">次へ →</span>`}
  </nav>`;
}

/* ---------- 読み込み ---------- */
function load() {
  if (!fs.existsSync(SRC)) return [];
  return fs.readdirSync(SRC).filter(f => f.endsWith('.md')).map(f => {
    const raw = fs.readFileSync(path.join(SRC, f), 'utf8');
    const { fm, body } = parseFM(raw);
    if (!fm) { console.log(`⚠ frontmatter がありません: ${f}`); return null; }
    fm.slug = fm.slug || f.replace(/\.md$/, '');
    fm.tags = Array.isArray(fm.tags) ? fm.tags : [];
    fm._body = body;
    return fm;
  }).filter(Boolean);
}

/* ---------- 記事ページ ---------- */
function articleHtml(a, ctx) {
  const p = PILLAR[a.pillar] || PILLARS[0];
  const hub = hubOf(a);
  const hubUrl = `/media/hub/${hub.slug}/`;
  let { html, heads } = mdToHtml(a._body);
  const guide = guideFor(a) || personGuideFor(a);
  const affiliate = articleAffiliateFor(a, guide);
  /* 自社LP（スカウト代行）：中ほどのバナーは guide を入れる前に位置を決める（guide の section の中に入れないため） */
  const company = a.reader !== 'person';
  if (company && guide) html = OB.insertMid(html, OB.midBanner(a));
  if (guide) {
    let at = heads.findIndex(h => /まとめ/.test(h.text));
    if (at < 0) at = heads.findIndex(h => /よくある質問/.test(h.text));
    if (at >= 0) {
      const marker = `<h2 id="${heads[at].id}">`;
      html = html.replace(marker, guide.html + '\n' + marker);
      heads.splice(at, 0, {id:guide.id||'service-options',text:guide.title});
    } else {
      html += '\n' + guide.html;
      heads.push({id:guide.id||'service-options',text:guide.title});
    }
  }
  if (company && guide) html = OB.insertTop(html, OB.topBox(a, guide, SERVICES));
  const url = `/media/${a.slug}/`;

  const toc = heads.length >= 3
    ? `<nav class="toc" aria-label="目次"><p class="toc__t">目次</p><ol>`
      + heads.map(h => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join('')
      + `</ol></nav>` : '';

  const src = (a.sources || []).filter(s => s && s.name);
  const srcHtml = src.length
    ? `<section class="sources"><strong>出典</strong><ul>`
      + src.map(s => s.url
          ? `<li><a href="${escAttr(s.url)}" target="_blank" rel="noopener nofollow">${esc(s.name)}</a></li>`
          : `<li>${esc(s.name)}</li>`).join('')
      + `</ul>${a.reviewedAt ? `<p class="reviewed">本記事は ${esc(a.reviewedAt)} 時点の公開情報にもとづいて作成しています。</p>` : ''}</section>` : '';

  /* 本文直後の「次の一歩」ボックス。agent-best の「この職種の転職を考えている方へ」にあたる。
     記事から一覧・相談へ戻る導線を、読者（企業／個人）で出し分ける */
  const box = a.reader === 'person'
    ? `<aside class="nextbox"><p class="nextbox__t">人事の経験を副業で活かしたい方へ</p>
      <p class="nextbox__l">受ける業務・使える時間・報酬・契約条件を、関連記事で整理できます。エラベルの比較メディアでは、担当者登録や案件のマッチングは受け付けていません。</p>
      <ul><li><a href="/media/hub/fukugyo-hoshu/">報酬・契約の考え方を読む →</a></li>
          <li><a href="${hubUrl}">「${esc(hub.name)}」の記事一覧を見る →</a></li>
          <li><a href="/media/fukugyo/">人事副業の記事をすべて見る →</a></li></ul></aside>`
    : `<aside class="nextbox"><p class="nextbox__t">この記事から、次に読むなら</p>
      <p class="nextbox__l">外注する前に、依頼範囲と費用の条件を整理しておきましょう。</p>
      <ul>${guide ? '<li><a href="#service-options">この記事で紹介したサービス候補に戻る ↑</a></li>' : ''}
          <li><a href="/media/hub/rpo-hiyou/">費用・契約の考え方を読む →</a></li>
          <li><a href="${hubUrl}">「${esc(hub.name)}」の関連記事を読む →</a></li></ul></aside>`;

  /* この記事のタグ（一覧ページを持っているものだけ） */
  const tags = a.tags.map(t => TAG_BY_LABEL.get(t)).filter(t => t && ctx.liveTags.has(t.slug));
  const tagHtml = tags.length
    ? `<section class="block"><h2 class="block__t">この記事のタグ</h2><ul class="chips">`
      + tags.map(t => `<li><a href="/media/tag/${t.slug}/">${esc(t.label)}</a></li>`).join('') + `</ul></section>` : '';

  const rel = (a.related || []).map(s => ctx.bySlug.get(s)).filter(Boolean);

  /* 同じハブの他の記事。先頭から取ると全記事が同じ6本にリンクするので、
     並び順の中で「自分の次の6件」を巡回して取り、内部リンクをハブ全体に散らす（agent-best と同じ）。
     PCは右サイドバー、スマホは本文の後ろに出る */
  const mates = ctx.byHub.get(hub.slug);
  const relSet = new Set([a.slug, ...rel.map(r => r.slug)]);
  const me = Math.max(0, mates.findIndex(x => x.slug === a.slug));
  const same = [];
  for (let i = 1; i < mates.length && same.length < 6; i++) {
    const x = mates[(me + i) % mates.length];
    if (!relSet.has(x.slug)) same.push(x);
  }
  /* 本文の後ろの「関連記事」カード。frontmatter の related があればそれ、無ければ同じハブの新しい順 */
  const relCards = rel.length ? rel
    : ctx.byHubNew.get(hub.slug).filter(x => x.slug !== a.slug && !same.includes(x)).slice(0, 4);
  const relHtml = relCards.length
    ? `<section class="block"><h2 class="block__t">関連記事</h2>${cardGrid(relCards, 'cards--rel')}
      <p class="more"><a href="${hubUrl}">「${esc(hub.name)}」の記事をもっと見る →</a></p></section>` : '';
  const sameHtml = same.length
    ? `<section class="side__box"><h2 class="side__h">「${esc(hub.name)}」の他の記事</h2>
      ${miniList(same)}
      <p class="more"><a href="${hubUrl}">「${esc(hub.name)}」の記事一覧を見る →</a></p></section>` : '';
  const side = `<aside class="side" aria-label="サイドバー">
    ${sameHtml}
    <section class="side__box"><h2 class="side__h">カテゴリ</h2>${catList(ctx.hubCount, p.key)}
      <p class="side__p side__p--other">${PILLARS.filter(x => x.key !== p.key).map(x => `<a href="/media/${x.key}/">${esc(x.name)}の記事 →</a>`).join('')}</p></section>
    <div class="side__stick">${company ? OB.sideBox(a) : ''}${sideCta(a.reader)}</div>
  </aside>`;

  const cr = [{ name: 'ホーム', url: '/' }, { name: 'メディア', url: '/media/' },
              { name: p.name, url: `/media/${p.key}/` }, { name: hub.name, url: hubUrl }];
  const jsonld = [{
    '@context': 'https://schema.org', '@type': 'Article',
    mainEntityOfPage: { '@type': 'WebPage', '@id': SITE + url }, url: SITE + url,
    headline: a.title, description: a.description, inLanguage: 'ja',
    datePublished: a.pubDate, dateModified: a.reviewedAt || a.pubDate,
    image: SITE + coverFor(a).social,
    author: { '@type': 'Organization', name: 'エラベル編集部', url: SITE + '/editorial.html' },
    publisher: { '@type': 'Organization', name: '株式会社エージェントベスト', url: 'https://www.agent-best.net/' },
  }, crumbLd(cr.concat({ name: a.title }), url)];

  return head({ title: `${a.title}｜エラベル`, desc: a.description, url, ogType: 'article', jsonld, cover: coverFor(a) })
    + `<main class="wrap art-page">
  ${crumbs(cr)}
  <div class="art-layout">
  <article class="art-main">
  <p class="meta meta--top">
    <a class="meta__pillar" href="/media/${p.key}/">${esc(p.name)}</a><a class="meta__hub th--${hub.slug}" href="${hubUrl}">${esc(hub.name)}</a>${a.pubDate ? `<span class="meta__date">公開 ${esc(a.pubDate)}</span>` : ''}
  </p>
  <h1>${esc(a.title)}</h1>
  <p class="article-purpose">${a.reader === 'person' ? '人事副業の実務アーカイブ' : '採用担当者向け実務ガイド'} / この記事は判断の考え方を整理するものです。媒体仕様・料金は出典の基準日と最新の公式情報を合わせてご確認ください。</p>
  <p class="meta">
    ${a.target ? `<span class="chip">${esc(a.target)}</span>` : ''}
    <span class="meta__date">情報の基準日 ${esc(a.reviewedAt || a.pubDate)}</span>
  </p>
  <div class="article-cover">${thumb(a, 'hero')}</div>
  ${toc}
  <div class="body">
${html}
  </div>
${affiliate ? affiliate.html : ''}
  ${company ? OB.endBlock(a) : ''}
  ${srcHtml}
  ${box}
  ${share(url, a.title)}
  ${tagHtml}
  ${relHtml}
  ${AUTHOR}
  ${ctaBlock(a.reader)}
  </article>
  ${side}
  </div>
</main>`
    + foot();
}

/* ---------- 一覧ページ（柱・ハブ・タグ）共通の外枠 ---------- */
function listPage(o) {
  const url = o.page > 1 ? `${o.base}${o.page}/` : o.base;
  const suffix = o.page > 1 ? `（${o.page}／${o.pages}ページ）` : '';
  return head({ title: `${o.title}${suffix}｜エラベル`, desc: o.desc, url, jsonld: crumbLd(o.crumbs, url) })
    + `<main class="wrap hub">
  ${crumbs(o.crumbs)}
  <h1>${esc(o.h1)}</h1>
  <p class="lead">${esc(o.lead)}</p>
  ${o.links || ''}
  ${searchBox()}
  ${o.top || ''}
  <h2 class="sec">${esc(o.listTitle || 'すべての記事')}（${o.total}本）${o.pages > 1 ? `<span class="pageof">${o.page}／${o.pages}ページ</span>` : ''}</h2>
  ${artList(o.items, { noPillar: o.noPillar })}
  ${pager(o.base, o.page, o.pages)}
  ${o.reader === 'company' ? OB.listBanner(/shinsotsu/.test(o.base) ? 'offerbox' : 'scout', 'list', o.base) : ''}
  ${share(o.base, o.h1, 'このページをシェア')}
  ${ctaBlock(o.reader, o.ctaTitle)}
</main>`
    + foot();
}
/* 1ページ目は {base}index.html、2ページ目以降は {base}{n}/index.html */
function writePaged(o, list) {
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  for (let n = 1; n <= pages; n++) {
    const rel = o.base.replace(/^\/media\//, '') + (n === 1 ? '' : `${n}/`) + 'index.html';
    w(rel, listPage({ ...o, items: list.slice((n - 1) * PER_PAGE, n * PER_PAGE), total: list.length, page: n, pages }));
  }
  return pages;
}

/* ハブの一覧（件数付きのグリッド）。トップと柱ページで使う */
function hubGrid(hubs, counts) {
  return `<ul class="grid">${hubs.filter(h => counts.get(h.slug)).map(h =>
    `<li><a href="/media/hub/${h.slug}/"><span class="grid__n">${esc(h.name)}<span class="count">${counts.get(h.slug)}</span></span><span class="grid__d">${esc(h.note)}</span></a></li>`).join('')}</ul>`;
}
function tagCloud(tags) {
  return `<ul class="chips">${tags.map(t =>
    `<li><a href="/media/tag/${t.slug}/">${esc(t.label)}<span class="count">${t.count}</span></a></li>`).join('')}</ul>`;
}

/* トップの一覧用：同じシリーズ（タイトルの「｜」より前）は1本まで、同じハブは2本までで選ぶ。足りなければ残りから順に埋める（決定的） */
function diverse(list, n) {
  const out = [], series = new Set(), hubs = new Map();
  for (const a of list) {
    const k = String(a.title).split(/[｜|]/)[0].trim();
    const h = (hubOf(a) || {}).slug || '';
    if (series.has(k) || (hubs.get(h) || 0) >= 2) continue;
    series.add(k); hubs.set(h, (hubs.get(h) || 0) + 1); out.push(a);
    if (out.length >= n) return out;
  }
  for (const a of list) { if (out.length >= n) break; if (!out.includes(a)) out.push(a); }
  return out;
}

/* ---------- メディアトップ ---------- */
function topHtml(all, ctx) {
  const title = '採用代行・RPOの実務ガイド｜エラベル';
  const desc = '採用の課題、任せる業務、費用と契約から必要な記事を探す実務ガイド。採用代行・スカウト代行を比較する前の判断材料を整理しています。';
  const company = all.filter(a => a.reader === 'company');
  const starters = ['rpo-erabikata', 'rpo-hiyou-souba', 'rpo-mitsumori-mikata'].map(slug => ctx.bySlug.get(slug)).filter(Boolean);
  /* 注目枠：大1本＝「まず読んでおきたい記事」の先頭、小＝その残り＋採用担当者向けの最新記事で3本まで（決定的に決まる） */
  const featured = starters.concat(diverse(company.filter(a => !starters.includes(a)), 4 - starters.length));
  const [big, ...smalls] = featured;
  /* サイドバーの「注目の記事」：まず読んでおきたい記事＋「課題から探す」の各ハブの最新記事。アクセス数ではない */
  const picks = [];
  starters.concat(['rpo-kadai', 'rpo-gyomu', 'rpo-hiyou', 'scout-kaizen'].map(s => (ctx.byHubNew.get(s) || [])[0]))
    .forEach(a => { if (a && !picks.includes(a)) picks.push(a); });
  const sideTags = ctx.tagGroups.flatMap(g => g.tags).sort((x, y) => y.count - x.count || x.slug.localeCompare(y.slug)).slice(0, 14);
  const sech = (id, h, more, moreLabel) => `<div class="sech"><h2${id ? ` id="${id}"` : ''}>${esc(h)}</h2>${more ? `<a href="${more}">${esc(moreLabel || 'もっと見る')} →</a>` : ''}</div>`;
  return head({ title, desc, url: '/media/', jsonld: crumbLd([{name:'ホーム',url:'/'},{name:'採用実務ガイド'}], '/media/') })
    + `<main class="wrap hub hub--top">
  ${crumbs([{name:'ホーム',url:'/'},{name:'採用実務ガイド'}])}
  <h1>採用の困りごとを、記事で整理する。</h1>
  <p class="lead">何を任せるか、いくらで頼むか、どう選ぶか。採用代行の比較に入る前に、必要な情報からご覧ください。</p>
  ${catTabs('all')}
  ${searchBox()}
  <nav class="jump" aria-label="ガイドの入口"><a href="#start">はじめての方へ</a><a href="#latest">新着記事</a><a href="#rpo">採用代行</a><a href="#scout">スカウト代行</a><a href="#archive">人事副業アーカイブ</a><a href="#tag">テーマから探す</a><a href="/media/all/">記事一覧（すべての記事）</a></nav>
  <div class="portal">
  <div class="portal__main">
  ${sech('start', 'まず読んでおきたい記事')}
  ${big ? `<div class="hero"><ul class="hero__big">${card(big, { size: 'lg', desc: true, cls: 'card--big' })}</ul>
    <ul class="hero__sub">${smalls.map(a => card(a, { size: 'sm', cls: 'card--mini' })).join('')}</ul></div>` : ''}
  ${sech('latest', '新着記事（採用担当者向け）', '/media/rpo/', '採用代行の記事をすべて見る')}
  ${cardGrid(diverse(company.filter(a => !featured.includes(a)), LATEST))}
  ${sech('', '課題から探す')}
  <ul class="grid"><li><a href="/media/hub/rpo-kadai/"><span class="grid__n">応募・選考の課題を整理したい</span><span class="grid__d">応募不足や辞退の原因と、外注の使いどころ。</span></a></li><li><a href="/media/hub/rpo-gyomu/"><span class="grid__n">任せられる業務を知りたい</span><span class="grid__d">日程調整、求人票、スカウトなど工程別に読む。</span></a></li><li><a href="/media/hub/rpo-hiyou/"><span class="grid__n">費用・契約の見方を知りたい</span><span class="grid__d">料金体系、見積もり、契約条件を整理する。</span></a></li><li><a href="/media/hub/scout-kaizen/"><span class="grid__n">スカウトの返信を増やしたい</span><span class="grid__d">対象者、件名、文面と運用の見直し。</span></a></li></ul>
  ${PILLARS.filter(p=>p.key!=='fukugyo').map(p=>`<section class="catsec">${sech(p.key, `${p.name}の実務ガイド`, `/media/${p.key}/`)}<p class="note">${esc(p.lead)}</p>${cardGrid(diverse(ctx.byPillar[p.key], 6))}<h3 class="catsec__h">テーマから探す</h3>${hubGrid(HUBS.filter(h=>h.pillar===p.key),ctx.hubCount)}<p class="more"><a href="/media/${p.key}/">${esc(p.name)}の全記事を見る →</a></p></section>`).join('')}
  ${OB.listBanner('scout', 'top', '/media/')}
  ${sech('', 'サービス選びに進む')}
  <p class="lead">課題の記事を読みながら、任せられる業務とサービス候補を知ることができます。</p><p class="go"><a class="btn btn-primary" href="/compare/">困りごと別のサービス紹介記事へ →</a></p>
  <section class="catsec">${sech('archive', '人事副業の実務アーカイブ', '/media/fukugyo/')}<p class="note">人事経験を副業で活かす方向けの既存記事を残しています。採用代行を発注する方向けの記事とは分けてご覧ください。エラベルでの担当者登録・案件紹介は受け付けていません。</p>${cardGrid(diverse(ctx.byPillar.fukugyo, 4))}<p class="more"><a href="/media/fukugyo/">人事副業の記事を読む →</a></p></section>
  ${sech('tag', 'テーマから探す')}<details><summary>タグの一覧を開く</summary>${ctx.tagGroups.map(g=>`<div class="group"><h3>${esc(g.name)}</h3>${tagCloud(g.tags)}</div>`).join('')}</details>
  </div>
  <aside class="side" aria-label="サイドバー">
    <section class="side__box"><h2 class="side__h">注目の記事</h2><p class="side__note">編集部が最初に読んでほしい記事と、課題別の新着です。</p>
      <ol class="ranks">${picks.map(a => `<li><a href="/media/${esc(a.slug)}/"><span class="ranks__t">${esc(a.title)}</span><span class="ranks__c">${esc(hubOf(a).name)}</span></a></li>`).join('')}</ol></section>
    <section class="side__box"><h2 class="side__h">カテゴリ</h2>${catList(ctx.hubCount)}<p class="more"><a href="/media/all/">記事一覧（すべての記事）→</a></p></section>
    ${OB.sideBox({ slug: 'media-top', reader: 'company', title: '' })}
    ${sideCta('company')}
    <section class="side__box"><h2 class="side__h">タグ</h2>${tagCloud(sideTags)}<p class="more"><a href="#tag">タグの一覧を見る →</a></p></section>
  </aside>
  </div>
  ${ctaBlock('company')}
</main>` + foot();
}

/* ---------- 記事一覧（すべての記事） ----------
   クローラーがどのページからも2クリックで全記事に届くようにする。タイトルとリンクだけの素朴な一覧。
   1ページ1,200リンクを超えないよう、/media/all/ は柱ごとの一覧へのページ、/media/all/{柱}/ にハブ別で全記事を並べる。
   どちらもフッター（全ページ共通）からリンクしている。 */
function allIndexHtml(ctx) {
  const cr = [{ name: 'ホーム', url: '/' }, { name: 'メディア', url: '/media/' }, { name: '記事一覧' }];
  const total = PILLARS.reduce((n, p) => n + ctx.byPillar[p.key].length, 0);
  return head({ title: '記事一覧（すべての記事）｜エラベル', desc: `エラベルの全${total}記事を、採用代行・スカウト代行・人事副業のカテゴリ別に一覧できるページです。`, url: '/media/all/', jsonld: crumbLd(cr, '/media/all/') })
    + `<main class="wrap hub">
  ${crumbs(cr)}
  <h1>記事一覧（すべての記事）</h1>
  <p class="lead">エラベルの全${total}記事を、カテゴリ別にタイトルで一覧できます。カテゴリを選ぶと、その中の全記事が並びます。</p>
  ${PILLARS.map(p => `<section class="alls"><h2 class="sec"><a href="/media/all/${p.key}/">${esc(p.name)}の記事一覧（${ctx.byPillar[p.key].length}本）</a></h2>
  <ul class="allhubs">${HUBS.filter(h => h.pillar === p.key && ctx.hubCount.get(h.slug)).map(h => `<li><a href="/media/all/${p.key}/#${h.slug}">${esc(h.name)}</a><span class="count">${ctx.hubCount.get(h.slug)}</span></li>`).join('')}</ul>
  <p class="more"><a href="/media/all/${p.key}/">${esc(p.name)}の全記事のタイトルを見る →</a></p></section>`).join('\n  ')}
</main>` + foot();
}
function allPillarHtml(p, ctx) {
  const cr = [{ name: 'ホーム', url: '/' }, { name: 'メディア', url: '/media/' }, { name: '記事一覧', url: '/media/all/' }, { name: p.name }];
  const url = `/media/all/${p.key}/`;
  const hubs = HUBS.filter(h => h.pillar === p.key && ctx.hubCount.get(h.slug));
  return head({ title: `${p.name}の記事一覧（すべての記事）｜エラベル`, desc: `${p.name}の全${ctx.byPillar[p.key].length}記事を、テーマ別にタイトルで一覧できるページです。`, url, jsonld: crumbLd(cr, url) })
    + `<main class="wrap hub">
  ${crumbs(cr)}
  <h1>${esc(p.name)}の記事一覧（すべての記事）</h1>
  <p class="lead">${esc(p.name)}の全${ctx.byPillar[p.key].length}記事を、テーマ別にタイトルで一覧できます。<a href="/media/all/">ほかのカテゴリの記事一覧へ</a></p>
  <nav class="jump" aria-label="テーマ">${hubs.map(h => `<a href="#${h.slug}">${esc(h.name)}</a>`).join('')}</nav>
  ${hubs.map(h => `<section class="alls"><h2 class="sec" id="${h.slug}">${esc(h.name)}（${ctx.hubCount.get(h.slug)}本）</h2>
  <ul class="alllist">${ctx.byHub.get(h.slug).map(a => `<li><a href="/media/${esc(a.slug)}/">${esc(a.title)}</a></li>`).join('')}</ul>
  <p class="more"><a href="/media/hub/${h.slug}/">「${esc(h.name)}」の記事を画像つきで見る →</a></p></section>`).join('\n  ')}
</main>` + foot();
}

/* ---------- 検索ページ ----------
   インデックス（/media/search.json）はこのページからだけ読む。トップやハブに埋め込むとHTMLが重くなるため。
   検索結果は毎回変わるので noindex。 */
function searchHtml() {
  const cr = [{ name: 'ホーム', url: '/' }, { name: 'メディア', url: '/media/' }, { name: '検索' }];
  return head({ title: '記事を検索｜エラベル', desc: 'エラベルのメディア内を、キーワードで検索できます。', url: '/media/search/', noindex: true })
    + `<main class="wrap hub">
  ${crumbs(cr)}
  <h1>記事を検索</h1>
  <form class="msearch" role="search" id="f" action="/media/search/" method="get">
    <label class="sr-only" for="q">検索語</label>
    <input id="q" type="search" name="q" placeholder="キーワード（例：スカウト 返信率、費用相場、確定申告）" autocomplete="off">
    <button type="submit">検索</button>
  </form>
  <p class="status" id="status" role="status" aria-live="polite">検索語を入力してください。</p>
  <ul class="art" id="results"></ul>
  <p class="note" id="more" hidden></p>
  <p class="note fallback">うまく見つからないときは、<a href="/media/#tag">タグの一覧</a>や、${PILLARS.map(p => `<a href="/media/${p.key}/">${esc(p.name)}</a>`).join('・')}の一覧からもたどれます。</p>
</main>
<script>
(function(){
  var input=document.getElementById('q'),statusEl=document.getElementById('status'),
      list=document.getElementById('results'),moreEl=document.getElementById('more'),LIMIT=60,index=null,loading=null;
  function loadIndex(){
    if(index)return Promise.resolve(index);
    if(!loading){
      /* 容量を削るため [slug, title, desc, 柱番号, ハブ番号, target, タグ番号の配列] の配列で来る */
      loading=fetch('/media/search.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
        .then(function(raw){index=raw.i.map(function(a){return{s:a[0],t:a[1],d:a[2],p:raw.p[a[3]],h:raw.h[a[4]],x:a[5]||'',
          g:(a[6]||[]).map(function(i){return raw.g[i];}).join(' '),cover:a[7]};});return index;});
    }
    return loading;
  }
  function norm(s){return(s||'').toLowerCase()
    .replace(/[Ａ-Ｚａ-ｚ０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xfee0);})
    .replace(/[ァ-ヶ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0x60);})
    .replace(/[・･\\s　‐-‒–—―ー_.,]/g,'');}
  function score(it,terms){
    var t=norm(it.t),x=norm(it.x),h=norm(it.h+it.p),g=norm(it.g),d=norm(it.d)+it.s,total=0;
    for(var i=0;i<terms.length;i++){var q=terms[i];
      if(t.indexOf(q)>=0)total+=30;else if(x.indexOf(q)>=0)total+=24;else if(h.indexOf(q)>=0)total+=20;
      else if(g.indexOf(q)>=0)total+=14;else if(d.indexOf(q)>=0)total+=8;else return -1;}
    return total;
  }
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function render(q){
    var terms=q.split(/[\\s　,、]+/).map(norm).filter(Boolean);
    if(!terms.length){statusEl.textContent='検索語を入力してください。';list.innerHTML='';moreEl.hidden=true;return;}
    var hits=[];index.forEach(function(it){var s=score(it,terms);if(s>0)hits.push([s,it]);});
    hits.sort(function(a,b){return b[0]-a[0]||a[1].t.localeCompare(b[1].t,'ja');});
    if(!hits.length){statusEl.textContent='「'+q+'」に一致する記事は見つかりませんでした。';list.innerHTML='';moreEl.hidden=true;return;}
    statusEl.textContent='「'+q+'」の検索結果：'+hits.length+'件';
    list.innerHTML=hits.slice(0,LIMIT).map(function(h){var it=h[1];return '<li><a href="/media/'+it.s+'/">'
      +'<span class="th th--image th--search" aria-hidden="true"><img class="th__image" src="'+esc(it.cover)+'" width="1536" height="1024" alt="" loading="lazy" decoding="async"></span><span class="art__copy">'
      +'<span class="art__t">'+esc(it.t)+'</span><span class="art__d">'+esc(it.d)+'</span>'
      +'<span class="art__m"><span class="chip chip--p">'+esc(it.p)+'</span><span class="chip">'+esc(it.h)+'</span></span></span></a></li>';}).join('');
    if(hits.length>LIMIT){moreEl.hidden=false;moreEl.textContent='上位'+LIMIT+'件を表示しています。絞り込むには語を足してください（例：「スカウト 新卒」）。';}
    else moreEl.hidden=true;
  }
  var timer;
  function run(q){statusEl.textContent='検索中…';loadIndex().then(function(){render(q);})
    .catch(function(){statusEl.textContent='検索データを読み込めませんでした。時間をおいて再度お試しください。';});}
  input.addEventListener('input',function(){clearTimeout(timer);var q=input.value.trim();if(!q){list.innerHTML='';statusEl.textContent='検索語を入力してください。';moreEl.hidden=true;return;}timer=setTimeout(function(){run(q);},150);});
  document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();run(input.value.trim());});
  var q0=new URLSearchParams(location.search).get('q');
  if(q0){input.value=q0;run(q0.trim());}
  input.focus();
})();
</script>`
    + foot();
}

/* 検索インデックス。キー名とラベルの繰り返しを削ってサイズを抑える。
   { p: [柱名], h: [ハブ名], g: [タグ名], i: [[slug, title, desc, 柱番号, ハブ番号, target, [タグ番号], カバー画像URL]] } */
function searchJson(all, ctx) {
  const DESC_MAX = 90;
  const pl = PILLARS.map(p => p.name), hl = HUBS.map(h => h.name), gl = [];
  const gid = v => { const i = gl.indexOf(v); return i >= 0 ? i : gl.push(v) - 1; };
  const items = all.map(a => {
    const d = a.description || '';
    return [a.slug, a.title, d.length > DESC_MAX ? d.slice(0, DESC_MAX) + '…' : d,
      PILLARS.findIndex(p => p.key === a.pillar), HUBS.indexOf(hubOf(a)), a.target || '',
      a.tags.filter(t => { const x = TAG_BY_LABEL.get(t); return x && ctx.liveTags.has(x.slug); }).map(gid), coverFor(a).image];
  });
  return JSON.stringify({ p: pl, h: hl, g: gl, i: items });
}

/* 旧URL（ページ送りを /page-N.html から /N/ に変えた分）の転送ページ */
function redirectHtml(to) {
  return `<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8"><title>移動しました｜エラベル</title>
<meta name="robots" content="noindex,follow"><link rel="canonical" href="${SITE}${to}">
<meta http-equiv="refresh" content="0; url=${to}"></head>
<body><p><a href="${to}">新しいページへ移動しました</a></p></body></html>`;
}

/* ---------- CSS ---------- */
const CSS = `:root{
  --paper:#F8F9F5;--surface:#FFFFFF;--surface-2:#EDF1E7;
  --ink:#122B2B;--ink-soft:#5C6B69;--ink-faint:#63756C;
  --line:#DCE3DC;--line-strong:#B8C8BA;
  --accent:#24584B;--accent-strong:#173F35;--accent-ink:#24584B;--accent-tint:#E9F0DE;
  --navy:#122B2B;--on-navy:#F6FAF3;--on-navy-soft:#C5D5C7;--on-navy-line:#33534A;
  --sans:"Hiragino Kaku Gothic ProN","Hiragino Sans","Yu Gothic",YuGothic,"Noto Sans JP","Segoe UI",sans-serif;
  --mono:"SFMono-Regular","SF Mono","Cascadia Code",Consolas,"Roboto Mono",monospace;
  --maxw:1060px;--hubw:900px;--readw:760px;--radius:12px;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--sans);line-height:1.9;
  -webkit-font-smoothing:antialiased;overflow-x:hidden}
h1,h2,h3,h4,p,ul,ol{margin:0}
a{color:inherit;text-decoration:none}
.wrap{max-width:var(--maxw);margin:0 auto;padding:0 20px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.btn{display:inline-flex;align-items:center;gap:9px;font-weight:800;font-size:.95rem;padding:14px 26px;border-radius:11px;
  cursor:pointer;border:1px solid transparent;transition:transform .15s ease,background .2s ease;white-space:nowrap}
.btn-primary{background:var(--accent);color:#fff;box-shadow:0 10px 26px -10px var(--accent)}
.btn-primary:hover{background:var(--accent-strong);transform:translateY(-1px)}

header.nav{position:sticky;top:0;z-index:50;background:rgba(248,249,245,.94);
  backdrop-filter:saturate(180%) blur(12px);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;justify-content:space-between;height:64px;gap:16px}
.brand{display:flex;align-items:center;gap:11px;font-weight:800}
.brand .mk{width:32px;height:32px;border-radius:9px;flex:none;background:var(--navy);display:grid;place-items:center}
.brand .mk svg{display:block}
.brand .nm{font-size:1.05rem;line-height:1.2;letter-spacing:.02em}
.brand .nm small{display:block;font-family:var(--mono);font-size:.56rem;letter-spacing:.14em;color:var(--ink-faint);font-weight:600}
.nav-links{display:flex;gap:18px;font-size:.88rem;font-weight:700;color:var(--ink-soft);margin-left:auto;margin-right:6px}
.nav-links a:hover{color:var(--accent-ink)}
.cta-mini{padding:10px 18px;font-size:.86rem}
@media (max-width:900px){.nav-in{flex-wrap:wrap;height:auto;padding-top:10px;row-gap:4px}.nav-links{order:3;width:calc(100% + 40px);margin:0 -20px;padding:6px 20px 10px;overflow-x:auto;white-space:nowrap;gap:22px;font-size:.86rem;scrollbar-width:none;-webkit-overflow-scrolling:touch}.nav-links::-webkit-scrollbar{display:none}}
@media (max-width:560px){.brand .nm small{display:none}}

/* パンくず */
.crumb{display:flex;flex-wrap:wrap;align-items:baseline;gap:.45em;font-size:.82rem;color:var(--ink-faint);margin-bottom:10px}
.crumb a:hover{color:var(--accent-ink);text-decoration:underline}
.crumb i{font-style:normal;color:var(--line-strong)}
.crumb span{color:var(--ink-soft)}

/* ===== 一覧（トップ・柱・ハブ・タグ・検索） ===== */
.hub{max-width:var(--hubw);padding-top:30px;padding-bottom:70px}
.hub h1{font-size:1.7rem;line-height:1.5;margin:.3em 0 .4em}
.hub .lead{color:var(--ink-soft)}
.hub .lead strong{color:var(--ink)}
.sec{font-size:1.25rem;line-height:1.5;margin:2.4em 0 .7em;padding:.4em .8em;border-left:5px solid var(--navy);
  background:var(--surface-2);border-radius:4px;scroll-margin-top:80px;display:flex;justify-content:space-between;align-items:baseline;gap:.6em}
.pageof{font-size:.78rem;color:var(--ink-faint);font-weight:400}
.note{color:var(--ink-faint);font-size:.92rem;margin:-.1em 0 .9em}
.note a,.lead a{color:var(--accent-ink);text-decoration:underline;text-underline-offset:3px}
.group{margin-top:1.3em}
.allhubs{list-style:none;margin:.4em 0 0;padding:0;display:flex;flex-wrap:wrap;gap:.4em 1.4em;font-size:.92rem}
.allhubs a{font-weight:700;color:var(--accent-ink)}.allhubs a:hover{text-decoration:underline}
.allhubs .count{margin-left:.3em;color:var(--ink-soft);font-size:.82rem}
.alllist{margin:.4em 0 0;padding-left:1.3em;line-height:1.7;font-size:.94rem}
.alllist li{margin:.25em 0}.alllist a{color:var(--ink)}.alllist a:hover{text-decoration:underline;color:var(--accent-ink)}
.sec a{color:inherit}.sec a:hover{text-decoration:underline}
.alls .sec{scroll-margin-top:80px}
.group h3{font-size:1rem;display:flex;align-items:baseline;gap:.6em;margin-bottom:.2em}
.group h3::before{content:'';width:3px;height:1em;background:var(--accent);border-radius:2px;align-self:center}
.gcount{font-size:.75rem;color:var(--ink-faint);font-weight:400}
.gnote{font-size:.85rem;color:var(--ink-faint);margin-bottom:.6em}
.count{font-size:.76rem;color:var(--ink-faint);font-weight:400;margin-left:.45em}

.msearch{display:flex;gap:8px;margin:1.3em 0 0}
.msearch input{flex:1;min-width:0;padding:.7em 1em;font-size:.95rem;font-family:inherit;border:1px solid var(--line-strong);
  border-radius:9px;background:var(--surface);color:var(--ink)}
.msearch input:focus{outline:2px solid var(--navy);outline-offset:-1px;border-color:var(--navy)}
.msearch button{padding:.7em 1.6em;font-size:.95rem;font-weight:800;font-family:inherit;cursor:pointer;border:none;border-radius:9px;
  background:var(--navy);color:#fff}
.msearch button:hover{background:#1B2E4F}
@media (max-width:480px){.msearch input{font-size:.88rem}.msearch button{padding:.7em 1.1em}}
.status{margin:1.3em 0 .2em;font-size:.9rem;color:var(--ink-soft);font-weight:700}
.fallback{margin-top:2.2em}

.jump{display:flex;flex-wrap:wrap;gap:8px;margin:1.3em 0 0}
.jump a{font-size:.85rem;padding:.35em 1em;border:1px solid var(--line-strong);border-radius:999px;background:var(--surface);color:var(--ink-soft)}
.jump a:hover{border-color:var(--navy);color:var(--ink)}

.chips{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:7px}
.chips a{display:inline-flex;align-items:baseline;padding:.36em .95em;border:1px solid var(--line-strong);border-radius:999px;
  background:var(--surface);font-size:.87rem;font-weight:700}
.chips a:hover{background:var(--navy);border-color:var(--navy);color:#fff}
.chips a:hover .count{color:#B9C4D4}

.grid{list-style:none;padding:0;margin:0;display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(270px,1fr))}
.grid a{display:flex;flex-direction:column;gap:.2em;height:100%;padding:.75em 1em;border:1px solid var(--line);border-radius:9px;background:var(--surface)}
.grid a:hover{border-color:var(--navy)}
.grid__n{display:flex;justify-content:space-between;align-items:baseline;font-weight:800;font-size:.95rem}
.grid__d{font-size:.8rem;color:var(--ink-faint);line-height:1.7}
@media (max-width:600px){.grid{grid-template-columns:1fr}}
.more{margin:1em 0 0;font-size:.92rem}
.more a{font-weight:800;color:var(--ink)}
.more a:hover{text-decoration:underline;color:var(--accent-ink)}
.hub-links{display:flex;flex-wrap:wrap;gap:.4em 1.4em;margin:1em 0 0;font-size:.92rem}
.hub-links a{font-weight:800;color:var(--accent-ink)}
.hub-links a:hover{text-decoration:underline}

/* 記事リスト（タイトル＋説明＋チップ） */
.art{list-style:none;padding:0;margin:.3em 0 0}
.art li{border-bottom:1px solid var(--line)}
.art a{display:block;padding:1em .3em}
.art a:hover{background:var(--surface)}
.art__t{display:block;font-weight:800;line-height:1.6}
.art a:hover .art__t{text-decoration:underline}
.art__d{display:-webkit-box;margin-top:.25em;font-size:.87rem;color:var(--ink-soft);line-height:1.75;
  -webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.art__m{display:flex;flex-wrap:wrap;gap:.45em;margin-top:.45em}
.art__m:empty{display:none}
.chip{display:inline-block;font-size:.73rem;border-radius:4px;padding:1px 8px;background:var(--surface-2);color:var(--ink-soft);font-weight:600}
.chip--p{background:var(--navy);color:#fff}
.art--compact a{display:flex;justify-content:space-between;align-items:baseline;gap:.8em;padding:.75em .3em}
.art--compact .art__t{font-size:.95rem}
.art--compact .chip{flex-shrink:0}
@media (max-width:600px){.art__d{-webkit-line-clamp:1}.art--compact a{flex-direction:column;gap:.2em}}

.pager{display:flex;align-items:center;justify-content:center;gap:1.2em;margin:2.2em 0 0;font-size:.9rem}
.pager a{font-weight:800;padding:.5em 1.2em;border:1px solid var(--line-strong);border-radius:8px;background:var(--surface)}
.pager a:hover{border-color:var(--navy)}
.pager .off{color:var(--line-strong);padding:.5em 1.2em;border:1px solid var(--line);border-radius:8px}
.pager .now{color:var(--ink-faint);font-family:var(--mono)}

/* シェア */
.share{margin:2.4em 0 0;display:flex;flex-wrap:wrap;align-items:center;gap:.6em 1em}
.share__t{font-size:.82rem;font-weight:800;color:var(--ink-faint)}
.share ul{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px}
.share a{display:inline-block;font-size:.82rem;font-weight:700;padding:.3em .95em;border:1px solid var(--line-strong);border-radius:999px;background:var(--surface)}
.share a:hover{border-color:var(--navy)}

/* 締めのCTA */
.cta{margin-top:2.6rem;padding:2rem 1.5rem;border-radius:var(--radius);background:var(--navy);color:#fff;text-align:center}
.cta h2{font-size:1.25rem;line-height:1.5;margin:0 0 .6em;color:#fff;background:none;border:0;padding:0}
.cta p{color:var(--on-navy-soft);font-size:.93rem}
.cta__actions{display:flex;flex-wrap:wrap;gap:.8rem;justify-content:center;margin-top:1.1rem}
.cta__btn{display:inline-block;padding:.8rem 2.2rem;background:var(--accent);color:#fff;border-radius:9px;font-weight:800}
.cta__btn:hover{background:var(--accent-strong)}
.cta__btn--sub{background:transparent;border:1px solid var(--on-navy-line);color:var(--on-navy)}
.cta__btn--sub:hover{background:#13274A}
.cta__other{margin:1.1rem 0 0;padding-top:1rem;border-top:1px solid var(--on-navy-line);font-size:.85rem}
.cta__other a{color:#fff;text-decoration:underline;text-underline-offset:.3em}
@media (max-width:480px){.cta__actions{flex-direction:column;align-items:stretch}}

/* ===== 記事 ===== */
.art-page{max-width:var(--readw);padding-top:30px;padding-bottom:70px;font-size:16px}
.art-page h1{font-size:1.65rem;line-height:1.5;margin:8px 0}
.meta{display:flex;flex-wrap:wrap;align-items:center;gap:.5em;font-size:.85rem;color:var(--ink-faint);margin-bottom:26px}
.meta__hub{font-weight:800;color:var(--ink);background:var(--surface-2);border-radius:4px;padding:1px 9px}
.meta__hub:hover{background:var(--line)}
.meta__date{font-family:var(--mono);font-size:.78rem}
@media (max-width:600px){.art-page{font-size:15.5px}.art-page h1{font-size:1.35rem}}

.toc{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:1.1rem 1.4rem 1.2rem;margin-bottom:2.4em}
.toc__t{font-size:.82rem;font-weight:800;letter-spacing:.08em;margin-bottom:.5em}
.toc ol{margin:0;padding-left:1.4em;font-size:.92rem}
.toc li{margin:.3em 0}
.toc a{color:var(--ink-soft)}
.toc a:hover{color:var(--ink);text-decoration:underline}

.body h2{font-size:1.3rem;line-height:1.55;margin:2.5em 0 1em;padding:.4em .8em;border-left:5px solid var(--navy);
  background:var(--surface-2);border-radius:4px;scroll-margin-top:88px}
.body h3{font-size:1.1rem;margin:2em 0 .8em;scroll-margin-top:88px}
.body h4{font-size:1rem;margin:1.5em 0 .6em;color:var(--ink-soft)}
.body p{margin:1.1em 0}
.body ul,.body ol{margin:1.1em 0;padding-left:1.5em}
.body li{margin:.4em 0}
.body strong{font-weight:800}
.body code{font-family:var(--mono);font-size:.88em;background:var(--surface-2);padding:2px 6px;border-radius:5px}
.body a{color:var(--accent-ink);text-decoration:underline;text-underline-offset:3px}
.body hr{border:0;border-top:1px solid var(--line);margin:2.5em 0}
.body blockquote{margin:1.2em 0;padding:14px 20px;border-left:3px solid var(--accent);
  background:var(--surface);color:var(--ink-soft);border-radius:0 10px 10px 0}
.body blockquote p{margin:.4em 0}
.tw{overflow-x:auto;margin:1.5em 0;border:1px solid var(--line);border-radius:10px;background:var(--surface)}
.body table{border-collapse:collapse;width:100%;font-size:.92rem}
.body th,.body td{padding:9px 13px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.body th{background:var(--surface-2);font-weight:800;white-space:nowrap}
.body tbody tr:last-child td{border-bottom:0}

/* 本文中の中間CTA（markdown本文に <aside class="cta-inline"> で記述） */
.cta-inline{margin:2.4em 0;padding:1.1rem 1.3rem;border:1px solid var(--line);border-left:4px solid var(--navy);border-radius:8px;
  background:var(--surface);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem}
.cta-inline p{margin:0;font-weight:800;font-size:.93rem}
.cta-inline a{background:var(--accent);color:#fff;font-weight:800;font-size:.88rem;padding:.6rem 1.5rem;border-radius:7px;white-space:nowrap;text-decoration:none}
.cta-inline a:hover{background:var(--accent-strong)}
@media (max-width:600px){.cta-inline{flex-direction:column;align-items:stretch}.cta-inline a{text-align:center}}

.sources{margin-top:2.6rem;padding:1.1rem 1.4rem;border:1px solid var(--line);border-radius:10px;background:var(--surface);font-size:.88rem;color:var(--ink-soft)}
.sources ul{margin:.6em 0 0;padding-left:1.2em}
.sources li{margin-bottom:.3em}
.sources a{color:var(--accent-ink);text-decoration:underline;text-underline-offset:3px}
.reviewed{margin:.9em 0 0;color:var(--ink-faint);font-size:.84rem}

/* 本文直後の「次の一歩」ボックス */
.nextbox{margin:2.2rem 0 .4rem;padding:20px 22px;border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:8px;background:var(--surface)}
.nextbox__t{font-weight:800;font-size:1.05rem;margin-bottom:6px}
.nextbox__l{font-size:.92rem;color:var(--ink-soft);margin-bottom:10px}
.nextbox ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.nextbox a{font-weight:800;font-size:.95rem;color:var(--accent-ink)}
.nextbox a:hover{text-decoration:underline}

.block{margin-top:2.6rem}
.block__t{font-size:1.05rem;margin:0 0 .5em;padding:.35em .8em;border-left:5px solid var(--navy);background:var(--surface-2);border-radius:4px}
.article-purpose{font-size:.76rem;color:var(--ink-soft);padding:14px 18px;background:#eef2ea;border-left:3px solid #91a887;margin:18px 0}.body{overflow-wrap:anywhere}.body table{display:block;overflow-x:auto}.author{margin-top:2.6rem;padding-top:22px;border-top:1px solid var(--line);font-size:.88rem;color:var(--ink-soft)}
.author__t{font-size:.74rem;font-weight:800;letter-spacing:.1em;color:var(--ink-faint)}
.author__n{font-size:1rem;font-weight:800;color:var(--ink);margin:4px 0 6px}

footer{background:var(--navy);color:var(--on-navy-soft);border-top:1px solid var(--on-navy-line);padding:46px 0 40px;font-size:.88rem}
.foot-in{display:flex;flex-wrap:wrap;justify-content:space-between;gap:26px}
.foot-brand{color:#fff;font-weight:800;font-size:1.05rem}
.foot-links{display:flex;flex-wrap:wrap;gap:8px 22px}
.foot-links a:hover{color:#fff}
.foot-copy{margin-top:26px;padding-top:18px;border-top:1px solid var(--on-navy-line);font-size:.8rem;color:#6E8199}
/* Contextual editorial service suggestions: part of each article, rather than a catalogue. */
.service-guide{margin:3.5rem 0;padding-top:1.8rem;border-top:3px solid var(--navy);scroll-margin-top:100px}
.body .service-guide__eyebrow{font-size:.74rem;font-weight:800;letter-spacing:.08em;color:var(--accent-ink);margin-bottom:.6rem}
.body .service-guide h2{margin-top:0;border:none;padding:0;font-size:1.55rem;line-height:1.65}
.body .service-guide__context{font-size:.78rem;color:var(--ink-soft);border-bottom:1px solid var(--line);padding-bottom:1.2rem}
.service-guide__choices{display:grid;gap:0}
.service-option{padding:1.6rem 0;border-bottom:1px solid var(--line)}
.body .service-option__angle{font-weight:800;font-size:.8rem;color:var(--accent-ink);margin:0 0 .4rem}
.body .service-option h3{font-size:1.35rem;margin:.3rem 0 .35rem;padding:0;border:none}
.body .service-option__company{font-size:.76rem;color:var(--ink-soft);margin:.2rem 0 1rem}
.service-option__company span{display:inline-block;margin-left:.5rem;background:var(--accent-tint);padding:.1rem .5rem;border-radius:3px;color:var(--accent-ink);font-weight:800}
.service-option dl{margin:1rem 0;font-size:.85rem;line-height:1.85}
.service-option dl div{display:grid;grid-template-columns:11.5rem 1fr;gap:1rem;padding:.65rem 0;background:transparent}
.service-option dt{font-weight:700;color:var(--ink-soft)}.service-option dd{margin:0}
.body a.service-option__link{display:inline-block;font-size:.85rem;font-weight:800;color:var(--accent-ink);text-decoration:underline;text-underline-offset:4px}
.service-guide__check{margin-top:1.5rem;padding:1.3rem 1.5rem;background:var(--accent-tint);border-radius:5px}
.body .service-guide__check h3{margin:0 0 .6rem;padding:0;border:none;font-size:1rem}
.body .service-guide__check p{margin:0;font-size:.88rem}
.body .service-guide__note{font-size:.72rem;color:var(--ink-soft);line-height:1.9;margin-top:1.1rem}
.body a.service-option__bn{display:block;width:300px;max-width:100%;margin:.4rem 0 1rem}.service-option__bn img{display:block;width:300px;max-width:100%;height:auto;border-radius:6px}
/* 人事副業（個人向け）の記事のPR枠（service-guides.js の personGuideFor） */
.article-affiliate{margin:2rem 0;padding:1.4rem;border:1px solid var(--line);border-radius:8px;background:#fffaf4;scroll-margin-top:100px}
.article-affiliate__label{margin:0 0 .6rem;font-size:.75rem;font-weight:800;color:var(--accent-ink)}
.article-affiliate h2{margin:0 0 .7rem;font-size:1.2rem;line-height:1.6}
.article-affiliate h3{margin:.5rem 0;font-size:1rem}.article-affiliate p{line-height:1.9}
.article-affiliate__context,.article-affiliate__note,.article-affiliate__company{font-size:.8rem;color:var(--ink-soft)}
.article-affiliate__content{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:1.2rem;align-items:center}
.article-affiliate .service-option__bn{display:block;width:300px;max-width:100%;margin:0 auto}
.article-affiliate .service-option__bn img{display:block;width:300px;max-width:100%;height:auto}
@media(max-width:780px){.article-affiliate__content{grid-template-columns:minmax(0,1fr)}.article-affiliate{padding:1rem}}
.pr-guide{margin:3.5rem 0;padding:1.6rem 1.4rem;border:2px solid var(--accent-ink);border-radius:10px;background:#fffaf4;scroll-margin-top:100px}
.body .pr-guide__eyebrow{display:inline-block;font-size:.72rem;font-weight:800;letter-spacing:.06em;color:var(--accent-ink);border:1px solid var(--accent-ink);border-radius:3px;padding:.05rem .5rem;margin:0 0 .6rem}
.body .pr-guide h2{margin-top:0;border:none;padding:0;font-size:1.4rem;line-height:1.6}
.pr-guide__cards{display:grid;gap:1.2rem;margin-top:1rem}
.pr-card{position:relative;padding:1.2rem;border:1px solid var(--line);border-radius:8px;background:#fff}
.body .pr-card__name{font-weight:900;font-size:1.1rem;margin:0}.pr-card__name span{font-size:.7rem;font-weight:800;color:var(--accent-ink);background:var(--accent-tint);padding:.05rem .45rem;border-radius:3px;vertical-align:2px}
.body .pr-card__catch{font-weight:800;color:var(--accent-ink);margin:.3rem 0 .6rem}
.body a.pr-card__bn{display:block;width:300px;max-width:100%;margin:0 auto .6rem}.pr-card__bn img{display:block;width:300px;max-width:100%;height:auto;border-radius:6px}
.pr-card ul{margin:.4rem 0;padding-left:1.2em;font-size:.9rem}
.body .pr-card__who{font-size:.85rem;background:var(--accent-tint);padding:.5rem .8rem;border-radius:5px;margin:.6rem 0}
.body a.pr-card__btn{display:block;max-width:380px;margin:.8rem auto 0;padding:.8rem 1rem;border-radius:999px;background:linear-gradient(180deg,#ff8a1f,#f0650a);box-shadow:0 4px 0 #c04f05;color:#fff;font-weight:800;text-align:center;text-decoration:none}
.body .pr-guide__note{font-size:.72rem;color:var(--ink-soft);line-height:1.9;margin-top:1rem}
#service-options{scroll-margin-top:110px}
@media(max-width:600px){.body .service-guide h2{font-size:1.3rem}.service-option dl div{grid-template-columns:1fr;gap:.2rem}.body .service-option h3{font-size:1.15rem}.service-guide__check{padding:1.1rem}.service-option__company span{margin-left:0;margin-top:.4rem;display:table}}

/* ===== ポータル風（記事トップ・記事ページ） ===== */
:root{--brand:#E4572E}
.hub--top{max-width:var(--maxw)}
/* カテゴリのタブ列。はみ出しはこの列の中だけで横スクロール */
.tabs{margin:1.1em 0 0;border-bottom:1px solid var(--line);overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:thin}
.tabs ul{list-style:none;margin:0;padding:0;display:flex;gap:2px;white-space:nowrap;width:max-content}
.tabs a{display:block;padding:.55em .95em;font-size:.87rem;font-weight:700;color:var(--ink-soft);border-bottom:3px solid transparent}
.tabs a:hover{color:var(--ink);border-bottom-color:var(--line-strong)}
.tabs a[aria-current]{color:var(--ink);border-bottom-color:var(--brand)}

.portal{display:grid;gap:40px}
.portal__main{min-width:0}
@media (min-width:1024px){.portal{grid-template-columns:minmax(0,1fr) 300px}}
.sech{display:flex;justify-content:space-between;align-items:baseline;gap:.4em 1em;margin:2.4em 0 .9em;padding:.4em .8em;
  border-left:5px solid var(--navy);background:var(--surface-2);border-radius:4px}
.sech h2{font-size:1.2rem;line-height:1.5;scroll-margin-top:80px}
.sech a{flex:none;font-size:.82rem;font-weight:800;color:var(--accent-ink)}
.sech a:hover{text-decoration:underline}
@media (max-width:480px){.sech{flex-direction:column}.sech h2{font-size:1.1rem}}
.catsec__h{font-size:1rem;margin:1.8em 0 .6em}
.go{margin-top:.9em}

/* CSSだけのサムネイル（16:9。色はハブごとの固定表 .th--{ハブ}） */
.th{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:6px;aspect-ratio:16/9;width:100%;
  padding:10px 12px;background:var(--th,var(--accent));color:#fff;overflow:hidden;border-radius:8px}
.th::after{content:'';position:absolute;right:-16%;bottom:-45%;width:65%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.1)}
.th::before{content:'';position:absolute;left:12px;bottom:10px;width:22px;height:3px;border-radius:2px;background:var(--brand)}
.th__c{position:relative;z-index:1;font-size:.68rem;font-weight:700;line-height:1.4;opacity:.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.th__k{position:relative;z-index:1;margin-bottom:10px;font-size:1.02rem;font-weight:800;line-height:1.35;overflow-wrap:anywhere;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.th--lg .th__c{font-size:.8rem}
.th--lg .th__k{font-size:1.55rem}
.th--sm{flex:none;width:96px;padding:6px 8px;border-radius:6px;justify-content:center}
.th--sm .th__c,.th--sm::before{display:none}
.th--sm .th__k{margin:0;font-size:.7rem;-webkit-line-clamp:3}

/* カード */
.cards{list-style:none;padding:0;margin:0;display:grid;gap:20px 16px;grid-template-columns:repeat(2,minmax(0,1fr))}
@media (min-width:760px){.cards{grid-template-columns:repeat(3,minmax(0,1fr))}.cards--rel{grid-template-columns:repeat(2,minmax(0,1fr))}}
.card a{display:flex;flex-direction:column;gap:8px;height:100%}
.card a:hover .card__t{text-decoration:underline}
.card a:hover .th{filter:brightness(1.08)}
.card__b{display:flex;flex-direction:column;gap:3px;min-width:0}
.card__m{display:flex;flex-wrap:wrap;align-items:baseline;gap:.1em .7em;font-size:.72rem;line-height:1.5;color:var(--ink-faint)}
.card__cat{font-weight:800;color:var(--accent-ink)}
.card__m time{font-family:var(--mono)}
.card__t{font-weight:800;font-size:.9rem;line-height:1.6;overflow-wrap:anywhere;
  display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.card__d{font-size:.85rem;color:var(--ink-soft);line-height:1.75;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.card--mini a{flex-direction:row;align-items:flex-start;gap:12px}
.card--mini .card__t{font-size:.85rem}
@media (max-width:420px){.cards{gap:16px 12px}.card__t{font-size:.85rem}.th__k{font-size:.9rem}}

/* 注目枠 */
.hero{display:grid;gap:18px}
.hero ul{list-style:none;margin:0;padding:0}
.hero__sub{display:grid;gap:14px;align-content:start}
.hero__sub li+li{border-top:1px solid var(--line);padding-top:14px}
.card--big .card__t{font-size:1.2rem;-webkit-line-clamp:4}
@media (min-width:760px){.hero{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)}}

/* サイドバー（1024px以上で右。未満は本文の後ろ） */
.side{min-width:0;display:flex;flex-direction:column;gap:22px}
.side__box{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:16px 18px}
.side__h{font-size:.98rem;line-height:1.5;margin:0 0 .7em;padding:0 0 .5em;border:0;border-bottom:2px solid var(--navy);background:none}
.side__note{font-size:.75rem;color:var(--ink-faint);line-height:1.6;margin:-.3em 0 .4em}
.side__cta{background:var(--navy);border-color:var(--navy);color:#fff}
.side__cta .side__h{color:#fff;border-bottom-color:var(--on-navy-line)}
.side__l{font-size:.82rem;line-height:1.75;color:var(--on-navy-soft);margin:0 0 1em}
.side__cta .cta__btn{display:block;text-align:center;padding:.7rem 1rem;font-size:.88rem}
.side__p{font-weight:800;font-size:.88rem;margin:.7em 0 .15em}
.side__p:first-of-type{margin-top:0}
.side__p a:hover{text-decoration:underline}
.side__p--other{display:flex;flex-direction:column;gap:.2em;margin-top:.9em;font-size:.84rem;color:var(--accent-ink)}
.side__cats{list-style:none;margin:0;padding:0}
.side__cats a{display:flex;justify-content:space-between;gap:.6em;padding:.3em 0;font-size:.84rem;line-height:1.6;color:var(--ink-soft);border-bottom:1px dashed var(--line)}
.side__cats a:hover{color:var(--ink)}
.side .chips{gap:6px}
.side .chips a{font-size:.78rem}
.side .more{font-size:.85rem}
.minis{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.ranks{list-style:none;margin:0;padding:0;counter-reset:r}
.ranks li{counter-increment:r;border-bottom:1px solid var(--line)}
.ranks li:last-child{border-bottom:0}
.ranks a{display:grid;grid-template-columns:26px minmax(0,1fr);column-gap:10px;padding:.65em 0}
.ranks a::before{content:counter(r);grid-row:span 2;display:grid;place-items:center;width:26px;height:26px;border-radius:6px;
  background:var(--navy);color:#fff;font-weight:800;font-size:.8rem;font-family:var(--mono);line-height:1}
.ranks li:nth-child(-n+3) a::before{background:var(--brand)}
.ranks__t{font-weight:800;font-size:.86rem;line-height:1.55}
.ranks a:hover .ranks__t{text-decoration:underline}
.ranks__c{font-size:.72rem;color:var(--ink-faint);line-height:1.5}

/* 記事ページ：PCは本文（約680px）＋右サイドバー */
.art-page{max-width:var(--maxw)}
.art-layout{display:grid;gap:40px}
.art-main{min-width:0}
.art-layout>*{width:100%;max-width:var(--readw);margin:0 auto}
@media (min-width:1024px){
  .art-layout{grid-template-columns:minmax(0,1fr) 300px}
  .art-layout>*{max-width:none;margin:0}
  .side__stick{position:sticky;top:84px}
}
.meta--top{margin:6px 0 0;gap:.4em .6em}
.meta__pillar{font-weight:800;font-size:.8rem;color:var(--ink-soft)}
.meta__pillar:hover{text-decoration:underline}
.meta--top .meta__hub{background:var(--th,var(--navy));color:#fff;font-size:.78rem}
.meta--top .meta__hub:hover{background:var(--th,var(--navy));opacity:.88}
.block .more{margin-top:1.1em}
${thumbCss()}

/* AI生成のカテゴリ別イラスト＋記事ごとの見出し。文字はHTMLなので拡大・修正できる。 */
.th--image{display:block;padding:0;isolation:isolate;container-type:inline-size;aspect-ratio:3/2;overflow:hidden;border-radius:9px;background:#123b30}
.th--image::before,.th--image::after{display:none}
.th__image{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;max-width:100%}
.th__shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(2,15,19,.4),rgba(2,15,19,.18) 42%,transparent 70%)}
.th__copy{position:absolute;inset:10% 6% 8%;width:48%;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:6px;color:#fff}
.th--image .th__c{display:block;max-width:100%;font-size:clamp(8px,2.7cqw,12px);padding:3px 6px;border:1px solid rgba(255,255,255,.5);border-radius:3px;opacity:1}
.th--image .th__k{margin:0;font-size:clamp(13px,6cqw,28px);font-weight:900;line-height:1.4;letter-spacing:-.025em;text-wrap:pretty;-webkit-line-clamp:4;text-shadow:0 1px 6px rgba(0,0,0,.18)}
.th__brand{font-size:clamp(8px,2.7cqw,12px);font-weight:800;letter-spacing:.06em}.th__brand span{font-size:.7em;font-weight:500;letter-spacing:.12em;margin-left:.3em;opacity:.75}
.th--hero .th__k{font-size:clamp(20px,5.5cqw,44px)}
.th--hero .th__c,.th--hero .th__brand{font-size:clamp(11px,2.2cqw,16px)}
/* 本文内の手順図・判断図 */
.body .editorial-diagram{margin:1.8rem 0;padding:clamp(1rem,3vw,1.5rem);border:1px solid #cbdcd7;border-radius:14px;background:#eef5f2;color:#18342f}
.editorial-diagram figcaption{font-size:1.08rem;font-weight:700;line-height:1.5}
.body .editorial-diagram__cards{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:1rem;margin:1rem 0;padding:0;list-style:none}
.body .editorial-diagram__cards li{position:relative;margin:0;padding:.85rem;border:1px solid #c0d7cf;border-radius:9px;background:#fff;overflow-wrap:anywhere}
.editorial-diagram__cards strong,.editorial-diagram__cards span{display:block}
.editorial-diagram__cards strong{margin-bottom:.35rem;color:#1e6554;font-size:.79rem;line-height:1.4}
.editorial-diagram__cards span{font-size:.94rem;line-height:1.6}
.editorial-diagram--flow li+li::before{position:absolute;inset:.75rem auto auto -.9rem;color:#1e6554;content:"→";font-weight:700}
.editorial-diagram--compare li{border-top:3px solid #508477}
.body .editorial-diagram p{margin:0;padding:.8rem 0 0;border-top:1px solid #c0d7cf;font-size:.9rem;line-height:1.65}
.editorial-diagram p strong{display:inline-block;margin-right:.35em;color:#1e6554}
@media(max-width:700px){
  .body .editorial-diagram__cards{grid-auto-flow:row;grid-auto-columns:auto}
  .editorial-diagram--flow li+li::before{inset:-1.1rem auto auto .85rem;content:"↓"}
}

.article-cover{margin:1.6rem 0 2rem}.article-cover .th{border-radius:12px;box-shadow:0 10px 28px rgba(11,26,50,.09)}
.th--sm .th__copy,.th--sm .th__shade{display:none}
.th--sm.th--image{padding:0;aspect-ratio:3/2}
.art>li>a{display:grid;grid-template-columns:minmax(140px,30%) minmax(0,1fr);gap:18px;align-items:center;padding:1.1rem 0}
.art__copy{display:block;min-width:0}
.th--list .th__brand{display:none}.th--list .th__copy{inset:9% 5%;width:49%;justify-content:center;gap:7px}
.th--list .th__c{font-size:clamp(7px,2.5cqw,10px);padding:1px 4px}
.th--list .th__k{font-size:clamp(10px,5.5cqw,21px);-webkit-line-clamp:3}
.art--compact>li>a{grid-template-columns:none}
.th--layout-1 .th__copy{justify-content:flex-start}
.th--layout-1 .th__k{margin-top:6%}
.th--layout-1 .th__brand{margin-top:auto}
.th--layout-1 .th__c{background:#f4e2bb;color:#17392f;border-color:#f4e2bb}
.th--layout-1 .th__image{transform:scale(1.055);transform-origin:80% 45%}
.th--layout-2 .th__copy{justify-content:flex-end}
.th--layout-2 .th__c{margin-bottom:auto}
.th--layout-2 .th__k{padding-left:7%;border-left:3px solid #f1bd66}
.th--layout-2 .th__brand{margin-top:5%}
.th--layout-2 .th__image{transform:scale(1.025);transform-origin:85% 70%}
@media(max-width:600px){.art>li>a{grid-template-columns:120px minmax(0,1fr);gap:12px}.article-cover{margin:1.2rem 0 1.6rem}.th--list .th__c{display:none}.th--image .th__k{-webkit-line-clamp:3}.th--hero .th__k{-webkit-line-clamp:4}.th--image .th__copy{gap:4px}}
`;

/* ---------- 出力 ---------- */
function w(rel, html) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html, 'utf8');
}

function main() {
  const check = process.argv.includes('--check');
  const all = load();
  /* 新しい順（同日なら slug 順）。公開日が無いものは末尾 */
  all.sort((a, b) => String(b.pubDate || '').localeCompare(String(a.pubDate || '')) || a.slug.localeCompare(b.slug));

  const RESERVED = new Set(['hub', 'tag', 'search', 'all', 'assets', '_articles', ...PILLARS.map(p => p.key)]);
  const bad = [];
  all.forEach(a => {
    ['title', 'description', 'pillar', 'series', 'reader', 'pubDate'].forEach(k => { if (!a[k]) bad.push(`${a.slug}: ${k} がありません`); });
    if (a.pillar && !PILLAR[a.pillar]) bad.push(`${a.slug}: 知らない pillar「${a.pillar}」`);
    if (a.pillar && a.series && !hubOf(a)) bad.push(`${a.slug}: HUBS に無い series「${a.pillar} / ${a.series}」（build-media.js の HUBS に足す）`);
    if (a.reader && !CTA[a.reader]) bad.push(`${a.slug}: 知らない reader「${a.reader}」`);
    if (RESERVED.has(a.slug) || /^\d+$/.test(a.slug)) bad.push(`${a.slug}: 一覧ページのURLと重なる slug`);
    (a.related || []).forEach(s => { if (!all.some(x => x.slug === s)) bad.push(`${a.slug}: related のリンク先が無い（${s}）`); });
  });
  const dupTag = TAGS.map(t => t.slug).filter((s, i, arr) => arr.indexOf(s) !== i);
  if (dupTag.length) bad.push(`TAG_GROUPS の slug が重複: ${dupTag.join(', ')}`);

  const byPillar = {};
  PILLARS.forEach(p => byPillar[p.key] = all.filter(a => a.pillar === p.key));

  console.log(`記事 ${all.length}件`);
  PILLARS.forEach(p => console.log(`  ${p.name}: ${byPillar[p.key].length}件`));
  if (bad.length) { console.log('⚠ 問題:'); bad.slice(0, 40).forEach(x => console.log('   - ' + x)); }
  if (check) return;
  if (bad.length) { console.log('問題があるので書き出しません。'); process.exit(1); }

  /* ハブ：テーマ（target）順→タイトル順。並びが毎回のビルドで揺れないようにする */
  const byHub = new Map(HUBS.map(h => [h.slug, []]));
  all.forEach(a => byHub.get(hubOf(a).slug).push(a));
  byHub.forEach(list => list.sort((a, b) =>
    String(a.target || '').localeCompare(String(b.target || ''), 'ja') || a.title.localeCompare(b.title, 'ja')));
  const hubCount = new Map([...byHub].map(([k, v]) => [k, v.length]));

  /* タグ：TAG_MIN 本以上あるものだけページを作る */
  const byTag = new Map(TAGS.map(t => [t.slug, []]));
  all.forEach(a => a.tags.forEach(l => { const t = TAG_BY_LABEL.get(l); if (t) byTag.get(t.slug).push(a); }));
  const liveTags = new Set(TAGS.filter(t => byTag.get(t.slug).length >= TAG_MIN).map(t => t.slug));
  const tagGroups = TAG_GROUPS.map(g => ({ ...g,
    tags: g.tags.map(([slug, label]) => ({ slug, label, count: byTag.get(slug).length })).filter(t => liveTags.has(t.slug)) }))
    .filter(g => g.tags.length);

  /* ハブごとの新しい順（all が新しい順なのでそのまま振り分ける）。記事ページの関連記事・トップのカテゴリ別で使う */
  const byHubNew = new Map(HUBS.map(h => [h.slug, []]));
  all.forEach(a => byHubNew.get(hubOf(a).slug).push(a));

  const ctx = { bySlug: new Map(all.map(a => [a.slug, a])), byHub, byHubNew, hubCount, byPillar, liveTags, tagGroups };

  /* 古い出力を消す（記事を削ったときに残骸が残らないように）。_articles と assets は消さない */
  if (fs.existsSync(OUT)) {
    fs.readdirSync(OUT).forEach(f => {
      if (f === '_articles' || f === 'assets') return;
      fs.rmSync(path.join(OUT, f), { recursive: true, force: true });
    });
  }
  w('assets/media.css', CSS + OB.CSS);
  fs.writeFileSync(path.join(DIR, '.nojekyll'), '', 'utf8');

  all.forEach(a => w(`${a.slug}/index.html`, articleHtml(a, ctx)));

  /* トップ・検索 */
  w('index.html', topHtml(all, ctx));
  w('search/index.html', searchHtml());
  w('search.json', searchJson(all, ctx));

  const urls = ['/', '/partner.html', '/privacy.html', '/media/'];

  /* 記事一覧（すべての記事） */
  w('all/index.html', allIndexHtml(ctx));
  urls.push('/media/all/');
  PILLARS.forEach(p => { w(`all/${p.key}/index.html`, allPillarHtml(p, ctx)); urls.push(`/media/all/${p.key}/`); });

  /* 柱。ハブの一覧＋全記事 */
  PILLARS.forEach(p => {
    const list = byPillar[p.key];
    const pages = writePaged({
      base: `/media/${p.key}/`, title: `${p.name}の記事一覧`, desc: p.lead, h1: p.name, lead: p.lead, noPillar: true,
      crumbs: [{ name: 'ホーム', url: '/' }, { name: 'メディア', url: '/media/' }, { name: p.name }],
      top: `<h2 class="sec">テーマから探す</h2>${hubGrid(HUBS.filter(h => h.pillar === p.key), hubCount)}`,
      reader: p.key === 'fukugyo' ? 'person' : 'company',
    }, list);
    urls.push(`/media/${p.key}/`);
    /* 旧URL /media/{柱}/page-N.html */
    for (let n = 2; n <= Math.ceil(list.length / 24); n++)
      w(`${p.key}/page-${n}.html`, redirectHtml(`/media/${p.key}/${Math.min(n, pages) > 1 ? Math.min(n, pages) + '/' : ''}`));
  });

  /* ハブ */
  HUBS.forEach(h => {
    const list = byHub.get(h.slug); if (!list.length) return;
    const p = PILLAR[h.pillar];
    writePaged({
      base: `/media/hub/${h.slug}/`, title: `${h.name}｜${p.name}`, h1: `${p.name}｜${h.name}`,
      desc: `${p.name}の「${h.name}」に関する記事${list.length}本の一覧です。${h.note}`,
      lead: `${h.note} ${p.name}の「${h.name}」に関する記事${list.length}本の一覧です。`, noPillar: true,
      crumbs: [{ name: 'ホーム', url: '/' }, { name: 'メディア', url: '/media/' }, { name: p.name, url: `/media/${p.key}/` }, { name: h.name }],
      links: h.pillar === 'fukugyo'
        ? `<p class="hub-links"><a href="/media/hub/fukugyo-hoshu/">報酬・契約の考え方を読む →</a><a href="/media/fukugyo/">人事副業の記事をすべて見る →</a></p>`
        : `<p class="hub-links"><a href="/compare/">課題別のサービス紹介記事へ →</a><a href="/media/hub/rpo-hiyou/">費用・契約のガイド →</a></p>`,
      reader: h.pillar === 'fukugyo' ? 'person' : 'company', ctaTitle: h.pillar === 'fukugyo' ? null : `${p.name}のサービスを比較する`,
    }, list);
    urls.push(`/media/hub/${h.slug}/`);
  });

  /* タグ（新しい順） */
  tagGroups.forEach(g => g.tags.forEach(t => {
    const list = byTag.get(t.slug);
    const fuku = list.filter(a => a.reader === 'person').length > list.length / 2;
    writePaged({
      base: `/media/tag/${t.slug}/`, title: `「${t.label}」の記事一覧`, h1: `「${t.label}」の記事`,
      desc: `「${t.label}」に関する記事${list.length}本の一覧です。採用代行・スカウト代行・人事副業をまたいでまとめています。`,
      lead: `「${t.label}」に関する記事${list.length}本を、採用代行・スカウト代行・人事副業をまたいでまとめています（${g.name}）。`,
      crumbs: [{ name: 'ホーム', url: '/' }, { name: 'メディア', url: '/media/' }, { name: 'タグ', url: '/media/#tag' }, { name: t.label }],
      reader: fuku ? 'person' : 'company',
    }, list);
    urls.push(`/media/tag/${t.slug}/`);
  }));

  /* 旧URL /media/page-N.html → トップ（トップのページ送りは無くし、新着＋ハブ・タグでたどる形にした） */
  for (let n = 2; n <= Math.ceil(all.length / 24); n++) w(`page-${n}.html`, redirectHtml('/media/'));

  /* sitemap（本体3ページ＋メディア。ページ送りの2ページ目以降と検索は入れない） */
  urls.push('/editorial.html', '/compare/');
  all.forEach(a => urls.push(`/media/${a.slug}/`));
  fs.writeFileSync(path.join(DIR, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`
    + urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')
    + `\n</urlset>\n`, 'utf8');
  fs.writeFileSync(path.join(DIR, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`, 'utf8');

  console.log(`media/ に ${all.length}記事 ＋ 柱${PILLARS.length} ＋ ハブ${HUBS.filter(h => hubCount.get(h.slug)).length} ＋ タグ${liveTags.size} ＋ トップ・検索を書き出しました`);
  console.log(`sitemap.xml: ${urls.length}URL`);
}

if (require.main === module) main();
module.exports = {load, articleHtml};
