# BEBENO go 網站（bebeno-go）

網址：https://bebenogo.com/ （2026-12-19 起正式網址；網域在 Cloudflare，DNS only，repo 的 CNAME 檔別刪；舊網址 abulaboy.github.io/bebeno-go 會自動轉過來）。GitHub Pages 直接發布 `main` 分支，推上去 1～2 分鐘後就會上線。
全程用繁體中文（台灣用語）回覆老闆。

## 開工前

- 這個 repo 是唯一正本。公司電腦、家裡電腦、別的對話都會改它，所以每次開工先 `git fetch` 再從 `origin/main` 開始。
  `C:\AI\JIO公司` 是舊的本機工作資料夾，不是正本，不要從那裡複製 index.html 過來蓋掉。
- 素材都在 Google Drive（電腦上掛在 `H:\我的雲端硬碟`）：
  - `jio company/`：網站相關文件、檢查報告、定裝照
  - `JIO 連載漫畫：棒球員成長故事/`：《時薪三千的唯一魔球》
  - 印度漫畫、Kaz 外傳、《第四落潮》（資料夾名「最偉大的漫畫作品」）放在 `jio company/員工定裝照（影片一律照這個長相）/` 裡面
- 提交身分：`git -c user.name=abulaboy -c user.email=222924039+abulaboy@users.noreply.github.com commit …`

## 網站結構

整個網站是一個 `index.html`（約 1.1 萬行）。每個功能是一個「模組」，各自一段 `<style id="…">` 和 `<script id="…">`，一段接一段貼在檔案裡：

| 模組 id | 做什麼 |
|---|---|
| 檔頭到第 1360 行左右 | 基本版面、首頁、公司簡介、成員、服務、聯絡表單（`MAIL_URL`）、語言切換（繁中／EN） |
| `jio-m3-*` | 茶水間（左下杯子）、logo 連點花瓣、油燈提示 |
| `jio-mod4-cases-*` | 示範案例 |
| `jio-m5-duty-*` | 輪值小助手（右下聊天鈕） |
| `jio-mod6-*` | 公司簡介裡的「客戶規格書與架構深潛」 |
| `jio-m7-*` | 聯絡我們頁的補強 |
| `jio-mod8-*` | 成員介紹的照片牆 |
| `jio-mod11-*` | 專案階段旅程圖（點各階段看負責成員、產出與工時） |
| `jio-m10-journal-*` | 工坊日誌分頁 |
| `jio-m12-*` | 首頁數據區（`.stats`） |
| `jio-m13-*` | 服務與流程 |
| `jio-m14-*` | 頁尾、跳到主要內容、Rudy 導覽（`window.__jioStartTour()` 開始） |
| `jio-mod16-*` | 每日報告分頁（資料在 `reports/reports.js`） |
| `jio-m17-*` | 聯絡頁地址與地圖（台灣） |
| `jio-qa-patch-*`、`jio-r2-patch-*` | 早期的修補樣式（手機面板位置等，用 id 選擇器加 `!important`，優先權很高） |
| `jio-mod18-*` | 作品集：YouTube、連載漫畫書架與閱讀器、接力作品、網頁作品（遊戲、3D、小工具）、員工海報 |
| `jio-m19-voice-*` | 成員介紹頁的打招呼語音：音檔放 `works/voice/<成員>_<語言>.mp3`，有檔案才出現按鈕；台詞在模組的 `LINES`，檔名與規格見 `works/voice/README.md` |
| `jio-m20-news-*` | 首頁「最新動態」公布欄（統計數字下方），資料在 `news.js` |
| `jio-m-social-*` | 頁尾四個社群小圖示（YouTube、IG、TikTok、FB），網址在模組的 `S` |
| `jio-slim-*` | 手機瘦身：導覽列單排、浮動鈕合成一顆、首頁「讓 Rudy 帶你逛」按鈕 |

其他檔案：

- `works/comic/list.js`：漫畫清單；`works/comic/<作品>/<話>/<頁>.jpg`：漫畫頁
- `works/posters/`：員工海報；`works/relay/`：接力作品（`*.html` 是轉址到 LJ_go 的空殼）
- `home/`：首頁「辦公室小劇場」四張小圖（`comic_<員工>.jpg`，寬 760）
- `works/taipower/`：台電會館訂房小幫手的介紹頁、技能 zip、書籤
- `works/apps/<作品>/index.html`：從 claude.ai 成品搬來的單檔網頁作品（注音大冒險、選秀王朝、北海道棒球場走動版）。搬來時拿掉了真實球隊名與小孩名字；棒球場公開版關掉了多人連線與語音（`netStart`、`netStartSelf`、`voToggle` 開頭直接 return）
- `robots.txt`、`sitemap.xml`：給搜尋引擎用；新增獨立頁面時在 sitemap 加一行
- `reports/`：每日報告圖片與 `reports.js`（2026-11-24 舊圖已全部下架，目前清單是空的，頁面顯示「新報告準備中」）
- `apps_script/`：聯絡表單寄信的 Google Apps Script 程式與部署步驟
- `*_sheet.jpg`：四位員工定裝照（茶水間頭像也用它）；`logo.png`：網頁上顯示的 logo（去背透明）；`logo.jpg`：分享預覽圖（og:image，社群不吃透明背景）；兩張都是（2026-11-24 起用老闆提供的 BEBENO go 立體黏土風 logo；另有「BEBENO」無 go 版與金色舞台版，三種都可用，主要用有 go 的這版）；`icon-64.png`、`icon-180.png`：分頁小圖示，由同一張 logo 裁切縮小。不能再有 JIO 字樣
- `map/`：《這是哪裡啦？！》互動地圖專頁，資料在 `map/episodes.json`

## 常見工作怎麼做

### 加一則最新動態（每次更新網站都要做）
在 `news.js` 的 `window.JIO_NEWS` 最前面加一筆 `{d:'YYYY-MM-DD', href:'點了去哪', zh, en}`（印地文已停用，不用再寫 `hi`）。首頁公布欄會依日期由新到舊排，預設顯示 6 則，3 天內的標 NEW。

### 加一集 YouTube 影片
在 `jio-mod18-script` 裡找 `var EPS=[…]`，在最前面加一筆 `{k:'ep4',id:'影片ID'}`（新的在前）。
再到同一段的 `I.zh`、`I.en` 各加 `ep4:'標題'`、`ep4d:'說明'`。
正頻道：BEBENO go（youtube.com/@bebeno_go，《這是哪裡啦？！》）；副頻道：BEBENO 實驗頻道（youtube.com/@bebenogo，收在作品集「頻道影片」的折疊區內）。

### 加一話漫畫
1. 圖一律先轉成 JPG（寬 800、品質約 80）。Drive 上很多是 PNG，不要直接推 PNG。
2. 放到 `works/comic/<作品代號>/<兩位數話數>/<兩位數頁碼>.jpg`，例如 `works/comic/moqiu/09/01.jpg`。
3. 把第 1 頁縮到寬 260 存成同資料夾的 `thumb.jpg`（書架封面）。
4. 在 `works/comic/list.js` 對應作品的 `eps` 加一行 `[話數, 頁數, '標題']`；還沒畫完就加第 4 個值 `1`，卡片會顯示「製作中」。
5. 新作品就在 `JIO_COMICS` 加一個物件（`id`、`dir`、中英 `title`、`desc`、`eps`）。

同一頁有好幾個版本時，挑的順序是：`_修正`／`_文字修正` → `_中文版` → `_v3` → `_v2` → 最新的那張；0 位元組的檔案跳過。
魔球第 2 話 P01～06 沒有「中文版」字樣的原檔對話框是空白的，只能用中文版。

閱讀器的行為：手機左右滑或點兩側翻頁、電腦 ← →、Esc 關閉、最後一頁接下一話、看到哪一頁存在瀏覽器（`localStorage` 的 `jio-comic-pos`）。

### 加一期時事四格
改 `works/comic/news/make.js` 裡的 `STRIPS`（標題、時事一句話、四格對白、表情編號 0 大笑～4 累），跑 `node works/comic/news/make.js` 產生 `p1.png`…，轉成 JPG 放到 `works/comic/news/<話數>/`，再照「加一話漫畫」更新 `list.js`。
人物直接用定裝照裁切；題材挑輕鬆的科技、生活新聞，不碰政治；對白是虛構的，時事那一句要有新聞來源。

### 加一份每日報告
在 `reports/reports.js` 的 `window.JIO_REPORTS` 最前面加一筆（`date`、`quota` 圖、`daily` 圖、中英 `note`），圖片放 `reports/`。
**報告圖一定要用新名稱 BEBENO go 和新 logo 才能上傳；帶「JIO」字樣的舊圖不得放上公開網站。**
報告圖的產生方式：本機 `C:\AI\JIO公司\report\data.json` 改好後跑 `node report/render.js`，再用無頭 Edge 截圖。

### 加一個網頁作品（遊戲、3D、小工具）
在 `jio-mod18-script` 的 `var APPS=[…]` 加一行 `[{zh,en} 名稱, {zh,en} 說明, 網址]`。
claude.ai 的 artifact 網址要登入才能開，能放 GitHub Pages 就放 GitHub Pages。

### 改文字（繁中／英文）
大部分頁面文字在檔頭的 i18n 字典（`data-i18n` 屬性對應的鍵）；各模組自己的文字在模組裡的 `I` 或 `I18N` 物件（`zh`、`en` 兩份都要改）。
印地文 2026-11-24 停用：切換鈕已拿掉，`setLang` 會把舊的 `hi` 設定轉回繁中。程式裡殘留的 `hi` 資料是死碼，不會顯示，新內容不用再寫。
切換語言是改 `<html data-lang>`，模組用 MutationObserver 聽這個屬性重畫文字。

## 規則與地雷

- 新功能做成新模組，貼在檔案最後的 `</body>` 前面；不要整份重新產生 index.html。
  （`C:\AI\JIO公司\build.js` 是很早期用來拼檔的，現在的 index.html 有它沒有的修補，不要再跑它。）
- 全站有一個點擊監聽會攔截帶 `data-k`、`data-m`、`data-t`、`data-go` 屬性的元素，新模組不要用這幾個屬性名。
- 不要用 3D CSS（`preserve-3d`、`perspective`），之前讓預覽卡死過。
- index.html 混用 CRLF 和 LF 換行；用腳本改檔時兩種都要能對到。
- 手機版的面板位置被 `jio-qa-patch`／`jio-r2-patch` 用 id 加 `!important` 鎖住，要改位置得用更高的優先權，或改用別的方式（例如藏按鈕）。
- 圖片推上 GitHub 就永遠留在歷史紀錄裡：只推定稿，先轉 JPG 再推。
- 真實設施名稱可以寫，真實球隊名不要寫。
- 公開版本要遮掉小孩的全名。
- 影片和漫畫裡的四位員工一律照定裝照長相（`*_sheet.jpg`、Drive 的「員工定裝照」資料夾）。

## 測試

本機開一個靜態伺服器指向這個資料夾（例如 `npx http-server -p 8777`，或任何會送出 `.js` 正確類型的伺服器），然後：

- 電腦寬度和手機 375×812 各看一次
- 切繁中／EN 看文字有沒有跟著換
- 主控台沒有錯誤；手機畫面不會左右跑版

推上去之後用 `curl` 或瀏覽器確認正式網站真的更新了（Pages 建置中會短暫回 503）。

## 已決定的方向

- 網站定位：以作品集為主（首頁主按鈕通往作品集）。「示範案例」「服務與流程」留著但不放在選單。
- 名稱：對外一律用「BEBENO go」（2026-11-24 起，因「JIO」與印度公司撞名有侵權疑慮）。網頁、圖片、語音、影片都不能再出現「JIO」。
  例外：程式內部的識別名稱（`jio-m…` CSS 類別、JS 變數、`window.JIO_*`、localStorage 鍵名）訪客看不到，維持原樣，不要改，改了容易壞。雲端「jio company」資料夾、派工技能等內部名稱也不改。
- 地點：據點在台灣，遠端工作室；聯絡地址只寫「台灣（遠端工作室，暫不開放來訪）」，地圖顯示台灣全島。不要再寫印度據點。
- 「印度漫畫」系列保留（是作品內容，不是公司設定）。
- 語言：繁中、英文兩種。
- 聯絡頁：不放電話。輪值小助手與服務時間維持「台灣時間」。
- 公開版的遊戲不放小孩名字（注音大冒險的預設玩家是 PLAYER 1、PLAYER 2）。

- 2026-12-19 晚：首頁只放影片（互動地圖＋最新動態），導覽列只留「首頁」；作品集、籃球隊、探險手冊、茶水間收進「關於 BEBENO 公司」（模組 `jio-m33-*`）；「關於」入口只在頁尾最下面、淡色小字，頁尾連結列不放作品集／聯絡；關於頁最上面有「中年大叔獨自完成、還不成熟」的說明。互動地圖不合併成數字圓點、全螢幕地圖右上不放漫畫書架／探險手冊、PIN 卡片放 Google 地圖＋維基百科（不放漫畫書架）。

## 還沒決定的事（要老闆說了才做）

- 實況選秀 GM、麵包預購小站還連到 claude.ai（卡片上標了「需登入 Claude 帳號」）：
  前者整個遊戲用真實球團來玩；後者要用 Claude 平台的資料庫與登入，搬不過來。

## 籃球隊官網 `team/`（老闆 2026-12-23 指示改版）

- **定位**：做成職業球團官網的樣子（黑底、大字、商品區），內容是虛構的好玩企劃。戰績列有「虛構球隊，純屬好玩」標示，頁尾也寫明，改版時不要拿掉。
- **分頁**（都在 `team/index.html`，用井字號切換）：`#/` 首頁、`#/news`（`#/news/<id>` 內文）、`#/roster`（`#/player/<id>`）、`#/schedule` 賽程戰績＋數據王＋傷兵名單、`#/nights`（`#/nights/<id>`）主題之夜、`#/scout` 球探部、`#/shop`（`#/shop/<id>`）、`#/about`。舊網址 `#news`、`#roster`、`#about`、`#player-migo` 還是會通。
- **資料都在 `team/data.js`**（中英兩份）：`TEAM_PLAYERS`、`TEAM_NEWS`（每則要有 `id`）、`TEAM_STORY`、`TEAM_GAMES`、`TEAM_LEADERS`、`TEAM_INJURY`、`TEAM_SCOUT`、`TEAM_PRODUCTS`、`TEAM_NIGHTS`。改完把 `index.html` 裡 `data.js?v=` 的版本號換掉。戰績不另外存，頁面從 `TEAM_GAMES` 自己算。
- **首頁會自動抓的欄位**：主視覺是 `TEAM_NEWS` 裡第一則有 `big:true` 的新聞，大圖用它的 `hero`（沒寫就用 `img`）、`heroAlt`（圖片說明，中英）、`heroLq`（很小的模糊預覽圖，data URI，大圖載入前先墊著）。新聞卡片標題先用 `zh`／`en` 裡的短標題 `s`，沒寫才用完整標題 `t`（完整標題太長會把卡片撐高）。「下一場」橫條抓 `TEAM_GAMES` 裡第一筆 `open:true`。首頁商店區的三件商品寫死在 `V.home` 的 `picks`（`jersey-migo`、`court-poster`、`migo-ball`），要換就改那一行。
- **主梗**：開季全勝，但每一場都是對手開賽前棄賽（照國際籃球規則記 20:0），所以一場都沒打、沒有球員出手過。之後加比賽就在 `TEAM_GAMES` 加一筆並寫棄賽原因；真的要讓球隊打一場，是老闆才能決定的劇情。
- **球探部**：`TEAM_SCOUT` 是 Rudy 的「全球傳說追蹤名單」。傳說的描述只寫查得到的內容，Rudy 筆記與隊友意見是創作。追蹤照用 `python3 team/tools/sightings.py` 產生（程式畫的，故意很糊，設定是 Kazi 邊跑邊拍）。名單上的人簽下來時，照雲端「BEBENO go 籃球隊_專案資料」的「怎麼加一位新球員」做，並從 `TEAM_SCOUT` 移到 `TEAM_PLAYERS`。
- **球隊商店是概念店**：還沒有真的在賣。標價用「拉度幣」，結帳只會跳出 Ladu 的彩蛋，不收任何資料。不要加姓名、地址、電話、付款欄位；要真的開賣得老闆決定，而且要另外做。商品圖用 `python3 team/tools/crops.py` 從定稿圖裁出來；有正式商品照時用同檔名蓋掉 `team/img/shop/` 裡的圖。球隊帽、紀念 T、Ladu 玩偶三張是 2026-12-23 請 Gemini（Neon）畫的商品圖，原圖在雲端「BEBENO go 籃球隊」資料夾。
- **字型**：數字和英文用 `team/fonts/anek-latin-var.woff2`（Anek Latin，OFL 授權，授權文字在同資料夾）；中文用 Google Fonts 的 Noto Sans TC。
- 不用真實球隊、聯盟、運動品牌的名稱與商標；對手一律用虛構的業餘隊伍。
- **主題之夜**（2026-12-23 下午新增）：`#/nights` 總覽、`#/nights/<id>` 單套詳情，導覽列排在「賽程」和「球探部」中間。資料是 `team/data.js` 最後面的 `TEAM_NIGHTS`（順序就是頁面順序），每筆：`id`、`player`（穿的人）、`product`（商店對應商品 id）、`kit`／`kitS`／`court`／`courtS`（圖），`zh`／`en` 各有 `name`、`when`（登場時機）、`kit:{name,sub,story,d:[三點細節]}`、`court:{name,story,d:[三點]}`。首頁「最新消息」下面的橫向卡片、賽程頁「下一場」的預定場地（該場比賽的 `night`）、商品頁「看這套主題之夜」（商品的 `night`）都從這裡抓。
  - 圖放 `team/img/nights/`：`kit-<id>.jpg` 900×900、`court-<id>.jpg` 1344×756（JPEG 品質 82），另有首頁用的小圖 `kit-<id>-s.jpg` 320、`court-<id>-s.jpg` 672×378。
  - 加一套：畫球衣＋地板各一張 → 照上面規格放圖 → `TEAM_NIGHTS` 加一筆 → `TEAM_PRODUCTS` 加一件 `cat:'special'`、`night:'<id>'` 的球衣 → 換 `data.js?v=`。詳情頁的「0X / 0N」和上一套／下一套會自己算。
  - 畫新圖：請 Gemini（Neon）畫，把現有主場球衣／地板當參考圖附上（先用 Drive 連接器傳成 `REF_xxx.jpg`，再從輸入選單的「雲端硬碟」附進對話），指令裡逐字母寫出球衣上的字，並列出不要的東西（人、商標、其他文字）。花邊避開細長尖葉的扇形（夜視版第二版縮小看像大麻葉，改成刻度線才上架）。原圖與沒採用的版本在雲端「BEBENO go 籃球隊」資料夾的 zip。
- **2026-12-25 更新**：第六位球員 `gevaudan`（熱沃當野獸，64 號；歷史部分只寫查得到的，入隊故事是創作）；主題之夜加到十套（`office`、`post`、`aurora`、`oasis`）。`TEAM_NIGHTS` 多兩個可選欄位：`sheet`（球衣設計稿 1600×1067）、`arena`（整座球館 1600×900），詳情頁自動顯示；商品也可寫 `sheet`。新的 `court-*.jpg` 是 1600×900。加套數時要改介面文字裡的「十套／ten」。球探部的「已簽約」名單寫在 `V.scout` 開頭。六人合照還沒有圖，設定是「拍了四十一次都只有殘影」。
- **隊徽**（2026-12-23 下午）：`team/img/brand/`，都是去背 PNG（由 Gemini 畫的 A1／A2／A3 去白底）。`crest.png` 主隊徽（淺色底用）、`crest-dark.png`／`crest-dark-120.png` 外圈加一圈奶油白描邊（黑底用，頁首頁尾用 120 那張）、`mark.png`／`mark-180.png`／`mark-64.png` 圓形小圖示（分頁小圖示、浮水印）、`wordmark.png`／`wordmark-dark.png`／`wordmark-dark-360.png` 字標（頁尾最下面）。主站的立體黏土 logo 不動。「關於」頁最下面的「識別系統」有三個並排與六個色票。
- **比分條**：頁首上面那條（`#tick`），由 `chrome()` 從 `TEAM_GAMES` 算：最後一場有 `res` 的比賽＋第一筆 `open:true`，不用另外維護。**官方合作夥伴**：頁尾上方四個假贊助，文字在介面文字 `T` 的 `partners`（中英），純文字排版、沒有圖，一看就是玩笑的才可以放。
- **質感**：深色區塊的顆粒是 `--grain`（SVG 雜訊），浮水印是加 `wm` class（淡淡的小圖示），區塊標題左邊的粗線在 `.sec-h h2::before`。不要加進場動畫。

## 互動地圖 PIN 規則（老闆 2026-12-15）

- 地圖上的漫畫圖層已改名「PIN」。PIN 的 Shorts 上架、`map/comics.json` 該筆填好 `shortYoutubeId` 之後才會顯示在地圖上；只做好漫畫、Shorts 還沒上架的，可以先加進 comics.json，但地圖不會顯示（`map/index.html` 載入時會過濾）。點地點後一樣看得到四格漫畫。
- PIN Shorts 上架後要回來把 `shortYoutubeId` 補上，地點才會出現。

## SPOT 景點頁規則（老闆 2026-12-21）

- **文稿來源**：雲端 `H:\我的雲端硬碟\jio company\01_網站作品\網站待上傳\SPOT景點頁` 會陸續出現 Muse 寫的 `SPOT.xx_景點名.md` 文稿。
- **頁面產出**：每日網站更新檢查時，將新的 `.md` 文稿做成獨立一頁景點介紹（含：標題、簡介、冷知識附出處、座標、嵌入該集 YouTube），版面沿用網站現有風格，並同步加入 `sitemap.xml`。
- **入口限制（嚴格遵守）**：
  - **不可放到首頁或主導覽列**：首頁維持只有影片互動地圖，主導覽列不新增入口。
  - **互動地圖進入**：景點頁只從互動地圖（`map/`，`map/spots.json`）上對應的座標點進入。
  - **頁尾低調索引**：在頁尾「關於」區附近放一個不顯眼的「SPOT 景點」索引頁連結（維持淡色小字低調風格），供集中瀏覽所有 SPOT 景點頁。
- **做法（2026-12-21 起）**：文稿複製到 `spot/src/SPOT.xx.md`，在 `spot/extra.json` 補該集的主圖（Wikimedia Commons 檔名）與「世界上類似的地方」3～5 個（名稱、Commons 圖檔名、一句介紹、維基網址；不一定是 SPOT 有做的地方），再跑 `python3 spot/build.py` 產生 `spot/NN.html` 與索引頁 `spot/index.html`；`map/spots.json` 該筆加 `"page": "../spot/NN.html"`，地圖卡片就會出現「看景點介紹頁」按鈕。圖片一律用 Commons 自由授權圖（CC BY／CC BY-SA／公有領域），每張要在 `spot/credits.json` 補「作者、授權」，頁面會自動標示作者＋授權連結＋原檔連結（只寫「出處」不夠，CC 授權要求標作者與授權）；不用有人臉特寫、商標、看板字的圖；文稿要用自己的話寫，不整段照抄來源。老闆要求：稍微美工、至少一張圖（網路圖或我們自己做的圖都可以）、要有「世界上類似的地方」。
- **2026-12-21 晚起（PIN、正片也做）**：員工文稿照雲端「SPOT景點頁/_網頁文稿格式.md」直接寫「主圖」「世界上類似的地方」（正片另有「這集去了哪裡」景點＋餐廳），檔名 `SPOT.xx／PIN.xx／EP.xx_地名.md`。複製到 `spot/src/` 後跑 `python3 spot/build.py`：SPOT→`spot/NN.html`、PIN→`pin/NN.html`（附四格漫畫）、正片→`ep/NN.html`，索引 `spot/index.html` 分正片／SPOT／PIN 三區；`map/spots.json`、`comics.json`、`episodes.json` 各筆加 `page`，三種地圖卡片都會出現紫色「看介紹頁」按鈕。舊稿沒有主圖段落時才用 `extra.json`＋`credits.json`。上線前用 Commons API 驗每張圖存在且為 CC BY／BY-SA／CC0／PD；餐廳沒有自由授權照就不放圖，不可用官網、Google 地圖、IG、部落格或他人影片的畫面。做好的頁面 zip 一份放雲端「SPOT景點頁/網頁成品」。
- **上架後歸檔**：推送上線並確認正式網站（`https://bebenogo.com/`）更新後，將該份 `.md` 文稿移至 `網站待上傳\SPOT景點頁\已上傳\` 子資料夾（已移入者不再重複處理）。

## 2026-12-22 更新（老闆同意）

- **下一站**：`spot/build.py` 會在每一頁介紹（SPOT／PIN／正片，中英文）最後放「下一站」三張卡＋訂閱按鈕：第一張是同系列下一集（最後一集改「從頭看起」），其餘兩張照座標挑最近的已公開介紹頁。只連自家頁面，縮圖用該集 YouTube 縮圖。
- **統計碼**：Cloudflare Web Analytics 那一行每一頁都要有。介紹頁由 `spot/build.py` 的 `BEACON` 自動帶入；新增其他獨立頁面時，把 index.html 最後那行統計碼貼到 `</body>` 前。
- **首頁減重**：導覽列與頁尾用 `logo-120.png`、開場畫面用 `logo-320.png`（`logo.png` 是原檔，別直接放在一進站就會載入的地方）；模組 `jio-m37-lazy-script` 讓帶 `data-jio-lazy` 的圖等到真的顯示才下載；印地文字型已不載入；每日報告圖一律延後載入。
- **首頁介紹文字**：`<meta name="description">`、`og:description` 與 `home.hero.title／desc`（中英）已改成「世界冷門景點互動地圖」的定位，不要再寫回「四位員工的作品集」。
- **手機地圖小色點**（老闆 2026-12-22 同意，會改外觀）：`map/index.html` 的 `dotMode()` 在螢幕寬 640 以下、地圖縮放小於 3 級時，把正片／PIN／SPOT 標籤改成小色點並顯示「放大地圖就會出現集數」提示；放大到 3 級以上恢復集數標籤。電腦版不受影響。這不是合併成數字圓點（那個 12/19 已決定不做）。

## 2026-12-23 更新（老闆要求全站＋頻道體檢，能改的直接改）

- **地圖一開始的視野**：`map/index.html` 的地圖開了 `zoomSnap:0.25`，`overview()` 改用像素邊距去 `fitBounds`（一般螢幕左右 58、上 64、下 30；小地圖 16／22／58），所有標記會排滿地圖框。原本固定留 45% 邊距又只能整數縮放，1920 寬的螢幕上世界只畫 512px、標籤全擠在中間。`isSmallMap()`＝螢幕寬 640 以下，或地圖框本身寬 480 以下（平板直拿時地圖只佔左半邊），小色點規則改用它判斷；一般電腦版還是顯示集數標籤。地圖框底色改成海的顏色（衛星圖時深藍），拉遠時上下不再露出一截灰色。
- **地圖底圖晚一點才加**：`baseStreet` 建立時不再直接 `.addTo(map)`，等資料載入、第一次視野定好後由 `ensureBase()` 加上（資料 2.5 秒沒回來也會先加）；第一次排視野不做動畫（`viewReady` 還是 false 時 `fitBounds` 帶 `animate:false`）。原本會先抓一批「亞洲、縮放 3」的圖磚，半秒後視野一換就作廢：手機開場的圖磚請求 16 張 → 4 張，1366 寬 31 張 → 16 張。以後要在啟動時加別的底圖，一樣等 `viewReady` 之後再加。
- **介紹頁給搜尋與分享用的資料**（訪客看不到）：`spot/build.py` 每頁自動輸出 `og:title／og:description／og:url／twitter:card` 和結構化資料（麵包屑、地點座標；影片要在 `spot/published.json` 登記上架時間才會有影片那一段）。**新影片公開後，在 `spot/published.json` 補一行「影片 ID: 上架時間」再重跑 build**；沒補不會壞，只是少了影片標記。
- **sitemap 自動對齊**：`spot/build.py` 每次跑完會把已公開的介紹頁補進 `sitemap.xml`、把還沒公開的拿掉，不用再手動加（其他獨立頁面還是要手動加一行）。
- **手機上主圖的「照片：作者／授權」**：窄螢幕改成排在地點、座標標籤下面（原本會疊在標籤上）。
- **404 頁**：`404.html`（GitHub Pages 會自動用它）。網址少打 0 或副檔名（`/spot/5`、`/pin/7.html`）會自動帶到正確的介紹頁。連結一律用 `/` 開頭的絕對路徑，因為這一頁會出現在任何網址底下。
- **「關於 BEBENO 公司」分頁列的錯誤**：`jio-m21-script` 的 `hubTexts()` 遇到後來模組加的分頁（工坊日常、作品集、籃球隊、探險手冊）會丟錯誤，從首頁頁尾點「關於」時整條分頁列不會出現。已改成找不到文字就跳過。以後再往 `.jio-hub-tabs` 加分頁，不用動 m21。
- **首頁不再預先下載四張員工定裝照**：`<head>` 裡的 `jio-m38-lazy-style` 讓首頁（body 沒有 `jio-hub-on`）的頭像不帶圖，點進「關於」才下載（省約 370 KB）。首頁如果新增會顯示頭像的東西，class 名稱避開 `avatar`，或把它加進那條規則的例外（像 `jio-m14-avatar`）。
- **「下一站」卡片沒有影片縮圖時**：`spot/build.py` 的 `next_html()` 改用那一頁的主圖（Commons 圖），並在卡片上標「照片：作者／授權／Wikimedia Commons」；有 YouTube 縮圖就照舊。SPOT 介紹頁會比影片早上線，原本下一集的卡片只有一個圖釘佔位。
- **公司簡介最下面那行註記**：`about.note` 從「※ 以上為示範文案，可依實際公司資料替換。」改成「※ 以上為示範文案。」（後半句是留給建站的人看的；Gemini 與 Muse 複查時都以為網站沒做完）。
- **PIN 上架後網站要補的三樣**：`map/comics.json` 的 `shortYoutubeId`、`postUrl`（YouTube 社群貼文網址），和 `spot/published.json` 的上架時間；補完跑 `python3 spot/build.py`。PIN.04 就是漏了這一步，影片 12/20 上架、地圖卻一直沒有。
- YouTube 說明欄、播放清單說明、預設上傳範本裡的網址已全部從 `abulaboy.github.io/bebeno-go` 換成 `bebenogo.com`（2026-12-23）；新影片一律寫 `https://bebenogo.com/map/`。

## 棒球隊官網 `baseball/`（老闆 2026-12-23 指示新增，模式同 team/）

- 入口：「關於 BEBENO 公司」分頁列的「棒球隊」（`jio-m33-script` 的 `EXTRA`），不放首頁與主導覽列。
- 分頁都在 `baseball/index.html`（井字號切換）：`#/`、`#/news(/id)`、`#/roster`、`#/player/id`、`#/schedule`、`#/uniforms(/id)`、`#/ballpark`、`#/shop(/id)`、`#/about`；3D 球場在 `baseball/park/`。
- 資料都在 `baseball/data.js`（中英兩份）：`BB_PLAYERS`、`BB_NEWS`、`BB_GAMES`、`BB_LEADERS`、`BB_UNIFORMS`、`BB_PARK`、`BB_PRODUCTS`、`BB_STORY`。改完換掉 index.html 裡 `data.js?v=`（改 kit.js 就換 `kit.js?v=`）。戰績由 `BB_GAMES` 自動算；「下一場」抓第一筆 `open:true`，`uni` 是當天球衣 id。
- 胸前字沿門襟切成左右兩片（`flat.js` 的 `cut`），不要改回整條橫跨。重出圖後把 index.html 裡 `.webp?v=` 加一。熱身賽設定：每局最多九人上場，對方得分少的局是對方自己喊停，寫比分時要算得通。用字：全像（不用全息）、荷麗節。
- **球員定裝照**（2026-12-25）：`baseball/img/players/<id>.webp`（800 方形）與 `<id>-f.webp`（144 大頭，數據王用），六張同一個深紫棚、穿主場球衣，由 Gemini 畫，原圖在雲端「BEBENO 棒球隊」資料夾。加球員：用「長相＋該背號球衣」的參考圖，在 Gemini 選「建立圖像」工具（用一般對話會很慢或被拒），一次只畫一兩張。籃球隊仍用自己的照片，不要共用。
- **定時公開戰報**：`data.js` 最後的 `BB_LATER`，每筆 `from`（台灣時間）、`d`（對應哪一場）、`game`（比分等欄位）、`news`（整篇新聞）。時間到之前網站照「下一場」顯示，時間到自動變成戰報；原始碼看得到，不要放真的不能先曝光的東西。
- 正面球衣每位球員各一張 `<id>-front-<球員id>.webp`（RUDY 用 `<id>-front`）；`flat.js` 一次全部出圖會吃光記憶體，一套一套跑。
- **球衣圖**（2026-12-25 起）：頁面上的球衣是 `baseball/img/kit/` 的 webp（布料模擬圖），由 `baseball/tools/` 產生，不要手改圖。檔名：`<id>-front`（1000 寬）、`<id>-front-s`（440）、`<id>-back-<球員id>`、`<id>-back-s`、`<id>-a｜b｜c`（細節特寫，說明在 `BB_DETAILS`）。頁面用 `jer(id,'front'|'back',{name:球員id},大圖?)` 取圖。
  - 重出圖：在任一工作資料夾裝 `npm i @resvg/resvg-js`、`pip install opencv-python numpy`，複製 `tools/*` 過去後設 `BB=<repo>/baseball`，依序跑 `node flat.js layers [id…]`（把 `BB_UNIFORMS[].spec` 畫成分層設計圖）→ `python3 cloth.py layers out id…`（算皺褶、光影、布紋、車縫；`QUICK=1` 只出 RUDY）→ `python3 details.py`（切特寫），再把 `out/*.webp`、`det/*.webp` 複製到 `img/kit/`。
  - 加一套球衣：`BB_UNIFORMS` 加一筆（`spec`：底色、滾邊、底紋 mandala/pin/grid/dots、袖口、字樣、號碼色、extra）→ `details.py` 的 `STG`、`C` 補一筆 → 出圖 → index.html 的 `STG` 與 `BB_DETAILS` 補上。加球員要重出每一套的背面。
  - 是電腦模擬圖，不是實體照片，頁面上的說明（`simN`）要留著。
- 隊徽、字標、球場平面圖、其他商品圖還是 `baseball/kit.js` 畫的 SVG；分享預覽圖是 `baseball/img/og.jpg`。
- **奶茶杯抽籤小遊戲**：首頁與關於頁的 `lotBox()`，只有 Rudy、Teju、Idhu、Kazi 抽，外野沒人歸 Ladu、內野沒人空著；評語在 `T` 的 `lotS`。**對手球探報告**：賽程頁，資料在 `BB_OPP`。
- 主場球衣是唯一有實體設計稿的（實際打樣進度要問老闆，沒確認前網站不要寫「已打樣」；設計稿 `baseball/img/home-techflat.jpg`，原稿在雲端「BEBENO 棒球隊」資料夾）；打樣照回來後放 `baseball/img/` 並更新 `home` 的 `real`。
- 主梗：五個人守九個位置、每局奶茶杯抽籤、Ladu 全息投影守三個外野；每場都真的打、還沒贏過，但每場留一個「隊史第一次」（該場的 `first`／`firstN`）。讓球隊贏第一場是老闆才能決定的劇情。
- 球衣背後名字只用 RUDY／TEJU／IDHU／KAZI／MIGO／LADU，不放任何真人或小孩名字。
- 商店是概念店（拉度幣、結帳只有彩蛋、不收資料），規則同籃球隊；「虛構球隊，純屬好玩」不要拿掉。不用真實球隊、聯盟、運動品牌的名稱與商標；對手一律虛構業餘隊伍。
- 球場數字（12,345 人、99／122／99 m、30 m 定位針）寫在 `BB_PARK`，要和 3D 球場一致。

### 3D 球場 `baseball/park/`

- 單檔 `baseball/park/index.html`（three.js 0.149 走 jsDelivr CDN），材質全用 canvas 程式畫，不放圖檔。底部「虛構球場，純屬好玩」不要拿掉。
- 尺寸常數在 `park-main` 開頭：`FD`（界外區寬）、`TEND`／`TU`（下層／上層看台長度）、`fenceR()`（全壘打牆 99–122–99）。走得到哪裡、多高都由 `ground(x,z)` 決定；改看台外型要同時改 `ground()` 和「看台」那段的 `ribbon()`。
- 座椅固定 12,345 張（`want`）；改排距後用 `?shot=1&selftest=1` 看主控台的 seats 數字。
- 文字在 `I.zh`／`I.en`；傳送點在 `WARP`；記分板在 `sbDraw()`／`sbStep()`；燈光三組在 `TOD`。紀錄存 localStorage：`bbn-park-best`、`bbn-park-hr`、`bbn-park-lang`。
- **2026-12-25 改版**：預設黃昏。陰影每個時段只算一次（`shadowMap.autoUpdate=false`，改場景要手動 `needsUpdate`）；觀眾 `crowd()` 電腦 5600／手機 3000／低畫質 1500 人；跑不順會自動降解析度再減觀眾；音效預設關（右上「音效」）。隊友 TEJU／IDHU／KAZI 在場上、三位 Ladu 投影守外野。球隊還沒贏過，`sbStep()` 不讓 BEBENO 領先，劇情改了再拿掉這條限制。傳送點要放在走道或空地，放進座位區鏡頭會被椅背擋住。新鏡頭：`cam=guy|mate|crowd|holo`，`&warp=0~4` 看傳送點。球場頁的六張照片在 `img/park/`，用上面的鏡頭截 1600×900 再縮。
- 測試：`?shot=1&cam=home|center|stands|pin|top|air|chai|tuk|dug&tod=day|dusk|night&ui=0` 直接擺鏡頭截圖；`&act=lap|bathr|hr` 做模擬；`?q=low` 低畫質。headless 直接截 canvas 會空白，一定要帶 `shot=1`。

## 運動設計實驗室 `sports-lab/`（老闆 2026-12-24 指示新增）

- **定位**：深炭灰底色的「美式運動球衣博物館」內層獨立子頁（`sports-lab/index.html`、`sports-lab/data.js`、`sports-lab/assets/<sport>/<id>/`），支援手機 RWD、中英雙語與高畫質放大燈箱。
- **入口限制（嚴格遵守）**：**絕對不要放到最外層首頁主導覽列**；低調入口只放在「作品集 → 品牌設計 → 球衣與球場」區塊底部（模組 `jio-m39-sportslab-*`）與 `/team/` 籃球隊頁尾最下方（按鈕文案：`進入運動設計實驗室 →`）。
- **展櫃功能**：上方分類篩選（全部／籃球／棒球／美式足球／冰球／其他），點選單一球隊可切換檢視「主隊徽（支援 `.svg` 下載）→ 帽徽 → 主客場球衣 → 主題球衣 → 專屬場地／變化款地板」。
- **每日自動同步**：由反重力排程執行 `h:\我的雲端硬碟\anti\scripts\sync_sports.py`，掃描雲端 `H:\我的雲端硬碟\BEBENO_運動設計專區\` 底下五個分類資料夾（`basketball`、`baseball`、`football`、`hockey`、`others`）內的 `<隊伍編號>_<英文短碼>/meta.json`；僅當 `status === "ready"` 且 `id` 尚未出現在 `sports-lab/data.js` 時，自動將 `.png` 壓縮轉為 `.webp`（保留 `.svg` 原檔）、本機無頭瀏覽器驗收無破圖與無 JS 錯誤後推送上線。

## 2026-12-25 更新（互動地圖）

- **SPOT 沒上架不顯示**（老闆指示，取代原本的「製作中」標記）：`map/index.html` 載入 `spots.json` 時，`status` 是 `making` 或 `shortYoutubeId` 沒填的都濾掉，地圖標記、清單、數量都不會出現。影片公開後把該筆改成 `status:"live"` 並填 `shortYoutubeId`，就會自動出現；排程中還沒公開的影片不要先填。介紹頁本身照舊，仍可從 `spot/` 索引頁看。
- **正片的番外影片**：`map/episodes.json` 每集可加 `extras`（`id`、`zh`、`en`、直式 Shorts 加 `short:true`），會列在正片播放器下面。EP.03 放 MV，EP.02 放前導 MV、金字塔鎮與朗伊爾城兩支 Shorts。沒有自己地點的影片（MV、番外）放這裡，不要另開標記。
- **修掉兩個舊錯誤**：`show()` 少宣告 `en`，點正片會丟錯誤、面板打不開；啟動時 `updateLangUI()` 先叫 `overview()` 把網址的 `#` 清掉，`map/#ep03`、`map/#spot-14` 這類連結一律變回總覽。改完地圖要測「點一集正片」和「用 # 直接開」。

## BEBENO 走走 `play/`（老闆 2026-12-25 指示新增）

- https://bebenogo.com/play/ ：3D 遊戲「家裡走走」的公開版，家裡進不去、起點在 BEBENO 公司。`ljgo/` 是完整版的短網址（會進到老闆家，**不要放到網站上的任何連結**）。
- `play/index.html` 由 LJ_go 的 `tools/make_public.js` 產生，**不要在這裡手改**；LJ_go 更新時用它的 `tools/release.sh` 一起更新。
- 入口（老闆 2026-12-25 指定）：「關於 BEBENO 公司」分頁列的「BEBENO 走走」（`jio-m33-script` 的 `EXTRA`），不放首頁導覽列。已開放搜尋、加進 sitemap。
