// ESHArio page-bundle 2.12.4 0a17166f47c13ad881e704acbce8fc4177e543ca 2026-12-31T17:11:10Z
// eshario-token-prop
(function(){'use strict';
// Страница входа EA: исполняется только модуль автовхода (EA-LOGIN-FILL-1), уборка за мостом прежняя.
const __ESB_login=/^https:\/\/signin\.ea\.com\/p\/juno\/login(?:[?#]|$)/.test(String(globalThis.location&&globalThis.location.href))&&globalThis.top===globalThis;
// Адрес: на чужой странице EA склейка молчит (контракт 1.1) и убирает за мостом штамп и ловушку прибора.
if(!__ESB_login&&!(function(h){return /^https:\/\/www\.ea\.com\/.*\/ultimate-team\/web-app.*/.test(h)})(String(globalThis.location&&globalThis.location.href))){(function(w,n){try{var s=w.document.currentScript;delete s.esharioToken;s.removeAttribute("data-eshario-token")}catch(e){}try{w.document.documentElement.removeAttribute("data-eshario-inject")}catch(e){}var k="__eshario",t=function(){try{var d=Object.getOwnPropertyDescriptor(w,k);if(d&&d.configurable===true&&d.enumerable===false&&typeof d.set==="function"){delete w[k];return}if(--n>0)w.setTimeout(t,50)}catch(e){}};try{w.setTimeout(t,50)}catch(e){}})(globalThis,20);return}
// Атрибуты своего <script> читаются первой синхронной строкой, жетон с узла стирается (A-Z5-28).
const __eshario_tag=(function(s){if(!s||typeof s.getAttribute!=='function')return null;const v=Object.freeze({loader:s.getAttribute("data-eshario-loader"),base:s.getAttribute("data-eshario-base"),token:s.esharioToken||s.getAttribute("data-eshario-token")});try{delete s.esharioToken;s.removeAttribute("data-eshario-token")}catch(e){}return v})(globalThis.document&&globalThis.document.currentScript);
// Сборка ПК на телефоне молчит (PHONE-NEVER-PC-CODE-1): знак хоста телефона на корне.
if((function(d){try{return !!d&&!!d.documentElement&&d.documentElement.hasAttribute("data-eshario-host")===true}catch(e){return false}})(globalThis.document)){(function(w,n){try{var s=w.document.currentScript;delete s.esharioToken;s.removeAttribute("data-eshario-token")}catch(e){}try{w.document.documentElement.removeAttribute("data-eshario-inject")}catch(e){}var k="__eshario",t=function(){try{var d=Object.getOwnPropertyDescriptor(w,k);if(d&&d.configurable===true&&d.enumerable===false&&typeof d.set==="function"){delete w[k];return}if(--n>0)w.setTimeout(t,50)}catch(e){}};try{w.setTimeout(t,50)}catch(e){}})(globalThis,20);return;}
const __eshario_assets=Object.freeze({
"eshario-asset:ui/theme.css":":root,\n:host {\n  --fx-accent: #3DD8FF;        /* акцент: наши кнопки, метки, значения */\n  --fx-accent-dim: #1B90B3;    /* приглушённый акцент, рамки */\n  --fx-on-accent: #062733;     /* текст на акцентной заливке */\n  --fx-accent-tint: rgba(61, 216, 255, .09); /* фон наших блоков */\n  --fx-ok: #00E07F;            /* успех (совпадает с языком EA) */\n  --fx-warn: #FFB454;          /* предупреждение (страж, замок) */\n  --fx-warn-ink: #2A1C05;      /* текст на янтарной заливке */\n  --fx-danger: #FF5470;        /* ошибка */\n  --fx-gold: #E8C35A;          /* монеты и звезда элиты */\n  --fx-surface: #131417;       /* фон наших окон/блоков */\n  --fx-surface-2: #1E2330;     /* фон вложенных элементов */\n  --fx-line: #24262C;          /* линии и рамки */\n  --fx-ink: #EEF1F7;           /* основной текст */\n  --fx-dim: #939DB4;           /* второстепенный текст */\n  --fx-surface-glass: rgba(19, 20, 23, .985); /* фон панели поверх вебапа */\n  --fx-surface-sunken: #0D0F13;               /* поля ввода и «колодцы» */\n  --fx-line-strong: #333743;                  /* рамка кнопки и поля */\n  --fx-ink-strong: #FFFFFF;                   /* фокус и максимальный контраст */\n  --fx-muted: #6D7589;                        /* выключенный текст */\n  --fx-overlay: rgba(0, 0, 0, .55);           /* затемнение под диалогом */\n  --fx-shadow: rgba(0, 0, 0, .34);            /* тень небольшого элемента */\n  --fx-shadow-strong: rgba(0, 0, 0, .48);     /* тень панели и диалога */\n  --fx-ok-tint: rgba(0, 224, 127, .10);       /* заливка сообщения об успехе */\n  --fx-warn-tint: rgba(255, 180, 84, .10);    /* заливка предупреждения */\n  --fx-warn-dim: #6B4E1E;                     /* рамка предупреждения */\n  --fx-danger-tint: rgba(255, 84, 112, .12);  /* заливка ошибки */\n  --fx-dim-on-light: #3B4252;\n  --fx-ok-on-light: #008A4E;\n  --fx-danger-on-light: #D6263F;\n  --fx-ea-on: #9EFFC6;                        /* включённый переключатель EA FC 27 (рамка `.checked`) */\n  --fx-ea-on-dim: rgba(158, 255, 198, .5);    /* его тонкая рамка */\n  --fx-gold-tint: rgba(232, 195, 90, .22);    /* заливка хода докупки (OBJ-BUY-1) */\n  --fx-gold-faint: rgba(232, 195, 90, .25);   /* слабая фаза пульса рамки докупки */\n  --fx-price-shade: rgba(8, 12, 16, .92);     /* подложка цены по низу карты */\n  --fx-ms-shade: rgba(11, 16, 24, .72);       /* затемнение карты, которую отметить нельзя */\n  --fx-ms-hold-core: #1A2432;                 /* середина кольца удержания */\n  --fx-ms-hold-track: rgba(120, 140, 170, .35); /* пустая часть кольца удержания */\n  --fx-ms-mark: #17394A;                      /* поле отметки */\n  --fx-ms-soft-line: #4A6478;                 /* рамка тихой кнопки панели */\n  --fx-ms-done: #143428;                      /* поле итога «готово» */\n  --fx-price-shade-0: rgba(8, 12, 16, 0);\n  --fx-flag-white: #FFFFFF;    /* белое поле обоих флагов */\n  --fx-flag-uk-blue: #012169;  /* синее поле британского флага */\n  --fx-flag-uk-red: #C8102E;   /* красный крест британского флага */\n  --fx-flag-ru-blue: #0039A6;  /* средняя полоса российского флага */\n  --fx-flag-ru-red: #D52B1E;   /* нижняя полоса российского флага */\n  --fx-site-futbin: #55CCA2;  /* зелёный знака FUTBIN */\n  --fx-site-futgg: #FF3C00;   /* поле знака FUT.GG */\n  --fx-holo-cyan: rgba(61, 216, 255, .75);    /* холодный край блика */\n  --fx-holo-shine: rgba(255, 255, 255, .9);   /* середина блика */\n  --fx-holo-violet: rgba(178, 128, 255, .75); /* фиолетовый перелив */\n  --fx-holo-rose: rgba(255, 128, 204, .6);    /* тёплый край блика */\n  --fx-gem-light: #54FDDE;  /* верхняя левая грань */\n  --fx-gem-mid: #3DA888;    /* нижняя правая грань */\n  --fx-gem-dark: #216751;   /* нижняя левая грань */\n  --fx-tier-bronze: #C78B5C;\n  --fx-tier-silver: #C9CFDB;\n  --fx-tier-gold: #E8C35A;\n  --fx-tier-elite: #B46CFF;       /* Элита фиолетовым кристаллом (герб лиги, лист TH-WINDOWS-2 10.11) */\n  --fx-tier-ink: #1A1405;\n  --fx-fire: #FF8A2A;\n  --fx-fire-core: #FFD873;\n  --fx-mr-page: #0B0C0E;          /* фон экранов и картинки */\n  --fx-mr-money-1: #19EC92;       /* трейд: светлый край */\n  --fx-mr-money-2: #00CB76;\n  --fx-mr-money-3: #00A560;\n  --fx-mr-money-ink: #03170C;     /* текст на зелёном */\n  --fx-mr-gold-1: #F6DE92;        /* карта месяца */\n  --fx-mr-gold-3: #C0932E;\n  --fx-mr-gold-ink: #2A1E04;\n  --fx-mr-sky-1: #63E3FF;         /* матчи */\n  --fx-mr-sky-2: #22B9E6;\n  --fx-mr-sky-3: #128FBD;\n  --fx-mr-paper-1: #F6F8FB;       /* решатель */\n  --fx-mr-paper-2: #CBD3E0;\n  --fx-mr-paper-ink: #12151C;\n  --fx-mr-board-1: #1A2331;       /* поле состава решателя */\n  --fx-mr-board-2: #0E1117;\n  --fx-mr-pack-1: #FFCB7D;        /* паки */\n  --fx-mr-pack-2: #F79E2E;\n  --fx-mr-pack-3: #DE7A14;\n  --fx-mr-pack-ink: #2A1C05;\n  --fx-mr-pack-soft: #F4DDB8;     /* подписи на тёмной плашке улова */\n  --fx-mr-catch-1: #33240A;       /* плитка «Лучший улов» */\n  --fx-mr-catch-2: #171104;\n  --fx-mr-league-bg: #15130D;     /* лига */\n  --fx-mr-div-1: #232A3B;         /* дивизион */\n  --fx-mr-div-2: #141823;\n}\n.fx-tt-panel {\n  box-sizing: border-box;\n  min-width: 0;\n  padding: 12px 14px;\n  border: 1px solid var(--fx-line-strong);\n  border-radius: 10px;\n  background: var(--fx-surface-2);\n}\n.fx-tt-h {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: 22px;\n  margin: 0 0 10px;\n  white-space: nowrap;\n}\n.fx-tt-h b { font-size: 15px; font-weight: 600; color: var(--fx-ink-strong); }\n.fx-tt-h i {\n  margin-left: auto;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-style: normal;\n  font-size: 11px;\n  letter-spacing: .3px;\n  text-transform: uppercase;\n  color: var(--fx-dim);\n}\n.fx-tt-key {\n  font-size: 10.5px;\n  line-height: 13px;\n  letter-spacing: .4px;\n  text-transform: uppercase;\n  color: var(--fx-dim);\n  white-space: nowrap;\n}\n.fx-tt-val {\n  font-size: 16px;\n  line-height: 20px;\n  font-weight: 800;\n  color: var(--fx-ink);\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.fx-site-icon { display: block; flex: none; overflow: hidden; opacity: .9; background: center / 100% 100% no-repeat; }\n.fx-site-icon:hover { opacity: 1; box-shadow: 0 0 0 1.5px var(--fx-accent); }\n.fx-site-icon.futgg { background-image: url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAiCAYAAAA6RwvCAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAALYSURBVFhH7VhNSFRRGD1Jmpb571gqU9M4jjNg6mjQODPOaFoSEdSmokW0CIJoIRW0KlpEvxAEFVFGlhiIUu2LNhUEYmWQtKl9vUVtwhbNiW/ue/Xumxm1FjmLWZyZ9+79zr3nfve758JDMoIHyR4YyegSQeaOYAzJKOaYANmzREiAokGEGKmG6BKhJyXEyAv5jbwQJ/JCnMhtITFlMOw1/+MO85F3e79z0Pn4dq5A3jMKMfGkFTzlBvfWggMVYKQM7C4DY+Xgtkpwn0v1P201B5PJZcA4+D0CTgTB443g7hqw1+QL4uXg9irwQB143gO+DpnCNCEJ8HMY7KsAgcVDBv0pC0iAUyHQvzI9JhuWAbziVdn5I6QP3FObHrwYvGwDk3HQW5zetxCKC8Bv3WAyJkJiML6GVaM9qKsUHGoEL3jAyxvAcx7whBtsXaXHjfrBmVD6JLKNJ93gRQ94yQOeXQ8ebQBdhXrc247UQgzIz5sOvXPTanP/pagcxTrbCV71gtebwJs+8ONmcNin8w+tAbnFrAGpIRv/2UbFv9EE3vaBRtjKSBzGizZ9oMNrQfaDn7pAVxFYXWhiOVhfBDaXKPhKwIdB8FaTzr/nBzkAPg7auCbfvULnT9szkk3Ih069PRNGmsE7joyMiJCtatuc8U6YNZZ5a+SoSmp/RMCd1eCOKgV5TpTrsff94HiL3jbUAHJQ1Y7FTfFrwPZSPfZVuyUkS7Huqgav+cDJIPgoCE4GwNEAeKRejxsPgDOOhRQVqKwON6utE/5EALwbUILsse9DlhDz+IqB2QMWi3dqIHpL0vsWgtTNXNQqVtPQvoTB/sr04PlwrNE8XXFwOgS2/IWhSdZSRa0Zmu2IinWfzmLxg5Xgfhd4Zh34vG1hixendlr8wTrlS7NdmSzeuvQE811a9ovLurT+9dKz5swq5H8jL8SJvBAn8kKcyEUhOfJZIoKxXPhQ8wtZqcuzVb/HQAAAAABJRU5ErkJggg==\"); }\n.fx-site-icon.futbin { background-image: url(\"data:image/png;base64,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\"); }\nhtml[data-eshario-inject] body.with-fifa-header.futweb {\n  min-height: 0;\n}\n@media (max-height: 639.98px) {\n  html[data-eshario-inject] body.with-fifa-header.futweb .ut-tab-bar {\n    overflow-y: auto;\n    scrollbar-width: none;\n  }\n}\nhtml[data-eshario-backdrop=\"black-friday\"] {\n  --fx-bd-bf-art: url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAxOTIwIDEwODAnIHByZXNlcnZlQXNwZWN0UmF0aW89J3hNaWRZTWlkIHNsaWNlJz48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9J2gnIGN4PScuNScgY3k9Jy41JyByPScuNSc+PHN0b3Agb2Zmc2V0PScwJyBzdG9wLWNvbG9yPScjRThDMzVBJyBzdG9wLW9wYWNpdHk9Jy40NScvPjxzdG9wIG9mZnNldD0nMScgc3RvcC1jb2xvcj0nI0U4QzM1QScgc3RvcC1vcGFjaXR5PScwJy8+PC9yYWRpYWxHcmFkaWVudD4gPGxpbmVhckdyYWRpZW50IGlkPSdmJyB4MT0nMCcgeTE9JzAnIHgyPScwJyB5Mj0nMSc+PHN0b3Agb2Zmc2V0PScwJyBzdG9wLWNvbG9yPScjMDcwNzA3Jy8+PHN0b3Agb2Zmc2V0PScxJyBzdG9wLWNvbG9yPScjMDcwNzA3JyBzdG9wLW9wYWNpdHk9JzAnLz48L2xpbmVhckdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9J2InIGN4PScuNScgY3k9Jy41JyByPScuNSc+PHN0b3Agb2Zmc2V0PScwJyBzdG9wLWNvbG9yPScjRThDMzVBJyBzdG9wLW9wYWNpdHk9Jy4yMicvPjxzdG9wIG9mZnNldD0nMScgc3RvcC1jb2xvcj0nI0U4QzM1QScgc3RvcC1vcGFjaXR5PScwJy8+PC9yYWRpYWxHcmFkaWVudD4gPGxpbmVhckdyYWRpZW50IGlkPSdyYicgeDE9JzAnIHkxPScwJyB4Mj0nMCcgeTI9JzEnPjxzdG9wIG9mZnNldD0nMCcgc3RvcC1jb2xvcj0nI0U4QzM1QScvPjxzdG9wIG9mZnNldD0nMScgc3RvcC1jb2xvcj0nI0I4ODYyQicvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPiA8ZWxsaXBzZSBjeD0nOTYwJyBjeT0nNzAwJyByeD0nMTEwMCcgcnk9JzEyMCcgZmlsbD0ndXJsKCNoKScvPjxlbGxpcHNlIGN4PSc5NjAnIGN5PScxMTIwJyByeD0nMTI1MCcgcnk9JzI2MCcgZmlsbD0ndXJsKCNiKScvPjxsaW5lIHgxPScwJyB5MT0nNzAwJyB4Mj0nMTkyMCcgeTI9JzcwMCcgc3Ryb2tlPScjRkZFMjlBJyBzdHJva2Utd2lkdGg9JzInIHN0cm9rZS1vcGFjaXR5PScuNTUnLz4gPGxpbmUgeDE9Jy0yMDAnIHkxPSc1NjAnIHgyPScyMTAwJyB5Mj0nLTI2MCcgc3Ryb2tlPScjRThDMzVBJyBzdHJva2Utd2lkdGg9JzMwJyBzdHJva2Utb3BhY2l0eT0nMC4wNicvPjxsaW5lIHgxPSctMjAwJyB5MT0nNTYwJyB4Mj0nMjEwMCcgeTI9Jy0yNjAnIHN0cm9rZT0nI0U4QzM1QScgc3Ryb2tlLXdpZHRoPScxMCcgc3Ryb2tlLW9wYWNpdHk9JzAuMTQnLz48bGluZSB4MT0nLTIwMCcgeTE9JzU2MCcgeDI9JzIxMDAnIHkyPSctMjYwJyBzdHJva2U9JyNGRkUyOUEnIHN0cm9rZS13aWR0aD0nMi41JyBzdHJva2Utb3BhY2l0eT0nMC45Jy8+PGxpbmUgeDE9Jy0yMDAnIHkxPSc3NjAnIHgyPScyMTAwJyB5Mj0nLTYwJyBzdHJva2U9JyNFOEMzNUEnIHN0cm9rZS13aWR0aD0nMzAnIHN0cm9rZS1vcGFjaXR5PScwLjAzMycvPjxsaW5lIHgxPSctMjAwJyB5MT0nNzYwJyB4Mj0nMjEwMCcgeTI9Jy02MCcgc3Ryb2tlPScjRThDMzVBJyBzdHJva2Utd2lkdGg9JzEwJyBzdHJva2Utb3BhY2l0eT0nMC4wNzcnLz48bGluZSB4MT0nLTIwMCcgeTE9Jzc2MCcgeDI9JzIxMDAnIHkyPSctNjAnIHN0cm9rZT0nI0ZGRTI5QScgc3Ryb2tlLXdpZHRoPScyLjUnIHN0cm9rZS1vcGFjaXR5PScwLjQ5NScvPiA8ZyB0cmFuc2Zvcm09J3JvdGF0ZSgtMy41IDk2MCAxOTYpJz4gPHJlY3QgeD0nLTMwMCcgeT0nMTY0JyB3aWR0aD0nMjUyMCcgaGVpZ2h0PSc2NCcgZmlsbD0ndXJsKCNyYiknIGZpbGwtb3BhY2l0eT0nMC4wMjEnLz48cmVjdCB4PSctMzAwJyB5PScxNjgnIHdpZHRoPScyNTIwJyBoZWlnaHQ9JzU2JyBmaWxsPSd1cmwoI3JiKScgZmlsbC1vcGFjaXR5PScwLjAzNCcvPjxyZWN0IHg9Jy0zMDAnIHk9JzE3MScgd2lkdGg9JzI1MjAnIGhlaWdodD0nNTAnIGZpbGw9J3VybCgjcmIpJyBmaWxsLW9wYWNpdHk9JzAuMDUnLz48cmVjdCB4PSctMzAwJyB5PScxNzQnIHdpZHRoPScyNTIwJyBoZWlnaHQ9JzQ0JyBmaWxsPSd1cmwoI3JiKScgZmlsbC1vcGFjaXR5PScwLjE3NicvPiA8dGV4dCB4PSctMjYwJyB5PScyMDUnIGZvbnQtZmFtaWx5PSdBcmlhbCBCbGFjaywgQXJpYWwsIEhlbHZldGljYSwgc2Fucy1zZXJpZicgZm9udC13ZWlnaHQ9JzkwMCcgZm9udC1zaXplPScyNScgbGV0dGVyLXNwYWNpbmc9JzMnIGZpbGw9JyMwQjBBMDgnIGZpbGwtb3BhY2l0eT0nLjU1JyBzdHJva2U9JyNCODg2MkInIHN0cm9rZS1vcGFjaXR5PScuMjUnIHN0cm9rZS13aWR0aD0nMycgcGFpbnQtb3JkZXI9J3N0cm9rZScgeG1sOnNwYWNlPSdwcmVzZXJ2ZSc+QkxBQ0sgRlJJREFZIOKAoiBCTEFDSyBGUklEQVkg4oCiIEJMQUNLIEZSSURBWSDigKIgQkxBQ0sgRlJJREFZIOKAoiBCTEFDSyBGUklEQVkg4oCiIEJMQUNLIEZSSURBWSDigKIgQkxBQ0sgRlJJREFZIOKAoiBCTEFDSyBGUklEQVkg4oCiIEJMQUNLIEZSSURBWSDigKI8L3RleHQ+IDwvZz4gPGcgdHJhbnNmb3JtPSdyb3RhdGUoMi41IDk2MCA5NjgpJz4gPHJlY3QgeD0nLTMwMCcgeT0nOTM2JyB3aWR0aD0nMjUyMCcgaGVpZ2h0PSc2NCcgZmlsbD0ndXJsKCNyYiknIGZpbGwtb3BhY2l0eT0nMC4wMjEnLz48cmVjdCB4PSctMzAwJyB5PSc5NDAnIHdpZHRoPScyNTIwJyBoZWlnaHQ9JzU2JyBmaWxsPSd1cmwoI3JiKScgZmlsbC1vcGFjaXR5PScwLjAzNCcvPjxyZWN0IHg9Jy0zMDAnIHk9Jzk0Mycgd2lkdGg9JzI1MjAnIGhlaWdodD0nNTAnIGZpbGw9J3VybCgjcmIpJyBmaWxsLW9wYWNpdHk9JzAuMDUnLz48cmVjdCB4PSctMzAwJyB5PSc5NDYnIHdpZHRoPScyNTIwJyBoZWlnaHQ9JzQ0JyBmaWxsPSd1cmwoI3JiKScgZmlsbC1vcGFjaXR5PScwLjE3NicvPiA8dGV4dCB4PSctMjYwJyB5PSc5NzcnIGZvbnQtZmFtaWx5PSdBcmlhbCBCbGFjaywgQXJpYWwsIEhlbHZldGljYSwgc2Fucy1zZXJpZicgZm9udC13ZWlnaHQ9JzkwMCcgZm9udC1zaXplPScyNScgbGV0dGVyLXNwYWNpbmc9JzMnIGZpbGw9JyMwQjBBMDgnIGZpbGwtb3BhY2l0eT0nLjU1JyBzdHJva2U9JyNCODg2MkInIHN0cm9rZS1vcGFjaXR5PScuMjUnIHN0cm9rZS13aWR0aD0nMycgcGFpbnQtb3JkZXI9J3N0cm9rZScgeG1sOnNwYWNlPSdwcmVzZXJ2ZSc+QkxBQ0sgRlJJREFZIOKAoiBCTEFDSyBGUklEQVkg4oCiIEJMQUNLIEZSSURBWSDigKIgQkxBQ0sgRlJJREFZIOKAoiBCTEFDSyBGUklEQVkg4oCiIEJMQUNLIEZSSURBWSDigKIgQkxBQ0sgRlJJREFZIOKAoiBCTEFDSyBGUklEQVkg4oCiIEJMQUNLIEZSSURBWSDigKI8L3RleHQ+IDwvZz4gPC9zdmc+\");\n  --fx-bd-bf-glow: rgba(232, 195, 90, .14);\n  --fx-bd-bf-top: #0c0b09;\n  --fx-bd-bf-mid: #080706;\n  --fx-bd-bf-low: #050504;\n  --fx-bd-bf-bar: #0c0b09;\n  --fx-bd-bf-thread: rgba(232, 195, 90, .45);\n  --fx-bd-bf-edge: rgba(232, 195, 90, .3);\n  --fx-bd-bf-tint: rgba(232, 195, 90, .07);\n  --fx-bd-bf-gold: #E8C35A;\n  --fx-bd-bf-gold-hi: #F2D27A;\n  --fx-bd-bf-gold-lo: #C9982F;\n  --fx-bd-bf-gold-dim: rgba(232, 195, 90, .55);\n  --fx-bd-bf-gold-glow: rgba(232, 195, 90, .45);\n  --fx-bd-bf-gold-ink: #1a1408;\n}\nhtml[data-eshario-backdrop=\"black-friday\"] body.landscape.futweb,\nhtml[data-eshario-backdrop=\"black-friday\"] .landscape .ut-pack-animation-view,\nhtml[data-eshario-backdrop=\"black-friday\"] .landscape .ut-evolve-animation-view {\n  background: var(--fx-bd-bf-art) center / cover no-repeat,\n    radial-gradient(50% 45% at 92% 0%, var(--fx-bd-bf-glow), transparent 70%),\n    linear-gradient(180deg, var(--fx-bd-bf-top) 0%, var(--fx-bd-bf-mid) 60%, var(--fx-bd-bf-low) 100%);\n}\nhtml[data-eshario-backdrop=\"picture\"] {\n  --fx-bd-art-floor: #07080a;\n}\nhtml[data-eshario-backdrop=\"picture\"] body.landscape.futweb,\nhtml[data-eshario-backdrop=\"picture\"] .landscape .ut-pack-animation-view,\nhtml[data-eshario-backdrop=\"picture\"] .landscape .ut-evolve-animation-view {\n  background: var(--fx-bd-art, none) center / cover no-repeat, var(--fx-bd-art-floor);\n}\nhtml[data-eshario-backdrop=\"black-friday\"] body.landscape.futweb .ut-navigation-bar-view {\n  background-color: var(--fx-bd-bf-bar);\n}\nhtml[data-eshario-backdrop=\"black-friday\"] body.landscape.futweb .ut-navigation-bar-view[data-fut-head='1'] {\n  background-image: linear-gradient(var(--fx-bd-bf-thread), var(--fx-bd-bf-thread)),\n    linear-gradient(90deg, transparent 35%, var(--fx-bd-bf-tint));\n}\nhtml[data-eshario-backdrop=\"black-friday\"] body.landscape.futweb .ut-tab-bar {\n  background-color: var(--fx-bd-bf-bar);\n  box-shadow: inset -1px 0 var(--fx-bd-bf-edge);\n}\nhtml[data-eshario-backdrop=\"black-friday\"] .fx-hd-chip-plan[data-fut-head-plan='premium'] {\n  background: linear-gradient(180deg, var(--fx-bd-bf-gold-hi), var(--fx-bd-bf-gold-lo));\n  border-color: var(--fx-bd-bf-gold);\n  box-shadow: 0 0 6px var(--fx-bd-bf-gold-glow);\n}\nhtml[data-eshario-backdrop=\"black-friday\"] .fx-hd-chip-plan[data-fut-head-plan='premium']:hover {\n  box-shadow: 0 0 9px var(--fx-bd-bf-gold-glow);\n}\nhtml[data-eshario-backdrop=\"black-friday\"] .fx-hd-chip-plan[data-fut-head-plan='premium'] .fx-hd-chip-plan-name,\nhtml[data-eshario-backdrop=\"black-friday\"] .fx-hd-chip-plan[data-fut-head-plan='premium'] .fx-hd-chip-until {\n  color: var(--fx-bd-bf-gold-ink);\n}\nhtml[data-eshario-backdrop=\"black-friday\"] .fx-sig-tab {\n  color: var(--fx-bd-bf-gold);\n  background: var(--fx-bd-bf-bar);\n  border-color: var(--fx-bd-bf-gold-dim);\n}\nhtml[data-eshario-backdrop=\"black-friday\"] .fx-sig-tab:hover,\nhtml[data-eshario-backdrop=\"black-friday\"] .fx-sig-tab.on {\n  color: var(--fx-ink-strong);\n  border-color: var(--fx-bd-bf-gold);\n}\nhtml[data-eshario-backdrop=\"new-year\"] {\n  --fx-bd-ny-sky: url(\"data:image/webp;base64,UklGRuYBAABXRUJQVlA4INoBAACQDwCdASrAAGwAPjEYikQiIYgaMhABglpRHecV8GJfz1Pe+d3+niAWjI9OCBuaCHA55aws4MxoVZvFbToGTlwt2PYYsThYJ3Jj93G5e5KpVbKOdKDDTVuyX7/3Q187FOhTQBw+xIv/RRh6N5vEWXM783gTZ5KIjmCjRCH07QR6REVxCw4AAP79jvCkX+R2EN1r/+hXrL5PPHYa5lFz0ubDcLcfYN7moPQz2uw3n334zxfQcJuxyd+ObSSF1MKyvieaa8rlU0uzdJOGZWICCblk7lZAqv0KdENmX5qhZWiyNQQR1+sy3WFy1SP0EMGIzJkahXlEZy7fpu3cB7GuY0pdXq4gq0w6xFKnTHMtqQSvDHqmfwbxZIaiMfMyYPIyyvQJaWlcZrUwtw4AfchHhARM+uSoZUL9B/Ugfj9s/vYKuN2J2haNBsHSQZALFqO0fZAKbP0mE+f/e1vvX2fxt1iEaqZF9+iuBfDqhV/tq0usOQD62FYLZ3QejL7KzdDCnokFdFOuI2XKxfY7qlSzapzwiY8+UhpLkAOush4HV3HeFt8wuqowRKi57UXvqJhdRbB31HllTa9YuuIJ4fIKQCArzW1vsWbcuYl2La3gBKVL34Ny8NU3jTIAAAA=\");\n  --fx-bd-ny-bough: url(\"data:image/webp;base64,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\");\n  --fx-bd-ny-forest: url(\"data:image/webp;base64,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\");\n  --fx-bd-ny-branch: url(\"data:image/webp;base64,UklGRmASAABXRUJQVlA4WAoAAAAQAAAAGQIAuQAAQUxQSJgAAAABn8SgbSNJ65Q/6nshREQef9KNGKW1xlSWdqkse2gqu9JUxlpLMaKb/Mp1IaL/AQRt26blz37b74hQwraR498T/6HneVFSh6PT0Zh4VDr9bHRyOTr9bXQcGyA55RGc2bj6s9HJdHTK/wDpzQyQLkenn41OHpVORmMifVG+L+Y//uM//uM//uM//uM//uM//uM//uM//ns9BFZQOCCiEQAA0JMAnQEqGgK6AD5JJI5FIqIhE4kU9CgEhLO3Xn2VsHA8N9JP1rPP619uyeXWWdf7xyDZay6Ce+J5n2v3NtouWY7/w7Tv+7rIs3rk1D2zocFX1qlIl8tp75WpVlgLG3xZQY328z8Bs0xNp8jPoBQlMdEQPKeDuC3xV1kDKkbstY6n5wmv3zEQC2l3qyf9DwlAXPtLhJ8aiBdA8WILid5oAYeFKVHHYOflP5NiADopEypwmMsC1KSSzEjjNktIl8sojEcFD5wDMYDmjx1sVvSye+uYgsBqqG4lMrCbi+I7xSd0XaUJgxL9iThrk5JlHc3vKq8EuhnKc4ZEPj5N12M1JEfQ7qk+T1UGlaVWrZYgcn8DlFxHn70gH3NC2P3caoOq+ciP8kJNlBbA50B6WPtxRCtLvX0YI4Cy5tpQ0T0EOvoUHrD/+a5SXQvSEKyT/sZc79LMIWIo/O/rcH0GvR17qD74kHA+KlN3OSgggvuiuMeoFE994fNySESC7z/1d7zJzCGzppt4H5AVqf0HsU+fvbDCCDWFBBGGGz073eHjn+/J/0gCS4vJehX94kPXMTvx1M6LqJMpD0ttC47vNjpk9ZPcPZd4GMbAcSxHiUkid+UvoyeEpThRPpGVUBmBkmKc40mkR8eE89UYx7pfyCaF36Tt3yrLW8dQT5yD3uQnNej9MR0xmEeY0CSSMAaM/GaXlOLyaCHZpvojA+qUTv6+qdTRYOaQ2WQq/AU2PkloqYrCTJdNj30rwO+2kWVQDTJZLP/J6cYSxo2tTkrcegT1NhfTYsMj8dpDwGJe1ZW7hDkq5yvgmMVXMtt+u1M5glGXZmRzhfKg2y+CfIlmafeRsVofxsyZF35Wm5QOJarT9fP+hehKWKfkG4CzRr7kzra+OAws+NVCbnBANXz+ZQW3i/rd2l5nlDin6MBFnEl+0YmWdhVZ1vQ+jchFCOWpWD96o0PfYMLf1DvylfBmb6fH5OmIyilFMLGdluqhklaSJrbC5x0DOknxUWJQ2RNgLvpLilZjT2owEnsqX/RlrWZcxfzIfN+7ZC77EY7hDAryLwzvxQijUIOyJ4eZAhJbHWDIggoGQMeAtIbhcpAsAxPm7AUfEepBMsU0JJtaHUHB8A8NH228mZlpQBuVQLW+TiZIQZSl4GFbXNDq/T4gxgUaZR1xQx59bZC0rgd4w9hrq1C8NoIMf/lO3UVvhj8lcbxGcHiv1CGZT4PE8UiqKQVe/58O1c+7lHe+5Qrta9q57KrBtQl7JxHDgYtWBgorGcB6WObfbmn4Val5d9+KeKrNrLbDSqsWE0I7Sa4UjNQ2Mn6Hy3knPZ+kudGbOGegVP3+ZLSKPbhEjLQvFcaTQhIPcSYuLMyb7WKnm+EJ+x20FehjcdsyyqvjtHakoll9cGLjRg6I2IiOLkn8i990q8ba3ap8Xe8h1nLf9VJTvfoMT5u0hLKR1saQBkeqpGcsJUIStCYEWqX/kbZ2ZTCdvwSrv2drnR/eewZ5mo4SwEn+JBftCmgKWDifdcdn0uyK3UayK2M8xEra4QDcirzvw1l/ECW+rhI1jjSYHHe2FWcHTi8o1xfRuJ/AAP76Dt/2a0jypPf/Dnt57eM2CAnpaQhjRn87ESNYVinXLl/AeslozzcLpSUNgp1I6f6kT0hHP02zunzoKuN+iGS+xgKgOi1rheEEyM5D+wllgQM5/rac+vUmHKvbHs0uCXBbkrNeeFYE2xS+0gioAAABZyOWOrMLCAD9XAlHR8QAUT4tpCb8NcyRiVfycbxIcMiTcARTrbDhwuvhAyeMAAKrlENkRw+HLe/y3ZZBKQi3fJGsT0ok6cQoBjFpl+gulLu1+WkNEsJKMOaL9sWuPcUj+vWl696pTwUpPhE5ysHC26ibMhbGnry/MOFATR0JhnwBt+Q3/mL7gZD4kSblymY5IkKE6WuNc+2GDb4Y/Uilh2U8m8G+iv77cVsqeJCAcJuBBmFJECw5oNLoGEmyU7POyQgcMWcxaDb1dIKcz4HnJWxQHMrE1mKenW9ra0IIDm6Bv1gx7qsc7xz8VIrw2vP52vLRH+9/8HVyWI6O25fPiKBBR5Q7VVVqMdj2kvRomb4rf3TaRG2ailbEiI63xXPc30LlnbfDH3ppJ8Fe5yuKD9SrxR4teDFZEUwQOLk3ZX33jXQQ2WbB1Ed6C19fualpgd5Z1mu7so5JY8R8ETWQOW8yF/VVtxqXbySX+z86176Z35P+7FjpHMsORwdTVDh7DugUop/1vswM965OxjJMexYdzqAzVmzpKfUwc3UuS90J5MJsMKYz33HbK7g0jAHVoixVzcfMisLnebobwYbOkvz0RiOXRytTjIlvspr/SdFyfFQ2JP5l7FTInL1yasJH5JhOonqsltPt5+C+BbFz7RoqfCebR7vMsDN45U+0/m9C35vls+wTePtLLe0hwk264pf1JGcmiFNX2Rs/OhGItLvgYqm14PnTWCO9z2TsBGudczxONqp6fOqFbeHlW2w5DGFn88jlMwtE2bfVs9m4dEPEkM6ZU6dccUhWxit8XHWWSi8eDAmxK9HQ1VATj9Np5o6s/sUc29ClNmOmVkqwIpI21enttnCV9/wcZQcE91Ac1vSrNLI+L/qKX83Q1HPDdlwpqVeSnVSu/blf48MaqferccLdm4tCT6vlJ9OT127CS6tIiGwZRmCd9IhUyPOOWXTs15RauXhpKCRMB+5XkzjytwbLL4noJ+fBgfveY5hftERiLVOukaMCFHhPxgTCUYKMht1M4OHvWNh6tNKODOYmc25Mln2ctb6HxbR0Bo7wsYDepGB9xKGF741dhNiqY5y0bIb7clXCR+Be/XRzS2eSP+ySRY4TGpL0ReGNFgJnkxhHLxUrfeLw9bsPPR8Rsl8U9yV+WIHNkIAdPVIL60+1QkrsCA68wTVHJb8irAPJ+Y9PNqz1t3IUrsaoHl/g2VxWdIb6Q91Rnj59cm+wcYnpN8vj3/d6dkEYDTELSNKW0hCuOzMbrMS2srCZCqTMzx80HCaO2eZEzP7b9sYvspMqx9Uh4q2edWIB1viBhBpDbdq0sA4MVvZI9aFAQOCnbJYdWYe/boBccoZY6wW4R+HbDNKOQefChKGXfnAt9YIrkDiBdRniLquoxwEdbVz4FEJhZ9g6BHKx5gAn1uJDc4NTXCfOqjFZCzDAILXEbxPC3qJmUheDOTqC/gJfVHdCJ9/79jrnscnePHdmJM+q9Quo546plQRqHbfNglwbZDUtuRvkIvmf5v8MvZLSK9s1/i9q2Zpqs4SzNvuEygTq2uUQYfewbplDoUhjVUgJEjwnrBCZoS5aavU33YQIZX0UsqEDPfGVT5CB/gYE/LFPtt6X9JECwHZ/rUcyBqHOdsouRSdQeeEBBYoSQnIeCQbMfz4l85vB+607Q55t8S4cFO3Y5eIvVhNADO6jdPYwVddUuvMY7VsAIlTLgeNERsq1G9GtfmJBglnOMPcsJXWgDgIRNABi+ldja8I/FlUHcr6yfii4Fvn+X78k9UGzZsabN7hcWKoG74Qvsd4uSB4dZ3oGuvlBQMV4nCMIOMpIhF77BHd8vQSrlIC48eyAeQU6LNZPwYt2tnVEpFyJPkIgDg60pBmVEA4l3ENNtxzr4FPSU2WKIhy0ddwk153umcQPE38KC8mrvZLTEw1rCLdbLR12qtlsTHijqEzbPgNmbb6uCftezfBd2HREBoe4AG9ZGk9uZzqEFGPtuL2WBMarqIk3SGIt3FdcW5e57vwRNaHFnhsY/iMNFnStVmXkXbBBjIjuD8X2omdPA0wWzuWeRidBq7a92za1/Q/QzrsRCBUuiyrFCVN0HH9e/FAoe3AibeA47aeVBUwqGOXeZEO4SoM7afMKX6QEOk9ap/0xS55qmk9DwLpRXOwCgswDU3CJWxlFmCPsKfNq63UhYvAwPbtLQqZVEFUrVnNfTFOH41PK/uufkdRoJ/SfHaekL7lD1W5yYWYK2Yu8Ezq37skynQ4w5y5seDgqUHLZLbBirVlusS0P56Pn3Q2vSihtvtiC2dan5U3t9Qt5jTOZIWsCwHFrvRLZTflu9WZDgHDgsU4xxV1sMPJXr1fSgHBFGbeTJsOUR5koqdEnNROh7QbNM90tma/M7r2Z/j2zgiKrjxRYfF3S4xsPJIV8LVPU7XYvXMKRdHg3m7PEOoe14aL0l2SaXddrc3vv/kqRiUDvM9J2soOZZfRoxsnj/aGIIp0L75v1V/d0gdjwVp5asYXhp7LR6jVz+szbl3h9bmgXPHIiSna+rpfjux1Q3qD3a/3QsAzL9O32myLXMeergDG76wIjWaal0g+vXUo8Dduo1WeLGbhl6/fxRL9sC6L46ZwGcAvPHNTjZCQkJ5M0b2g7swHfFQhxl2sHeSxtUHZ4AwYTawMSXqH8xQikX1ZoUh9MKaiE3DOnjE1JOR3kqkhA6Duz3hYbFvesqZhoUm24flnHc+q6kznJxtN+V7e/7PWHNK5dVUIbjtI9A1hLLiweoz7qjt8JJLy2TvGsgTwLRyOma7eMd8yFwXpTqi1zZGH+EkdKvcG5EKgNWLApYwvBz6IssJMf1PP+8f96jpQS6baYcS1iD1czi2x/N3D73b43v0zHdZilx9iaqBcsxSnzy2rGJlrTawraLcAaSYH/au9ZCfqMm3ROMcIJiofiwMvyK06HyagvjR7nh7WYBQ3L2KW3AENgHgV/uofBFqpghHDCED1I0ETboLbrB/iHKLyy96Y7k4c6qa3+/pd01UVFVTc9INhDBuYKrmpp+JO9+JH2oA5M3JqRQlB1gXzg6afXfMR9wvZ0oX6ohVXkwJYFrv53aP4TAm2qxoqUBCJWkVnPd+/aHL1ABZbKieizdJesVAKquVhtDPeLwl7/Vi1CBQK21dkyZT8EANfUTp0m7cfSi6t371YVO+SyRwqHjXZnkgPrCR+Fncx3xsY659o5D8z2lyoeMgLCRuMsEAv9WuhAJR4rZXF2h3pnTXIeKIf+d0uzAvNFXdVrohnmNsFxAPEC/yMBNtKGDgGt63THgVjO8YO8ppg86A5WTV4sZVZ18Po7EFx8BiYUhmsxzDU13eRDdBKIrHcVScKvrmZ7jU3eXFZj01f432uDJNuk1P1kn7/mLiU5EyXW4z7gSws9BDfWOjw3W6vU5+sQ7Pd51oUgVxKk+zLPkAxCsUmudMjkp+Sn8p8dExlVC1DG9ZaReULdI331f3A9m1MkGU/l5OTmDeZa2/FOZa+2pynKsRu67lXNq0GC0R4Ne6ABQsXt5CvIKZ6sEE4Z4A0XbgXzHfSu6QcqqdHfBvp3fMFFEKPtvuegmS/74+yNwrnooPGcevBkYoOD/IXd73H3xaxD9mOzJBdMGMCLjJL0Bt53BLERaqB8KF5/J9PznUfNacVEi34r9uo7XbefcTC4g+JvGYYrdFg7mXDzSMZRVIiqaOnNru3PfOosxGbP695uKe0u+cjrdsPjby7McqiiUF0GLgBbHjjaG8+qD5bUC95OXqrtKvhljhBCjon0G9ZvY/+dg9dmHk6a9t7gKVKBNN01KQEQUhF8g4swVQOQAIRfwqnQ6hB1euoiEblvUujxuVNcyZ4C64QbwYPqRbOjJO40uY7CIZbr2yXp+fpXWUNAiS3Tf5JxL2Q0JsuPquszePRx6mvuYkDxzPze1sl/qL46d3Cz4w2hhPYQyf5+7R5k400dO0niVOBJtO+hkG1tJqW91rpZY8kS6I2uqzAKGGLm/PXOtKYN55Iz+m2WkRhg/Ure3nK1OLZi1Y8Z50ju9Vi+cgpyn58Y4gJBoVCtb7E5V1viQyJ0nyAkW3v10uKzmKDpPElBIehqrgB8/YtCsa6NRY0hSh2BRyABpDJ3bTO0xRUSQgnqK2a/FKBSKfBhRbNvnPNZPZ2sZVuOStvhzwxdxWukWQL61mhSIeJPTjx/H73iEsMZ6SbPwUUxaYOf5dX8/FqjZzorXK7uoS0X9gzbTVieneHIiJL6GcWi+h6WSkTpz4qS4T0AAAA=\");\n  --fx-bd-ny-menu-top: url(\"data:image/webp;base64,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\");\n  --fx-bd-ny-menu-bottom: url(\"data:image/webp;base64,UklGRnIKAABXRUJQVlA4WAoAAAAQAAAAXwAAQAEAQUxQSEcAAAABH6KgbRtmPSl/0AMREXmSbDtO07SU8gZjMAbjldKmaRzblqRcRvQ/oLZtGyb5//U6hRExAXGeyX//i/qzPP7nf/7nf/5HXABWUDggBAoAADA/AJ0BKmAAQQE+SSKORaKiISEjUnroUAkJZ21K+lKGWDOYKur17fjAMq4U8JiLAPBm+IK1BqQBOgYjeHlIZtZrGUaJAwgjW49z1Fai8RQQOPbBe6epla950riqiuETJ/OICWb8fVATox7+rUQry4/OGb69BFLX0eli2f7x0JjzHDHwk9Is1SJKMObwLe4u4kUL7wmKGMus6Si4FemFGJZncw5qaDQXXfiXEh4wXjHHQZZ0aCEaxI8+vvQUfI8qrEvXDlSM6u/eEwCbTV+z0njq+4u8QxZMpEP5wa9UffZIsP5oODsYAxDrHP/7M12wy3maiSdru7y+or5En8EYCO0mxW6d7iU57nXrOTamDDY3Y0xl7IaXAL8p2hfof7zNFz8MfBM/WANufsZjamFxcLiv3f0iIaflyOCup7Eq4a+I0nSi+nYLFvjcmzql8pLpMdOsFzOZfAOvo1pj/+8rlkpVlTT1vrcavoEkrc2PHeb3uRcZreN2tAcYPztH43gEP/eQb/8npCS23/bdnXxybvpAN1kyIyoMxU6Bqi636lRULvfBqfBNw8492yLFCL4bBiNQXJ7dA9L2vhq6qQ+S5C81qR5JG9TcttUyOqYdJrE5IsEYt33ZPfU7w4WvPFyl+ZpusbvXXmQ3nk4VqG2gOslg5CP0BkJsTgB7Six+YitsPVgA/v0j1Ti/GBvaj69/UW/ufiPRP5VuTmmeJd1UJqc+OuYd2RB5/Akt++Peyjt2/b/vQNQGJAr9PG4DKbfVMp4IovUkRH7kL4glxaAgALXcXZEoAr7ttJs8OepIf4pYGcIa5yeoMdGoFI6K93VdbO9kPa46Ek63LIjRXbQzGWj4Kdx2BawpPxx3O8ZdfclnIAVB2tqW8jLafvzi3VgO4ar843WO2O3RlyhGLdpqkuFwyKn2Vgf9kNZWTbXGYIKhZdYWC6LaCHUnTvznXfjDKmBSBQis3WESJPEDVUDhhNBVxyG0Yj8kdmudJpJdAkyHBGLkE6pvl/hmggfFUJlJQ1nimWqv8TAssvGCoqxrwVpUcZuPxabB/SwHpazzwlka2fy4vpqNnfsnviypZFI+wcXQmJu5nBfhy2ZBH7xgCJUbWQUfB/tQ2KGh5WG3FLANYa9JHtoQmZdZTbODvGcaVRHFajyNyKq65BSie+J/+nZ6kpwzMu3w4/j+xTeUfip7Btuppp/KJtUkwqGAVjQr7Dp2PsNB69DNz+84WnuIdsRzbkhjoWRbH+1Ek8u/SauLdxFoa49+dX4TqTKJ1UF8H5XFD8D5Euw1GVIIaRPlPnsPcEEGTAqZ+XOOcasFUsqD1DbOkq4eyloOwF++QilhZ208z5ASuFxwwsUHDEbPI4HJvl/xHxPd22C1+lJOZeoadnRZ2R7946RVAeH4sk4SqETuXFjuHC7c7R4zT13m/ipIBU+r5MJk3+AtntrSEks1bFNeZWpqVLloWXA7zmP43DAzRXLo1W27qYRkV/RllVvgKxoamkrXSzEQEA4Q4uF482qbIckeIgNSQDrlIJgmHtgGfOzNkX9Ptygizbni5Ilt8EfEgWUjmKBkQuOKnfvr1Q2fE6iET75ErFlEY6z06gauxiDtVnYM+ii7DPKxkEzpGbrrjwsqtD91AyMgXqAYfrXQlBLQQq8+VWeIaI12+w1IVZxZWaIogUqkOXZ1i32bqPr/MJGeZakaBDD0EFQS8pMJktmRaFGp0xP1bsekKy97Qr2FAZjQ+tyQ8ptJ1VyYta+t7KGuoOY2zdmLtnxuL/WYtsgJi9QXG9dmHcfjndBCJLAXuN7Wa/nHq7QfBCp7/56V/kM8NwfTU6Gz4GZvWHKTtC40L01bvLX6XgbK2DHyDJy+hPHMXvDffevKVCvc9GhGWDsulFpuy7v6heCbqSQuPI0SaTnOHJTYk3WPYx2/tsst/Uz0jWrSjivB70By54yLNRygxxepK1FPX2Pj49PYpH+tYA0Gd9Whhf+liUfFa2YLzXSYHJpzl9e6BVWM7ps1SnbbGPYJSXAYMijo+MMU2fNVknTaHn5zLSQD7qsbvF6jkqpDbagTSUUGTixz5d+uF4QBL32Y6S59fjuQCMDgozR3zTsBfWgO1z88RzVepuKTbEnU2pid8CsnWAaCz55V7uaMCQv2q0Jj1EMd53OKXSVtLO7taf0nTgfD47vaYoRMAHHZ83tMkwf62/WhUZz6C31fwrCZ+HKDT3gdDvQlts3Y9Kle7IxMiuYrWp1rIvS2u2MHcDoz4pWMrdezHxKVOATBUA8s95mb9hh1o9ClIwnceLFxYeyjjVzQ19uCCQ/+MrHp/goc1MoWTrqsIDr9FvuEKoPTxZwUpVz8w4Jghe3BGfn5N1r3MqVHiy9st9WuChtFISpeswtIcBlaZHWCbt9RRJMfCDGLl6I2lIB4fOY695eHQ7oh4+MXGJpzcwb/LfNy/EXeS5bFdnR8snlhNAX1IgX8B7DHrL3HkHsOhUvPHJMBna1/JPt1bzwiIR3LmOEwvcmGYE2C0THLNyis4w8tvnWUecE2XH4U+Emf1xcebts1qBfDkDe/gatwcf6ljkKGz1OxfNhjaAq2o62+hLRywYUB1k8VffWI3Cnv65joDyFK31Qdxo4fyoKBQ/mvKa1zv0hw7RDpeseI6MxUBMkt+zR/V8PinMf7J7xCUjbp/c7FqHDpvOP1qNvReWP6sIdRcxRO+b435BWlbC9wY93mVBjCNv7kEQFr157ubCu6Syj0B+bMzUY+cX1rw6JbsdxSe3Bco3L2LgM0zKMFGzmRmbNsiszhkGCKYUfBF8Vc4zg92Rp4gJZVwGDDQwUbbAdSkENMcZ4R4fGvxw5U/EqwSfWkJYoS0Wmf7ACWtc76wevyv9qSiPwWHOmZ3XUiqOT70fD49884AbcM5NMh6sEHzn5T7e6rxBooNZg941LMoES8Nx6xMC3OOyDZ0/0vXK67OA5PV8k0wyKIU4ZeCNyOcsGp17Uio6ke7alWB4KXSzQf4J6UmydF9+EK+CmprB3P+d6RVJjxCxDUB/LaTfmVPQSN8N080gbcC033Sw90LIKHnIXlp4tuF/ci66q8425b1sFptogZSSTqRbS5NWDnXHa26iHz2+Dq65gWVhD7Xl8UJRk2di2we7s4hbqEVTRbi6fHacmNQrR28anNx6G3f1exjcJrn1OQj7Ibpm7pB+NSlPlhmN/pNXqe0yi82GHqxkNBFCsymTLI4u2UJeQm2iUal+Jiy0v/NISXg8oTPVDMDrNrZwzD1VXfsp5ORdv8eJvqjZogSblB+3XyOKwtTEqHDsNISyUvyHUeVmz1HDS/kfL/LUSlgii53zdfo2kHE5mBitG1oF8SXxGX9eGRsANRR9+gjdLG0LLuNO0HtCCPbEr3j7UD+4eH5WIUNOkQeA21At8YHdHJ4AAA\");\n  --fx-bd-ny-crust: url(\"data:image/png;base64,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\");\n  --fx-bd-ny-snow-far: url(\"data:image/png;base64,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\");\n  --fx-bd-ny-snow-mid: url(\"data:image/png;base64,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\");\n  --fx-bd-ny-snow-near: url(\"data:image/png;base64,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\");\n  --fx-bd-ny-snow-bokeh: url(\"data:image/png;base64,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\");\n  --fx-bd-ny-floor: #0a2232;\n  --fx-bd-ny-head: #06131f;\n  --fx-bd-ny-glass: linear-gradient(180deg, rgb(28, 59, 74) 0%, rgb(22, 52, 66) 8%, rgb(23, 50, 64) 25%, rgb(26, 51, 62) 50%, rgb(23, 44, 60) 75%, rgb(19, 41, 55) 100%);\n  --fx-bd-ny-glass-flat: rgb(26, 51, 62);\n  --fx-bd-ny-rim: rgba(190, 230, 242, .14);\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb,\nhtml[data-eshario-backdrop=\"new-year\"] .landscape .ut-pack-animation-view,\nhtml[data-eshario-backdrop=\"new-year\"] .landscape .ut-evolve-animation-view {\n  background: var(--fx-bd-ny-bough) 96px 64px / 368px 92px no-repeat,\n    var(--fx-bd-ny-branch) 100% 100% / 538px 186px no-repeat,\n    var(--fx-bd-ny-forest) 96px 100% / 965px 130px repeat-x,\n    var(--fx-bd-ny-sky) 0 0 / 100% 100% no-repeat,\n    var(--fx-bd-ny-floor);\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-navigation-bar-view {\n  background-color: var(--fx-bd-ny-head);\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar {\n  background-color: transparent;\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar::after {\n  content: '';\n  position: fixed;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  width: 96px;\n  z-index: -2;\n  pointer-events: none;\n  background: var(--fx-bd-ny-menu-top) 0 0 / 96px 310px no-repeat,\n    var(--fx-bd-ny-menu-bottom) 0 100% / 96px 321px no-repeat,\n    linear-gradient(90deg, transparent calc(100% - 2px), rgba(59, 155, 175, .55) calc(100% - 2px), rgba(59, 155, 175, .55) calc(100% - 1px), transparent calc(100% - 1px)),\n    linear-gradient(180deg, rgb(11, 38, 53) 0%, rgb(10, 40, 56) 35%, rgb(12, 44, 59) 65%, rgb(12, 41, 56) 100%);\n}\n@supports (anchor-name: --a) {\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar { anchor-name: --fx-bd-ny-bar; }\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar::after { width: auto; right: anchor(--fx-bd-ny-bar right); }\n}\n@media (max-height: 615px) {\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar::after { background-size: 100% auto, 100% auto, auto, auto; box-shadow: inset 0 0 0 100vmax rgba(4, 12, 20, .38); }\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-root-view::after { -webkit-mask: linear-gradient(90deg, transparent 107.3px, #000 127.3px); mask: linear-gradient(90deg, transparent 107.3px, #000 127.3px); }\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar-view::before { visibility: hidden; }\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb::before {\n  content: '';\n  position: fixed;\n  left: 80px;\n  right: -16px;\n  top: -448px;\n  bottom: 0;\n  z-index: -3;\n  pointer-events: none;\n  will-change: transform;\n  background: var(--fx-bd-ny-snow-far) -140px -64px / 512px 512px, var(--fx-bd-ny-snow-mid) 20px 32px / 512px 512px;\n  opacity: .78;\n  animation: fx-ny-fall 26s linear infinite, fx-ny-sway 7s ease-in-out infinite alternate;\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb::after {\n  content: '';\n  position: fixed;\n  left: 80px;\n  right: -16px;\n  top: -448px;\n  bottom: 0;\n  z-index: -3;\n  pointer-events: none;\n  will-change: transform;\n  background: var(--fx-bd-ny-snow-near) -140px -64px / 512px 512px, var(--fx-bd-ny-snow-bokeh) 90px 246px / 512px 512px;\n  opacity: .62;\n  animation: fx-ny-fall 14s linear infinite, fx-ny-sway 9s ease-in-out -3s infinite alternate;\n}\n@keyframes fx-ny-fall {\n  from { transform: translateY(0); }\n  to { transform: translateY(512px); }\n}\n@keyframes fx-ny-sway {\n  from { translate: -14px 0; }\n  to { translate: 14px 0; }\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-root-view::before {\n  content: '';\n  position: fixed;\n  left: min(55vw - 240px, 100vw - 780px);\n  right: min(45vw - 240px, 260px);\n  top: 58px;\n  bottom: 56px;\n  z-index: -4;\n  pointer-events: none;\n  will-change: opacity, transform;\n  background: radial-gradient(260px 34px at calc(100% - 520px + min(45vw - 240px, 260px)) 34px, rgba(54, 224, 160, .34), rgba(43, 200, 216, .14) 55%, transparent),\n    radial-gradient(240px 30px at max(240px, 780px - 45vw) calc(100% - 30px), rgba(54, 224, 160, .30), rgba(43, 200, 216, .12) 55%, transparent);\n  animation: fx-ny-aurora 16s ease-in-out infinite alternate;\n}\n@keyframes fx-ny-aurora {\n  from { opacity: .35; transform: translateX(-40px); }\n  to { opacity: 1; transform: translateX(40px); }\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-root-view::after {\n  content: '';\n  position: fixed;\n  z-index: -1;\n  pointer-events: none;\n  will-change: opacity;\n  left: 42.7px;\n  width: 230.8px;\n  top: 87.4px;\n  bottom: 142px;\n  background: radial-gradient(circle 16px at 16px 40.3px, rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0)),\n    radial-gradient(circle 6.5px at 224.3px 6.5px, rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0)),\n    radial-gradient(circle 11.5px at 47.9px calc(100% - 11.5px), rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0)),\n    radial-gradient(circle 7.5px at 7.8px calc(100% - 11.5px), rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0));\n  animation: fx-ny-blink 3.4s ease-in-out infinite;\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar-view::before {\n  content: '';\n  position: fixed;\n  z-index: -1;\n  pointer-events: none;\n  will-change: opacity;\n  left: 25.2px;\n  width: 53.6px;\n  top: 125.1px;\n  bottom: 125.1px;\n  background: radial-gradient(circle 16px at 16px 16px, rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0)),\n    radial-gradient(circle 16px at 37.6px calc(100% - 28.4px), rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0)),\n    radial-gradient(circle 16px at 29.4px calc(100% - 16px), rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0));\n  animation: fx-ny-blink 3.4s ease-in-out -1.7s infinite;\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar-view::after {\n  content: '';\n  position: fixed;\n  z-index: -1;\n  pointer-events: none;\n  will-change: opacity;\n  right: 53px;\n  width: 131.9px;\n  bottom: 3.6px;\n  height: 64.9px;\n  background: radial-gradient(circle 16px at calc(100% - 16px) calc(100% - 48.9px), rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0)),\n    radial-gradient(circle 16px at calc(100% - 51px) calc(100% - 33.5px), rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0)),\n    radial-gradient(circle 16px at calc(100% - 115.9px) calc(100% - 16px), rgba(255, 226, 160, .95), rgba(255, 184, 92, .4) 40%, rgba(255, 184, 92, 0));\n  animation: fx-ny-blink 3.4s ease-in-out -1.7s infinite;\n}\n@keyframes fx-ny-blink {\n  0%, 100% { opacity: .3; }\n  50% { opacity: 1; }\n}\n:where(html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb) div.tile {\n  background-image: var(--fx-bd-ny-glass);\n}\n:where(html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb) div.tile.disabled {\n  background-color: var(--fx-bd-ny-glass-flat);\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .tile {\n  border-image: var(--fx-bd-ny-crust) 28 34 0 34 / 28px 34px 0 34px / 10px 3px 0 3px round;\n  box-shadow: inset 0 0 0 1px var(--fx-bd-ny-rim);\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content > .ui-layout-left,\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content > .ui-layout-right {\n  background: linear-gradient(180deg, rgb(26, 53, 66) 0, rgb(22, 45, 58) 260px) rgb(22, 45, 58);\n  box-shadow: inset 0 0 0 1px var(--fx-bd-ny-rim);\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content > .ui-layout-left .ut-sectioned-item-list-view {\n  background-color: transparent;\n}\n:where(html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content > .ui-layout-left) li.listFUTItem {\n  background-color: rgb(33, 50, 68);\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content > .ui-layout-right {\n  --fx-surface-2: rgb(32, 48, 64);\n}\nhtml[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content > .ui-layout-left {\n  --fx-surface-2: rgb(20, 38, 50);\n}\n@supports (anchor-name: --a) {\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content > .ui-layout-left { anchor-name: --fx-bd-ny-left; }\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content > .ui-layout-right { anchor-name: --fx-bd-ny-right; }\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content::before, html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content::after { content: ''; position: absolute; top: anchor(top); height: 28px; z-index: 7; pointer-events: none; position-visibility: anchors-valid; border-image: var(--fx-bd-ny-crust) 28 34 0 34 / 28px 34px 0 34px / 10px 3px 0 3px round; }\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content::before { position-anchor: --fx-bd-ny-left; left: anchor(left); right: anchor(right); }\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-split-view.sidebar-right > .ut-content::after { position-anchor: --fx-bd-ny-right; left: anchor(left); right: anchor(right); }\n}\n@media (prefers-reduced-motion: reduce) {\n  html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb::before, html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb::after, html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-root-view::before, html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-root-view::after, html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar-view::before, html[data-eshario-backdrop=\"new-year\"] body.landscape.futweb .ut-tab-bar-view::after { animation: none; will-change: auto; }\n}\nhtml[data-eshario-backdrop=\"new-year\"][data-ny-still] body.landscape.futweb::before,\nhtml[data-eshario-backdrop=\"new-year\"][data-ny-still] body.landscape.futweb::after,\nhtml[data-eshario-backdrop=\"new-year\"][data-ny-still] body.landscape.futweb .ut-root-view::before,\nhtml[data-eshario-backdrop=\"new-year\"][data-ny-still] body.landscape.futweb .ut-root-view::after,\nhtml[data-eshario-backdrop=\"new-year\"][data-ny-still] body.landscape.futweb .ut-tab-bar-view::before,\nhtml[data-eshario-backdrop=\"new-year\"][data-ny-still] body.landscape.futweb .ut-tab-bar-view::after {\n  animation: none;\n  will-change: auto;\n}\n",
"eshario-asset:ui/shell.css":".fx-shell-cell{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 32px);padding:8px 12px;box-sizing:border-box;border:1px solid var(--fx-accent-dim);border-radius:8px;background:var(--fx-surface);color:var(--fx-ink);font:500 14px/1.3 system-ui,sans-serif}\n.fx-shell-text{flex:0 1 auto}\n.fx-shell-button{flex:0 0 auto;padding:6px 12px;border:0;border-radius:6px;background:var(--fx-accent);color:var(--fx-on-accent);font:inherit;font-weight:600;cursor:pointer}\n"});
const __ESB_x=[],__ESB_g=[],__ESB_r=[];for(let i=0;i<702;i++)__ESB_x.push(Object.create(null));
const __ESB_d=(o,m)=>{for(const k of Object.keys(m))Object.defineProperty(o,k,{enumerable:true,get:m[k]})};
const __ESB_t=(j,k,v)=>{try{return __ESB_x[j][k]}catch(e){return v}};
let __ESB_on=false,__ESB_ids=null;
const __eshario_paid=Object.freeze({version:"2.12.4",file:"page-paid-7b63a21fd43d4da4.bin",sha256:"7b63a21fd43d4da4bfa3c75a0ae65f6423fd203f6774a754295abd4bf758b4ba",bytes:3600983,docked:()=>__ESB_on,get:(rel)=>__ESB_on&&__ESB_ids&&rel in __ESB_ids?__ESB_x[__ESB_ids[rel]]:null,attach(piece){if(__ESB_on)return false;const p=piece({x:__ESB_x,g:__ESB_g,r:__ESB_r,d:__ESB_d,t:__ESB_t});__ESB_ids=p.ids;const it={};for(const i of p.order){const g=__ESB_g[i].call(void 0);it[i]=g;g.next()}__ESB_on=true;const c=[...__ESB_c,...p.ring],w=new Set(p.ring),a=new Set(p.async),ring=()=>{for(const j of c)__ESB_r[j]()},run=(k)=>{for(;k<p.order.length;k++){const i=p.order[k];if(k===0||w.has(i)||w.has(p.order[k-1]))ring();const r=it[i].next();if(a.has(i))return r.then(()=>run(k+1))}ring();return true};return run(0)}});
// src/bridge/protocol.js
__ESB_g[0]=function*(){__ESB_d(__ESB_x[0],{CHANNEL:()=>CHANNEL,FROM_CONTENT:()=>FROM_CONTENT,FROM_PAGE:()=>FROM_PAGE,KIND_EVENT:()=>KIND_EVENT,isResponse:()=>isResponse,makeRequest:()=>makeRequest,signingText:()=>signingText});yield;
const CHANNEL='fut-companion'
const FROM_PAGE=`${CHANNEL}/page`
const FROM_CONTENT=`${CHANNEL}/content`
const KIND_REQUEST='request'
const KIND_RESPONSE='response'
const KIND_EVENT='event'
function makeRequest(id,method,params,sig){const request={channel:CHANNEL,from:FROM_PAGE,kind:KIND_REQUEST,id,method,params:params??null}
if(typeof sig==='string'&&sig!=='')request.sig=sig
return request}
function signingText(id,method,params){return `${id}\n${method}\n${JSON.stringify(params??null)}`}
function makeResponse(id,value){return{channel:CHANNEL,from:FROM_CONTENT,kind:KIND_RESPONSE,id,ok:true,value}}
function makeError(id,message){return{channel:CHANNEL,from:FROM_CONTENT,kind:KIND_RESPONSE,id,ok:false,error:message}}
function makeEvent(name,payload){return{channel:CHANNEL,from:FROM_CONTENT,kind:KIND_EVENT,name,payload:payload??null}}
function isFrom(msg,from){return Boolean(msg)&&typeof msg==='object'&&msg.channel===CHANNEL&&msg.from===from}
function isRequest(msg){return isFrom(msg,FROM_PAGE)&&msg.kind===KIND_REQUEST&&typeof msg.method==='string'
}
function isResponse(msg){return isFrom(msg,FROM_CONTENT)&&msg.kind===KIND_RESPONSE}

};
// src/bridge/loader-tag.js
__ESB_g[1]=function*(){__ESB_d(__ESB_x[1],{canSign:()=>canSign,signText:()=>signText});yield;
const TAG_ATTRS=Object.freeze({loader:'data-eshario-loader',base:'data-eshario-base',token:'data-eshario-token'})
const TOKEN_PROP='esharioToken'
const TOKEN_PROP_LINE='// eshario-token-prop'
const TAG_REGISTRY='__eshario_tag'
function captured(){try{return typeof __eshario_tag==='object'&&__eshario_tag!==null?__eshario_tag:null}catch{return null}}
function loaderInfo(){const tag=captured()
return tag===null?null:Object.freeze({loader:tag.loader??null,base:tag.base??null})}
const HEX_DIGITS='0123456789abcdef'
function tokenBytes(hex){if(typeof hex!=='string'||!/^[0-9a-f]{32}$/i.test(hex))return null
const digits=hex.toLowerCase()
const out=new Uint8Array(16)
for(let at=0;at<out.length;at+=1){const high=HEX_DIGITS.indexOf(digits[at*2])
const low=HEX_DIGITS.indexOf(digits[at*2+1])
out[at]=high*16+low}
return out}
const BASE64_ALPHABET='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
function base64(bytes){const parts=[]
for(let at=0;at<bytes.length;at+=3){const first=bytes[at]
const second=at+1<bytes.length?bytes[at+1]:0
const third=at+2<bytes.length?bytes[at+2]:0
const group=first*65536+second*256+third
parts.push(BASE64_ALPHABET[Math.floor(group/262144)%64],BASE64_ALPHABET[Math.floor(group/4096)%64],
at+1<bytes.length?BASE64_ALPHABET[Math.floor(group/64)%64]:'=',
at+2<bytes.length?BASE64_ALPHABET[group%64]:'=')}
return parts.join('')}
async function macOf(tokenHex,text){const bytes=tokenBytes(tokenHex)
const subtle=globalThis.crypto?.subtle
if(bytes===null||!subtle)return null
const key=await subtle.importKey('raw',bytes,{name:'HMAC',hash:'SHA-256'},false,['sign'])
return base64(new Uint8Array(await subtle.sign('HMAC',key,new TextEncoder().encode(String(text)))))}
function canSign(){return tokenBytes(captured()?.token)!==null}
function signText(text){return canSign()?macOf(captured().token,text):Promise.resolve(null)}

};
// src/bridge/page-client.js
__ESB_g[2]=function*(){__ESB_d(__ESB_x[2],{BRIDGE_RETRIES:()=>BRIDGE_RETRIES,BRIDGE_WITHDRAWN:()=>BRIDGE_WITHDRAWN,CARDS_METHOD:()=>CARDS_METHOD,CARDS_TIMEOUT_MS:()=>CARDS_TIMEOUT_MS,checkBridge:()=>checkBridge,createBridgeClient:()=>createBridgeClient,createBridgeFetch:()=>createBridgeFetch});yield;const{CHANNEL,FROM_PAGE,FROM_CONTENT,makeRequest,isResponse,signingText}=__ESB_x[0];const{canSign,signText}=__ESB_x[1];
;
;
const BRIDGE_RETRIES=2
const BRIDGE_RETRIES_MAX=3
const BRIDGE_GRACE_MS=250
const BRIDGE_LAG_MS=1000
const BRIDGE_NO_RETRY=Object.freeze(['budget.spend','license.read','license.write','account.status','account.open'])
const BRIDGE_NO_RETRY_DOORS=Object.freeze(['net.fetch','account.who','clipboard.read','tabs.capture','scripting.run'])
const BRIDGE_WITHDRAWN='withdrawn'
const GONE_CAP=200
function createBridgeClient(win,opts={}){const{timeoutMs=5000,
prefix='',
setTimeout:setTimer=win.setTimeout?.bind(win),clearTimeout:clearTimer=win.clearTimeout?.bind(win),
sign=canSign()?signText:null,
retries=0,
graceMs=BRIDGE_GRACE_MS,
observe=null,
now=()=>Date.now()}=opts
const tries=Number.isSafeInteger(retries)&&retries>0?Math.min(retries,BRIDGE_RETRIES_MAX):0
const grace=Number.isFinite(graceMs)&&graceMs>=0?graceMs:BRIDGE_GRACE_MS
const tell=(event)=>{if(typeof observe!=='function')return
try{observe(event)}catch{/* прибор не условие моста */}}
let nextId=1
const pending=new Map()
const gone=new Map()
win.addEventListener('message',(event)=>{if(event.source!==undefined&&event.source!==win)return;
const msg=event.data;
if(!isResponse(msg))return;
const entry=pending.get(msg.id);
if(!entry){const was=gone.get(msg.id)
if(was!==undefined){gone.delete(msg.id)
tell({kind:'stray',method:was.method,door:was.door,ms:now()-was.at})}
return}
pending.delete(msg.id);
if(entry.expired)tell({kind:'late',method:entry.method,door:entry.door,attempt:entry.attempt,ms:now()-entry.at})
if(entry.timer!==undefined&&clearTimer)clearTimer(entry.timer);
if(msg.ok)entry.resolve(msg.value);
else entry.reject(new Error(msg.error))})
function request(method,params,opts={}){const id=typeof sign==='function'?oneTimeId(nextId++):typeof prefix==='string'&&prefix!==''?`${prefix}:${nextId++}`:nextId++;
const asked=Number(opts?.timeoutMs)
const own=Number.isFinite(asked)&&asked>0
const wait=own?asked:timeoutMs
const door=method==='door'&&params&&typeof params==='object'&&typeof params.name==='string'?params.name:null
const left=own||BRIDGE_NO_RETRY.includes(method)||BRIDGE_NO_RETRY_DOORS.includes(door)?0:tries
return new Promise((resolve,reject)=>{const entry={resolve,reject,timer:undefined,method,door,at:now(),attempt:0,expired:false,message:null}
const give=()=>{pending.delete(id)
gone.set(id,{method,door,at:entry.at})
if(gone.size>GONE_CAP)gone.delete(gone.keys().next().value)
if(left>0)tell({kind:'timeout',method,door,attempts:entry.attempt+1,ms:now()-entry.at})
reject(new Error(`bridge timeout: ${method}`))}
const post=()=>{if(typeof opts?.still==='function'){if(pending.get(id)!==entry)return false
let may=false
try{may=opts.still()===true}catch{may=false}
if(!may){pending.delete(id)
if(entry.timer!==undefined&&clearTimer)clearTimer(entry.timer)
reject(Object.assign(new Error(`bridge withdrawn: ${method}`),{reason:BRIDGE_WITHDRAWN}))
return false}}
win.postMessage(entry.message,win.location.origin)
return true}
const expire=(due)=>{if(pending.get(id)!==entry)return
if(left===0){give()
return}
entry.expired=true
const lag=now()-due
if(lag>=BRIDGE_LAG_MS)tell({kind:'lag',method,door,ms:lag})
entry.timer=setTimer(()=>{if(pending.get(id)!==entry)return
if(entry.attempt>=left){give()
return}
entry.attempt+=1
tell({kind:'retry',method,door,attempt:entry.attempt})
if(entry.message!==null&&!post())return
arm()},grace)}
const arm=()=>{const due=now()+wait
entry.timer=setTimer(()=>expire(due),wait)}
if(setTimer)arm()
pending.set(id,entry);
if(typeof sign!=='function'){entry.message=makeRequest(id,method,params)
post()
return}
let payload=params
try{if(params!==undefined&&params!==null)payload=structuredClone(params)}catch{payload=params}
sign(signingText(id,method,payload)).then((sig)=>sig,()=>null).then((sig)=>{// ЗАПРОС УЖЕ НИКТО НЕ ЖДЁТ (аудит 28.12, ДЕНЬГИ): подпись вышла позже срока, очередь записала следующую правку, и старая запись
if(pending.get(id)!==entry)return
entry.message=makeRequest(id,method,payload,sig)
post()})})}
return{request,get pendingCount(){return pending.size},CHANNEL,FROM_PAGE,FROM_CONTENT}}
function oneTimeId(counter){const bytes=new Uint8Array(8)
globalThis.crypto.getRandomValues(bytes)
let hex=''
for(const byte of bytes)hex+=byte.toString(16).padStart(2,'0')
return `${counter}-${hex}`}
async function checkBridge(client){if(!client||typeof client.request!=='function'){return{ok:false,reason:'bridge-unavailable',version:null}}
try{if(await client.request('ping')!=='pong'){return{ok:false,reason:'unexpected-ping',version:null}}
const version=await client.request('version')
if(typeof version!=='string'||version===''){return{ok:false,reason:'invalid-version',version:null}}
return{ok:true,reason:null,version}}catch(err){return{ok:false,reason:String(err?.message??err),version:null}}}
const FETCH_METHOD='price.fetch'
const CARDS_METHOD='cards.base'
const CARDS_TIMEOUT_MS=35000
function createBridgeFetch(client,opts={}){if(!client||typeof client.request!=='function'){throw new Error('bridge-fetch: нужен клиент моста')}
const wait=Number.isFinite(Number(opts?.timeoutMs))&&Number(opts.timeoutMs)>0?{timeoutMs:Number(opts.timeoutMs)}:undefined
return async function bridgeFetch(url){const result=await client.request(FETCH_METHOD,{url},wait)
if(!result||result.ok!==true){
throw new Error(`bridge-fetch: ${result?.reason ?? 'нет ответа'}`)}
return{status:result.status,modified:typeof result.modified==='string'?result.modified:null,
json:async()=>JSON.parse(result.body),text:async()=>result.body}}}

};
// src/i18n/detect.js
__ESB_g[3]=function*(){__ESB_d(__ESB_x[3],{DEFAULT_LOCALE:()=>DEFAULT_LOCALE,SUPPORTED_LOCALES:()=>SUPPORTED_LOCALES,chooseLocale:()=>chooseLocale,currentTimeZone:()=>currentTimeZone});yield;
const SUPPORTED_LOCALES=Object.freeze(['en','ru'])
const DEFAULT_LOCALE='en'
const RUSSIAN_TIME_ZONES=Object.freeze([
'Europe/Kaliningrad','Europe/Moscow','Europe/Kirov','Europe/Volgograd','Europe/Astrakhan',
'Europe/Saratov','Europe/Ulyanovsk','Europe/Samara','Asia/Yekaterinburg','Asia/Omsk',
'Asia/Novosibirsk','Asia/Barnaul','Asia/Tomsk','Asia/Novokuznetsk','Asia/Krasnoyarsk',
'Asia/Irkutsk','Asia/Chita','Asia/Yakutsk','Asia/Khandyga','Asia/Vladivostok',
'Asia/Ust-Nera','Asia/Magadan','Asia/Sakhalin','Asia/Srednekolymsk','Asia/Kamchatka','Asia/Anadyr',
'Europe/Minsk',
'Asia/Almaty','Asia/Aqtau','Asia/Aqtobe','Asia/Atyrau','Asia/Oral','Asia/Qostanay','Asia/Qyzylorda',
'Asia/Bishkek','Asia/Samarkand','Asia/Tashkent','Asia/Dushanbe',
'Asia/Yerevan','Asia/Tbilisi'])
const ZONE_LOCALE='ru'
function currentTimeZone(){try{const zone=new Intl.DateTimeFormat().resolvedOptions().timeZone
return typeof zone==='string'&&zone!==''?zone:null}catch{return null}}
function detectLocale(preferences,timeZone=null){const list=typeof preferences==='string'?[preferences]:(preferences??[])
for(const tag of list){if(typeof tag!=='string') continue
const primary=tag.toLowerCase().split('-')[0]
if(primary!==DEFAULT_LOCALE&&SUPPORTED_LOCALES.includes(primary))return primary}
if(typeof timeZone==='string'&&RUSSIAN_TIME_ZONES.includes(timeZone))return ZONE_LOCALE
return DEFAULT_LOCALE}
function chooseLocale(chosen,preferences,timeZone=null){
if(typeof chosen==='string'&&chosen!=='')return detectLocale(chosen)
return detectLocale(preferences,timeZone)}

};
// src/i18n/dict.ea-login.js
__ESB_g[4]=function*(){__ESB_d(__ESB_x[4],{eaLoginEn:()=>eaLoginEn,eaLoginRu:()=>eaLoginRu});yield;
const eaLoginEn=Object.freeze({
'eaLogin.plate.going':'ESHArio is signing in as {who}',
'eaLogin.plate.other':'Other account',
'eaLogin.title.off':'EA auto sign-in',
'eaLogin.title.on':'EA auto sign-in is on',
'eaLogin.off':'Turn it on and sign in to EA yourself once. ESHArio will remember that account and sign in to it when EA asks again. If you sign in to another account, ESHArio will remember that one instead. You still enter email codes and pass captchas yourself.',
'eaLogin.risk':'Your EA password will be kept on this computer. It is encrypted, but anyone with access to this computer may be able to get it. EA may notice that a program is signing in and restrict your account. Do not turn this on on a shared computer.',
'eaLogin.waiting':'No account is saved yet. Sign in to EA yourself once and ESHArio will remember it.',
'eaLogin.ready':'ESHArio signs in as {who} when the session expires. Sign out in EA settings and ESHArio forgets this login and remembers the next one you enter.',
'eaLogin.stopped':'EA did not accept the sign-in for {who}, so ESHArio will not try again. Sign in yourself once and auto sign-in will work again.',
'eaLogin.code':'EA asked for a code or a check. Sign in yourself once and auto sign-in will work again.',
'eaLogin.unconfirmed':'The last automatic sign-in for {who} did not finish, so ESHArio will not try again. Sign in yourself once and auto sign-in will work again.',
'eaLogin.limit':'ESHArio has already signed in 30 times in the last 24 hours. Sign in yourself for now, it will work again later. This protects your EA account.',
'eaLogin.plate.limit':'ESHArio has already signed in 30 times today. Please sign in yourself.',
'eaLogin.phone':'EA auto sign-in only works on a computer.',
'eaLogin.failed':'Could not save this setting. Refresh the page and try again.',
'eaLogin.offFailed':'Could not erase the saved sign-in. Refresh the page and turn it off again.',
'eaLogin.turnOn':'I understand, turn on',
'eaLogin.turnOff':'Turn off and forget password',
'eaLogin.close':'Close',
'settings.organ.features.eaLogin.label':'EA auto sign-in',
'settings.organ.features.eaLogin.hint':'Signs in to your last EA account when the session expires.'})
const eaLoginRu=Object.freeze({
'eaLogin.plate.going':'ESHArio входит в {who}',
'eaLogin.plate.other':'Другой аккаунт',
'eaLogin.title.off':'Автовход в EA',
'eaLogin.title.on':'Автовход в EA включён',
'eaLogin.off':'Включи и один раз войди в EA сам. ESHArio запомнит этот аккаунт и войдёт в него, когда EA снова попросит. Войдёшь в другой аккаунт, запомнит его. Код из письма и капчу по-прежнему вводишь ты.',
'eaLogin.risk':'Пароль EA будет храниться на этом компьютере. Он зашифрован, но тот, у кого есть доступ к компьютеру, может до него добраться. EA может заметить, что входит программа, и ограничить аккаунт. На общем компьютере не включай.',
'eaLogin.waiting':'Аккаунт ещё не запомнен. Войди в EA сам один раз, и ESHArio его запомнит.',
'eaLogin.ready':'ESHArio входит в {who}, когда сессия кончилась. Выйдешь сам в настройках EA: ESHArio забудет этот вход и запомнит следующий.',
'eaLogin.stopped':'EA не приняла вход в {who}, поэтому ESHArio больше не пробует. Войди сам один раз, и автовход снова заработает.',
'eaLogin.code':'EA попросила код или проверку. Войди сам один раз, и автовход снова заработает.',
'eaLogin.unconfirmed':'Прошлый автовход в {who} не дошёл до конца, поэтому ESHArio больше не пробует. Войди сам один раз, и автовход снова заработает.',
'eaLogin.limit':'За сутки ESHArio уже вошёл 30 раз. Пока входи сам, позже автовход снова заработает. Так мы бережём твой аккаунт EA.',
'eaLogin.plate.limit':'ESHArio уже вошёл 30 раз за сутки. Войди сам.',
'eaLogin.phone':'Автовход в EA работает только на компьютере.',
'eaLogin.failed':'Не получилось сохранить настройку. Обнови страницу и попробуй снова.',
'eaLogin.offFailed':'Не получилось стереть запомненный вход. Обнови страницу и выключи ещё раз.',
'eaLogin.turnOn':'Понимаю, включить',
'eaLogin.turnOff':'Выключить и забыть пароль',
'eaLogin.close':'Закрыть',
'settings.organ.features.eaLogin.label':'Автовход в EA',
'settings.organ.features.eaLogin.hint':'Сам входит в твой последний аккаунт EA, когда сессия кончилась.'})

};
// src/features/ea-login.js
__ESB_g[5]=function*(){__ESB_d(__ESB_x[5],{EA_LOGIN_BOX_KEY:()=>EA_LOGIN_BOX_KEY,EA_LOGIN_DAY_KEY:()=>EA_LOGIN_DAY_KEY,EA_LOGIN_FRESH_MS:()=>EA_LOGIN_FRESH_MS,EA_LOGIN_KEY:()=>EA_LOGIN_KEY,EA_LOGIN_ORIGIN:()=>EA_LOGIN_ORIGIN,EA_LOGIN_OUT_KEY:()=>EA_LOGIN_OUT_KEY,EA_LOGIN_PAUSE_MS:()=>EA_LOGIN_PAUSE_MS,EA_LOGIN_SLOTS:()=>EA_LOGIN_SLOTS,EA_LOGIN_WHO_KEY:()=>EA_LOGIN_WHO_KEY,EA_LOGIN_WIPE:()=>EA_LOGIN_WIPE,arriveEaLogin:()=>arriveEaLogin,eaDayAdd:()=>eaDayAdd,eaLoginAllowed:()=>eaLoginAllowed,eaLoginConfirmed:()=>eaLoginConfirmed,eaLoginFreshKey:()=>eaLoginFreshKey,eaLoginIssued:()=>eaLoginIssued,eaLoginMain:()=>eaLoginMain,eaLoginMood:()=>eaLoginMood,eaLoginRunKey:()=>eaLoginRunKey,eaLoginStep:()=>eaLoginStep,eaLoginVerdict:()=>eaLoginVerdict,halfOpen:()=>halfOpen,halfSeal:()=>halfSeal,isLoginPage:()=>isLoginPage,isStranger:()=>isStranger,mailHere:()=>mailHere,maskLogin:()=>maskLogin,namesUs:()=>namesUs,passAlive:()=>passAlive,putMark:()=>putMark,readEaDay:()=>readEaDay,readEaLogin:()=>readEaLogin,readMark:()=>readMark,sameBox:()=>sameBox,turnOnEaLogin:()=>turnOnEaLogin});yield;
const EA_LOGIN_KEY='eaLogin'
const EA_LOGIN_OUT_KEY='eaLoginOut'
const EA_LOGIN_BOX_KEY='eaLoginBox'
const EA_LOGIN_WHO_KEY='eaLoginWho'
const EA_LOGIN_DAY_KEY='eaLoginDay'
const EA_LOGIN_SLOTS=16
const eaLoginFreshKey=(slot)=>`eaLoginFresh${slot}`
const eaLoginRunKey=(slot)=>`eaLoginRun${slot}`
const EA_LOGIN_WIPE=Object.freeze([EA_LOGIN_KEY,EA_LOGIN_BOX_KEY,EA_LOGIN_WHO_KEY,...Array.from({length:EA_LOGIN_SLOTS},(_,slot)=>[eaLoginFreshKey(slot),eaLoginRunKey(slot)]).flat(),EA_LOGIN_OUT_KEY])
const EA_LOGIN_ORIGIN='https://signin.ea.com'
const EA_LOGIN_PATH='/p/juno/login'
const EA_LOGIN_PASS_MS=3*60_000
const EA_LOGIN_SPARE_MS=60_000
const EA_LOGIN_FRESH_MS=30*60_000
const EA_LOGIN_DAY_MAX=30
const DAY_MS=86_400_000
const EA_LOGIN_DAY_KEEP=200
const EA_LOGIN_PAUSE_MS=Object.freeze([250,450])
const EA_LOGIN_STEPS=Object.freeze(['email','password'])
const EA_LOGIN_STOPS=Object.freeze(['refused','unconfirmed','code'])
const isLoginPage=(href)=>{try{const url=new URL(String(href))
return url.origin===EA_LOGIN_ORIGIN&&url.pathname===EA_LOGIN_PATH&&url.username===''&&url.password===''}catch{return false}}
const MARK_RE=/^eshario\.login\|([A-Za-z0-9-]{1,64})\|(go|sent|past|no|lost|back)\|(\d{1,4})\|([01])$/
function readMark(name){const said=MARK_RE.exec(String(name??''))
return said===null?null:{ticket:said[1],word:said[2],n:Number(said[3]),hand:said[4]==='1'}}
function putMark(win,mark){try{const was=String(win.name??'')
if(was!==''&&readMark(was)===null)return false
const next=mark===null?'':`eshario.login|${mark.ticket}|${mark.word}|${mark.n}|${mark.hand?1:0}`
win.name=next
return win.name===next}catch{return false}}
const met=new WeakSet()
function arriveEaLogin(win){try{if(met.has(win.document))return
const mark=readMark(win.name)
const from=new URL(win.document.referrer||'about:blank')
const direct=win.performance.getEntriesByType('navigation')[0]?.type==='navigate'
const login=direct&&from.origin===EA_LOGIN_ORIGIN
const auth=direct&&from.origin===win.location.origin&&from.pathname.endsWith('/web-app/auth.html')
if(mark!==null&&/^(sent|past|back)$/.test(mark.word))putMark(win,{...mark,word:mark.word!=='back'&&(login||auth)?'back':'lost'})
met.add(win.document)}catch{/* имя вкладки или источник закрыты: подтверждать нечем */}}
const b64=(bytes)=>{let out=''
for(const one of new Uint8Array(bytes))out+=String.fromCharCode(one)
return btoa(out)}
const raw64=(text)=>Uint8Array.from(atob(text),(one)=>one.charCodeAt(0))
const newHalf=()=>b64(globalThis.crypto.getRandomValues(new Uint8Array(32)))
const halfKey=(half)=>globalThis.crypto.subtle.importKey('raw',raw64(half),'AES-GCM',false,['encrypt','decrypt'])
async function halfSeal(value,half){const iv=globalThis.crypto.getRandomValues(new Uint8Array(12))
return{iv:b64(iv),data:b64(await globalThis.crypto.subtle.encrypt({name:'AES-GCM',iv},await halfKey(half),new TextEncoder().encode(JSON.stringify(value))))}}
async function halfOpen(box,half){try{return JSON.parse(new TextDecoder().decode(await globalThis.crypto.subtle.decrypt({name:'AES-GCM',iv:raw64(box.iv)},await halfKey(half),raw64(box.data))))}catch{return null}}
const plain=(value)=>value!==null&&typeof value==='object'&&!Array.isArray(value)
const time=(value)=>Number.isFinite(value)&&value>0?value:null
const count=(value)=>Number.isSafeInteger(value)&&value>=0?value:null
const boxOf=(raw)=>plain(raw)&&typeof raw.iv==='string'&&typeof raw.data==='string'&&raw.iv!==''&&raw.data!==''&&raw.data.length<4000?{iv:raw.iv,data:raw.data}:null
const textOf=(value,max)=>typeof value==='string'&&value!==''&&value.length<=max?value:null
const sameBox=(a,b)=>a!==null&&b!==null&&a.iv===b.iv&&a.data===b.data
const outOf=(raw)=>raw===null||raw===undefined?null:textOf(raw?.id,64)??'?'
const passOf=(raw)=>plain(raw)&&textOf(raw.id,64)!==null&&count(raw.seq)!==null&&time(raw.at)!==null?{id:raw.id,seq:raw.seq,at:raw.at,born:textOf(raw.born,64),auto:raw.auto===true,why:textOf(raw.why,20)??''}:null
function readEaLogin({main,box=null,fresh=null,run=null,out=null}={}){if(!plain(main)||main.v!==2||main.on!==true)return null
const id=textOf(main.id,64)
const half=textOf(main.half,64)
const slot=count(main.slot)
if(id===null||half===null||slot===null||slot>=EA_LOGIN_SLOTS)return null
const seq=count(main.seq)??0
const done=count(main.done)??0
const renewed=count(main.renewed)??0
const pass=passOf(main.pass)
const last=outOf(out)
const born=textOf(main.born,64)
const typed=plain(fresh)&&fresh.id===id&&textOf(fresh.ticket,64)!==null&&count(fresh.n)!==null&&boxOf(fresh.box)!==null&&textOf(fresh.born,64)===last?{ticket:fresh.ticket,n:fresh.n,box:boxOf(fresh.box),hint:boxOf(fresh.hint)}:null
let went=null
let stop=null
if(run!==null&&run!==undefined&&(!plain(run)||run.id===id)){const whole=textOf(run?.ticket,64)!==null&&count(run?.seq)!==null&&Array.isArray(run?.steps)&&run.steps.length>0&&run.steps.every((one)=>EA_LOGIN_STEPS.includes(one))
went=whole?{ticket:run.ticket,seq:run.seq,try:textOf(run.try,64)??'',n:count(run.n),steps:[...run.steps]}:{ticket:'',seq,try:'',n:null,steps:[...EA_LOGIN_STEPS]}
if(run?.stop!==undefined&&run.stop!==null)stop=EA_LOGIN_STOPS.includes(run.stop)?run.stop:'refused'
if(went.seq<=(stop==='refused'?renewed:done)){went=null
stop=null}
else if(stop===null&&went.ticket!==pass?.id)stop='unconfirmed'}
return{id,half,slot,hint:textOf(main.hint,120)??'',acct:textOf(main.acct,64),seq,pass,done,renewed,out:last,born,has:main.has===true&&born===last,box:plain(box)&&box.id===id&&box.seq===renewed?boxOf(box.box):null,fresh:typed,run:went,stop}}
const turnOnEaLogin=(gen=0,id=globalThis.crypto.randomUUID(),half=newHalf())=>({id,half,slot:gen%EA_LOGIN_SLOTS,hint:'',acct:null,seq:0,pass:null,done:0,renewed:0,out:null,born:null,has:false,box:null,fresh:null,run:null,stop:null})
const eaLoginMain=(state)=>({v:2,on:true,id:state.id,half:state.half,slot:state.slot,hint:state.hint,acct:state.acct,seq:state.seq,pass:state.pass,done:state.done,renewed:state.renewed,born:state.born,has:state.has})
function readEaDay(raw,now=0){if(raw===null||raw===undefined)return{gen:0,last:0,at:[]}
if(!plain(raw)||count(raw.gen)===null||count(raw.last)===null||!Array.isArray(raw.at)||raw.at.some((one)=>time(one?.at)===null))return{gen:count(raw?.gen)??0,last:0,at:Array.from({length:EA_LOGIN_DAY_MAX},()=>({at:now,acct:null}))}
return{gen:raw.gen,last:raw.last,at:raw.at.map((one)=>({at:one.at,acct:textOf(one.acct,64)}))}}
const eaLoginToday=(day,acct,lo)=>day.at.filter((one)=>(one.acct===null||acct===null||one.acct===acct)&&lo-one.at<DAY_MS).length
const eaDayAdd=(day,acct,{lo,hi})=>({...day,last:Math.max(day.last,lo),at:[...day.at.filter((one)=>lo-one.at<DAY_MS),{at:hi,acct}]})
function eaLoginAllowed(state,day,at){if(!state.has)return 'empty'
if(state.stop!==null||state.run!==null)return state.stop??'unconfirmed'
if(at===null||!(at.lo>0)||at.lo<day.last)return 'clock'
return eaLoginToday(day,state.acct,at.lo)>=EA_LOGIN_DAY_MAX||eaLoginToday(day,null,at.lo)>=EA_LOGIN_DAY_KEEP?'limit':''}
const passAlive=(state,now)=>state.pass!==null&&state.pass.seq>state.done&&Math.abs(now-state.pass.at)<EA_LOGIN_PASS_MS
const eaLoginIssued=(state,why,now,id=globalThis.crypto.randomUUID())=>({...state,seq:state.seq+1,pass:{id,seq:state.seq+1,at:now,born:state.out,auto:why==='',why}})
const isStranger=(state,acct)=>state.acct!==null&&acct!==state.acct
function maskLogin(login){const text=String(login??'').trim()
const at=text.lastIndexOf('@')
const name=at>0?text.slice(0,at):text
return `${name.slice(0,name.length>3?2:name.length>1?1:0)}•••${at>0?text.slice(at):''}`}
const shownMails=(look)=>[...new Set(String(look.text??'').split(/\s+/).map((one)=>one.replace(/^[("'«]+|[)"'».,:;!?]+$/g,'')).filter((one)=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(one)))]
function shownMail(look){const mails=shownMails(look)
return mails.length===1&&!mails[0].includes('*')?mails[0]:null}
function eaLoginStep(look){if(look?.captcha===true)return 'captcha'
if(look?.code===true)return 'code'
if(look?.passkey===true)return 'passkey'
if(look?.phone===true)return 'unknown'
if(look?.error===true)return 'error'
if(look?.button!==true)return 'unknown'
if(look.password===true)return 'password'
return look.email===true?'email':'unknown'}
function fullMail(look){const field=String(look.emailValue??'').trim()
if(field==='')return shownMail(look)
return field.includes('*')||shownMails(look).some((one)=>one.toLowerCase()!==field.toLowerCase())?null:field}
function maskFits(shown,login){const mask=String(shown??'').toLowerCase()
const mail=String(login??'').trim().toLowerCase()
if(!mask.includes('*'))return false
const parts=mask.split(/\*+/)
let at=parts[0].length
if(!mail.startsWith(parts[0]))return false
for(const part of parts.slice(1,-1)){const found=mail.indexOf(part,at)
if(found<0)return false
at=found+part.length}
return mail.length-parts.at(-1).length>=at&&mail.endsWith(parts.at(-1))}
function mailHere(look,typed=null){const whole=fullMail(look)
if(whole!==null||typed===null||String(look.emailValue??'').trim()!=='')return whole
const mails=shownMails(look)
return mails.length===1&&maskFits(mails[0],typed)?typed:null}
const namesUs=(look,login,typed=null)=>mailHere(look,typed)?.toLowerCase()===String(login??'').trim().toLowerCase()
function eaLoginVerdict({state,step,now,mark,named='none'}){if(state===null)return{act:'quiet',why:'off'}
const pass=state.pass
if(mark===null||pass===null||pass.id!==mark.ticket||pass.seq<=state.done)return{act:'quiet',why:'no-mark'}
const age=now-pass.at
if(age<0||age>=EA_LOGIN_FRESH_MS)return{act:'quiet',why:'old'}
const ours=state.run!==null&&state.run.ticket===pass.id&&state.stop===null
if(step==='captcha'||step==='code'||step==='passkey')return ours?{act:'stop',why:'code'}:{act:'quiet',why:step}
if(step==='error'||(mark.word==='no'&&EA_LOGIN_STEPS.includes(step)))return ours?{act:'stop',why:'refused'}:{act:'learn',why:'error'}
if(!EA_LOGIN_STEPS.includes(step))return{act:'quiet',why:'unknown'}
if(mark.hand)return{act:'learn',why:'hand'}
if(state.stop!==null)return{act:'learn',why:state.stop}
if(!state.has)return{act:'learn',why:'empty'}
if(!pass.auto)return{act:'learn',why:pass.why===''?'empty':pass.why}
if(state.run===null){if(age>EA_LOGIN_PASS_MS-EA_LOGIN_SPARE_MS)return{act:'learn',why:'late'}}
else if(mark.word!=='go'||state.run.steps.includes(step)||step==='email')return{act:'stop',why:'unconfirmed'}
else if(age>=EA_LOGIN_PASS_MS)return{act:'learn',why:'late'}
if(step==='password'&&named!=='exact')return{act:'learn',why:'other-account'}
return{act:'fill',why:step}}
function eaLoginConfirmed(state,{mark,now,acct}){const pass=state?.pass??null
if(pass===null||mark===null||mark.word!=='back'||mark.ticket!==pass.id||pass.seq<=state.done)return null
const age=now-pass.at
if(age<0||age>=EA_LOGIN_FRESH_MS||acct===null)return null
if(state.fresh!==null&&state.fresh.ticket===pass.id&&state.fresh.n===mark.n)return{take:state.fresh,drop:false,wait:false,next:{...state,has:true,born:state.out,acct,done:pass.seq,renewed:pass.seq}}
const ours=state.run!==null&&state.run.ticket===pass.id&&state.run.n===mark.n
if(ours&&acct!==state.acct)return null
const drop=!ours&&(isStranger(state,acct)||(state.run!==null&&state.run.steps.includes('password')))
return{take:null,drop,wait:!ours,next:{...state,done:pass.seq,...(drop?{has:false,hint:''}:{})}}}
function eaLoginMood(state,day=null,at=null){if(state===null)return 'off'
if(state.stop!==null||state.run!==null)return state.stop==='code'?'code':state.stop==='refused'?'stopped':'unconfirmed'
if(!state.has)return 'waiting'
return day!==null&&at!==null&&eaLoginToday(day,state.acct,at.lo)>=EA_LOGIN_DAY_MAX?'limit':'ready'}

};
// src/page/ea-login-page.js
__ESB_g[6]=function*(){yield;const{createBridgeClient}=__ESB_x[2];const{canSign}=__ESB_x[1];const{chooseLocale,currentTimeZone}=__ESB_x[3];const{eaLoginEn,eaLoginRu}=__ESB_x[4];const{EA_LOGIN_FRESH_MS,EA_LOGIN_KEY,EA_LOGIN_BOX_KEY,EA_LOGIN_OUT_KEY,EA_LOGIN_SLOTS,EA_LOGIN_PAUSE_MS,eaLoginFreshKey,eaLoginRunKey,isLoginPage,readMark,putMark,halfSeal,halfOpen,sameBox,readEaLogin,eaLoginStep,eaLoginVerdict,mailHere,namesUs,maskLogin,EA_LOGIN_ORIGIN}=__ESB_x[5];
;
;
;
;
;
const LOGIN_BUTTON='#logInBtn'
const LOGIN_LOCK='eshario.ea-login'
const LOGIN_DB='eshario-login'
const LIMIT_PLATE_MS=20_000
const FRESH_READ_MS=300
const LOGIN_TYPED='eshario.login.typed'
const HELD_WAIT_MS=40
const REFUSED_AFTER_MS=10_000
const ERRORS='.otkform-group-haserror'
const EA_ROAD=Object.freeze([EA_LOGIN_ORIGIN,'https://accounts.ea.com','https://www.ea.com'])
function readLoginPage(win){const doc=win.document
const seen=(node)=>{if(!node)return false
const box=node.getBoundingClientRect()
if(box.width<=0||box.height<=0||box.right<=0||box.bottom<=0||box.left>=win.innerWidth)return false
const style=win.getComputedStyle(node)
return style.visibility!=='hidden'&&style.display!=='none'&&Number(style.opacity)>0}
const any=(css)=>[...doc.querySelectorAll(css)].some(seen)
const button=doc.querySelector(LOGIN_BUTTON)
const heads=[...doc.querySelectorAll('h1,h2,h3,[role=heading]')].filter(seen).map((one)=>one.textContent).join(' ')
const text=String(doc.body?.innerText??'').slice(0,20_000)
const mail=doc.querySelector('#email')
const code=[...doc.querySelectorAll('input')].some((one)=>one.type!=='hidden'&&one.type!=='checkbox'&&seen(one)&&/code|otc|otp|one-time|twofactor|pin/i.test([one.name,one.id,one.getAttribute('autocomplete')].join(' ')))
const captcha=[...doc.querySelectorAll('iframe')].some((one)=>seen(one)&&/arkose|captcha/i.test(String(one.src)))||any('[id*=captcha i],[class*=captcha i]')||/verify you are (a )?human|complete the security check|подтвердите, что вы человек/i.test(text)
return{captcha,code,passkey:/passkey/i.test(heads),phone:seen(doc.querySelector('#phoneNumber')),error:any(ERRORS),
email:seen(mail),password:seen(doc.querySelector('#password')),
button:seen(button)&&button.disabled!==true&&!button.classList.contains('disabled'),
emailValue:seen(mail)?String(mail.value??''):'',text}}
const b64=(bytes)=>{let out=''
for(const one of new Uint8Array(bytes))out+=String.fromCharCode(one)
return btoa(out)}
const raw=(text)=>Uint8Array.from(atob(text),(one)=>one.charCodeAt(0))
function createLoginVault(win){const subtle=win.crypto.subtle
const ask=(request)=>new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result)
request.onerror=()=>reject(request.error)})
const base=()=>{const request=win.indexedDB.open(LOGIN_DB,1)
request.onupgradeneeded=()=>request.result.createObjectStore('keys')
return ask(request)}
let warm=null
let making=null
const key=async(make)=>{if(warm===null)warm=await(make===true?making??=find(true).finally(()=>{making=null}):making??find(false))
return warm}
const find=async(make)=>{const db=await base()
try{const had=await ask(db.transaction('keys').objectStore('keys').get('main'))
if(had||make!==true)return had??null
const next=await subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
return await new Promise((resolve,reject)=>{const deal=db.transaction('keys','readwrite')
const keys=deal.objectStore('keys')
let out=next
const seen=keys.get('main')
seen.onsuccess=()=>{if(seen.result)out=seen.result
else keys.put(next,'main')}
deal.oncomplete=()=>resolve(out)
deal.onerror=deal.onabort=()=>reject(deal.error)})}finally{db.close()}}
return{
ready:()=>key(true).then(()=>true),
async seal(value,half){const inner=await halfSeal(value,half)
const iv=win.crypto.getRandomValues(new Uint8Array(12))
const data=await subtle.encrypt({name:'AES-GCM',iv},await key(true),new TextEncoder().encode(JSON.stringify(inner)))
return{iv:b64(iv),data:b64(data)}},
async open(box,half){try{const own=await key(false)
if(own===null)return null
const value=await halfOpen(JSON.parse(new TextDecoder().decode(await subtle.decrypt({name:'AES-GCM',iv:raw(box.iv)},own,raw(box.data)))),half)
return value&&typeof value.login==='string'?value:null}catch{return null}}}}
const PLATE_LINE='#333743' // --fx-line-strong
const PLATE_SURFACE='#131417' // --fx-surface
const PLATE_INK='#EEF1F7' // --fx-ink
const PLATE_ACCENT='#3DD8FF' // --fx-accent
function createPlate(win,say){const doc=win.document
let node=null
const drop=()=>{node?.remove()
node=null}
return{drop,
show(words,onOther){drop()
node=doc.createElement('div')
node.setAttribute('data-eshario-login','1')
node.style.cssText=`position:fixed;top:16px;right:16px;z-index:2147483647;display:flex;align-items:center;gap:12px;max-width:420px;padding:12px 14px;border:1px solid ${PLATE_LINE};border-radius:8px;background:${PLATE_SURFACE};color:${PLATE_INK};font:15px/1.4 system-ui,sans-serif`
const text=doc.createElement('span')
text.textContent=words
node.append(text)
if(onOther!==null){const other=doc.createElement('button')
other.type='button'
other.textContent=say('eaLogin.plate.other')
other.style.cssText=`flex:none;padding:6px 10px;border:1px solid ${PLATE_ACCENT};border-radius:4px;background:none;color:${PLATE_ACCENT};font:inherit;cursor:pointer`
other.addEventListener('click',onOther)
node.append(other)}
doc.documentElement.appendChild(node)}}}
function putValue(win,node,value){const own=Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype,'value')
own.set.call(node,value)
node.dispatchEvent(new win.Event('input',{bubbles:true}))
node.dispatchEvent(new win.Event('change',{bubbles:true}))}
function createEaLoginPage(deps){const{win,store,vault,say}=deps
const doc=win.document
const now=deps.now??(()=>Date.now())
const mono=deps.mono??(()=>win.performance.now())
const random=deps.random??Math.random
const sleep=deps.sleep??((ms)=>new Promise((resolve)=>win.setTimeout(resolve,ms)))
const later=deps.later??((ms)=>new Promise((resolve)=>win.setTimeout(resolve,ms)))
const look=deps.look??(()=>readLoginPage(win))
const plate=createPlate(win,say)
const locked=(work)=>win.navigator.locks?win.navigator.locks.request(LOGIN_LOCK,work):Promise.resolve(null)
const field=(step)=>doc.querySelector(step==='email'?'#email':'#password')
let mark=null
const setMark=(extra)=>{const next={...mark,...extra}
if(putMark(win,next)!==true)return false
mark=next
return true}
let cancelled=false
let auto=null
let line=Promise.resolve()
let held=Promise.resolve(null)
let known
const refresh=()=>{const said=store.read().then((state)=>{// Выключили или взяли другой билет, а этот экран открыт: почту забываем (D1726-3).
if(state===null||state.pass?.id!==mark?.ticket)typedDrop()
return known=state})
held=said.catch(()=>null)
return said}
const mineTicket=(state)=>state!==null&&state.pass!==null&&state.pass.id===mark?.ticket&&state.pass.seq>state.done&&now()-state.pass.at>=0&&now()-state.pass.at<EA_LOGIN_FRESH_MS
const visible=()=>doc.visibilityState==='visible'?Promise.resolve():new Promise((resolve)=>{const wake=()=>{if(doc.visibilityState!=='visible')return
doc.removeEventListener('visibilitychange',wake)
resolve()}
doc.addEventListener('visibilitychange',wake)})
const judge=(state,named)=>{if(!isLoginPage(win.location.href))return{step:'unknown',act:'quiet',why:'address'}
const at=look()
const step=eaLoginStep(at)
return{step,...eaLoginVerdict({state,step,now:now(),mark:cancelled?{...mark,hand:true}:mark,named:named(at)})}}
const byHint=(state)=>(at)=>{const mail=mailHere(at,typed)
return mail!==null&&maskLogin(mail)===state?.hint?'exact':'other'}
const bySecret=(secret)=>(at)=>namesUs(at,secret.login,typed)?'exact':'other'
let kept=null
let typed=null
let recall=null
const typedAt=()=>{try{return JSON.parse(win.sessionStorage.getItem(LOGIN_TYPED)??'null')}catch{return null/* порченая запись ничего не называет */}}
const typedKeep=(value)=>{try{if(value===null)win.sessionStorage.removeItem(LOGIN_TYPED)
else win.sessionStorage.setItem(LOGIN_TYPED,JSON.stringify(value))}catch{/* память вкладки закрыта: почту не узнаем, вход за человеком */}}
const typedOff=()=>{kept=null
typed=null
recall=null}
const typedDrop=()=>{typedOff()
typedKeep(null)}
const typedTake=(direct)=>{const one=typedAt()
typedKeep(null)
if(direct&&isLoginPage(doc.referrer)&&one!==null&&one.ticket===mark.ticket&&(one.box??null)!==null)kept=one}
const typedRead=(state)=>{const from=kept
if(from===null)return Promise.resolve(null)
return recall??=vault.open(from.box,state.half).then((value)=>kept===from?typed=value?.login??null:null,()=>null)}
const sentMail=(event)=>{const at=look()
typedDrop()
if(at.email!==true||at.password===true)return
const login=String(event.formData?.get?.(field('email')?.name)??'').trim()
if(!/^[^@\s*]+@[^@\s*]+\.[^@\s*]+$/.test(login)||login!==String(at.emailValue??'').trim())return
const ticket=mark.ticket
const send=win.crypto.randomUUID()
typedKeep({ticket,send})
void base().then(async(state)=>{if(state===null||!mineTicket(state))return
const box=await vault.seal({login},state.half)
if(typedAt()?.send===send)typedKeep({ticket,send,box})}).catch(()=>{})}
const base=()=>Promise.race([held,later(HELD_WAIT_MS).then(()=>known===undefined?held:known)])
const forget=(n)=>{line=line.then(async()=>{const state=await store.read()
if(state!==null&&await store.freshOf(state,mark.ticket,n))await store.fresh(state,null)}).catch(()=>{})}
let here=false
let leaving=false
const elsewhere=(event)=>event.hashChange===true||event.destination?.sameDocument===true||(event.downloadRequest??null)!==null
const sentPassword=(event)=>{const node=field('password')
const value=String(node?.value??'')
return look().password===true&&value!==''&&event.formData?.get?.(node?.name)===value?value:null}
const onward=(event)=>{let origin=''
try{origin=new URL(event.destination.url).origin}catch{/* адреса нет */}
if((event.formData??null)!==null)return origin===EA_LOGIN_ORIGIN
return event.userInitiated===false&&/^(push|replace)$/.test(event.navigationType??'')&&EA_ROAD.includes(origin)}
const answer=(whole,overdue=false)=>{if(mark===null||(here&&!overdue)||(mark.word!=='sent'&&mark.word!=='past'))return
const at=look()
if(at.password===true||at.email===true||(at.error===true&&at.code!==true)){const n=mark.n
const refused=mark.word==='sent'
setMark({word:refused?'no':'lost'})
if(refused)forget(n)}else if(whole&&mark.word==='sent')setMark({word:'past'})}
const takeover=()=>{cancelled=true
setMark({hand:true})
plate.drop()}
const take=(password)=>{const seen=look()
const n=mark.n+1
if(!setMark({n,word:'sent'}))return
const ticket=mark.ticket
const before=known
const said=base()
line=line.then(async()=>{const state=await said
if(state===null)return
if(!mineTicket(state))return
const login=mailHere(seen,await typedRead(state))
if(login===null)return
const box=await vault.seal({login,password},state.half)
await store.fresh(state,{ticket,n,born:before?before.out:state.pass.born,box,hint:await halfSeal(maskLogin(login),state.half)})}).catch(()=>{})}
const ears=new AbortController()
const listen=()=>{const how={capture:true,signal:ears.signal}
const hand=(event)=>{if(event.isTrusted===true&&!mark.hand)takeover()}
doc.addEventListener('click',(event)=>{if(event.target?.closest?.(LOGIN_BUTTON))hand(event)},how)
doc.addEventListener('keydown',(event)=>{if(event.key==='Enter'&&/^(email|password)$/.test(event.target?.id??''))hand(event)},how)
doc.addEventListener('input',(event)=>{// Chrome сам подставил сохранённое, человек страницы ещё не касался: это не рука.
if(!event.inputType&&win.navigator.userActivation?.isActive===false)return
if(/^(email|password)$/.test(event.target?.id??''))hand(event)},how)
win.addEventListener('focus',refresh,how)
doc.addEventListener('visibilitychange',refresh,how)
win.addEventListener('pageshow',(event)=>{if(event.persisted!==true)return
typedDrop()
mark=readMark(win.name)
if(mark===null){ears.abort()
return}
if(mark.word==='sent'||mark.word==='past')setMark({word:'lost'})
takeover()},how)
win.navigation?.addEventListener?.('navigate',(event)=>{if(elsewhere(event))return
leaving=true
const value=sentPassword(event)
if(value!==null){// Дальше почта едет, только если этот экран сам её назвал: целиком или под звёздочками (D1727-1).
if(typed!==null&&!namesUs(look(),typed,typed))typedDrop()
typedKeep(typed===null?null:kept)
if(auto!==null&&!cancelled&&auto.password===value&&auto.n===mark.n)setMark({word:'sent'})
else take(value)
const n=mark.n
here=true
void later(REFUSED_AFTER_MS).then(()=>{if(mark?.word!=='sent'||mark.n!==n||look().password!==true)return
answer(false,true)
return settle()}).catch(()=>{})}else{sentMail(event)
if(mark.word==='sent'&&!here&&(event.formData??null)===null&&onward(event))answer(true)
if(mark.word==='sent'||(mark.word==='past'&&!onward(event)))setMark({word:'lost'})}},how)
win.navigation?.addEventListener?.('navigateerror',()=>{leaving=false
typedKeep(null)
if(mark.word==='sent'||mark.word==='past')setMark({word:'lost'})},how)}
const recordOf=(state,extra)=>({ticket:state.pass.id,seq:state.pass.seq,try:state.run?.try??'',n:state.run?.n??null,steps:state.run?.steps??[],stop:null,...extra})
const settle=()=>locked(async()=>{const state=await store.read()
if(state===null)return 'off'
const again=judge(state,byHint(state))
if(again.act==='stop')await store.run(state,recordOf(state,{stop:again.why}))
return again.why})
const fill=async(first,step)=>{const node=field(step)
const button=doc.querySelector(LOGIN_BUTTON)
plate.show(say('eaLogin.plate.going').replace('{who}',first.hint),()=>{takeover()})
await sleep(Math.round(EA_LOGIN_PAUSE_MS[0]+random()*(EA_LOGIN_PAUSE_MS[1]-EA_LOGIN_PAUSE_MS[0])))
await visible()
const leave=(why)=>{plate.drop()
return cancelled?'other':why}
if(cancelled)return 'other'
const turn=win.crypto?.randomUUID?.()??String(random())
let undo=null
return locked(async()=>{// Судим заново под замком: согласие, билет, рабочий вход, экран и руку человека.
const same=(state)=>state!==null&&state.id===first.id&&state.pass?.id===first.pass.id&&state.has&&state.pass.seq>state.done
const state=await store.read()
if(!same(state))return leave(state===null?'off':'changed')
const box=await store.box(state)
const secret=box===null?null:await vault.open(box,state.half)
if(secret===null||typeof secret.password!=='string'||secret.password==='')return leave('empty')
const named=bySecret(secret)
const seen=judge(state,named)
if(seen.act==='stop')await store.run(state,recordOf(state,{stop:seen.why}))
if(seen.act!=='fill'||seen.step!==step)return leave(seen.why)
const n=mark.n+(step==='password'?1:0)
const still=()=>{if(cancelled||leaving||doc.visibilityState!=='visible'||node===null||field(step)!==node||doc.querySelector(LOGIN_BUTTON)!==button)return false
const kept=readMark(win.name)
if(kept===null||kept.ticket!==first.pass.id||kept.n!==mark.n||kept.hand)return false
const one=judge(state,named)
return one.act==='fill'&&one.step===step}
const value=step==='email'?secret.login:secret.password
if(doc.activeElement===node&&node.value!==''&&node.value!==value){takeover()
return 'typing'}
undo=state
await store.run(state,recordOf(state,{try:turn,n:step==='password'?n:null,steps:[...(state.run?.steps??[]),step]}))
let stands=false
for(let i=0;i<3&&!stands;i+=1){const from=mono()
const after=await store.read()
if(!same(after)||after.run?.try!==turn||after.stop!==null)break
const lastBox=await store.box(after)
if(!sameBox(lastBox,box))break
stands=mono()-from<=FRESH_READ_MS}
let done=false
if(stands&&still()&&(step!=='password'||setMark({n}))){if(step==='password')auto={n,password:value}
putValue(win,node,value)
if(still()){done=true
undo=null
button.click()
void later(REFUSED_AFTER_MS).then(plate.drop)}}
if(leaving)done=true
if(!done){auto=null
if(step==='password'&&mark.n===n&&mark.word==='go')setMark({n:n-1})
if(node.value===value)putValue(win,node,'')}
if(done)return 'pressed'
await giveBack(undo,turn)
undo=null
return leave('moved')}).catch(async()=>{// Мост замолчал: жеста не было, плашка не висит, вход за человеком.
if(undo!==null)await locked(()=>giveBack(undo,turn)).catch(()=>{})
return leave('failed')})}
const giveBack=async(was,turn)=>{const state=await store.read()
if(state!==null&&state.id===was.id&&state.run?.try===turn)await store.run(state,was.run===null?null:recordOf(was,{}))}
return{async start(){const came=readMark(win.name)
if(came===null||came.word==='back')return 'no-mark'
mark=came
const direct=(win.performance?.getEntriesByType?.('navigation')?.[0]?.type??'navigate')==='navigate'
if((came.word==='sent'||came.word==='past')&&!direct)setMark({word:'lost'})
typedTake(direct)
listen()
answer(false)
const state=await refresh()
if(state===null){ears.abort()
putMark(win,null)
return 'off'}
if(!mineTicket(state)){ears.abort()
return 'no-mark'}
void vault.ready?.().catch(()=>{})
await typedRead(state)
await deps.loaded?.()
answer(true)
if(look().email===true)typedOff()
if(cancelled)return 'other'
const seen=judge(state,byHint(state))
if(seen.act==='stop')return settle()
if(seen.act==='learn'){if(seen.why==='limit'){plate.show(say('eaLogin.plate.limit'),null)
win.setTimeout?.(plate.drop,LIMIT_PLATE_MS)}
return seen.why}
if(seen.why==='unknown'&&state.run?.ticket===mark.ticket)setMark({hand:true})
return seen.act==='fill'?fill(state,seen.step):seen.why}}}
async function startEaLogin(win){if(!isLoginPage(win.location.href)||win.top!==win||!canSign())return 'elsewhere'
if(readMark(win.name)===null)return 'no-mark'
const bridge=createBridgeClient(win,{prefix:'login'})
const door=async(name,args)=>{const said=await bridge.request('door',{name,args})
if(said?.ok!==true)throw new Error(String(said?.reason??'door'))
return said.value}
const locale=chooseLocale(null,win.navigator?.languages,currentTimeZone())
const words=locale==='ru'?eaLoginRu:eaLoginEn
try{return await createEaLoginPage({win,vault:createLoginVault(win),say:(key)=>words[key]??key,
loaded:()=>win.document.readyState==='complete'?Promise.resolve():new Promise((resolve)=>win.addEventListener('load',resolve,{once:true})),
store:createLoginStore(door)}).start()}catch{/* мост молчит или память закрыта: вход остаётся человеку, слов в консоль на чужой странице нет */return 'failed'}}
const SLOTS=Array.from({length:EA_LOGIN_SLOTS},(_,slot)=>slot)
function createLoginStore(door){const put=(key,value)=>value===null?door('store.remove',{key}):door('store.set',{key,value})
return{
async read(){const raw=await door('store.get',{keys:[EA_LOGIN_KEY,EA_LOGIN_OUT_KEY,...SLOTS.map(eaLoginRunKey)]})
const main=raw?.[EA_LOGIN_KEY]??null
return readEaLogin({main,run:raw?.[eaLoginRunKey(main?.slot)]??null,out:raw?.[EA_LOGIN_OUT_KEY]??null})},
async freshOf(state,ticket,n){const key=eaLoginFreshKey(state.slot)
const had=(await door('store.get',{keys:[key]}))?.[key]??null
return had?.id===state.id&&had.ticket===ticket&&had.n===n},
async box(state){const raw=await door('store.get',{keys:[EA_LOGIN_BOX_KEY]})
return readEaLogin({main:{v:2,on:true,id:state.id,half:state.half,slot:state.slot,renewed:state.renewed},box:raw?.[EA_LOGIN_BOX_KEY]??null})?.box??null},
fresh:(state,record)=>put(eaLoginFreshKey(state.slot),record===null?null:{id:state.id,...record}),
run:(state,record)=>put(eaLoginRunKey(state.slot),record===null||(record.steps.length===0&&record.stop===null)?null:{id:state.id,...record})}}
if(typeof window==='object'&&window!==null&&isLoginPage(window.location?.href))void startEaLogin(window)

};
// src/licensing/features.js
__ESB_g[7]=function*(){__ESB_d(__ESB_x[7],{FEATURES:()=>FEATURES,FREE:()=>FREE,HELD_BACK:()=>HELD_BACK,PREMIUM:()=>PREMIUM});yield;
const FREE='free'
const PREMIUM='premium'
const FEATURES=Object.freeze({
autologin:{tier:PREMIUM,phase:2},
hotkeyNav:{tier:PREMIUM,phase:23},
headBar:{tier:PREMIUM,phase:21},
navCenter:{tier:PREMIUM,phase:21},
dropdownSearch:{tier:PREMIUM,phase:24},
priceBadges:{tier:PREMIUM,phase:14},
minBinSearch:{tier:PREMIUM,phase:2},
eaTax:{tier:PREMIUM,phase:2},
hotkeys:{tier:PREMIUM,phase:2},
advancedFilters:{tier:PREMIUM,phase:3},autoBuyer:{tier:PREMIUM,phase:4},autoSeller:{tier:PREMIUM,phase:5},sbcSolver:{tier:PREMIUM,phase:6},clubAnalysis:{tier:PREMIUM,phase:7},priceSources:{tier:PREMIUM,phase:7},
notifications:{tier:PREMIUM,phase:11},enhancedTransferList:{tier:PREMIUM,phase:13},enhancedUnassignedList:{tier:PREMIUM,phase:13},
packGrid:{tier:PREMIUM,phase:15},
sbcAutoBuy:{tier:PREMIUM,phase:16},
pickByPrice:{tier:PREMIUM,phase:17},
cardGrid:{tier:PREMIUM,phase:18},
clubBar:{tier:PREMIUM,phase:19},
hubRewards:{tier:PREMIUM,phase:20},
autoSnipe:{tier:PREMIUM,phase:22},
homeLayout:{tier:PREMIUM,phase:23},
unassignedTools:{tier:PREMIUM,phase:23},
squadScreen:{tier:PREMIUM,phase:24},
packPeek:{tier:PREMIUM,phase:25},
dimOwned:{tier:PREMIUM,phase:26},
packShow:{tier:PREMIUM,phase:27},
gallery:{tier:PREMIUM,phase:28},
hubUnlock:{tier:PREMIUM,phase:29},
holoGlow:{tier:PREMIUM,phase:30},
coinsRefresh:{tier:PREMIUM,phase:31},
itemPrices:{tier:PREMIUM,phase:32},
oneClickBuy:{tier:PREMIUM,phase:33},
latinNames:{tier:PREMIUM,phase:34},
previewShade:{tier:PREMIUM,phase:35},
nightRelist:{tier:PREMIUM,phase:36},
pickLast:{tier:PREMIUM,phase:37},
unassignedOverflow:{tier:PREMIUM,phase:38},
signals:{tier:PREMIUM,phase:39},
activity:{tier:PREMIUM,phase:40},
sbcSeries:{tier:PREMIUM,phase:41},
autobid:{tier:PREMIUM,phase:42},
tradeTotals:{tier:PREMIUM,phase:43},
snipeCapHint:{tier:PREMIUM,phase:44},
unassignedNoCap:{tier:PREMIUM,phase:45},
promoClose:{tier:PREMIUM,phase:23}})
const EXPECTED_FREE=Object.freeze([])
const HELD_BACK=Object.freeze([])
function featuresByTier(tier){return Object.entries(FEATURES)
.filter(([,meta])=>meta.tier===tier)
.map(([id])=>id)
.sort()}

};
// src/licensing/public-key.js
__ESB_g[8]=function*(){__ESB_d(__ESB_x[8],{ACCOUNT_KEYS:()=>ACCOUNT_KEYS});yield;
const ACCOUNT_PUBLIC_KEY='BOJm0Fcao9nrtLL6IcfITJScrX2s5d3RqEjMb6witprQbtG_qVFZjZKpcB8ctArV8cy4VoBL_I0oWQV7rF6epJU'
const ACCOUNT_KEYS=Object.freeze({p256:Object.freeze([ACCOUNT_PUBLIC_KEY]),ed25519:Object.freeze([])})

};
// src/licensing/key.js
__ESB_g[9]=function*(){__ESB_d(__ESB_x[9],{parseLicenseKey:()=>parseLicenseKey,verifyLicenseKey:()=>verifyLicenseKey});yield;const{FREE,PREMIUM}=__ESB_x[7];const{ACCOUNT_KEYS}=__ESB_x[8];
;
;
const LICENSE_PREFIX='futc1'
const ALG=Object.freeze({P256:'p256',ED25519:'ed25519'})
const REJECT=Object.freeze({EMPTY:'empty',SHAPE:'bad-shape',ALGORITHM:'unknown-algorithm',PAYLOAD:'bad-payload',SIGNATURE:'bad-signature',EXPIRED:'expired',PLAN:'bad-plan',CRYPTO:'no-crypto'
})
function publicKeysOf(value){const list=Array.isArray(value)?value:[value]
return list.filter((key)=>typeof key==='string'&&key!=='')}
const ALGORITHMS={[ALG.P256]:{importParams:{name:'ECDSA',namedCurve:'P-256'},verifyParams:{name:'ECDSA',hash:'SHA-256'}},[ALG.ED25519]:{importParams:{name:'Ed25519'},verifyParams:{name:'Ed25519'}}}
function parseLicenseKey(token){const fail=(reason)=>({ok:false,reason,alg:null,payload:null,signed:null,signature:null})
if(typeof token!=='string'||token.trim()==='') return fail(REJECT.EMPTY)
const parts=token.trim().split('.')
if(parts.length!==4)return fail(REJECT.SHAPE)
const[prefix,alg,payloadPart,signature]=parts
if(prefix!==LICENSE_PREFIX)return fail(REJECT.SHAPE)
if(!Object.hasOwn(ALGORITHMS,alg))return fail(REJECT.ALGORITHM)
if(payloadPart===''||signature==='') return fail(REJECT.SHAPE)
let payload
try{payload=JSON.parse(new TextDecoder().decode(fromBase64Url(payloadPart)))}catch{return fail(REJECT.PAYLOAD)}
if(!payload||typeof payload!=='object'||Array.isArray(payload)) return fail(REJECT.PAYLOAD)
if(!Number.isFinite(payload.exp))return fail(REJECT.PAYLOAD)
if(payload.plan!==PREMIUM)return fail(REJECT.PLAN)
return{ok:true,reason:null,alg,payload,signed:`${prefix}.${alg}.${payloadPart}`,signature}}
async function verifyLicenseKey(token,opts={}){const parsed=parseLicenseKey(token)
const no=(reason,exp=null)=>({ok:false,reason,plan:FREE,exp,note:null})
if(!parsed.ok)return no(parsed.reason)
const subtle=opts.subtle??globalThis.crypto?.subtle
if(!subtle||typeof subtle.importKey!=='function') return no(REJECT.CRYPTO)
const keys=opts.keys??ACCOUNT_KEYS
const candidates=publicKeysOf(keys?.[parsed.alg])
if(candidates.length===0) return no(REJECT.ALGORITHM)
const spec=ALGORITHMS[parsed.alg]
let valid=false,broke=false
for(const publicKey of candidates){try{const key=await subtle.importKey('raw',fromBase64Url(publicKey),spec.importParams,false,['verify'])
valid=await subtle.verify(spec.verifyParams,key,fromBase64Url(parsed.signature),new TextEncoder().encode(parsed.signed))}catch{
broke=true}
if(valid===true)break}
if(valid!==true)return no(broke?REJECT.CRYPTO:REJECT.SIGNATURE)
const now=Number.isFinite(opts.now)?opts.now:Number.NaN
if(!Number.isFinite(now))return no(REJECT.EXPIRED,parsed.payload.exp)
if(parsed.payload.exp<=now)return no(REJECT.EXPIRED,parsed.payload.exp)
return{ok:true,reason:null,plan:PREMIUM,exp:parsed.payload.exp,note:typeof parsed.payload.note==='string'?parsed.payload.note:null}}
function fromBase64Url(value){const normal=String(value).replace(/-/g,'+').replace(/_/g,'/')
const padded=normal+'='.repeat((4-(normal.length%4))%4)
const binary=atob(padded)
const bytes=new Uint8Array(binary.length)
for(let i=0;i<binary.length;i+=1)bytes[i]=binary.charCodeAt(i);
return bytes}
function toBase64Url(bytes){let binary=''
for(const byte of new Uint8Array(bytes))binary+=String.fromCharCode(byte);
return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}

};
// src/licensing/account.js
__ESB_g[10]=function*(){__ESB_d(__ESB_x[10],{ACCOUNT_OPEN:()=>ACCOUNT_OPEN,createAccountProvider:()=>createAccountProvider,partnerOf:()=>partnerOf});yield;const{FREE,PREMIUM}=__ESB_x[7];const{parseLicenseKey,verifyLicenseKey}=__ESB_x[9];const{ACCOUNT_KEYS}=__ESB_x[8];
;
;
;
const ACCOUNT_STATUS='account.status'
const ACCOUNT_OPEN='account.open'
const ACCOUNT_BUILD='ACC10'
const ACCOUNT_CACHE_MS=604800000
const ACCOUNT_CLOCK_SKEW_MS=300000
const ACCOUNT_REASONS=Object.freeze(['pending','not-configured','signed-out','inactive','network','unauthorized','invalid-entitlement','clock','bridge'])
const HOLD_MS=3_600_000
const WORKER_MEMORY_MS=21_600_000
const EDGE_SLACK_MS=60_000
const EDGE_STEP_MS=15*60_000
const EDGE_TRIES=24
const HOLD_CLOCK_SLACK_MS=2_000
const ACCOUNT_WORKER_WAIT_MS=5_000
const ACCOUNT_BRIDGE_EXTRA_MS=2_000
const ACCOUNT_BRIDGE_WAIT_MS=ACCOUNT_WORKER_WAIT_MS+ACCOUNT_BRIDGE_EXTRA_MS
const SILENT_RE=/^bridge timeout:|context invalidated/i
const silentError=(err)=>SILENT_RE.test(String(err?.message??err))
const silentAnswer=(raw)=>raw!==null&&typeof raw==='object'&&raw.ok===false&&!Object.hasOwn(raw,'configured')
const REASONS=new Set(ACCOUNT_REASONS)
const fail=(reason,configured=null)=>({mode:'account',configured,authenticated:false,unlocked:false,exp:null,reason:REASONS.has(reason)?reason:'network',cached:false,account:null,quota:null,friend:null,partner:null})
const FRIEND_CODE_RE=/^[0-9A-Z]{4,16}$/
const count=(value)=>Number.isSafeInteger(value)&&value>=0
const table=(value)=>{if(!value||typeof value!=='object'||Array.isArray(value))return null
const out={}
for(const[plan,one]of Object.entries(value)){if(!/^m\d{1,2}$/.test(plan)||!count(one))return null
out[plan]=one}
return Object.keys(out).length>0?out:null}
const SEAT_RE=/^[A-Za-z0-9_-]{6,128}$/
const SEAT_MODES=Object.freeze(['count','enforce'])
function seatOf(payload,token){const seat=payload?.seat
if(typeof seat!=='string'||!SEAT_RE.test(seat))return null
if(typeof token!=='string'||token===''||typeof payload?.sub!=='string'||payload.sub==='')return null
return{seat,mode:SEAT_MODES.includes(payload.seatMode)?payload.seatMode:null,sub:payload.sub,token}}
function friendOf(payload){const raw=payload?.friend
if(!raw||typeof raw!=='object'||Array.isArray(raw))return null
if(typeof raw.code!=='string'||!FRIEND_CODE_RE.test(raw.code)||!count(raw.friends)||!count(raw.days))return null
const pct=table(raw.pct),gift=table(raw.gift)
if(pct===null||gift===null)return null
return{code:raw.code,friends:raw.friends,days:raw.days,pct,gift}}
const PAID_KEY_RE=/^[A-Za-z0-9+/]{43}=$/
const PAID_VERSION_RE=/^\d+\.\d+\.\d+$/
const PAID_KEYS_MAX=3
function ckOf(payload){const raw=payload?.ck
if(!raw||typeof raw!=='object'||Array.isArray(raw))return null
const versions=Object.keys(raw)
if(versions.length===0||versions.length>PAID_KEYS_MAX)return null
for(const version of versions)if(!PAID_VERSION_RE.test(version)||typeof raw[version]!=='string'||!PAID_KEY_RE.test(raw[version]))return null
return raw}
const PARTNER_CODE_RE=/^[a-z0-9_-]{2,32}$/i
const nextOf=(raw)=>{if(!raw||typeof raw!=='object'||Array.isArray(raw)||!Number.isSafeInteger(raw.at)||raw.at<=0)return null
const pct=table(raw.pct)
return pct===null?null:{at:raw.at,pct}}
function partnerOf(payload){const raw=payload?.partner
if(!raw||typeof raw!=='object'||Array.isArray(raw))return null
if(typeof raw.code!=='string'||!PARTNER_CODE_RE.test(raw.code)||!count(raw.clients)||!count(raw.earned))return null
const pct=table(raw.pct)
if(pct===null)return null
const next=nextOf(raw.next)
return{code:raw.code,clients:raw.clients,earned:raw.earned,pct,...(next?{next}:{})}}
const noAnswer=(known)=>fail('network',known)
function createAccountProvider(deps){const bridge=deps?.bridge,clock=deps?.clock
if(!bridge||typeof bridge.request!=='function')throw new Error('account: мост недоступен')
if(!clock||typeof clock.now!=='function')throw new Error('account: нужны часы')
let current=fail('pending'),inFlight=null
let seatNow=null
let lastSub=null,subTurns=0
let keysNow=null
let proofNow=null
let issuedNow=null
let ownerId=null
let asked=0
let until=null
let liveAt=null,holding=false,seen=-Infinity
let edge=null
const drop=(next)=>{until=null
seatNow=null
keysNow=null
proofNow=null
ownerId=null
holding=false
current=next
return current}
const bridgeFail=()=>{const was=current
drop(fail('bridge',was.configured))
current.authenticated=was.authenticated===true
current.account=was.account?{hint:was.account.hint}:null
return current}
const holdAlive=(now)=>{if(now<seen-HOLD_CLOCK_SLACK_MS)return false
return Number.isFinite(liveAt)&&now>=liveAt&&now-liveAt<HOLD_MS}
const silence=()=>{if(live()){holding=true
return state()}
bridgeFail()
return state()}
const inactive=(account,reason='inactive')=>{drop(fail(reason,true))
current.authenticated=true
current.account={hint:account.hint}
ownerId=account.id
return state()}
const apply=async(raw)=>{edgeSaid(raw)
if(silentAnswer(raw))return silence()
if(!raw||typeof raw!=='object')return drop(noAnswer(current.configured))
liveAt=clock.now()
seen=liveAt
holding=false
if(raw.configured===false&&raw.hasSession===false)return drop(fail('not-configured',false))
if(raw.configured!==true)return drop(fail(raw.reason,raw.configured??null))
if(raw.reason==='unauthorized')return drop(fail('unauthorized',true))
if(raw.ok!==true){return drop(fail('network',true))}
if(raw.authenticated!==true||raw.hasSession!==true){return drop(fail('signed-out',true))}
const account=raw.account,quota=raw.quota
if(typeof account?.id==='string'&&account.id!==''&&account.id!==lastSub){lastSub=account.id
subTurns+=1}
if(account&&typeof account.id==='string'&&account.id!==''&&typeof account.hint==='string'
&&raw.entitlement===null&&quota===null)return inactive(account)
const parsed=parseLicenseKey(raw.entitlement)
if(!account||typeof account.id!=='string'||account.id===''||typeof account.hint!=='string'
||!quota||!Number.isSafeInteger(quota.total)||quota.total<0
||!Number.isSafeInteger(quota.remaining)||quota.remaining<0||quota.remaining>quota.total
||!parsed.ok||parsed.payload?.v!==1||parsed.payload?.sub!==account.id
||parsed.payload?.quota?.total!==quota.total||parsed.payload?.quota?.remaining!==quota.remaining){return drop(fail('invalid-entitlement',true))}
const verified=await verifyLicenseKey(raw.entitlement,{now:clock.now(),subtle:deps.subtle,keys:deps.keys??ACCOUNT_KEYS})
const issued=parsed.payload?.iat
const clockOff=()=>{if(raw.cached===true||!Number.isSafeInteger(issued))return false
const lag=clock.now()-issued
return!(lag<ACCOUNT_CACHE_MS)||lag<-ACCOUNT_CLOCK_SKEW_MS}
if(!verified.ok){if(verified.reason==='expired'){const off=clockOff()
if(edge===null&&!off){edge={token:raw.entitlement,issued,tries:0,next:null}
planEdge()}
return inactive(account,off?'clock':'inactive')}
return drop(fail('invalid-entitlement',true))}
const age=clock.now()-issued
if(!Number.isSafeInteger(issued)||!(age<ACCOUNT_CACHE_MS))return drop(fail(clockOff()?'clock':'invalid-entitlement',true))
if(age<-ACCOUNT_CLOCK_SKEW_MS)return drop(fail('clock',true))
until=Math.min(verified.exp,issued+ACCOUNT_CACHE_MS)
edge=null
current={mode:'account',configured:true,authenticated:true,unlocked:true,exp:verified.exp,reason:null,cached:raw.cached===true,account:{hint:account.hint},quota:{total:quota.total,remaining:quota.remaining},friend:friendOf(parsed.payload),partner:partnerOf(parsed.payload)}
seatNow=seatOf(parsed.payload,raw.entitlement)
keysNow=ckOf(parsed.payload)
proofNow=raw.entitlement
ownerId=account.id
issuedNow=issued
return state()}
const refresh=()=>{if(inFlight)return inFlight
asked+=1
inFlight=Promise.resolve().then(()=>bridge.request(ACCOUNT_STATUS,undefined,{timeoutMs:ACCOUNT_BRIDGE_WAIT_MS})).then(apply,(err)=>{edgeSaid(null)
if(silentError(err))return silence()
drop(noAnswer(current.configured))
return state()}).finally(()=>{inFlight=null})
return inFlight}
const askEdge=()=>{if(inFlight)return
if(edge===null)edge={token:proofNow,issued:issuedNow,tries:0,next:null}
else{if(edge.next===null||clock.now()<edge.next)return
edge.tries+=1
edge.next=null}
void refresh()}
const planEdge=()=>{if(edge===null||edge.tries>=EDGE_TRIES)return
const now=clock.now()
const aged=edge.issued+WORKER_MEMORY_MS+EDGE_SLACK_MS
edge.next=edge.tries===0&&now<aged?Math.min(aged,now+WORKER_MEMORY_MS+EDGE_SLACK_MS):now+EDGE_STEP_MS}
const edgeSaid=(raw)=>{if(edge===null)return
edge.next=null
if(raw===null||typeof raw!=='object'||silentAnswer(raw)||raw.reason==='network'||raw.entitlement===edge.token)planEdge()}
const live=()=>{if(current.unlocked!==true||!Number.isFinite(until)){if(edge!==null)askEdge()
return false}
const now=clock.now()
if(!(now<until)){askEdge()
return false}
if(holding&&!holdAlive(now)){bridgeFail()
return false}
if(now>seen)seen=now
return true}
const state=()=>{const open=live()
return{build:ACCOUNT_BUILD,mode:current.mode,configured:current.configured,authenticated:current.authenticated,unlocked:open,exp:current.exp,reason:current.reason,cached:current.cached,account:current.account?{...current.account}:null,quota:current.quota?{...current.quota}:null,friend:current.friend?{...current.friend,pct:{...current.friend.pct},gift:{...current.friend.gift}}:null,partner:current.partner?{...current.partner,pct:{...current.partner.pct},...(current.partner.next?{next:{at:current.partner.next.at,pct:{...current.partner.next.pct}}}:{})}:null}}
return{getPlan:()=>live()?PREMIUM:FREE,state,refresh,
seat:()=>(live()&&seatNow!==null?{...seatNow}:null),
asking:()=>inFlight,
asked:()=>asked,
turns:()=>subTurns,
paidKey:(version)=>(live()&&keysNow!==null&&Object.hasOwn(keysNow,version)?keysNow[version]:null),
proof:()=>(live()?proofNow:null),
owner:(fresh=false)=>(fresh===true&&holding?null:ownerId),
probe(){const view=state()
const open=view.unlocked===true
return{build:ACCOUNT_BUILD,source:open?'account':'none',exp:open&&Number.isFinite(view.exp)?view.exp:null}}}}

};
// src/features/account-door.js
__ESB_g[11]=function*(){__ESB_d(__ESB_x[11],{openAccountDoor:()=>openAccountDoor,watchAccountDoor:()=>watchAccountDoor});yield;const{createBridgeClient}=__ESB_x[2];const{CHANNEL,FROM_CONTENT,KIND_EVENT}=__ESB_x[0];const{ACCOUNT_OPEN}=__ESB_x[10];
;
;
;
const ACCOUNT_OPEN_FAILED='account.open.failed'
const ACCOUNT_BRIDGE_PREFIX='acc'
const REASON_RE=/^[a-z][a-z-]{0,39}$/
const rooms=new WeakMap()
function roomOf(win){let room=rooms.get(win)
if(room===undefined){room={client:null,watching:false,opens:0,failures:0,last:null}
rooms.set(win,room)
attachInstrument(win)}
return room}
function record(win,room,reason){room.failures+=1
room.last=reason
try{const box=win.__eshario
if(box&&Array.isArray(box.errors))box.errors.push(`account door: страница аккаунта не открылась (${reason})`)}catch{/* прибор молчит, счёт в комнате остался */}}
function watchAccountDoor(win){if(!win||typeof win.addEventListener!=='function')return false
const room=roomOf(win)
if(room.watching)return true
room.watching=true
win.addEventListener('message',(event)=>{if(event?.source!==undefined&&event.source!==win)return
const msg=event?.data
if(!msg||msg.channel!==CHANNEL||msg.from!==FROM_CONTENT||msg.kind!==KIND_EVENT||msg.name!==ACCOUNT_OPEN_FAILED)return
const said=msg.payload?.reason
record(win,room,typeof said==='string'&&REASON_RE.test(said)?said:'open-failed')})
return true}
async function openAccountDoor(win){if(!win)return{ok:false,reason:'no-window'}
const room=roomOf(win)
watchAccountDoor(win)
room.opens+=1
try{if(room.client===null)room.client=createBridgeClient(win,{prefix:ACCOUNT_BRIDGE_PREFIX})
const value=await room.client.request(ACCOUNT_OPEN)
if(value&&value.ok===true)return{ok:true,reason:null}
return{ok:false,reason:typeof value?.reason==='string'?value.reason:'no-response'}}catch{
record(win,room,'bridge')
return{ok:false,reason:'bridge'}}}
function accountDoorState(win){const room=win?rooms.get(win):undefined
return{opens:room?.opens??0,failures:room?.failures??0,last:room?.last??null,watching:room?.watching===true}}
function attachInstrument(win){try{const box=win.__eshario
if(box&&typeof box==='object'&&typeof box.accountDoor!=='function')box.accountDoor=()=>accountDoorState(win)}catch{/* ручки не будет, дверь всё равно живёт */}}

};
// src/features/ea-login-setting.js
__ESB_g[12]=function*(){__ESB_d(__ESB_x[12],{createEaLoginSetting:()=>createEaLoginSetting,createServerTime:()=>createServerTime,eaLoginWasOn:()=>eaLoginWasOn,forgetEaLogin:()=>forgetEaLogin});yield;const{EA_LOGIN_FRESH_MS,EA_LOGIN_KEY,EA_LOGIN_BOX_KEY,EA_LOGIN_WHO_KEY,EA_LOGIN_OUT_KEY,EA_LOGIN_DAY_KEY,EA_LOGIN_SLOTS,EA_LOGIN_WIPE,eaLoginFreshKey,eaLoginRunKey,readEaLogin,readEaDay,eaDayAdd,eaLoginAllowed,eaLoginIssued,isStranger,passAlive,turnOnEaLogin,eaLoginConfirmed,eaLoginMood,eaLoginMain,readMark,putMark,arriveEaLogin,halfOpen}=__ESB_x[5];
;
const CONFIRM_EVERY_MS=3000
const TICKET_WAIT_MS=2500
const TICKET_REUSE_MS=60_000
const OWNER_FRESH_MS=60_000
const LEAVE_MS=15_000
const WIPE_WAIT_MS=1000
const LATE_SWEEP_MS=15_000
const TIME_AGAIN_MS=10_000
const EA_ON_FLAG='eshario.login.on'
const EA_OUT_FLAG='eshario.login.out'
const LOCK='eshario.ea-login'
const LOGIN_HOSTS=Object.freeze(['https://accounts.ea.com','https://signin.ea.com'])
const locked=(work)=>globalThis.navigator?.locks?globalThis.navigator.locks.request(LOCK,work):work()
const markOf=async(text,subtle=globalThis.crypto?.subtle)=>{const sum=new Uint8Array(await subtle.digest('SHA-256',new TextEncoder().encode(text)))
return[...sum.slice(0,8)].map((one)=>one.toString(16).padStart(2,'0')).join('')}
const ownerMark=async(owner)=>typeof owner==='string'&&owner!==''?markOf(`ea-login:${owner}`):null
const acctMark=async(id)=>typeof id==='string'&&id!==''?markOf(`ea-login-ea:${id}`):null
const doorOf=(bridge)=>async(name,args)=>{const said=await bridge.request('door',{name,args})
if(said?.ok!==true)throw new Error(String(said?.reason??'door'))
return said.value}
const flag=(name,value)=>{try{if(value===null)globalThis.localStorage?.removeItem(name)
else globalThis.localStorage?.setItem(name,value)}catch{/* память сайта закрыта */}}
const flagsOff=()=>{flag(EA_ON_FLAG,null)
flag(EA_OUT_FLAG,null)}
const wipe=async(door)=>{for(const key of EA_LOGIN_WIPE)await door('store.remove',{key})}
const leftOf=async(door)=>{const raw=await door('store.get',{keys:[...EA_LOGIN_WIPE]})
return EA_LOGIN_WIPE.some((key)=>(raw?.[key]??null)!==null)}
const forgetEaLogin=(bridge,sleep=(ms)=>new Promise((resolve)=>{setTimeout(resolve,ms)}))=>locked(async()=>{const door=doorOf(bridge)
if(!await leftOf(door)){flagsOff()
return true}
await door('store.remove',{key:EA_LOGIN_KEY})
await sleep(WIPE_WAIT_MS)
await wipe(door)
if(await leftOf(door))throw new Error('ea login: не стёрлось')
flagsOff()
void sleep(LATE_SWEEP_MS).then(()=>locked(async()=>{if(((await door('store.get',{keys:[EA_LOGIN_KEY]}))?.[EA_LOGIN_KEY]??null)===null&&await leftOf(door))await wipe(door)})).catch(()=>{})
return true})
const eaLoginWasOn=()=>{try{return globalThis.localStorage?.getItem(EA_ON_FLAG)==='1'}catch{return true}}
function createServerTime({ask,wall=()=>Date.now(),mono=()=>performance.now()}){let base=null
let asking=null
let askedAt=null
const read=()=>{if(base===null)return null
const ran=mono()-base.mono
if(!(ran>=0&&ran<600_000)||Math.abs(wall()-base.wall-ran)>=5000)return null
return{lo:Math.floor(base.at+ran),hi:Math.ceil(base.at+ran+base.took)+1000}}
return async()=>read()??asking??(askedAt!==null&&mono()-askedAt>=0&&mono()-askedAt<TIME_AGAIN_MS?null:asking=(async()=>{const from=askedAt=mono()
const at=Number(await ask())
const took=mono()-from
base=Number.isFinite(at)&&at>0&&took>=0&&took<10_000?{at,took,mono:mono(),wall:wall()}:null
return read()})().catch(()=>null).finally(()=>{asking=null}))}
function createEaLoginSetting(deps){const{bridge,win,t}=deps
const now=deps.now??(()=>Date.now())
const onError=deps.onError??(()=>{})
const later=deps.later??((ms)=>new Promise((resolve)=>{setTimeout(resolve,ms)}))
const door=doorOf(bridge)
const visible=()=>win.document.visibilityState==='visible'
const storage=(name)=>{try{return win.localStorage.getItem(name)}catch{return null}}
const store=(name,value)=>{try{if(value===null)win.localStorage.removeItem(name)
else win.localStorage.setItem(name,value)}catch{/* память сайта закрыта */}}
let on=null
let bornPair
const outNow=()=>storage(EA_OUT_FLAG)
arriveEaLogin(win)
const KEYS=[...EA_LOGIN_WIPE,EA_LOGIN_DAY_KEY]
const pairOf=(state)=>state===null?'':`${state.id} ${state.renewed}`
const outSay=(id,by)=>door('store.set',{key:EA_LOGIN_OUT_KEY,value:{id,by}})
const readAll=async()=>{const raw=await door('store.get',{keys:KEYS})??{}
const main=raw?.[EA_LOGIN_KEY]??null
const said=outNow()
if(said!==null&&main!==null&&raw[EA_LOGIN_OUT_KEY]?.by!==said){const id=globalThis.crypto.randomUUID()
await outSay(id,said)
raw[EA_LOGIN_OUT_KEY]={id,by:said}}
const state=readEaLogin({main,box:raw?.[EA_LOGIN_BOX_KEY]??null,fresh:raw?.[eaLoginFreshKey(main?.slot)]??null,run:raw?.[eaLoginRunKey(main?.slot)]??null,out:raw[EA_LOGIN_OUT_KEY]??null})
if(state===null){if(EA_LOGIN_WIPE.some((key)=>(raw?.[key]??null)!==null))await wipe(door)}
else for(let slot=0;slot<EA_LOGIN_SLOTS;slot+=1)if(slot!==state.slot)for(const key of[eaLoginFreshKey(slot),eaLoginRunKey(slot)])if((raw?.[key]??null)!==null)await door('store.remove',{key})
on=state!==null
store(EA_ON_FLAG,on?'1':null)
if(state!==null&&main.has===true&&state.born!==state.out){await door('store.remove',{key:EA_LOGIN_BOX_KEY})
Object.assign(state,{has:false,hint:'',box:null})
await write(state)}
if(state!==null&&state.fresh===null&&(raw[eaLoginFreshKey(state.slot)]??null)!==null)await door('store.remove',{key:eaLoginFreshKey(state.slot)})
if(said!==null&&outNow()===said)store(EA_OUT_FLAG,null)
bornPair??=pairOf(state)
if(state!==null&&state.box===null)state.has=false
return{state,who:raw?.[EA_LOGIN_WHO_KEY]??null,day:readEaDay(raw?.[EA_LOGIN_DAY_KEY]??null,now())}}
const own=async(owner)=>{const got=await readAll()
if(got.state!==null&&(got.who?.id!==got.state.id||got.who?.owner!==owner)){await wipe(door)
on=false
store(EA_ON_FLAG,null)
store(EA_OUT_FLAG,null)
return{...got,state:null}}
if(got.state!==null&&got.state.box!==null&&(got.state.stop==='refused'||!got.state.has)){await door('store.remove',{key:EA_LOGIN_BOX_KEY})
got.state.box=null}
return got}
const write=(state)=>door('store.set',{key:EA_LOGIN_KEY,value:eaLoginMain(state)})
let owner=null
let ownerAt=null
let asking=null
const whoNow=()=>ownerAt!==null&&now()-ownerAt>=0&&now()-ownerAt<OWNER_FRESH_MS&&owner===deps.owner(true)?Promise.resolve(owner):asking??=(async()=>{await deps.fresh?.()
owner=deps.owner(true)
ownerAt=owner===null?null:now()
return owner})().finally(()=>{asking=null})
let opened=false
const askConsent=async()=>{if(opened)return
opened=true
let failed='eaLogin.failed'
try{if(deps.phone?.()===true){await deps.confirm({titleKey:'eaLogin.title.off',messageKey:'eaLogin.phone',yesKey:null,noKey:'eaLogin.close'})
return}
const me=await ownerMark(await whoNow())
if(me===null)throw new Error('ea login: нет аккаунта')
const{state,day}=await locked(()=>own(me))
if(state===null){if(deps.licensed()!==true)return
const yes=await deps.confirm({titleKey:'eaLogin.title.off',messageKey:'eaLogin.off',warnText:t('eaLogin.risk'),yesKey:'eaLogin.turnOn',danger:false})
if(yes!==true)return
await locked(async()=>{if(await ownerMark(deps.owner(true))!==me)throw new Error('ea login: сменился аккаунт')
const{day:kept}=await readAll()
await wipe(door)
const gen=kept.gen+1
await door('store.set',{key:EA_LOGIN_DAY_KEY,value:{...kept,gen}})
const next=turnOnEaLogin(gen)
await door('store.set',{key:EA_LOGIN_WHO_KEY,value:{id:next.id,owner:me}})
await write(next)
on=true
store(EA_ON_FLAG,'1')})
return}
const mood=eaLoginMood(state,day,state.has?await deps.time():null)
const off=await deps.confirm({titleKey:'eaLogin.title.on',messageKey:`eaLogin.${mood}`,messageParams:{who:state.hint},yesKey:'eaLogin.turnOff',noKey:'eaLogin.close'})
if(off===true){failed='eaLogin.offFailed'
on=null
await forgetEaLogin(bridge,deps.sleep)
store(EA_ON_FLAG,null)
on=false}}catch(err){onError(err)
await deps.confirm({titleKey:'eaLogin.title.off',messageKey:failed,yesKey:null,noKey:'eaLogin.close'})}finally{opened=false}}
let mine=null
let pressedAt=null
let began=null
let went=false
let laid=false
const unlay=()=>{if(laid&&readMark(win.name)?.ticket===mine?.id)putMark(win,null)
laid=false
went=false}
const lay=()=>{if(mine===null||!went||laid)return
laid=putMark(win,{ticket:mine.id,word:'go',n:0,hand:false})
const id=mine.id
void later(LEAVE_MS).then(()=>{if(mine?.id===id)unlay()})}
const issueOnce=async()=>{const me=await ownerMark(await whoNow())
if(me===null||deps.licensed()!==true)return
const at=await deps.time()
await locked(async()=>{const{state,day}=await own(me)
if(state===null||deps.licensed()!==true||deps.sessionLive()!==false||!visible()||await ownerMark(deps.owner(true))!==me)return
if(passAlive(state,now())&&state.pass.born===state.out&&state.pass.id!==mine?.id)return
const why=eaLoginAllowed(state,day,at)
if(why==='')await door('store.set',{key:EA_LOGIN_DAY_KEY,value:eaDayAdd(day,state.acct,at)})
const next=eaLoginIssued(state,why,now())
await write(next)
if(laid)putMark(win,null)
laid=false
mine={id:next.pass.id,at:next.pass.at}})}
let issuing=null
const issue=()=>issuing??=issueOnce().catch(onError).finally(()=>{issuing=null})
const ready=()=>mine!==null&&now()-mine.at>=0&&now()-mine.at<TICKET_REUSE_MS
const enabled=()=>on===true||storage(EA_ON_FLAG)==='1'
let outDown=false
const signedOut=()=>{const id=globalThis.crypto.randomUUID()
store(EA_OUT_FLAG,id)
if(readMark(win.name)!==null)putMark(win,null)
void Promise.all([outSay(id,id),door('store.remove',{key:EA_LOGIN_BOX_KEY})]).catch(onError).then(()=>locked(readAll)).catch(onError)}
const pressed=(event)=>{const signs=(event.button??0)===0&&deps.signOut?.(event.target)===true
if(signs&&enabled()&&(event.type==='click'||(event.type==='mouseup'&&outDown)))signedOut()
outDown=signs&&event.type==='pointerdown'
const node=event.target?.closest?.(deps.button)??null
if(node===null||(event.button??0)!==0||event.type==='pointercancel'||(event.type!=='pointerdown'&&began!==null&&began!==node)){began=null
pressedAt=null
return}
if(event.type==='mouseup'&&began===null)return
pressedAt=event.type==='pointerdown'?null:now()
began=event.type==='click'?null:node
if(enabled()&&!ready()&&issuing===null)void issue().then(lay)}
const leaving=(event)=>{if(event.hashChange===true||event.destination?.sameDocument===true||(event.downloadRequest??null)!==null)return
let origin=''
try{origin=new URL(event.destination.url).origin}catch{/* адреса нет: не наш уход */}
if(LOGIN_HOSTS.includes(origin)&&pressedAt!==null&&now()-pressedAt>=0&&now()-pressedAt<LEAVE_MS){went=true
void Promise.resolve(issuing).then(lay)
lay()}else unlay()}
for(const type of['pointerdown','pointercancel','mouseup','click'])win.document.addEventListener(type,pressed,true)
win.navigation?.addEventListener?.('navigate',leaving)
win.navigation?.addEventListener?.('navigateerror',unlay)
win.addEventListener('pageshow',(event)=>{if(event.persisted!==true)return
unlay()
mine=null})
let done=false
let waited=false
const dropStale=(mark)=>locked(async()=>{const{state}=await readAll()
if(state===null||state.fresh===null)return
const alive=state.fresh.ticket===state.pass?.id&&now()-state.pass.at<EA_LOGIN_FRESH_MS&&mark?.ticket!==state.fresh.ticket
if(!alive)await door('store.remove',{key:eaLoginFreshKey(state.slot)})})
const passBy=async(state,acct)=>{if(state===null||!state.has||!isStranger(state,acct)||pairOf(state)!==bornPair)return
await write({...state,has:false,hint:''})
await door('store.remove',{key:EA_LOGIN_BOX_KEY})}
let swept=false
const confirmOnce=async()=>{const mark=readMark(win.name)
const acct=await acctMark(deps.account())
if(mark===null||mark.word!=='back'){if(!swept)await dropStale(mark)
swept=true
putMark(win,null)
if(!steady)return true
if(acct===null)return false
await locked(async()=>passBy((await readAll()).state,acct))
return true}
if(acct===null)return false
const me=await ownerMark(await whoNow())
if(me===null)return false
return locked(async()=>{const{state}=await own(me)
const said=state===null?null:eaLoginConfirmed(state,{mark,now:now(),acct})
if(said?.wait===true&&!waited){waited=true
return false}
if(said===null)await passBy(state,acct)
else{let next=said.next
if(said.take!==null){next={...next,hint:String(await halfOpen(said.take.hint??{},state.half)??'').slice(0,120)}
await door('store.set',{key:EA_LOGIN_BOX_KEY,value:{id:state.id,seq:next.renewed,box:said.take.box}})}
await write(next)
if(said.drop)await door('store.remove',{key:EA_LOGIN_BOX_KEY})
if(state.fresh!==null)await door('store.remove',{key:eaLoginFreshKey(state.slot)})}
putMark(win,null)
return true})}
let waiting=null
let gaveUp=false
let round=null
let was
let steady=true
let whose
let warmAt=null
const step=async()=>{// Выключено: ни моста, ни вопросов к EA. Рядом включили: об этом скажет памятка.
if(on===false&&storage(EA_ON_FLAG)==='1')on=null
if(on===null||(on===true&&outNow()!==null))await locked(readAll)
if(on!==true)return
const live=deps.sessionLive()
if(live===null)return
if(!live)steady=false
const me=deps.owner(false)
if(live!==was||me!==whose){was=live
whose=me
done=false
waited=false
gaveUp=false
warmAt=null}
if(live===true){if(!done)done=await confirmOnce()
return}
if(visible()&&(warmAt===null||now()-warmAt>=OWNER_FRESH_MS)){warmAt=now()
await whoNow()
await deps.time()}}
let busy=null
const look=()=>busy??=step().catch((err)=>{if(storage(EA_ON_FLAG)==='1')onError(err)}).finally(()=>{busy=null})
return{askConsent,look,
back(){if(was!==false&&waiting===null)return
gaveUp=false
round=null
if(on===false)on=null
void look().then(()=>{const go=waiting
waiting=null
go?.()})},
landingReady(again){if(!enabled())return true
if(!visible()){waiting=again
return false}
if(gaveUp||ready())return true
waiting=again
if(round===null){const own=round={}
const go=()=>{if(round!==own)return
round=null
gaveUp=!ready()
const next=waiting
waiting=null
next?.()}
void issue().then(go)
void later(TICKET_WAIT_MS).then(go)}
return false},
async watch(tries=Infinity){for(let i=0;i<tries;i+=1){await look()
await deps.sleep(CONFIRM_EVERY_MS)}
return done}}}

};
// src/features/api-door.js
__ESB_g[13]=function*(){__ESB_d(__ESB_x[13],{API_DOWN_CODES:()=>API_DOWN_CODES,API_NETWORK_REASONS:()=>API_NETWORK_REASONS,API_ORIGINS:()=>API_ORIGINS,API_PROBE_MS:()=>API_PROBE_MS,API_PROBE_PATH:()=>API_PROBE_PATH,API_PROBE_PHONE_MS:()=>API_PROBE_PHONE_MS,apiAsk:()=>apiAsk,apiDoor:()=>apiDoor,apiDoorServes:()=>apiDoorServes,apiOrigin:()=>apiOrigin,apiShowcaseLeads:()=>apiShowcaseLeads,apiShowcaseView:()=>apiShowcaseView,apiShowcaseWord:()=>apiShowcaseWord,apiUrl:()=>apiUrl,noteApiAnswer:()=>noteApiAnswer,noteShowcaseWord:()=>noteShowcaseWord,useApiProbe:()=>useApiProbe});yield;
const API_ORIGINS=Object.freeze(['https://api.eshario.com','https://api.eshario.app'])
const API_DOOR_HOLD_MS=10*60_000
const API_NETWORK_REASONS=Object.freeze(['network','timeout'])
const API_DOWN_CODES=Object.freeze([502,503,504])
const API_DOWN_STRIKES=3
const API_DOWN_WINDOW_MS=60_000
const API_PROBE_PATH='/v1/health'
const API_PROBE_MS=3_000
const API_PROBE_PHONE_MS=5_000
const API_PROBE_GAP_MS=30_000
const API_BACK_GAP_MS=60_000
const API_SUSPECT_MS=10*60_000
const API_FRESH_FAIL_MS=15_000
const API_SEEN_MAX=32
const API_BLIND_FAILS=2
const API_BLIND_WINDOW_MS=30_000
const API_FIRST_ONLY=Object.freeze([
Object.freeze({at:/^\/v1\/code\/[^/]+\/[^/]+$/,sample:'/v1/code/2.12.0/paid.js',what:'файл кода: кусок ПК и файл загрузчика',way:'статика eshario.com и eshario.app, подпись та же'}),
Object.freeze({at:/^\/v1\/cards\/[0-9]{2}\/locked$/,sample:'/v1/cards/27/locked',what:'запертая база карт',way:'витрина prices.eshario.com и статика files.eshario.com первыми'}),
Object.freeze({at:/^\/v1\/gallery\/fc[0-9]{2}(\/locked)?$/,sample:'/v1/gallery/fc27',what:'каталог Галереи и его запертый файл',way:'витрина prices.eshario.com и статика files.eshario.com первыми'}),
Object.freeze({at:/^\/v1\/prices\/file(\/|$)/,sample:'/v1/prices/file/27/ps5',what:'файл цен',way:'своё зеркало prices.eshario.com, первым'}),
Object.freeze({at:/^\/v1\/prices-silent(\/|$)/,sample:'/v1/prices-silent/sheet',what:'прибор листа «сервер молчит»',way:'двери нет нарочно, отказ и нужен'}),
Object.freeze({at:/^\/v1\/packs\/word$/,sample:'/v1/packs/word',what:'слово выгодных паков EA (PACK-EA-PAGE-1)',way:'двери на витрине пока нет, на запасном имени страница молчит, этажа шторки и слова на плитке нет'}),
Object.freeze({at:/^\/v1\/packs\/drop$/,sample:'/v1/packs/drop',what:'состав открытых паков без личности (PACK-SIM-1, 394А)',way:'витрина с дверью ещё не завезена, на запасном имени запись теряется, очереди нет'}),
Object.freeze({at:/^\/v1\/packs\/sim$/,sample:'/v1/packs/sim',what:'проба пака понарошку (PACK-SIM-1)',way:'витрина с дверью ещё не завезена, на запасном имени окно говорит, что сервер не отвечает'}),
Object.freeze({at:/^\/v1\/hub\/memory$/,sample:'/v1/hub/memory',what:'память карт и недель Плейхаба (PLAY-HUB-MEMORY-1)',way:'витрина с дверью ещё не завезена, на запасном имени страница копит у себя и довозит позже'}),
Object.freeze({at:/^\/v1\/evo\/peek$/,sample:'/v1/evo/peek',what:'что даёт эволюция магазина жетонов (TOKEN-EVO-PEEK-1)',way:'витрина с дверью ещё не завезена, на запасном имени кнопки «Прокачка» нет, плитка только с именем'})])
function apiFirstOnly(path){const bare=typeof path==='string'?path.split('?')[0]:''
return API_FIRST_ONLY.some((one)=>one.at.test(bare))}
const isAnswer=(answer)=>answer!==null&&typeof answer==='object'&&answer.ok===true&&Number.isSafeInteger(answer.value?.status)&&answer.value.status>0
const netWord=(answer)=>answer!==null&&typeof answer==='object'&&answer.ok!==true&&typeof answer.reason==='string'&&API_NETWORK_REASONS.includes(answer.reason)?answer.reason:null
const pathOf=(url)=>{try{return new URL(url).pathname}catch{return ''}}
function createApiDoor(deps={}){const now=typeof deps.now==='function'?deps.now:()=>Date.now()
let probe=typeof deps.probe==='function'?deps.probe:null
let probeMs=Number.isSafeInteger(deps.probeMs)&&deps.probeMs>=1_000?deps.probeMs:API_PROBE_MS
let origin=API_ORIGINS[0]
let switchedAt=null
let until=null
let failures=0
let strikes=[]
let why=null
let probing=false
let probedAt=null
let probes=0
let said=null
let blind=[]
let suspectAt=null
let suspectUntil=null
let calmUntil=null
let seen=new Set()
const remember=(url)=>{if(seen.size<API_SEEN_MAX)seen.add(url)}
let shopSeen=new Set()
let epoch=0
const arm=(at)=>{if(calmUntil!==null&&at<calmUntil)return
suspectAt=at
suspectUntil=at+API_SUSPECT_MS}
const calm=(end)=>{suspectAt=null
suspectUntil=null
seen=new Set()
calmUntil=end}
const suspected=()=>suspectUntil!==null&&now()<suspectUntil
const settle=()=>{if(until!==null&&now()>=until)epoch+=1
if(until!==null&&now()>=until&&why==='throttle')arm(until)
if(until!==null&&now()>=until){origin=API_ORIGINS[0]
until=null}
return origin}
const hold=(to,cause)=>{const at=now()
origin=to
switchedAt=at
until=at+API_DOOR_HOLD_MS
why=cause
strikes=[]
blind=[]
seen=new Set()
shopSeen=new Set()
epoch+=1}
const back=()=>{origin=API_ORIGINS[0]
until=null
strikes=[]
blind=[]
shopSeen=new Set()
epoch+=1}
const strikesOf=(name,at)=>strikes.filter((one)=>one.name===name&&at-one.at<API_DOWN_WINDOW_MS)
const http=(url,status)=>{const current=settle()
if(!url.startsWith(`${current}/`))return
if(!API_DOWN_CODES.includes(status)){strikes=[]
return}
const at=now()
strikes=[...strikesOf(current,at),{name:current,at}]
if(strikes.length<API_DOWN_STRIKES)return
if(current===API_ORIGINS[1]&&why==='throttle')calm(until)
hold(current===API_ORIGINS[0]?API_ORIGINS[1]:API_ORIGINS[0],'5xx')}
const awayByNet=()=>settle()===API_ORIGINS[1]&&why==='network'
const ask=(then)=>{if(probe===null||probing)return
probing=true
probedAt=now()
probes+=1
const mine=epoch
let pending
try{pending=Promise.resolve(probe(`${API_ORIGINS[0]}${API_PROBE_PATH}`,probeMs))}catch{pending=Promise.resolve(null)}
pending.then((answer)=>answer,()=>null).then((answer)=>{probing=false
settle()
if(mine!==epoch)return
said=isAnswer(answer)?'alive':netWord(answer)!==null?'dead':'unknown'
then(said,isAnswer(answer)?answer.value.status:0)})}
const suspect=(url)=>{if(probe===null){const at=now()
blind=[...blind.filter((one)=>at-one.at<API_BLIND_WINDOW_MS),{path:pathOf(url),at}]
if(new Set(blind.map((one)=>one.path)).size>=API_BLIND_FAILS)hold(API_ORIGINS[1],'network')
return}
if(probedAt!==null&&now()-probedAt<API_PROBE_GAP_MS)return
ask((word)=>{if(word==='dead'&&settle()===API_ORIGINS[0])hold(API_ORIGINS[1],'network')
else if(word==='alive')arm(now())})}
const pressed=(url)=>{if(seen.has(url)||now()-suspectAt>=API_FRESH_FAIL_MS)hold(API_ORIGINS[1],'throttle')
else remember(url)}
const shopFail=(url)=>{if(shopSeen.has(url)){calm(until)
back()}
else if(shopSeen.size<API_SEEN_MAX)shopSeen.add(url)}
const backProbe=()=>{if(!awayByNet()||probing)return
if(probedAt!==null&&now()-probedAt<API_BACK_GAP_MS)return
ask((word,code)=>{if(word==='alive'&&!API_DOWN_CODES.includes(code)&&awayByNet())back()})}
return{origin(){settle()
backProbe()
return origin},
note(url,answer){if(typeof url!=='string'||!API_ORIGINS.some((one)=>url.startsWith(`${one}/`)))return answer
if(isAnswer(answer)){const status=answer.value.status
if(url.startsWith(`${API_ORIGINS[0]}/`)&&awayByNet()&&!API_DOWN_CODES.includes(status)){back()
return answer}
http(url,status)
return answer}
if(netWord(answer)===null)return answer
failures+=1
if(url.startsWith(`${API_ORIGINS[0]}/`)&&settle()===API_ORIGINS[0]){if(suspected())pressed(url)
else{if(!probing)seen=new Set()
remember(url)
suspect(url)}}
else if(url.startsWith(`${API_ORIGINS[1]}/`)&&settle()===API_ORIGINS[1]&&why==='throttle')shopFail(url)
return answer},
useProbe(next,ms){probe=typeof next==='function'?next:null
if(Number.isSafeInteger(ms)&&ms>=1_000)probeMs=ms},
rf(){hold(API_ORIGINS[1],'sheet')},
view(){settle()
const at=now()
return{origin,switchedAt,until,failures,strikes:strikesOf(origin,at).length,why,probes,probing,probe:said,suspect:suspected()?suspectUntil:null}}}}
let door=createApiDoor()
function apiOrigin(){return door.origin()}
function apiUrl(path){return apiFirstOnly(path)?`${API_ORIGINS[0]}${path}`:`${door.origin()}${path}`}
function apiDoorServes(path){return !apiFirstOnly(path)||door.origin()===API_ORIGINS[0]}
const API_SHOWCASE_FIRST=Object.freeze([
Object.freeze({at:/^\/v1\/sales\/(totals|back)$/,sample:'/v1/sales/totals',what:'Трейдхаб: плитка, «Сегодня», последние 5 продаж, вернуть или скрыть сделку'}),
Object.freeze({at:/^\/v1\/signals\/(wait|event|prefs|bells|link|link\/start|club|club\/try)$/,sample:'/v1/signals/wait',what:'сигналы: ждущая линия, настройки, колокольчики, привязка, сигнал клуба'}),
Object.freeze({at:/^\/v1\/presence$/,sample:'/v1/presence',what:'место «я здесь»'}),
Object.freeze({at:/^\/v1\/prices\/[0-9]{2}\/(ps5|pc)\/fingerprint$/,sample:'/v1/prices/27/ps5/fingerprint',what:'отпечаток файла цен'})])
function apiShowcaseFirst(path){const bare=typeof path==='string'?path.split('?')[0]:''
return API_SHOWCASE_FIRST.some((one)=>one.at.test(bare))}
let showcase={word:false,sent:0,back:0,last:null}
function noteShowcaseWord(body){if(showcase.word||typeof body!=='string'||!body.includes('"showcase"'))return showcase.word
try{if(JSON.parse(body)?.showcase===true)showcase.word=true}catch{}
return showcase.word}
function apiShowcaseWord(){return showcase.word}
function apiShowcaseLeads(path){return showcase.word&&typeof path==='string'&&apiShowcaseFirst(path)}
const showcaseBroken=(answer)=>answer===null||typeof answer!=='object'||answer.ok!==true||!(Number(answer.value?.status)>0)||Number(answer.value.status)>=500
async function apiAsk(url,once,path=null){if(!apiShowcaseLeads(path))return once(url)
const bare=path.split('?')[0]
showcase.sent+=1
showcase.last={path:bare,road:'showcase'}
let first=null
try{first=await once(`${API_ORIGINS[1]}${path}`)}catch{first=null}
if(!showcaseBroken(first))return first
showcase.back+=1
showcase.last={path:bare,road:'api'}
return once(`${API_ORIGINS[0]}${path}`)}
function apiShowcaseView(opts){if(opts?.rf===true)showcase.word=true
return{word:showcase.word,sent:showcase.sent,back:showcase.back,last:showcase.last===null?null:{...showcase.last}}}
function resetShowcaseWord(){showcase={word:false,sent:0,back:0,last:null}}
function useApiProbe(probe,ms){door.useProbe(probe,ms)}
function noteApiAnswer(url,answer){return door.note(url,answer)}
function apiDoor(opts){if(opts?.rf===true)door.rf()
return door.view()}
function useApiDoor(next){const prev=door
door=next
return prev}

};
// src/features/api-door-probe.js
__ESB_g[14]=function*(){__ESB_d(__ESB_x[14],{apiProbeMs:()=>apiProbeMs,apiProbeOf:()=>apiProbeOf});yield;const{API_PROBE_MS,API_PROBE_PHONE_MS}=__ESB_x[13];
;
const API_PROBE_SLACK_MS=2_000
function apiProbeOf(request){if(typeof request!=='function')return null
return(url,ms)=>request('door',{name:'net.fetch',args:{url,method:'GET',headers:{},timeoutMs:ms,cache:'no-store'}},{timeoutMs:ms+API_PROBE_SLACK_MS})}
const PHONE_NET_ATTR='data-eshario-net-patience-ms'
function apiProbeMs(win){let raw=null
try{raw=win?.document?.documentElement?.getAttribute?.(PHONE_NET_ATTR)??null}catch{raw=null}
return typeof raw==='string'&&/^\d{1,9}$/.test(raw.trim())&&Number(raw.trim())>0?API_PROBE_PHONE_MS:API_PROBE_MS}

};
// src/features/day-sign.js
__ESB_g[15]=function*(){__ESB_d(__ESB_x[15],{createDaySign:()=>createDaySign,londonDayKey:()=>londonDayKey});yield;
const DAY_SIGN_KEY='eshario.daysign'
const DAY_SIGN_PATH='/v1/day-sign'
const HEX16=/^[0-9a-f]{16}$/
function londonDayKey(now){try{const parts={}
for(const part of new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now))parts[part.type]=part.value
return `${parts.year}-${parts.month}-${parts.day}`}catch{return new Date(now).toISOString().slice(0,10)}}
function createDaySign(deps={}){const win=deps.win??null
const clock=deps.clock??{now:()=>Date.now()}
const dayKey=deps.dayKey??londonDayKey
const onError=typeof deps.onError==='function'?deps.onError:()=>{}
const stats={ran:0,sent:0,skipped:null,last:null,error:null}
let busy=false
const read=()=>{try{const one=JSON.parse(win?.localStorage?.getItem(DAY_SIGN_KEY)??'null')
return one&&typeof one==='object'?one:{}}catch{return{}}}
const save=(one)=>{try{win?.localStorage?.setItem(DAY_SIGN_KEY,JSON.stringify(one))}catch(err){onError(err)}}
const idOf=()=>{const one=read()
if(typeof one.id==='string'&&HEX16.test(one.id))return one.id
const bytes=new Uint8Array(8)
;(deps.random??globalThis.crypto).getRandomValues(bytes)
const id=[...bytes].map((b)=>b.toString(16).padStart(2,'0')).join('')
save({...one,id})
return id}
return{
async step(){stats.ran+=1
if(busy)return'busy'
const why=deps.allowed?.()===false?'off':deps.signedIn?.()===true?'signed-in':typeof deps.send!=='function'?'no-door':null
if(why!==null){stats.skipped=why
return why}
const day=dayKey(clock.now())
if(read().day===day){stats.skipped='today'
return'today'}
busy=true
try{const id=idOf()
const level=deps.trade?.()?.level
const body={id,day,...(Number.isSafeInteger(level)&&level!==0&&level!==100?{trade:level}:{}),...(deps.plat?.()?{plat:deps.plat()}:{}),...(deps.app?.()?{app:deps.app()}:{})}
const res=await deps.send({path:DAY_SIGN_PATH,method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),timeoutMs:15_000})
const ok=res&&res.status===200
if(ok){save({id,day})
stats.sent+=1}
stats.last={day,status:res?res.status:null}
return ok?'sent':'failed'}catch(err){onError(err)
stats.error=String(err?.message??err).slice(0,120)
return'failed'}finally{busy=false}},
probe(){return{...stats,day:read().day??null,ea:0}}}}

};
// src/adapter/trade-access.js
__ESB_g[16]=function*(){__ESB_d(__ESB_x[16],{TRADE_ACCESS:()=>TRADE_ACCESS,readTradeAccess:()=>readTradeAccess});yield;
const TRADE_ACCESS=Object.freeze({NONE:0,BANNED:1,ALLOWED:2,CONSOLE_ONLY:3,UNAVAILABLE:4,MAINTENANCE:100})
const levelOf=(win,name)=>{const value=win?.TradeAccessLevel?.[name]
return Number.isFinite(value)?value:TRADE_ACCESS[name]}
function readTradeAccess(win=globalThis){let user=null
try{user=win?.services?.User?.getUser?.()??null}catch{user=null}
if(!user||typeof user!=='object')return{known:false,allowed:false,consoleOnly:false,level:null}
let level=null
try{level=Number.isFinite(user.tradeAccess)?user.tradeAccess:null}catch{level=null}
let allowed=null
try{if(typeof user.hasTradeAccess==='function')allowed=user.hasTradeAccess()===true}catch{allowed=null}
if(allowed===null)allowed=level!==null&&level===levelOf(win,'ALLOWED')
return{known:true,allowed,consoleOnly:allowed===false&&level!==null&&level===levelOf(win,'CONSOLE_ONLY'),level}}

};
// src/i18n/dict.shell.js
__ESB_g[17]=function*(){__ESB_d(__ESB_x[17],{shellEn:()=>shellEn,shellRu:()=>shellRu});yield;
const shellEn=Object.freeze({
'shell.subscribe':'ESHArio works by subscription. Sign in or subscribe in the account window',
'shell.openAccount':'Open account',
'shell.paidMissing':'Paid part did not load, press to refresh',
'shell.refresh':'Refresh',
'shell.twoCopies':'Two copies of ESHArio are installed. Turn one off in chrome://extensions and reload the page',
'shell.twoCopiesIos':'Two ESHArio scripts are installed in Userscripts. Delete the old one and reload the page',
'shell.twoCopiesAndroid':'Two ESHArio scripts are installed in Violentmonkey. Delete the old one and reload the page',
'shell.bridgeSilent':'Extension not answering, checking again',
'shell.serverSilent':'ESHArio server did not answer, checking again',
'shell.clockWrong':'Your computer date or time is wrong, turn on automatic time',
'shell.checkNow':'Check now',
'shell.keyNetRetry':'The network did not answer. Trying again, wait a few seconds',
'shell.keyServerLater':'ESHArio server did not answer. I will try again by myself in a minute',
'shell.keyReload':'The paid part did not open. Refresh the page in a minute',
'shell.keyNoSub':'The server did not find your subscription. Open the account window and check it',
})
const shellRu=Object.freeze({
'shell.subscribe':'ESHArio работает по подписке. Войди или оформи её в окне аккаунта',
'shell.openAccount':'Открыть аккаунт',
'shell.paidMissing':'Платная часть не загрузилась, нажми обновить',
'shell.refresh':'Обновить',
'shell.twoCopies':'Установлены две копии ESHArio. Выключи одну в chrome://extensions и перезагрузи страницу',
'shell.twoCopiesIos':'В Userscripts стоят два скрипта ESHArio. Удали старый и обнови страницу',
'shell.twoCopiesAndroid':'В Violentmonkey стоят два скрипта ESHArio. Удали старый и обнови страницу',
'shell.bridgeSilent':'Расширение не ответило, проверяем снова',
'shell.serverSilent':'Сервер ESHArio не ответил, проверяем снова',
'shell.clockWrong':'Дата или время на компьютере сбиты, включи автоматическое время',
'shell.checkNow':'Проверить сейчас',
'shell.keyNetRetry':'Сеть не ответила. Пробую ещё раз, подожди несколько секунд',
'shell.keyServerLater':'Сервер ESHArio не ответил. Через минуту попробую снова сам',
'shell.keyReload':'Платная часть не открылась. Обнови страницу через минуту',
'shell.keyNoSub':'Сервер не нашёл твою подписку. Открой окно аккаунта и проверь её',
})

};
// src/page/paid-dock.js
__ESB_g[18]=function*(){__ESB_d(__ESB_x[18],{PAID_BRIDGE_EXTRA_MS:()=>PAID_BRIDGE_EXTRA_MS,createPaidDock:()=>createPaidDock});yield;const{API_NETWORK_REASONS,API_ORIGINS,apiDoorServes,apiOrigin,apiUrl,noteApiAnswer}=__ESB_x[13];
;
const PAID_DOCK_BUILD='KDR1-3'
const PAID_KEY_DOOR_MARK='KPL1-1'
const PAID_KEY_DOOR_PATH='/v1/key'
const PAID_KEY_DOOR_MS=8_000
const PAID_KEY_DOOR_TRIES=3
const PAID_KEY_DOOR_PAUSE_MS=2_000
const PAID_TRAIL_KEY='paid.trail'
const PAID_TRAIL_PARAM='t'
const PAID_TRAIL_ERRORS=Object.freeze(['AbortError','TimeoutError','TypeError','other'])
const PAID_TRAIL_MAX=3
const PAID_TRAIL_LABEL_RE=/^[0-9a-f]{32}$/
const PAID_TRAIL_RE=/^key\.[01]\.[1-3]\.[0-9]{1,5}\.(AbortError|TimeoutError|TypeError|other|http-[1-5][0-9]{2})$/
const RULE_STATUSES=Object.freeze([401,403,404])
const KEY_RE=/^[A-Za-z0-9+/]{43}=$/
const WORD_RE=/^[a-z0-9-]{1,40}$/
const PAID_CACHE_KEY='paid.piece'
const PAID_API_MS=8_000
const PAID_STATIC_MS=20_000
const PAID_BRIDGE_EXTRA_MS=2_000
const PAID_STATICS=Object.freeze(['https://eshario.com','https://eshario.app'])
const PAID_MAGIC='ESP1'
const PAID_NONCE_BYTES=12
const PAID_REJECT='code.paid-reject'
const SOURCE_URL='eshario-page-paid.js'
const REJECTS_KEPT=8
function bundled(){try{return typeof __eshario_paid==='object'&&__eshario_paid!==null?__eshario_paid:null}catch{return null}}
const isPlain=(value)=>typeof value==='object'&&value!==null&&!Array.isArray(value)
function bytesOf(base64){const raw=atob(base64)
const out=new Uint8Array(raw.length)
for(let i=0;i<raw.length;i+=1)out[i]=raw.charCodeAt(i)
return out}
const bytesOrNull=(base64)=>{try{return bytesOf(base64)}catch{return null}}
const hexOf=(buffer)=>[...new Uint8Array(buffer)].map((byte)=>byte.toString(16).padStart(2,'0')).join('')
async function openPiece(subtle,bytes,key){const head=[...PAID_MAGIC].every((ch,i)=>bytes[i]===ch.charCodeAt(0))
if(!head)throw new Error('magic')
const start=PAID_MAGIC.length
const nonce=bytes.subarray(start,start+PAID_NONCE_BYTES)
const handle=await subtle.importKey('raw',bytesOf(key),'AES-GCM',false,['decrypt'])
const packed=await subtle.decrypt({name:'AES-GCM',iv:nonce},handle,bytes.subarray(start+PAID_NONCE_BYTES))
return new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).text()}
const PIECE_SLOT='esharioPiece'
function runInPage(doc,win,text){if(Object.getOwnPropertyDescriptor(doc,'currentScript')===undefined){const got=insertPiece(doc,win,text,true)
if(typeof got==='function')return got}
return insertPiece(doc,win,text,false)}
function insertPiece(doc,win,text,own){const name=own?null:`__esp${Math.random().toString(36).slice(2)}`
let got=null
const take=(piece)=>{got=piece}
if(name!==null)win[name]=take
try{const node=doc.createElement('script')
if(name===null)Object.defineProperty(node,PIECE_SLOT,{set:take,configurable:false,enumerable:false})
let nonce=''
try{const seen=doc.querySelector('script[nonce]')
if(seen)nonce=String(seen.nonce||seen.getAttribute('nonce')||'')}catch{nonce=''}
if(nonce!=='')node.nonce=nonce
node.textContent=`${name===null?`document.currentScript.${PIECE_SLOT}=`:name}(${text});\n//# sourceURL=${SOURCE_URL}\n`
;(doc.head||doc.documentElement).appendChild(node)
node.remove()}finally{if(name!==null)delete win[name]}
return got}
function createPaidDock(deps){const paid=deps.paid!==undefined?deps.paid:bundled()
const subtle=deps.subtle??globalThis.crypto?.subtle
const now=deps.now??(()=>Date.now())
const run=deps.run??((text)=>runInPage(deps.doc??document,deps.win??window,text))
let phase='idle'
let source=null
let ms=null
let keyed=false
let keyFrom=null
let doorKey=null
let doorTries=0
let doorDone=false
let doorLastAt=null
let doorSay=null
let trail=[]
let trailLabel=null
let trailProof=null
let trailRead=false
let doorWord='idle'
let doorOrigin=null
const rejects=[]
const readers=[]
const reject=(reason,detail=null)=>{const line=`${PAID_REJECT} ${paid?.version??'?'} ${reason}${detail===null?'':` ${detail}`}`
rejects.push(line)
if(rejects.length>REJECTS_KEPT)rejects.shift()
try{deps.onReject?.(line)}catch{/* журнал не держит причал */}}
const door=async(name,args)=>{const answer=await deps.request('door',{name,args})
return isPlain(answer)&&answer.ok===true?{ok:true,value:answer.value??null}:{ok:false,reason:isPlain(answer)&&typeof answer.reason==='string'?answer.reason:'no-door'}}
const fromCache=async()=>{const read=await door('store.get',{key:PAID_CACHE_KEY}).catch(()=>({ok:false}))
if(read.ok!==true||read.value===null)return null
const kept=read.value
if(isPlain(kept)&&kept.version===paid.version&&kept.sha256===paid.sha256&&typeof kept.base64==='string'){const bytes=bytesOrNull(kept.base64)
if(bytes===null)reject('cache-base64')
else{const seen=hexOf(await subtle.digest('SHA-256',bytes))
if(seen===paid.sha256)return{bytes,base64:kept.base64,from:'cache'}
reject('cache-sha',seen.slice(0,8))}}
await door('store.remove',{key:PAID_CACHE_KEY}).catch(()=>null)
return null}
const sources=()=>[...(apiDoorServes(`/v1/code/${paid.version}/${paid.file}`)?[{url:apiUrl(`/v1/code/${paid.version}/${paid.file}`),from:'api',timeoutMs:PAID_API_MS}]:[]),
...PAID_STATICS.map((origin)=>({url:`${origin}/downloads/code/${paid.version}/${paid.file}`,from:'static',timeoutMs:PAID_STATIC_MS}))]
const fromNet=async({url,from,timeoutMs})=>{const answer=await deps.request('door',{name:'net.fetch',args:{url,as:'base64',timeoutMs}},{timeoutMs:timeoutMs+PAID_BRIDGE_EXTRA_MS}).catch(()=>null)
if(from==='api')noteApiAnswer(url,answer)
const value=isPlain(answer)&&answer.ok===true&&isPlain(answer.value)?answer.value:null
if(value===null||value.status!==200||typeof value.bodyBase64!=='string'){reject(`fetch-${from}`,String(value?.status??answer?.reason??'no-answer'))
return null}
const bytes=bytesOrNull(value.bodyBase64)
if(bytes===null){reject(`base64-${from}`)
return null}
const seen=hexOf(await subtle.digest('SHA-256',bytes))
if(seen!==paid.sha256){reject(`sha-${from}`,seen.slice(0,8))
return null}
return{bytes,base64:value.bodyBase64,from}}
let warmed=null
let torn=false
const cacheOnce=()=>{const early=warmed
warmed=null
return early??fromCache()}
const fetchPiece=async()=>{const kept=await cacheOnce()
if(kept!==null)return kept
for(const one of sources()){const got=await fromNet(one)
if(got!==null)return got}
return null}
const keyNow=()=>{try{return deps.paidKey(paid.version)}catch{return null}}
const rightNow=()=>{try{return deps.rightAlive?.()===true}catch{return false}}
const proofNow=()=>{try{const proof=deps.proof?.()
return typeof proof==='string'&&proof!==''?proof:null}catch{return null}}
const wordOf=(word,fallback)=>(typeof word==='string'&&WORD_RE.test(word)?word:fallback)
const sleep=deps.sleep??((ms)=>new Promise((resolve)=>setTimeout(resolve,ms)))
const pause=async()=>{if(doorLastAt===null)return
const wait=PAID_KEY_DOOR_PAUSE_MS-(now()-doorLastAt)
if(wait>0)await sleep(wait)}
const trailOf=(lines)=>(Array.isArray(lines)?lines.filter((one)=>typeof one==='string'&&PAID_TRAIL_RE.test(one)):[]).slice(-PAID_TRAIL_MAX)
const storedTrail=async()=>{const read=await door('store.get',{key:PAID_TRAIL_KEY}).catch(()=>({ok:false}))
const value=read.ok===true&&isPlain(read.value)?read.value:null
return{lines:value===null?[]:trailOf(value.lines),label:typeof value?.label==='string'&&PAID_TRAIL_LABEL_RE.test(value.label)?value.label:null,any:value!==null}}
const labelOf=async(proof)=>{try{const sum=new Uint8Array(await subtle.digest('SHA-256',new TextEncoder().encode(proof)))
return[...sum.subarray(0,16)].map((one)=>one.toString(16).padStart(2,'0')).join('')}catch{return null}}
const keepTrail=async()=>{if(trail.length>0&&trailLabel!==null)await door('store.set',{key:PAID_TRAIL_KEY,value:{lines:trail,label:trailLabel}}).catch(()=>null)
else if(trail.length>0)return
else await door('store.remove',{key:PAID_TRAIL_KEY}).catch(()=>null)}
const askAt=async(origin,proof,attempt)=>{doorOrigin=origin
const sent=[...trail]
const url=`${origin}${PAID_KEY_DOOR_PATH}?v=${encodeURIComponent(paid.version)}${sent.length>0?`&${PAID_TRAIL_PARAM}=${encodeURIComponent(sent.join('_'))}`:''}`
const askedAt=now()
let answer=null
try{answer=noteApiAnswer(url,await deps.request('door',{name:'net.fetch',args:{url,method:'GET',headers:{'x-eshario-entitlement':proof},timeoutMs:PAID_KEY_DOOR_MS,cache:'no-store'}},{timeoutMs:PAID_KEY_DOOR_MS+PAID_BRIDGE_EXTRA_MS}))}catch{answer=null}
const ms=Math.max(0,Math.min(99_999,Math.round(now()-askedAt)))
let said=null
if(isPlain(answer)&&answer.ok===true&&isPlain(answer.value)){try{said=JSON.parse(String(answer.value.body??''))}catch{said=null}}
const status=isPlain(answer?.value)?Number(answer.value.status)||0:0
if(sent.length>0&&isPlain(answer)&&answer.ok===true&&status>=200&&status<500&&status!==429)trail=trail.filter((one)=>!sent.includes(one))
let kind
if(!isPlain(answer)||answer.ok!==true){doorWord=wordOf(answer?.reason,'no-answer')
kind=isPlain(answer)&&API_NETWORK_REASONS.includes(answer.reason)?(answer.reason==='timeout'?'timeout':'net'):'server'}
else if(status!==200||!isPlain(said)||said.ok!==true){doorWord=wordOf(said?.reason,`http-${status}`)
kind=RULE_STATUSES.includes(status)||status===200?'rule':'server'}
else if(said.version!==paid.version||typeof said.key!=='string'||!KEY_RE.test(said.key)){doorWord='bad-answer'
kind='rule'}
else{doorWord='ok'
return{key:said.key,kind:'ok'}}
reject('door',doorWord)
const name=API_ORIGINS.indexOf(origin)
const error=isPlain(answer)&&answer.ok===true?`http-${status}`:(PAID_TRAIL_ERRORS.includes(answer?.error)?answer.error:'other')
const line=`key.${name}.${attempt}.${ms}.${error}`
if(name>=0&&PAID_TRAIL_RE.test(line))trail=[...trail,line].slice(-PAID_TRAIL_MAX)
return{key:null,kind,status}}
const askDoor=async()=>{const proof=proofNow()
if(proof===null){doorWord='no-proof'
return null}
const label=await labelOf(proof)
if(trailProof!==proof){trail=[]
trailProof=proof}
trailLabel=label
if(!trailRead){trailRead=true
const kept=await storedTrail()
if(label!==null&&kept.label===label)trail=trailOf([...kept.lines,...trail])
else if(kept.any)await door('store.remove',{key:PAID_TRAIL_KEY}).catch(()=>null)}
let origin=apiOrigin()
const used=[origin]
const retried=[]
let key=null
while(doorTries<PAID_KEY_DOOR_TRIES&&!doorDone){await pause()
doorTries+=1
const got=await askAt(origin,proof,doorTries)
doorLastAt=now()
if(got.key!==null){key=got.key
doorSay=null
break}
if(got.kind==='rule'){doorDone=true
doorSay=got.status===401?'rule':'reload'
break}
if(got.kind==='server'){doorSay=doorTries<PAID_KEY_DOOR_TRIES?'server':'reload'
break}
const next=got.kind==='timeout'&&!retried.includes(origin)?origin:API_ORIGINS.find((one)=>!used.includes(one))
if(next===undefined||doorTries>=PAID_KEY_DOOR_TRIES){doorSay=doorTries<PAID_KEY_DOOR_TRIES?'server':'reload'
break}
if(next===origin)retried.push(origin)
else used.push(next)
origin=next
doorSay='net'
try{deps.onDoor?.('net')}catch{/* слово не держит дверь */}}
await keepTrail()
return key}
return{
warm(){if(paid===null||phase==='docked'||warmed!==null)return
warmed=fromCache().catch(()=>null)},
cool(){warmed=null},
async attach(){if(paid===null||torn||phase==='docked')return phase==='docked'
const started=now()
let key=keyNow()
keyFrom=typeof key==='string'&&key!==''?'snapshot':null
if(keyFrom===null&&doorKey!==null&&rightNow()){key=doorKey
keyFrom='door'}
if(keyFrom===null&&doorTries<PAID_KEY_DOOR_TRIES&&!doorDone&&rightNow()){const got=await askDoor()
if(got!==null){doorKey=got
key=got
keyFrom='door'}}
keyed=keyFrom!==null
if(!keyed){phase='no-key'
warmed=null
return false}
let got
try{got=await fetchPiece()}catch(err){reject('fetch',err?.message??String(err))
phase='failed'
return false}
if(got===null){phase='failed'
return false}
const fetched=now()
let text
try{text=await openPiece(subtle,got.bytes,key)}catch{reject('key')
if(keyFrom==='door'){doorKey=null
doorDone=true}
phase='refused'
return false}
const opened=now()
const keep=()=>{if(got.from!=='cache')void door('store.set',{key:PAID_CACHE_KEY,value:{version:paid.version,sha256:paid.sha256,base64:got.base64}}).catch(()=>null)}
if(keyFrom==='door'?!rightNow():keyNow()!==key){reject('right-gone')
if(keyFrom==='door'){doorKey=null
doorDone=true}
keyed=false
phase='no-key'
keep()
return false}
try{const piece=run(text)
if(typeof piece!=='function')throw new Error('no-piece')
torn=true
if(await paid.attach(piece)!==true)throw new Error('attach-refused')
torn=false}catch(err){reject('run',err?.message??String(err))
if(torn)doorSay='reload'
phase='failed'
keep()
return false}
phase='docked'
source=got.from
ms={fetch:fetched-started,open:opened-fetched,run:now()-opened,total:now()-started}
for(const one of readers.splice(0)){try{one()}catch{/* читатель не держит причал */}}
keep()
return true},
get:(rel)=>paid?.get?.(rel)??null,
docked:()=>phase==='docked',
whenReady(fn){if(phase==='docked')fn()
else readers.push(fn)},
status:()=>({build:PAID_DOCK_BUILD,phase,version:paid?.version??null,file:paid?.file??null,bytes:paid?.bytes??null,
key:keyed,keyFrom,door:doorWord,doorOrigin,doorTries,doorSay,trail:[...trail],source,ms,rejects:[...rejects]})}}

};
// src/page/shell.js
__ESB_g[19]=function*(){yield;const{createBridgeClient,checkBridge}=__ESB_x[2];const{isResponse}=__ESB_x[0];const{createAccountProvider}=__ESB_x[10];const{PREMIUM}=__ESB_x[7];const{openAccountDoor,watchAccountDoor}=__ESB_x[11];const{forgetEaLogin}=__ESB_x[12];const{arriveEaLogin}=__ESB_x[5];const{apiUrl,noteApiAnswer,useApiProbe}=__ESB_x[13];const{apiProbeMs,apiProbeOf}=__ESB_x[14];const{createDaySign}=__ESB_x[15];const{readTradeAccess}=__ESB_x[16];const{chooseLocale,currentTimeZone}=__ESB_x[3];const{shellEn,shellRu}=__ESB_x[17];const{createPaidDock,PAID_BRIDGE_EXTRA_MS}=__ESB_x[18];
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const SHELL_BUILD='KPL1-S2'
const SHELL_MARK='data-fut-shell'
const SHELL_FOCUS_MS=5_000
const SHELL_RETRY_MS=60_000
const SHELL_BRIDGE_RETRY_MS=10_000
const LOCKED_WORDS=Object.freeze({bridge:'shell.bridgeSilent',network:'shell.serverSilent',clock:'shell.clockWrong'})
const KEY_WORDS=Object.freeze({'key-net':'shell.keyNetRetry','key-server':'shell.keyServerLater','key-reload':'shell.keyReload','key-rule':'shell.keyNoSub'})
const SILENT_REASONS=Object.freeze(['bridge','network'])
const SIGN_FIRST_MS=30_000
const SIGN_EVERY_MS=30*60_000
const SUMMARY_KEY='collectSummary'
function summaryFrom(saved){if(saved===null||saved===undefined)return true
if(typeof saved!=='object'||Array.isArray(saved))return false
return!Object.hasOwn(saved,SUMMARY_KEY)||saved[SUMMARY_KEY]===true}
const summaryOf=(bridge)=>bridge.request('settings.read').then(summaryFrom,()=>false)
const SHELL_BRIDGE_PREFIX='sh'
const THEME_CSS="eshario-asset:ui/theme.css"
const SHELL_CSS="eshario-asset:ui/shell.css"
function styleText(key){try{return typeof __eshario_assets==='object'&&__eshario_assets!==null?__eshario_assets[key]??'':''}catch{return''}}
const SHELL_TWIN_IDS=64
const SHELL_TWIN_KEY='shell.twins'
function watchTwins(win){const seen=new Map()
let twins=false
let refused=false
win.addEventListener('message',(event)=>{if(event.source!==undefined&&event.source!==win)return
const msg=event.data
if(!isResponse(msg))return
if(msg.ok===true&&msg.value!==null&&typeof msg.value==='object'&&msg.value.reason==='no-token')refused=true
const id=String(msg.id)
const n=(seen.get(id)??0)+1
seen.set(id,n)
if(seen.size>SHELL_TWIN_IDS)seen.delete(seen.keys().next().value)
if(n>=2)twins=true})
return{both:()=>twins&&refused,view:()=>({twins,refused}),
async check(request){if(!twins||refused)return
try{await request('door',{name:'store.get',args:{key:SHELL_TWIN_KEY}})}catch{/* ответ не нужен: важен второй ответ в окне */}}}}
function twinsWordOf(win){let phone=false
try{phone=win.document.documentElement.hasAttribute('data-eshario-host')}catch{/* нет корня: ПК */}
if(!phone)return'shell.twoCopies'
return/Android/i.test(String(win.navigator?.userAgent??''))?'shell.twoCopiesAndroid':'shell.twoCopiesIos'}
function createShellCell({doc,say,onAccount,onRefresh,onCheck,twinsWord='shell.twoCopies'}){let node=null
const styles=[]
const mount=()=>{if(node!==null)return node
for(const key of [THEME_CSS,SHELL_CSS]){const style=doc.createElement('style')
style.textContent=styleText(key)
doc.documentElement.appendChild(style)
styles.push(style)}
node=doc.createElement('div')
node.className='fx-shell-cell'
node.setAttribute(SHELL_MARK,'1')
const text=doc.createElement('span')
text.className='fx-shell-text'
const button=doc.createElement('button')
button.className='fx-shell-button'
button.type='button'
node.append(text,button)
doc.documentElement.appendChild(node)
return node}
let kind=null
const show=(next)=>{const cell=mount()
if(kind===next)return
kind=next
cell.setAttribute(SHELL_MARK,next)
const[text,button]=cell.children
const keyWord=Object.hasOwn(KEY_WORDS,next)?KEY_WORDS[next]:null
const word=Object.hasOwn(LOCKED_WORDS,next)?LOCKED_WORDS[next]:(next==='key-rule'||next==='key-reload'?null:keyWord)
text.textContent=say(next==='twins'?twinsWord:next==='failed'?'shell.paidMissing':keyWord??word??'shell.subscribe')
const toAccount=next==='subscribe'||next==='key-rule'
button.textContent=say(toAccount?'shell.openAccount':word!==null?'shell.checkNow':'shell.refresh')
button.onclick=toAccount?onAccount:word!==null?onCheck:onRefresh}
return{show,kind:()=>kind,
hide(){node?.remove()
for(const style of styles.splice(0))style.remove()
node=null
kind=null}}}
function carryInstrument(win,state){try{Object.defineProperty(win,'__eshario',{configurable:true,enumerable:false,get:()=>state,
set(next){for(const name of Object.getOwnPropertyNames(state)){if(typeof state[name]==='function'&&next&&!(name in next))next[name]=state[name]}
Object.defineProperty(win,'__eshario',{value:next,writable:true,configurable:true,enumerable:false})}})}catch{/* прибор не держит стыковку */}}
function publishInstrument(win,state){const trap=Object.getOwnPropertyDescriptor(win,'__eshario')
if(typeof trap?.set==='function')try{trap.set.call(win,state)}catch{/* ловушка не приняла, имя ставится ниже */}
try{Object.defineProperty(win,'__eshario',{value:state,enumerable:false,configurable:true,writable:true})}catch{win.__eshario=state}}
const noteOf=(state)=>(message)=>{state.errors?.push(String(message))
console.warn('[ESHArio]',message)}
function createShell(deps){const{win,account,dock,state}=deps
const note=noteOf(state)
const setTimer=deps.setTimer??((fn,ms)=>win.setTimeout(fn,ms))
const setEvery=deps.setEvery??((fn,ms)=>win.setInterval(fn,ms))
const now=deps.now??(()=>Date.now())
const open=deps.open??(()=>openAccountDoor(win))
let busy=false
let done=false
let forced=false
let retryArmed=false
let askedAt=-Infinity
let earlyUsed=false
const made=createShellCell({doc:win.document,say:deps.say,twinsWord:deps.twinsWord,onAccount:()=>{void open()},onRefresh:()=>win.location.reload(),onCheck:()=>fromFocus()})
const cell={...made,show:(next)=>made.show(deps.twins?.both?.()===true?'twins':next)}
const armRetry=()=>{if(retryArmed||done)return
retryArmed=true
setTimer(()=>{retryArmed=false
void ask()},SHELL_RETRY_MS)}
const locked=()=>{const reason=account.state?.()?.reason
if(!SILENT_REASONS.includes(reason)){earlyUsed=false
return Object.hasOwn(LOCKED_WORDS,reason)?reason:'subscribe'}
if(!earlyUsed&&!done){earlyUsed=true
setTimer(()=>{void ask()},SHELL_BRIDGE_RETRY_MS)}
return reason}
const decide=async()=>{if(done||busy)return
busy=true
try{await deps.twins?.check?.((method,params)=>deps.bridge.request(method,params))
if(account.state?.()?.reason==='signed-out')void forgetEaLogin(deps.bridge).catch(()=>{})
if(!forced&&account.getPlan()!==PREMIUM){dock.cool?.()
cell.show(locked())
return}
carryInstrument(win,state)
if(await dock.attach()){done=true
cell.hide()
return}
const said=dock.status?.()?.doorSay
cell.show(!forced&&account.getPlan()!==PREMIUM?locked():(Object.hasOwn(KEY_WORDS,`key-${said}`)?`key-${said}`:'failed'))
armRetry()}catch(err){note(`shell decide: ${err?.message??err}`)
cell.show('failed')
armRetry()}finally{busy=false}}
const ask=async()=>{if(done)return
askedAt=now()
try{await account.refresh()}catch{/* ответит следующий вопрос */}
await decide()}
const fromFocus=()=>{if(!done&&now()-askedAt>=SHELL_FOCUS_MS)void ask()}
return{decide,ask,
watch(){win.addEventListener('focus',fromFocus)
win.document.addEventListener('visibilitychange',fromFocus)
setEvery(()=>{if(!done)void ask()},SHELL_RETRY_MS)},
signDay(){if(!deps.sign)return
setTimer(()=>{if(!done)void deps.sign.step()},SIGN_FIRST_MS)
setEvery(()=>{if(!done)void deps.sign.step()},SIGN_EVERY_MS)},
probe(){forced=true
void decide()
return{plan:PREMIUM,docked:dock.docked(),engine:dock.get('automation/sniper.js'),cell:cell.kind()}},
cell}}
const daySignSend=(bridge)=>async(ask)=>{const url=apiUrl(ask.path)
const answer=noteApiAnswer(url,await bridge.request('door',{name:'net.fetch',args:{url,method:ask.method,headers:ask.headers,body:ask.body,timeoutMs:ask.timeoutMs}},{timeoutMs:ask.timeoutMs+PAID_BRIDGE_EXTRA_MS}))
return answer?.ok===true?{status:Number(answer.value?.status)||0,body:typeof answer.value?.body==='string'?answer.value.body:''}:null}
function startShell(win){const state={bridge:'unknown',version:null,panel:'shell',errors:[],shell:SHELL_BUILD}
publishInstrument(win,state)
arriveEaLogin(win)
const note=noteOf(state)
const bridge=createBridgeClient(win,{prefix:SHELL_BRIDGE_PREFIX})
useApiProbe(apiProbeOf((method,params,opts)=>bridge.request(method,params,opts)),apiProbeMs(win))
const clock={now:()=>Date.now()}
const account=createAccountProvider({bridge,clock})
const dock=createPaidDock({request:(method,params,opts)=>bridge.request(method,params,opts),paidKey:(version)=>account.paidKey(version),
proof:()=>account.proof(),rightAlive:()=>account.getPlan()===PREMIUM,onReject:note,
onDoor:(say)=>shell.cell.show(`key-${say}`)})
const locale=chooseLocale(null,win.navigator?.languages,currentTimeZone())
const words=locale==='ru'?shellRu:shellEn
let summaryOn=false
const sign=createDaySign({win,clock,allowed:()=>summaryOn,signedIn:()=>typeof account.proof()==='string',trade:()=>readTradeAccess(win),app:()=>dock.status().version,
send:daySignSend(bridge),
onError:(err)=>note(`day sign: ${err?.message??err}`)})
const twins=watchTwins(win)
const shell=createShell({win,bridge,account,dock,sign,state,twins,twinsWord:twinsWordOf(win),say:(key)=>words[key]??key})
state.codeStatus=()=>dock.status()
state.paidDock=(rel)=>dock.get(rel)
state.paidProbe=()=>shell.probe()
state.plan=()=>account.getPlan()
state.daySign=(opts)=>(opts?.step===true?sign.step():sign.probe())
watchAccountDoor(win)
return Promise.resolve().then(async()=>{const health=await checkBridge(bridge)
if(!health.ok)throw new Error(health.reason)
state.bridge='ok'
state.version=health.version
summaryOn=await summaryOf(bridge)
dock.warm()
await account.refresh()
shell.watch()
shell.signDay()
await shell.decide()}).catch((err)=>{dock.cool()
state.bridge=`failed: ${err?.message??err}`
note(err?.message??err)})}
function bundled(){try{return typeof __eshario_paid==='object'&&__eshario_paid!==null}catch{return false}}
if(bundled())void startShell(window)

};
if(__ESB_login){(function(w,n){try{var s=w.document.currentScript;delete s.esharioToken;s.removeAttribute("data-eshario-token")}catch(e){}try{w.document.documentElement.removeAttribute("data-eshario-inject")}catch(e){}var k="__eshario",t=function(){try{var d=Object.getOwnPropertyDescriptor(w,k);if(d&&d.configurable===true&&d.enumerable===false&&typeof d.set==="function"){delete w[k];return}if(--n>0)w.setTimeout(t,50)}catch(e){}};try{w.setTimeout(t,50)}catch(e){}})(globalThis,20);const l=[0,1,2,3,4,5,6].map((i)=>__ESB_g[i].call(void 0));for(const g of l)g.next();for(const g of l)g.next();return}
// Запуск: шаг первый всем модулям (геттеры, подъём функций), потом тела по порядку браузера.
const __ESB_o=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],__ESB_a=new Set([]),__ESB_c=[];
const __ESB_it=[];for(const i of __ESB_o){const g=__ESB_g[i].call(void 0);__ESB_it[i]=g;g.next()}
const __ESB_w=new Set(__ESB_c),__ESB_ring=()=>{for(const j of __ESB_c)__ESB_r[j]()};
const __ESB_run=(k)=>{for(;k<__ESB_o.length;k++){const i=__ESB_o[k];if(k===0||__ESB_w.has(i)||__ESB_w.has(__ESB_o[k-1]))__ESB_ring();const r=__ESB_it[i].next();if(__ESB_a.has(i))return r.then(()=>__ESB_run(k+1))}__ESB_ring()};
__ESB_run(0);
})();
//# sourceURL=eshario-page-bundle.js
