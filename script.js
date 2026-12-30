'use strict';
const $ = s => document.querySelector(s);
const app = $('#app'), modal = $('#modal'), dock = $('#dock');
const {rules, order, plans, biz, bio, links} = archive;
const images = {
  "crt-tv-front": "img/crt-tv-front.webp",
  "deco-dog-rainbow": "img/deco-dog-rainbow.webp",
  "gallery-01": "img/gallery-01.webp",
  "gallery-02": "img/gallery-02.webp",
  "gallery-03": "img/gallery-03.webp",
  "gallery-04": "img/gallery-04.webp",
  "gallery-05": "img/gallery-05.webp",
  "gallery-06": "img/gallery-06.webp",
  "gallery-07": "img/gallery-07.webp",
  "gallery-08": "img/gallery-08.webp",
  "gallery-09": "img/gallery-09.webp",
  "gallery-10": "img/gallery-10.webp",
  "gallery-11": "img/gallery-11.webp",
  "gallery-12": "img/gallery-12.webp",
  "gallery-13": "img/gallery-13.webp",
  "gallery-14": "img/gallery-14.webp",
  "gallery-15": "img/gallery-15.webp",
  "gallery-16": "img/gallery-16.webp",
  "gallery-17": "img/gallery-17.webp",
  "game-gesshoku": "img/game-gesshoku.webp",
  "profile-icon": "img/profile-icon.webp",
  "sample-back-1": "img/sample-back-1.webp",
  "sample-back-2": "img/sample-back-2.webp",
  "sample-back-3": "img/sample-back-3.webp",
  "sample-back-4": "img/sample-back-4.webp",
  "sample-back-5": "img/sample-back-5.webp",
  "sample-back-6": "img/sample-back-6.webp",
  "sample-bg-1": "img/sample-bg-1.webp",
  "sample-bg-2": "img/sample-bg-2.webp",
  "sample-header-1": "img/sample-header-1.webp",
  "sample-bg-3": "img/sample-bg-3.webp",
  "sample-bg-4": "img/sample-bg-4.webp",
  "sample-bg-5": "img/sample-bg-5.webp",
  "sample-bg-6": "img/sample-bg-6.webp",
  "sample-bg-7": "img/sample-bg-7.webp",
  "sample-mass-1": "img/sample-mass-1.webp",
  "sample-mass-2": "img/sample-mass-2.webp",
  "sample-mass-3": "img/sample-mass-3.webp",
  "sample-mass-4": "img/sample-mass-4.webp",
  "sample-mass-5": "img/sample-mass-5.webp",
  "sample-ring-1": "img/sample-ring-1.webp",
  "sample-ring-2": "img/sample-ring-2.webp",
  "sample-ring-3": "img/sample-ring-3.webp",
  "sample-senzoku-1": "img/sample-senzoku-1.webp",
  "sample-senzoku-2": "img/sample-senzoku-2.webp",
  "sample-sub-new": "img/sample-sub-new.webp",
  "sample-tachie-1": "img/sample-tachie-1.webp",
  "sample-tachie-2": "img/sample-tachie-2.webp",
  "sample-tachie-3": "img/sample-tachie-3.webp",
  "sample-tachie-4": "img/sample-tachie-4.webp",
  "sera-p-01": "img/sera-p-01.webp",
  "sera-p-02": "img/sera-p-02.webp",
  "sera-p-03": "img/sera-p-03.webp",
  "sera-p-04": "img/sera-p-04.webp",
  "sera-p-05": "img/sera-p-05.webp",
  "sera-p-06": "img/sera-p-06.webp",
  "sera-p-07": "img/sera-p-07.webp",
  "sera-p-08": "img/sera-p-08.webp",
  "sera-p-09": "img/sera-p-09.webp",
  "sera-p-10": "img/sera-p-10.webp",
  "sera-p-11": "img/sera-p-11.webp",
  "sera-p-12": "img/sera-p-12.webp",
  "sera-p-13": "img/sera-p-13.webp",
  "sera-p-14": "img/sera-p-14.webp",
  "sera-p-15": "img/sera-p-15.webp",
  "sera-p-16": "img/sera-p-16.webp",
  "sera-p-17": "img/sera-p-17.webp",
  "sera-p-18": "img/sera-p-18.webp",
  "sera-p-19": "img/sera-p-19.webp",
  "sera-p-20": "img/sera-p-20.webp",
  "sera-set-01": "img/sera-set-01.webp",
  "sera-set-02": "img/sera-set-02.webp",
  "sera-set-03": "img/sera-set-03.webp",
  "sera-set-04": "img/sera-set-04.webp",
  "sera-set-05": "img/sera-set-05.webp",
  "sera-set-06": "img/sera-set-06.webp",
  "sera-set-07": "img/sera-set-07.webp",
  "sera-set-08": "img/sera-set-08.webp",
  "sera-set-09": "img/sera-set-09.webp",
  "sera-set-10": "img/sera-set-10.webp",
  "sera-set-11": "img/sera-set-11.webp",
  "sera-set-12": "img/sera-set-12.webp",
  "sera-set-13": "img/sera-set-13.webp",
  "sera-set-14": "img/sera-set-14.webp",
  "sera-set-15": "img/sera-set-15.webp",
  "sera-set-16": "img/sera-set-16.webp",
  "sera-set-17": "img/sera-set-17.webp",
  "sera-set-18": "img/sera-set-18.webp",
  "tarot2-00-fool": "img/tarot2-00-fool.webp",
  "tarot2-01-magician": "img/tarot2-01-magician.webp",
  "tarot2-02-priestess": "img/tarot2-02-priestess.webp",
  "tarot2-03-empress": "img/tarot2-03-empress.webp",
  "tarot2-04-emperor": "img/tarot2-04-emperor.webp",
  "tarot2-05-hierophant": "img/tarot2-05-hierophant.webp",
  "tarot2-06-lovers": "img/tarot2-06-lovers.webp",
  "tarot2-07-chariot": "img/tarot2-07-chariot.webp",
  "tarot2-08-strength": "img/tarot2-08-strength.webp",
  "tarot2-09-hermit": "img/tarot2-09-hermit.webp",
  "tarot2-10-wheel": "img/tarot2-10-wheel.webp",
  "tarot2-11-justice": "img/tarot2-11-justice.webp",
  "tarot2-12-hanged": "img/tarot2-12-hanged.webp",
  "tarot2-13-death": "img/tarot2-13-death.webp",
  "tarot2-14-temperance": "img/tarot2-14-temperance.webp",
  "tarot2-15-devil": "img/tarot2-15-devil.webp",
  "tarot2-16-tower": "img/tarot2-16-tower.webp",
  "tarot2-17-star": "img/tarot2-17-star.webp",
  "tarot2-18-moon": "img/tarot2-18-moon.webp",
  "tarot2-19-sun": "img/tarot2-19-sun.webp",
  "tarot2-20-judgement": "img/tarot2-20-judgement.webp",
  "tarot2-21-world": "img/tarot2-21-world.webp",
  "tarot2-back": "img/tarot2-back.webp",
  "sin-01-pride": "img/sin-01-pride.webp",
  "sin-02-greed": "img/sin-02-greed.webp",
  "sin-03-envy": "img/sin-03-envy.webp",
  "sin-04-wrath": "img/sin-04-wrath.webp",
  "sin-05-lust": "img/sin-05-lust.webp",
  "sin-06-gluttony": "img/sin-06-gluttony.webp",
  "sin-07-sloth": "img/sin-07-sloth.webp",
  "gem-01-aquamarine": "img/gem-01-aquamarine.webp",
  "gem-02-opal": "img/gem-02-opal.webp",
  "gem-03-diamond": "img/gem-03-diamond.webp",
  "gem-04-emerald": "img/gem-04-emerald.webp",
  "gem-05-sapphire": "img/gem-05-sapphire.webp",
  "gem-06-ruby": "img/gem-06-ruby.webp",
  "gem-07-amethyst": "img/gem-07-amethyst.webp",
  "emotion-01-rose": "img/emotion-01-rose.webp",
  "emotion-02-snake": "img/emotion-02-snake.webp",
  "emotion-03-birdcage": "img/emotion-03-birdcage.webp",
  "emotion-04-key": "img/emotion-04-key.webp",
  "emotion-05-stainedglass": "img/emotion-05-stainedglass.webp",
  "emotion-06-flame": "img/emotion-06-flame.webp",
  "money-01": "img/money-01.webp",
  "money-02": "img/money-02.webp",
  "money-03": "img/money-03.webp",
  "money-04": "img/money-04.webp",
  "money-05": "img/money-05.webp",
  "money-06": "img/money-06.webp",
  "money-07": "img/money-07.webp",
  "military-01": "img/military-01.webp",
  "military-02": "img/military-02.webp",
  "military-03": "img/military-03.webp",
  "military-04": "img/military-04.webp",
  "military-05": "img/military-05.webp",
  "military-06": "img/military-06.webp",
  "military-07": "img/military-07.webp",
  "military-08": "img/military-08.webp",
  "military-09": "img/military-09.webp",
  "military-10": "img/military-10.webp",
  "military-11": "img/military-11.webp",
  "military-12": "img/military-12.webp",
  "military-13": "img/military-13.webp",
  "military-14": "img/military-14.webp"
}; // 元画質の原画ファイルへの対応表（ウル差し替え）
function pic(id, alt='', cls=''){
  return `<img class="${cls}" src="${images[id] || 'assets/'+id+'.webp'}" alt="${alt}">`;
}
const symbols = {
 home:'M2.5 11 12 3l9.5 8M5 9v11h5v-6h4v6h5V9',
 gallery:'M4 6h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm-2 11 5-5 4 4 4-5 6 6M6 3h11M9 10h.2',
 free:'M2 9h20v4H2zM4 13v8h16v-8M12 9v12M12 9C10 0 2 3 5 7q1 2 7 2C14 0 22 3 19 7q-1 2-7 2Z',
 request:'m3 21 2-10 10-5 3 3-5 10-10 2Zm0 0 6-6m0-1a1.25 1.25 0 1 0 2.5 0A1.25 1.25 0 1 0 9 14Zm5-9 3-3 5 5-3 3z',
 tools:'M7 6h10c3 0 4 5 5 10 1 5-3 5-6 0H8c-3 5-7 5-6 0 1-5 2-10 5-10Zm1 3v5m-2.5-2.5h5m5 .5h.1m2-2.5h.1',
 more:'M4 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
 biz:'M4 7h16q2 0 2 2v10H2V9q0-2 2-2ZM8 7V4h8v3M2 11q10 4 20 0M12 12v3',
 profile:'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21q0-7 8-7t8 7',
 links:'M10 8l3-3c6-6 12 1 6 6l-3 3m-2 2-3 3c-6 6-12-1-6-6l3-3m0 3 6-6',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6',
 cross:'M5 5l14 14M19 5 5 19',
 check:'M4 12l5 5 11-11',
 play:'M3 4h18v16H3zM10 9l5 3-5 3z',
 star:'M12 1Q13 11 22 12Q13 13 12 23Q11 13 2 12Q11 11 12 1Z',
 sound:'M9 17V5l11-2v12M9 17a3.4 2.6 0 1 0-6 1 3.4 2.6 0 0 0 6-1Zm11-2a3.4 2.6 0 1 0-6 1 3.4 2.6 0 0 0 6-1Z',
 heart:'M12 21 3 12C-2 4 8 1 12 8 16 1 26 4 21 12Z',
 menu:'M3 6h18M3 12h18M3 18h18',
 zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 x:'M3 3h5l13 18h-5zM3 21l7.7-8.6M14 9l6-6'
};
function icon(name){
 return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${symbols[name]}"/></svg>`;
}
// Four hand-drawn menu emblems
const badges = {
 gallery:'<g transform="rotate(-9 24 24)"><rect x="5" y="10" width="31" height="30" rx="3"/><rect x="10" y="6" width="31" height="30" rx="2"/><path class="fill" d="M14 31V11h23v20z"/><path d="M14 27l6-7 5 5 4-4 8 8v2H14Z"/><circle cx="29" cy="16" r="2"/></g>',
 free:'<path d="M8 20h32v21H8zM5 15h38v8H5Z"/><path class="fill" d="M21 15h6v26h-6z"/><path d="M24 15C4 16 7 4 13 5q6 0 11 10 6-11 11-10c7 1 7 11-11 10Zm-8-5 8 5 8-5M15 30l-2 4m4-2-6-1"/>',
 request:'<g transform="rotate(38 24 24)"><path d="M16 12h16l4 14-12 18-12-18z"/><path class="fill" d="M14 6h20v7H14z"/><path d="M18 6V1h12v5M24 28v16"/><circle cx="24" cy="25" r="3" class="fill"/></g>',
 tools:'<path d="M24 14q-3-6 2-7t5-5"/><path d="M14 13h20q7 0 10 18c1 11-6 11-12 2H16C10 42 3 42 4 31q3-18 10-18Z"/><path class="fill" d="M13 18h4v4h4v4h-4v4h-4v-4H9v-4h4z"/><circle class="fill" cx="30" cy="26" r="2.3"/><circle class="fill" cx="36" cy="21" r="2.3"/>'
};
function emblem(k){
 return `<svg viewBox="0 0 48 48" class="emblem" aria-hidden="true">${badges[k]}<path class="shine" d="M40 0q0 7 6 8-6 1-6 8-1-7-6-8 5-1 6-8ZM6 30q0 6 5 7-5 0-5 7-1-7-6-7 5-1 6-7Z"/></svg>`;
}
const sections={
 home:['ホーム','Home'], gallery:['作品ギャラリー','Gallery'], free:['規約','Terms'], request:['ご依頼','Commission'], tools:['ツール・ゲーム','Tools & Games'], more:['その他','Menu'], biz:['企業の方へ','Business'], profile:['プロフィール','Profile'], links:['リンク','Links']
};
const series=[
 ['イラスト','Illustration',[1,2,3,4,5,6,7,8,9,10,15,17].map(n=>'gallery-'+String(n).padStart(2,'0')),''],
 ['ドレスシリーズ','Dress',['gallery-12','gallery-13','gallery-14'],'試作上の仮分類です。'],
 ['タロット','Tarot',archive.tarot,'大アルカナ全22枚＋裏表紙'],
 ['世良くんと多腕','Comic',archive.comic,'『世良くんは笑わない ―多腕はそれでも君を笑顔にしたい―』PixAI漫画コンテスト応募作品。全20ページ（表紙・あとがき含む）。'],
 ['世良くんと多腕','Artworks',['gallery-16','gallery-11'],'集合イラスト・表紙'] ,
 ['GEM COUTURE','Dress',['gem-01-aquamarine','gem-02-opal','gem-03-diamond','gem-04-emerald','gem-05-sapphire','gem-06-ruby','gem-07-amethyst'],'宝石のドレス7着をショーウィンドウに収めたシリーズ。'],
 ['七つの大罪ドレス','Dress',['sin-01-pride','sin-02-greed','sin-03-envy','sin-04-wrath','sin-05-lust','sin-06-gluttony','sin-07-sloth'],'口とジッパーのドレス7着を中華ゴシックの背景に収めたシリーズ。各着に七つの大罪の名。'],
 ['EMOTIONAL COUTURE','Dress',['emotion-01-rose','emotion-02-snake','emotion-03-birdcage','emotion-04-key','emotion-05-stainedglass','emotion-06-flame'],'感情をテーマにしたドレス6着。'],
 ['お金のドレス','Dress',['money-01','money-02','money-03','money-04','money-05','money-06','money-07'],'お札と口のドレス7着。'],
 ['ガラスの軍服','Dress',['military-01','military-02','military-03','military-04','military-05','military-06','military-07','military-08','military-09','military-10','military-11','military-12','military-13','military-14'],'液体ガラスのスカートをまとった軍服ドレス14着。ガラスの展示ケースに。']
];
const DRESS_IDX=[5,6,7,8,9]; // ドレス系シリーズはギャラリーで「ドレス」1件にまとめて表示する
let channel=0, page='home', viewer=null;
const seq=n=>String(n).padStart(2,'0');
function tape(){
 return `<div class="tape" aria-hidden="true"><div>${' KEEP OUT　✦　'.repeat(22)}</div></div>`;
}
function go(id,text=sections[id][0]){
 return `<button class="row" data-go="${id}">${icon(id)}${text}<i>✦</i></button>`;
}
function link(id,text,key='links',cls='row'){
 return `<a href="${links[id]}" class="${cls}" target="_blank" rel="noopener noreferrer">${icon(key)}<span>${text}</span></a>`;
}
function fold(label,html,ico=''){
 return `<details><summary>${ico?icon(ico):''}${label}</summary><div class="copy">${html}</div></details>`;
}
const rule=i=>fold(archive.ruleTitle[i],rules[i]);
const dm=()=>link(0,'XのDMで相談する','x','cta');
const title=(name)=>`<h2>${name}</h2>`;
function tuner(content){
 return `<div class="tuner"><button data-step="-1" aria-label="前へ"><span></span></button>${content}<button data-step="1" aria-label="次へ"><span></span></button></div>`;
}
function home(){
 return `<div class="hero">
 <header class="brand"><h1>L's World</h1><p>病み × かわいい × 鬱くしい</p></header>
 <div class="stage">
 ${tape()}
 <div class="tv">${pic('crt-tv-front','ブラウン管テレビ','case')}
 <button id="screen" data-open="channel"></button>
 <button class="dial" aria-label="次のチャンネル" data-step="1"></button></div>
 <button id="dog" aria-label="風船犬に使い方を聞く" data-open="guide">${pic('deco-dog-rainbow')}<span>✦</span></button>
 </div>
 ${tuner('<button id="station" data-open="channel" aria-live="polite"></button>')}
 <div class="routes">
 ${Object.keys(badges).map(k=>`<button class="route ${k}" data-go="${k}">${emblem(k)}<span>${k==='gallery'?'作品を見る':sections[k][0]}<small>${sections[k][1]}</small></span></button>`).join('')}
 <button class="business" data-go="biz">${icon('biz')}企業の方へ</button>
 </div></div>`;
}
function tune(delta){
 channel=(channel+delta+series.length)%series.length;
 const [name,genre,items]=series[channel];
 $('#screen').innerHTML=pic(items[0],name+'を開く')+`<b>CH.${seq(channel+1)}</b>${icon('zoom')}`;
 $('#station').innerHTML=`<span>${channel===4?'集合イラスト':name}</span><b>${series.map((_,i)=>`<i class="${channel===i?'lit':''}"></i>`).join('')}</b>`;
}
function gallery(){
 const dressTotal=DRESS_IDX.reduce((n,i)=>n+series[i][2].length,0);
 const albums=series.map(([name,genre,items],i)=>{
  if(DRESS_IDX.includes(i)){
   return i===DRESS_IDX[0]?`<button class="album" data-open="dress">${pic(items[0])}<span><small>Dress · ${dressTotal}枚・${DRESS_IDX.length}シリーズ</small>ドレス</span></button>`:'';
  }
  return `<button class="album" data-open="s${i}">${pic(items[0])}<span><small>${genre} · ${items.length}${i===3?'P':'枚'}${i===1?'（仮）':''}</small>${i===4?'集合絵・表紙':name}</span></button>`;
 }).join('');
 return `<div class="albums">${albums}
 <div class="album empty">${icon('play')}<span><small>Video</small>動画</span><em>掲載先を確認中</em></div></div>
 ${go('tools')}${go('free','作品の利用条件')}`;
}
function free(){
 return `<div class="conditions"><h2>${icon('heart')}利用条件</h2>
 <strong>フォロー ＋ 配布投稿にいいね＆RP</strong>
 <p>フォロワーご本人限定。フォローを外した場合は利用をお控えください。</p></div>
 <section class="permit"><h2>${icon('check')} OK</h2><p>SNSアイコン・ヘッダー・プロフィール<br>表示に合わせたトリミング・サイズ変更</p></section>
 <section class="deny">${tape()}<h2>${icon('cross')} NG</h2>
 <ul>${['AI入力・学習','無断転載','二次配布・贈与','商用利用・販売','色替え・加工','自作発言・模倣'].map(t=>`<li>${t}</li>`).join('')}</ul></section>
 <section class="stream"><h2>${icon('play')}配信・動画で使うとき</h2><p>利用条件に加えてクレジットが必須です。概要欄などに次のように表記してください。</p><strong>イラスト：蜂生える @o8ee_l</strong></section>
 ${link(0,'Xで配布投稿を探す','x','cta')}
 ${title('利用規約')}<p class="hint">利用した時点で規約に同意したものとします。</p>
 ${[3,1,2,0,4,5,6].map(rule).join('')}${dm()}`;
}
const prices=[
 ['一枚絵','1,500円','1枚・1人'],
 ['立ち絵','4,000円','1体・透過PNG'],
 ['量産依頼','お見積り','内容により応相談'],
 ['サブスク','3,000円〜','月3回〜'],
 ['専属ちゃんコース','1,000円〜','月2枚〜・全体7名まで'],
 ['背景','1,000円','1枚・人物なし'],
 ['ヘッダー','1,500円','1枚・人物なし1,000円'],
 ['アイコンリング','1,000円','1種・商用利用可'],
 ['MUSIC','準備中','ご相談はDMへ']
];
function request(){
 return `<div class="bar"><span>料金の目安</span><button data-jump="flow">手順・お問い合わせ</button></div>
 <div class="prices">${[0,1,5,6,7,2,3,4,8].map(i=>{
 const [name,price,note]=prices[i];
 return `<button data-open="p${i}" class="pricecard">${i===8?icon('sound'):pic(plans[i].pics[0])}<span>${name}<b>${price}</b><em>${note}</em></span></button>`;
 }).join('')}</div>
 <p class="hint">各プランの条件が優先です。サブスクの10,000円プランは2027年から月10回まで。専属ちゃんは商用・配信・グッズ化が原則NGで、修正はありません。</p>
 ${title('ご依頼の条件')}
 <div class="facts">${[['profile','フォロワー限定'],['request','AI生成＋加筆'],['cross','版権キャラ不可'],['check','未成年は保護者の同意が必要']].map(([k,t])=>`<span>${icon(k)}${t}</span>`).join('')}</div>
 <section id="flow">${title('ご依頼の流れ')}${order[1]}${dm()}${fold('ご依頼テンプレート',order[0])}${rule(6)}</section>
 ${title('条件とご注意')}${[ [3,'受付条件・資料について'],[2,'お支払い方法'],[4,'お支払いとキャンセル'],[5,'修正・追加料金'],[6,'実績公開・データ再送'],[7,'納品物の利用・禁止事項'] ].map(([i,k])=>fold(k,order[i])).join('')}
 ${[1,2,5].map(rule).join('')}${go('biz')}`;
}
function tools(){
 return `<a href="${links[4]}" target="_blank" rel="noopener noreferrer" class="poster">${pic('game-gesshoku','月蝕郵便局 タイトル画面')}<span><small>Browser game</small>月蝕郵便局</span></a>
 <p>月が欠ける夜だけ開く郵便局で、届いた手紙を仕分ける90秒のブラウザゲーム。全58通の手紙を集めると、少しずつ物語がほどけていきます。</p>
 ${title('ツール・診断')}${link(1,'オリキャラプロンプトメーカー','star')}${link(2,'旧オリキャラプロンプトメーカー','star')}${link(3,'ヤンデレチェック診断','heart')}
 <p class="hint">自分の創作に利用できます。プロンプト自体の販売・有料記事などへの転載は禁止です。</p>
 ${fold('ツールの利用条件',rules[4])}${rule(5)}`;
}
function business(){
 return `<div class="strip">${[1,16,17].map(i=>pic('gallery-'+seq(i))).join('')}</div>
 ${biz[0]}<strong class="rate">料金は内容・媒体により応相談</strong>${dm()}
 <button class="row" id="mail">${icon('mail')}メールアドレスを表示</button>
 ${title('対応可能な内容')}
 ${['制作','発信・コラボ','分析・マーケティング','QA・改善','PR表記・権利・AI学習'].map((t,i)=>fold(t,biz[i+1],['request','heart','gallery','check','cross'][i])).join('')}
 ${title('実績とお取引')}${['実績・ツールの利用状況','媒体','料金','お支払いについて','経歴'].map((t,i)=>fold(t,biz[i+6])).join('')}${rule(6)}`;
}
const portrait=()=>`<div class="portrait">${pic('profile-icon','蜂生える')}<span>蜂生える<small>L Hachio</small></span></div>`;
function profile(){
 return `${portrait()}<div class="tags prof-genre">〖 Art / Comic / Video / Music / Game / Tool Development 〗<br>　AI＋加筆 ✧ 編集 ✧ 監修 ✧ QA ✒ᝰꪑ</div>
 <div class="copy">${bio[0]}</div>${fold('創作について',bio[1],'heart')}${fold('自己紹介',bio[2])}${fold('好きなもの',bio[3])}${fold('みなさまへ',bio[4])}${go('links')}${go('gallery')}`;
}
function socials(){
 return `${portrait()}${link(0,'X　@o8ee_l','x')}${link(5,'サブ垢　@fecoix','x')}${link(6,'PixAI　@o8ee-l','gallery')}<p class="hint">BOOTH（準備中）　／　専用タグ #HoneyLoom</p>
 ${link(10,'現行サイト','home')}${dm()}${rule(6)}`;
}
function more(){
 return `<button class="profileLink" data-go="profile">${portrait()}プロフィール</button>${['tools','biz','links'].map(k=>go(k)).join('')}${go('free','利用規約')}${dm()}`;
}
function headRow(){
 const items=[['gallery','ギャラリー','Gallery'],['tools','ツール・ゲーム','Tools & Games'],['free','利用規約','Terms']];
 return `<nav class="headRow" aria-label="主要メニュー">${items.map(([id,jp,en])=>`<button data-go="${id}" ${page===id?'aria-current="page"':''}><span>${jp}</span><small>${en}</small></button>`).join('')}</nav>`;
}
const views={home,gallery,free,request,tools,biz:business,profile,more,links:socials};
function render(){
 if(modal.open)modal.close();
 const id=location.hash.slice(1);
 page=Object.hasOwn(views,id)?id:'home';
 const [jp,en]=sections[page];
 document.title=(page==='home'?'':jp+' ｜ ')+"L's World ｜ 蜂生える";
 app.className=page==='home'?'landing':'inside '+page+'Page';
 app.innerHTML=page==='home'?home():`<header class="top"><button data-go="home">L's World</button><button data-go="more" aria-label="メニュー">${icon('menu')}</button></header>
 ${['gallery','tools','free'].includes(page)?headRow():`<div class="heading"><small>${en}</small><h1>${jp}</h1></div>`}
 ${views[page]()}<footer>✦　© 蜂生える @o8ee_l　✦</footer>`;
 if(page==='home')tune(0);
 const current=['home','gallery','free','request'].includes(page)?page:'more';
 dock.innerHTML=['home','gallery','free','request','more'].map((k,i)=>`<button data-go="${k}" ${k===current?'aria-current="page"':''}>${icon(k)}${['ホーム','作品','規約','依頼','その他'][i]}</button>`).join('');
 app.focus({preventScroll:true});
 window.scrollTo(0,0);
}
function show(title,body,cls=''){
 modal.className=cls;
 modal.innerHTML=`<header><h2 id="modal-heading">${title}</h2><button data-close aria-label="閉じる" autofocus>${icon('cross')}</button></header>${body}`;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function openItem(id){
 if(id==='guide'){
  show('風船犬のご案内',`<div class="guide">${pic('deco-dog-rainbow')}<p>テレビの画面をタップすると、作品全体が見られるよ。左右のボタンかスワイプでチャンネルを変えてみてね。</p></div>${go('profile','蜂生えるについて')}${go('links')}`);
  return;
 }
 if(id==='dress'){
  show('ドレス',`<div class="albums dressAlbums">${DRESS_IDX.map(i=>{const [name,genre,items]=series[i];return `<button class="album" data-open="s${i}">${pic(items[0])}<span><small>${genre} · ${items.length}枚</small>${name}</span></button>`}).join('')}</div><p class="hint">ドレスのシリーズを1か所にまとめました。シリーズを開くと作品が見られます。</p>`,'art');
  return;
 }
 if(id==='sera-set'){
  viewer={pics:Array.from({length:18},(_,k)=>'sera-set-'+seq(k+1)),index:0};
  show('世良くんと多腕 設定集',viewerBox()+`<p class="hint">『世良くんは笑わない』の設定資料集。全18ページ。</p>${go('gallery','シリーズ一覧へ')}`,'art');
  slide(0);
  return;
 }
 const i=id==='channel'?channel:Number(id.slice(1));
 if(id[0]==='p'){
  const {title,pics,body}=plans[i];
  viewer={pics,index:0};
  show(title,`${pics.length?viewerBox():link(8,'現行サイトの試聴音源','sound')}<div class="copy">${body}</div>${dm()}`,'plan');
 }else{
  const [name,,pics,detail]=series[i];
  viewer={pics,index:0};
  show(name,viewerBox()+`<p class="hint">${detail}</p>${pics===archive.comic?`<button class="row" data-open="sera-set">${icon('gallery')}設定集（全18ページ）<i>✦</i></button>`:''}${go('gallery','シリーズ一覧へ')}`,'art');
 }
 if(viewer.pics.length)slide(0);
}
function viewerBox(){
 return `<div id="frame"></div>${viewer.pics.length>1?tuner('<span id="count" aria-live="polite"></span>'):''}`;
}
function slide(delta){
 const {pics}=viewer;
 viewer.index=(viewer.index+delta+pics.length)%pics.length;
 const id=pics[viewer.index];
 $('#frame').innerHTML=pic(id,archive.alts[id]||'');
 if($('#count'))$('#count').textContent=(id.startsWith('tarot')?archive.alts[id].replace('タロット ','')+'　':'')+seq(viewer.index+1)+' / '+seq(pics.length);
}
function step(n){
 if(modal.open){if(viewer?.pics.length)slide(n)}
 else if(page==='home')tune(n);
}
modal.onclose=()=>{viewer=null};
document.addEventListener('click',e=>{
 if(e.target===modal && (e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right||e.clientY<modal.getBoundingClientRect().top||e.clientY>modal.getBoundingClientRect().bottom))modal.close();
 const btn=e.target.closest('button');
 if(!btn)return;
 const d=btn.dataset;
 if(d.go){
  if(modal.open)modal.close();
  if(d.go===page)render();
  else location.hash=d.go;
 }else if(d.jump)document.getElementById(d.jump).scrollIntoView();
 else if(d.close!==undefined)modal.close();
 else if(d.step)step(+d.step);
 else if(d.open)openItem(d.open);
 else if(btn.id==='mail')btn.outerHTML=link(9,links[9].slice(7),'mail');
});
let start=null;
document.addEventListener('touchstart',e=>{
 start=e.touches.length===1&&e.target.closest('#screen,#frame')?e.touches[0]:null;
},{passive:true});
document.addEventListener('touchend',e=>{
 if(!start)return;
 const dx=e.changedTouches[0].clientX-start.clientX;
 if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)){
  if(e.cancelable)e.preventDefault();
  step(dx<0?1:-1);
 }
 start=null;
},{passive:false});
window.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')step(e.key==='ArrowRight'?1:-1);
});
window.addEventListener('hashchange',render);
function sky(){
 const sparkles=[[4,26,17],[14,17,11],[82,15,14],[93,21,22],[6,39,8],[96,33,7],[14,54,12],[95,56,18],[7,11,9],[82,4,10],[60,17,6],[26,2,9],[20,58,6],[5,91,10],[93,85,8]];
 $('#sky').innerHTML=sparkles.map(([x,y,s])=>`<i style="left:${x}%;top:${y}%;width:${s}px">${icon('star')}</i>`).join('')+[0,1].map(n=>`<svg class="chain c${n}" viewBox="0 0 90 170">
 <path d="M-5 120Q38 104 62-4M-8 58Q22 49 30-4M18 -4V79M45 -5V39" stroke-dasharray="1 4" fill="none" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M18 76l3 6-2 4 2 4 7-2v5l-7-1-3 19-3-19-7 1v-5l7 2 2-4-2-4zM45 38l2 6 4 2-4 2-2 8-2-8-4-2 4-2Z"/>
 </svg>`).join('');
}
sky();
render();

// Background music: 「よくぼうそのもの」(audio/music-1.mp3)
const bgm=new Audio('https://o8ee-l.github.io/audio/music-1.mp3');
bgm.loop=true;
bgm.volume=0.15;
bgm.preload='auto';
let bgmOn=true,bgmUnlocked=false;
const bgmBtn=document.createElement('button');
bgmBtn.id='bgmBtn';
bgmBtn.type='button';
bgmBtn.innerHTML='<span aria-hidden="true">♪</span>';
document.body.appendChild(bgmBtn);
function bgmUI(){
 bgmBtn.classList.toggle('off',!bgmOn);
 bgmBtn.setAttribute('aria-pressed',String(bgmOn));
 bgmBtn.setAttribute('aria-label',bgmOn?'音楽を消す':'音楽を流す');
}
function bgmTry(){
 if(!bgmOn)return;
 const p=bgm.play();
 if(p&&p.catch)p.catch(()=>{});
}
function bgmUnlock(){
 if(bgmUnlocked)return;
 bgmUnlocked=true;
 bgmTry();
}
bgmBtn.addEventListener('click',e=>{
 e.stopPropagation();
 bgmOn=!bgmOn;
 if(bgmOn){bgmUnlocked=true;bgmTry();}
 else bgm.pause();
 bgmUI();
});
bgmUI();
{
 const p=bgm.play();
 if(p&&p.catch)p.catch(()=>{
  window.addEventListener('pointerdown',bgmUnlock,{once:true});
  window.addEventListener('keydown',bgmUnlock,{once:true});
 });
 else bgmUnlocked=true;
}
