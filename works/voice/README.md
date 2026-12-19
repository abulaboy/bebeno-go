# 成員打招呼語音

成員介紹頁會自動找這個資料夾裡的音檔，有檔案才會出現「聽 ○○ 打招呼」按鈕。

## 檔名（一定要照這個）

| 成員 | 中文 | 英文 |
|---|---|---|
| Rudy | `rudy_zh.mp3` | `rudy_en.mp3` |
| Kaz | `kaz_zh.mp3` | `kaz_en.mp3` |
| Idn | `idn_zh.mp3` | `idn_en.mp3` |
| Tidal | `tidal_zh.mp3` | `tidal_en.mp3` |

目前有中文、英文兩套，都是用 Kokoro 語音合成（sherpa-onnx 的 kokoro-multi-lang-v1_0）自動產生的，不是真人錄音。

聲音編號：Rudy 中 49／英 16、Kaz 中 52／英 17（語速 0.9）、Idn 中 50／英 18（語速 1.1）、Tidal 中 51／英 14。
2026-12-19 起網站顯示名改成 Kazi／Idhu／Teju，Kaz、Idn、Tidal 三人中英文重新產生：字典加 kazi「kˈɑzi」、idhu「ˈidu」、teju「tˈIʤu」；Teju 中文句直接寫「泰九」讓它照念；英文 Where's 會被跳過，要寫 Where is。
舊字典：Rudy「ɹˈudi」、Kaz「kˈɑz」、Idn「ˈɪdᵊn」、BEBENO「bˈɛbənˌO」（2026-11-24 改名後，Rudy 的中英兩句已用同樣的聲音重新產生）。

## 規格

MP3、單聲道、64～96 kbps、每段 5～10 秒、前後不要留太長空白。

## 台詞（要改台詞請同時改 index.html 的 `jio-m19-voice-script` 裡的 `LINES`）

- **Rudy**（沉穩、愛說「先對齊一下」）：嗨，我是 Rudy，BEBENO go 的小主管。開工之前，我們先對齊一下：今天想看影片、漫畫，還是來玩遊戲？
- **Kaz**（低沉、話少）：嗯。我是 Kazi，高階工程師。話不多，程式會動。
- **Idn**（熱情、開朗）：老闆，你看！我是 Idhu，全端工程師。網站是我一邊吃咖哩一邊做的，慢慢逛喔！
- **Tidal**（挑剔、認真）：我是 Teju，測試員。你說網站沒問題？證據呢？找到錯字記得跟我說。

英文與印地文台詞在 index.html 的 `LINES` 裡。
