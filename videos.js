/* 首頁與作品集「頻道影片」區的資料。
   ch2 = BEBENO go 正頻道（youtube.com/@bebeno_go，《這是哪裡啦？！》主頻道）。
   ch1 = BEBENO 實驗頻道（youtube.com/@bebenogo，副頻道／早期測試與實驗短片）。
   縮圖上看得到「JIO / Jio」字樣的影片不要放（LiAim4RJWPU、J9WLWaJ_2co 已拿掉）。
   items：{id:'影片ID', zh:'標題', en:'Title'}，新的放最前面；首頁只顯示正頻道 ch2，副頻道 ch1 收在作品集裡層。 */
window.JIO_HOME_VIDEOS = {
  ch1: { url: 'https://www.youtube.com/@bebenogo', name: 'BEBENO 實驗頻道', nameEn: 'BEBENO Lab Channel',
    items: [
      {id:'BtBS0BVfdRc'},{id:'UNduYRN49L4'},{id:'sYVh3EEfgrM'},{id:'t7eYbwybPiw'},{id:'1DQdu2d5hqI'},{id:'mzGQCLuUkso'}
    ] },
  ch2: { url: 'https://www.youtube.com/@bebeno_go', name: 'BEBENO go・這是哪裡啦？！', nameEn: 'BEBENO go · Where on Earth?!',
    items: [
      {id:'swjxG3PQBjQ', zh:'《你到底在說啥》MV｜Kazi 在萬那杜海邊越聽越糊塗？！（EP.03 番外）', en:'Music Video: Kazi in Vanuatu (EP.03 extra)'},
      {id:'fav4Rf5vJJY', zh:'從海底和活火山口寄明信片？！萬那杜 Vanuatu（EP.03）', en:'Where on Earth?! EP.03 Vanuatu'},
      {id:'CqvzYrWWTrw', zh:'世界最北小鎮不能出生也不能死？！挪威朗伊爾城 Longyearbyen（EP.02）', en:'Where on Earth?! EP.02 Longyearbyen, Svalbard, Norway'},
      {id:'WaDQ5LGsaHA', zh:'這是哪裡啦？！EP.01 瓦爾帕萊索 Valparaíso', en:'Where on Earth?! EP.01 Valparaíso, Chile'},
      {id:'4ypTM1-pU10', zh:'這是哪裡啦？！EP.00 烏布 Ubud', en:'Where on Earth?! EP.00 Ubud, Bali'}
    ] }
};
