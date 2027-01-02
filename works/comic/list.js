/* BEBENO go 連載漫畫清單（作品集 → 連載漫畫的書架與翻頁閱讀器讀這份）
 * 加新一話：把圖轉成 JPG 放到 works/comic/<作品代號>/<兩位數話數>/<兩位數頁碼>.jpg，
 *   再做一張 thumb.jpg（第 1 頁縮到寬 260），然後在下面對應作品的 eps 加一行 [話數, 頁數, '標題']。
 *   還在畫的話，加第 4 個值 1（顯示「製作中」）。頁數補齊後把 1 拿掉、更新頁數即可。
 * 標題只寫中文時，英文與印地語畫面會顯示「Ch. N」。
 */
window.JIO_COMICS = [
  {
    id: 'travel', dir: 'works/comic/travel', bilingual: true,
    title: { zh: '《這是哪裡啦？！》冷門旅遊四格', en: 'Where on Earth?! Offbeat Travel Four-Panel' },
    desc: {
      zh: '四位員工先遣查證全球冷門二三線奇特景點：真實票價、超扯規定與辦公室吐槽，一集一個秘境。',
      en: 'The four employees scout offbeat hidden-gem towns around the world: real facts, quirky rules and office banter.'
    },
    eps: [      [1, 2, '美國阿拉斯加・惠提爾：全鎮 272 人住同一棟大樓？！', 0, 'Whittier, Alaska: Almost the Whole Town Lives in One Building?!'],
      [2, 2, '澳洲・庫伯佩迪：外面飆 45 度乾脆住地底，半夜還在沙漠打夜光高爾夫？！', 0, 'Coober Pedy, Australia: 45°C Outside, Underground Homes & Glow-in-the-Dark Golf?!'],
      [3, 2, '荷比邊界・巴勒小鎮：客廳跨兩國、服飾店拉封鎖線只開一半？！', 0, 'Baarle, BE/NL: Living Rooms Split by Borders & a Shop Half-Closed?!'],
      [4, 2, '美國內布拉斯加州・莫諾威：全鎮只剩 1 人，自己當鎮長發酒牌給自己？！', 0, 'Monowi, Nebraska: Town of 1—Mayor, Bartender & Librarian All in One?!'],
      [5, 2, '挪威・朗伊爾城：全島禁止養貓？！出門前還得先檢查「嚇熊裝備」', 0, 'Longyearbyen, Svalbard: Cats Are Banned & You Carry Bear Deterrents?!'],
      [6, 2, '美國・羅伯茲角：小學只剩 5 人、去上學每天竟要過 4 次國界？！', 0, 'Point Roberts, WA: A 5-Student School & Crossing 4 Borders Just to Study?!'],
      [7, 2, '日本・名頃村：真人不到 30 人，全村竟住著超過 350 尊稻草人？！', 0, 'Nagoro, Japan: Fewer Than 30 Humans—and Over 350 Life-Sized Scarecrows?!'],
      [9, 2, '納米比亞・卡曼斯科：百年前富到蓋保齡球館的鑽石鎮，如今沙丘直接淹進客廳？！', 0, 'Kolmanskop, Namibia: A Boomtown with a Bowling Alley—Now Buried Inside by Sand Dunes?!'],
      [8, 2, '秘魯・瓦卡奇納：藏在百米沙漠正中央的翡翠綠洲村，常住居民只有約 100 人？！', 0, 'Huacachina, Peru: A Real Desert Oasis Town of ~100 Residents Surrounded by Giant Dunes?!'],
      [10, 2, '阿曼・米斯法阿爾阿布里因：沙漠懸崖上的千年泥磚村，靠 2000 年免電古水道種出香蕉林？！', 0, 'Misfat Al Abriyyin, Oman: A Cliffside Mud-Brick Village Fed by 2,000-Year-Old Gravity Canals?!'],
      [11, 2, 'PIN.11 × EP.03 萬那杜：海下 3 公尺寄明信片，走路去活火山看岩漿？！', 0, 'PIN.11 × EP.03 Vanuatu: Mailing Postcards 3m Underwater & Walking to a Live Volcano?!'],
      [12, 2, '德國・訥德林根：全鎮蓋在 1500 萬年前隕石坑！教堂牆壁裡藏了 7.2 萬噸真鑽石？！', 0, 'Nördlingen, Germany: A Medieval Town Inside a 15M-Year-Old Meteorite Crater—With 72,000 Tons of Diamonds?!'],
      [13, 2, '印度・農格里亞特：不用鋼筋水泥、直接用樹根「種」出雙層吊橋？！越走越堅固長逾兩百年！', 0, 'Nongriat, India: A Two-Story Bridge Literally Grown From Living Tree Roots—Getting Stronger for 200+ Years!'],
      [14, 2, '貝寧・甘維埃：沒有馬路沒有車、兩萬多人住湖心木樁屋？！連小學生上學都自己划獨木舟！', 0, 'Ganvié, Benin: 20,000+ People Living on Lake Stilts With Zero Roads—Even Kids Paddle to School!'],
      [15, 2, '哥倫比亞・聖克魯斯島：不到 2 座足球場大的珊瑚小島，竟住數百人還零蚊子、零汽車？！', 0, 'Santa Cruz del Islote: < 2 Soccer Fields, Packed With Hundreds, Zero Cars!'],
      [16, 2, '西班牙・塞特尼爾：抬頭就是百萬噸巨石屋頂？！整條街直接塞進峽谷岩壁底下的白色山城', 0, 'Setenil de las Bodegas: Streets Built Directly Under Giant Canyon Boulders!'],
      [17, 2, '日本・青ヶ島：地址寫著東京都，卻只有 160 人住在「雙層火山口」裡？！', 0, 'Aogashima, Tokyo: ~160 People Living Inside a Double Volcano!'],
      [18, 2, '美國密西根・麥基諾島：禁止汽車上島超過 128 年？！連快遞都靠馬車與腳踏車', 0, 'Mackinac Island, USA: Cars Banned Since 1898—Even Deliveries Run by Horse!'],
      [19, 2, '土耳其・庫什科伊「鳥語村」：講話不用嘴？！全村靠吹口哨隔山聊天五公里', 0, 'Kuskoy, Turkey: The Bird Village Where Locals Whistle Conversations 5 km Across Valleys!'],
      [20, 2, '紐西蘭・旺加莫莫納：不滿改劃區就宣布獨立？！159人小鎮連山羊與貴賓犬都當過總統', 0, 'Whangamomona, NZ: The 159-Person Republic That Elected a Goat and a Poodle as President!'],
      [21, 2, '烏拉圭・卡波波洛尼奧：沒電網沒自來水、私家車也禁入？！要搭巨型沙丘卡車才能到的海獅秘境', 0, 'Cabo Polonio, Uruguay: No Power Grid, No Paved Roads—A Sea Lion Village Reached Only by 4x4 Dune Truck!'],
      [22, 2, '塞內加爾・法久特：整座島全用貝殼堆成？！零汽車還跨宗教共用墓園', 0, 'Fadiouth, Senegal: An Island Built of Seashells—Zero Cars & Shared Cemetery!'],
      [23, 2, '愛沙尼亞・基赫努島：阿嬤穿條紋裙騎重機邊車？！歐洲最後「女生當家」秘境小島', 0, 'Kihnu, Estonia: Grandmas Ride Sidecars in Striped Skirts on Europe\'s Last Matriarchal Island!'],
      [24, 2, '亞塞拜然・納夫塔蘭：全身泡進黑漆漆「原油」浴缸？！每次限泡10分鐘的全球唯一石油溫泉', 0, 'Naftalan, Azerbaijan: Bathing in Pitch-Black Crude Oil?! The World\'s Only 10-Minute Oil Spa'],
      [25, 2, '加拿大・邱吉爾鎮：全鎮車門故意不上鎖？！只為躲北極熊，還有「北極熊監獄」', 0, 'Churchill, Canada: Why Everyone Leaves Car Doors Unlocked?! Plus a Real "Polar Bear Jail"'],
      [26, 2, '義大利・維加內拉：冬天 83 天照不到太陽？！全村直接上山裝一片 40 平方公尺巨鏡', 0, 'Viganella, Italy: No Sun for 83 Winter Days?! So They Put a Giant Mirror on the Mountain'],
      [27, 2, '智利南極・星星村：想長住竟要先割掉盲腸？！只有 80 人留守的南極郵局小鎮', 0, 'Villa Las Estrellas, Antarctica: Residents Must Remove Their Appendix?! A Town of 80'],
      [28, 2, '密克羅尼西亞・雅浦島：錢太重搬不動？！全島拿 4 噸巨石當比特幣，沉進海底照樣花', 0, 'Yap, Micronesia: Money Too Heavy to Lift?! 4-Ton Stones Spent Even Under the Sea'],
      [29, 2, '羅馬尼亞・圖爾達鹽礦：地下 120 公尺竟蓋了摩天輪？！二戰防空洞＆起司倉庫變身科幻地下樂園', 0, 'Salina Turda, Romania: A Ferris Wheel 120m Underground?! Ancient Salt Mine Turned Theme Park'],
      [30, 2, '韓國・新安紫島：穿紫色進島竟然 0 元？！全村屋頂木橋連白飯全塗紫的百人漁村', 0, 'Purple Island, South Korea: Free Entry If You Wear Purple?! The All-Purple Fishing Village'],
      [31, 2, '埃及・錫瓦綠洲：下雨會融化的鹽巴城堡？！跳進沙漠翡翠鹽湖不會游泳也沉不下去', 0, 'Siwa Oasis, Egypt: A Salt-Mud Castle That Melts in Rain?! Float Effortlessly in Desert Salt Lakes'],
      [32, 2, '荷屬沙巴島：世界最短 400 公尺機場跑道，兩端就是懸崖和大海？！', 0, 'Saba Island: World\'s Shortest 400m Runway Perched Between Sea Cliffs?!'],
      [34, 2, '智利・奇洛埃島：16座世界遺產木教堂零鐵釘？！當地搬家竟然把整棟房子拖下海', 0, 'Chiloé Island, Chile: 16 Zero-Nail Churches & Houses Towed Across the Sea?!'],
      [36, 2, '哈薩克・凱恩迪湖：水面像枯木墓園，水底竟然藏著百年不腐的綠色森林？！', 0, 'Kaindy Lake, Kazakhstan: Bleached Trunks Above—A 100-Year-Old Green Forest Underwater?!'],
      [37, 2, '波蘭・蘇沃紹瓦：全村數千人全住同一條 9 公里馬路？空拍像巨型彩色葉片！', 0, 'Suloszowa, Poland: Thousands Living Along One 9 km Street?!'],
      [39, 2, '美國・綠堤：全鎮禁手機 Wi-Fi，連微波爐都要關鐵籠的零訊號小鎮！', 0, 'Green Bank, USA: The No-Signal Town Where Even Microwaves Go in Cages!'],
      [40, 2, '摩洛哥・伊夫蘭：非洲居然下大雪還曾冷到 -23.9°C？！藏在北非山區的歐式小瑞士', 0, 'Ifrane, Morocco: Africa\'s Coldest Town (-23.9°C) With Snow & Alpine Roofs!'],
      [42, 2, '澳洲・豪勳爵島：全島同時只准400名遊客？！零手機訊號、還能徒手餵大魚', 0, 'Lord Howe Island, Australia: Capped at 400 Tourists & Zero Cell Signal!'],
      [44, 2, '墨西哥・皇家十四：進城唯一馬路是 2.3 公里單線黑隧道？！出洞秒穿沙漠銀礦鬼鎮', 0, 'Real de Catorce, Mexico: A 2.3 km One-Lane Tunnel Into a Desert Silver Ghost Town!'],
      [45, 2, '伊朗・馬蘇雷：踩在別人家屋頂上逛街？！全村禁車的千年階梯山城', 0, 'Masuleh, Iran: Your Neighbor\'s Roof Is Literally Your Street! A 1,000-Year Car-Free Cliff Village'],
      [46, 2, '維德角・火山口村：整座村蓋在活火山口裡？！熔岩淹村後又搬回去種葡萄釀酒', 0, 'Chã das Caldeiras, Cabo Verde: A Village Inside an Active Volcano Crater! Rebuilt on Lava to Grow Wine'],
      [47, 2, '法羅群島・加薩達魯爾：16人懸崖村2004年才有路！瀑布還會被風吹上天', 0, 'Gásadalur, Faroe Islands: A 16-Person Cliff Village With No Road Until 2004'],
      [48, 2, '印尼・瓦雷博：爬山3小時才到！雲端只有7棟五層樓高的圓錐茅屋', 0, 'Wae Rebo, Indonesia: A 3-Hour Jungle Climb to 7 Five-Story Cone Huts'],
      [49, 2, '厄瓜多・弗雷里安納島：寄信不用貼郵票！靠木桶傳了230年的海邊郵局', 0, 'Floreana, Ecuador: Zero Stamps! A 230-Year-Old Barrel Post Office'],
      [50, 2, '美國・蘇派村：大峽谷底沒有馬路！全美唯一靠騾子隊每天送信的200人秘境村', 0, 'Supai, Arizona: Zero Roads in the Grand Canyon! America\'s Last Mule-Mail Village'],
      [53, 2, '阿曼／阿聯・馬德哈與納赫瓦：國中有國裡面又有國？！開車五分鐘連跨三層國界卻零海關', 0, 'Madha & Nahwa, Oman/UAE: A Country Inside a Country Inside a Country — With Zero Checkpoints!'],
      [58, 2, '日本・南大東島：搭船登島要先被「吊車夾進鐵籠」？！整座島每年還在偷偷往沖繩漂移', 0, 'Minamidaitojima, Japan: Hoisted Ashore in a Crane Cage?! An Island Drifting 7cm Every Year'],
      [59, 2, '肯亞・拉穆古城：全鎮禁行汽車！連垃圾車都靠 3,000 頭驢子代班，島上還有專屬「驢子醫院」？！', 0, 'Lamu Old Town, Kenya: Zero Cars Allowed! 3,000 Donkeys Haul Everything—With Their Own Hospital?!']
    ]
  },
  {
    id: 'news', dir: 'works/comic/news',
    title: { zh: 'BEBENO go 時事四格', en: 'BEBENO go News Four-Panel', hi: 'BEBENO go समाचार चार-पैनल' },
    desc: {
      zh: '四位員工聊這週的新聞，一篇四格。人物用定裝照，對白是虛構的。',
      en: "The four employees chat about this week's news, four panels each. Portraits are the official ones; the dialogue is fiction.",
      hi: 'चारों कर्मचारी इस हफ़्ते की ख़बरों पर बात करते हैं, हर कॉमिक में चार पैनल। संवाद काल्पनिक हैं।'
    },
    eps: [
      [1, 3, '2026 年 11 月第 2 週：AI 家電、輪子機器人、新模型'],
      [2, 3, '2026 年 11 月第 3 週：晶圓電鍋、遊戲流感假單、機背小螢幕 Vibe-Code']
    ]
  },
  {
    id: 'kid',
    title: { zh: 'BEBENO go 員工長篇漫畫《小時候》', en: 'BEBENO go staff comic: "When We Were Kids"', hi: 'BEBENO go स्टाफ कॉमिक: "बचपन"' },
    desc: {
      zh: 'Tidal 在辦公室翻出一張泛黃的舊照片，四位員工一起回想小時候。畫：Kaz（2026-11-09）',
      en: 'Tidal finds a faded old photo and the four look back on their childhood. Art: Kaz (2026-11-09)',
      hi: 'Tidal को एक पुरानी तस्वीर मिलती है और चारों अपना बचपन याद करते हैं। चित्र: Kaz'
    },
    eps: [{ no: 1, t: '小時候', pages: [1, 2, 3, 4, 5, 6].map(function (i) { return 'works/comic/kid_P0' + i + '.jpg'; }), thumb: 'works/comic/kid_thumb.jpg' }]
  },
  {
    id: 'moqiu', dir: 'works/comic/moqiu', chars: true,
    title: { zh: '《時薪三千的唯一魔球》', en: '"The Three-Thousand-an-Hour Magic Pitch"', hi: '"तीन हज़ार प्रति घंटे वाली जादुई गेंद"' },
    desc: {
      zh: '連載漫畫・棒球員成長故事。白天低調領時薪的投手，深夜裂隙出現時才露出真本事。',
      en: 'A baseball growth story. A low-key pitcher clocks in for hourly pay by day and reveals his real power when a rift opens at night.',
      hi: 'बेसबॉल कॉमिक। दिन में शांत गेंदबाज़, रात में दरार खुलने पर असली ताकत।'
    },
    eps: [
      [1, 6, '時薪三千的唯一魔球'],
      [2, 16, '接不住的捕手與不加班主義'],
      [3, 16, '帳單來了'],
      [4, 16, '交流賽'],
      [5, 16, '那球速不對勁'],
      [6, 16, '沉睡的迷宮'],
      [7, 16, '半價便當'],
      [8, 16, '捕手手套裡的秘密'],
      { no: 'SP', t: '番外：勁敵・白銀聖夜', pages: [1, 2, 3, 4, 5, 6, 7].map(function (i) { return 'works/comic/ch2_P0' + i + '.jpg'; }), thumb: 'works/comic/ch2_thumb.jpg' }
    ]
  },
  {
    id: 'tide', dir: 'works/comic/tide', cover: 'works/comic/tide/cover.jpg',
    title: { zh: '《第四落潮》', en: '"The Fourth Ebb Tide"', hi: '"चौथा भाटा"' },
    desc: {
      zh: '四位員工接力創作的長篇奇幻漫畫，油畫風格。',
      en: 'A long-form fantasy comic created in relay by the four employees, painted in an oil style.',
      hi: 'चारों कर्मचारियों का रिले में बनाया लंबा फ़ैंटेसी कॉमिक।'
    },
    eps: [
      [1, 18, '第 1 話'],
      [2, 18, '第 2 話'],
      [3, 2, '第 3 話', 1]
    ]
  },
  {
    id: 'india', dir: 'works/comic/india',
    title: { zh: 'BEBENO go 印度漫畫', en: 'BEBENO go India Comics', hi: 'BEBENO go भारत कॉमिक्स' },
    desc: {
      zh: '四位員工逛印度：俗語、神話、民間故事，一話講一個。',
      en: 'The four explore India: one saying, myth or folk tale per chapter.',
      hi: 'चारों भारत घूमते हैं: हर अध्याय में एक कहावत, पौराणिक कथा या लोककथा।'
    },
    eps: [
      [1, 18, 'Jugaad 俗語'],
      [2, 15, '象頭神甘尼薩'],
      [3, 15, '阿克巴與比爾巴：烏鴉'],
      [4, 15, '特納利拉曼：空白的畫'],
      [5, 15, '五卷書：獅子與兔子'],
      [6, 15, 'Timepass 俗語'],
      [7, 15, '五卷書：猴子與鱷魚'],
      [8, 15, '阿克巴與比爾巴：遠處的火'],
      [9, 15, '羅摩衍那 第 1 集'],
      [10, 15, '羅摩衍那 第 2 集'],
      [11, 15, 'Kal se pakka 俗語'],
      [12, 6, '胡里節：普拉赫拉德']
    ]
  },
  {
    id: 'kaz', dir: 'works/comic/kaz',
    title: { zh: 'Kaz 外傳', en: 'Kaz Side Stories', hi: 'Kaz की कहानियाँ' },
    desc: {
      zh: 'Kaz 帶大家回哈薩克：草原、金雕、蘋果的故鄉。',
      en: 'Kaz takes everyone home to Kazakhstan: the steppe, golden eagles and the birthplace of the apple.',
      hi: 'Kaz सबको कज़ाख़स्तान ले जाता है: घास के मैदान, सुनहरे बाज़ और सेब का जन्मस्थान।'
    },
    eps: [
      [1, 16, '阿爾達爾・克瑟的破大衣'],
      [2, 16, '金雕獵人'],
      [3, 16, '蘋果之父'],
      [4, 8, '黃金人', 1]
    ]
  },
  {
    id: 'wujuan', dir: 'works/comic/wujuan',
    title: { zh: '《五卷書》四格漫畫', en: 'Panchatantra Four-Panel Comics' },
    desc: {
      zh: '印度經典寓言《五卷書》，四位員工用四格漫畫一集講一個故事。',
      en: 'Classic Indian fables from the Panchatantra, one story per episode, told in four-panel comics by the four employees.'
    },
    eps: [
      [1, 4, '披著虎皮的驢子'],
      [2, 4, '豺狼與戰鼓'],
      [3, 4, '藍胡狼'],
      [4, 2, '貪心的小狗'],
      [5, 2, '三個騙子與小山羊'],
      [6, 2, '老虎、旅人與聰明狐狸'],
      [7, 2, '三條魚的選擇'],
      [8, 2, '愛唱歌的驢子'],
      [9, 2, '猴子與兩隻貓'],
      [10, 2, '雙頭鳥的教訓'],
      [11, 2, '小麻雀智勝大象'],
      [12, 2, '烏鴉與毒蛇'],
      [13, 2, '大象與老鼠群'],
      [14, 2, '四個好朋友'],
      [15, 2, '婆羅門的白日夢'],
      [16, 2, '猴子與楔子'],
      [17, 2, '說話的山洞'],
      [18, 2, '愛講話的烏龜'],
      [19, 2, '猴子與鱷魚'],
      [20, 2, '聰明小兔與愚蠢獅子'],
      [21, 2, '國王與傻瓜猴子'],
      [22, 2, '忠誠的貓鼬'],
      [23, 2, '兩個朋友與熊'],
      [24, 2, '吃鐵的老鼠'],
      [25, 2, '三條魚的選擇'],
      [26, 2, '愛唱歌的驢子'],
      [27, 2, '小羊與三個騙子'],
      [28, 2, '大象與老鼠群'],
      [29, 2, '猴子與兩隻貓'],
      [30, 2, '國王與傻瓜猴子'],
      [31, 2, '雙頭鳥的教訓'],
      [32, 2, '小麻雀智勝大象'],
      [33, 2, '忠誠的貓鼬'],
      [34, 2, '兩個朋友與熊'],
      [35, 2, '烏鴉與毒蛇'],
      [36, 2, '四個好朋友'],
      [37, 2, '婆羅門的白日夢'],
      [38, 2, '吃鐵的老鼠'],
      [39, 2, '猴子與楔子'],
      [40, 2, '聰明的小兔子智勝獅子'],
      [41, 2, '麻雀與淋雨的猴子'],
      [42, 2, '老虎、婆羅門與胡狼'],
      [43, 2, '白鶴與貓鼬']
    ]
  },
  {
    id: 'suyu', dir: 'works/comic/suyu',
    title: { zh: '印度俗語四格漫畫', en: 'Indian Sayings Four-Panel Comics' },
    desc: {
      zh: '一集一句印度俗語，用辦公室小故事和四格漫畫講給你聽。',
      en: 'One Indian saying per episode, explained through office stories in four-panel comics.'
    },
    eps: [
      [1, 2, '不會跳舞，怪院子歪'],
      [2, 2, '駱駝嘴裡一粒孜然'],
      [3, 2, '小偷反罵警察'],
      [4, 2, '牆也有耳朵'],
      [5, 2, '小偷的鬍子裡有根稻草'],
      [6, 2, '餵公牛，來頂我啊'],
      [7, 2, '沒有竹子，就吹不成笛子'],
      [8, 2, '寧可掉層皮，也不願掉一毛錢'],
      [9, 2, '盲人國裡的獨眼龍為王'],
      [10, 2, '貓兒走運，吊籃剛好斷掉'],
      [11, 2, '遠處的鼓聲聽起來比較好聽'],
      [12, 2, '金匠敲百下，不如鐵匠敲一下'],
      [13, 2, '駱駝嘴裡的一粒孜然'],
      [14, 2, '做好事就丟進河裡'],
      [15, 2, '聊勝於無'],
      [16, 2, '被子有多長，腳就伸多長'],
      [17, 2, '對水牛吹笛子'],
      [18, 2, '挖開一座山，只跑出一隻小老鼠'],
      [19, 2, '從天上掉下來，卻卡在棗椰樹上'],
      [20, 2, '老王賣瓜，自賣自誇'],
      [21, 2, '黑字看起來像水牛'],
      [22, 2, '真金不怕火煉'],
      [23, 2, '種瓜得瓜，種豆得豆'],
      [24, 2, '麻雀吃光田穀才後悔'],
      [25, 2, '被牛奶燙過，連涼奶也要吹'],
      [26, 2, '進退兩難（前有井，後有溝）'],
      [27, 2, '貓兒走運，吊籃剛好斷掉'],
      [28, 2, '從天上掉下來，卻卡在棗椰樹上'],
      [29, 2, '遠處的鼓聲聽起來比較好聽'],
      [30, 2, '金匠敲百下，不如鐵匠敲一下'],
      [31, 2, '老王賣瓜，自賣自誇'],
      [32, 2, '對水牛吹笛子'],
      [33, 2, '駱駝嘴裡的一粒孜然'],
      [34, 2, '黑字看起來像水牛'],
      [35, 2, '真金不怕火煉'],
      [36, 2, '做好事就丟進河裡'],
      [37, 2, '種瓜得瓜，種豆得豆'],
      [38, 2, '麻雀吃光田穀才後悔'],
      [39, 2, '聊勝於無'],
      [40, 2, '駱駝嘴裡的一粒孜然（續篇）'],
      [41, 2, '被熱奶燙過，連涼奶都要吹'],
      [42, 2, '猴子哪懂得生薑的滋味'],
      [43, 2, '從天上掉下來，卻卡在椰棗樹上'],
      [44, 2, '在燒傷上灑鹽（傷口上灑鹽）'],
      [45, 2, '溺水者連稻草都要抓']
    ]
  }
];
