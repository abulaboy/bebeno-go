/* 首頁「頻道影片」區的資料。
   ch1 = Bebeno 測試頻道（youtube.com/@bebenogo）；ch2 = BEBENO go 正式頻道（youtube.com/@bebeno_go）。
   縮圖上看得到「JIO / Jio」字樣的影片不要放（LiAim4RJWPU、J9WLWaJ_2co 已拿掉）。
   items：{id:'影片ID', zh:'標題', en:'Title'}，新的放最前面；首頁每個頻道最多顯示 6 支。
   首頁先顯示 ch2（《這是哪裡啦？！》主頻道），再顯示 ch1。 */
window.JIO_HOME_VIDEOS = {
  ch1: { url: 'https://www.youtube.com/@bebenogo', name: 'Bebeno 測試頻道',
    items: [
      {id:'BtBS0BVfdRc'},{id:'UNduYRN49L4'},{id:'sYVh3EEfgrM'},{id:'t7eYbwybPiw'},{id:'1DQdu2d5hqI'},{id:'mzGQCLuUkso'}
    ] },
  ch2: { url: 'https://www.youtube.com/@bebeno_go', name: 'BEBENO go・這是哪裡啦？！',
    items: [
      {id:'CqvzYrWWTrw', zh:'世界最北小鎮不能出生也不能死？！挪威朗伊爾城 Longyearbyen（EP.02）', en:'Where on Earth?! EP.02 Longyearbyen, Svalbard, Norway'},
      {id:'WaDQ5LGsaHA', zh:'這是哪裡啦？！EP.01 瓦爾帕萊索 Valparaíso', en:'Where on Earth?! EP.01 Valparaíso, Chile'},
      {id:'4ypTM1-pU10', zh:'這是哪裡啦？！EP.00 烏布 Ubud', en:'Where on Earth?! EP.00 Ubud, Bali'}
    ] }
};
