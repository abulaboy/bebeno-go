/* 首頁「頻道影片」區的資料。
   ch1 = Bebeno go（youtube.com/@bebenogo）；ch2 = BEBENO go 第二頻道（youtube.com/@bebeno_go）。
   items：{id:'影片ID', zh:'標題', en:'Title'}，新的放最前面；首頁每個頻道最多顯示 6 支。
   ch2 的 items 還是空的：補上影片 ID 後，縮圖會自動出現在首頁。 */
window.JIO_HOME_VIDEOS = {
  ch1: { url: 'https://www.youtube.com/@bebenogo', name: 'Bebeno go',
    items: [
      {id:'sYVh3EEfgrM'},{id:'t7eYbwybPiw'},{id:'1DQdu2d5hqI'},{id:'LiAim4RJWPU'},{id:'mzGQCLuUkso'},{id:'J9WLWaJ_2co'}
    ] },
  ch2: { url: 'https://www.youtube.com/@bebeno_go', name: 'BEBENO go（第二頻道）',
    items: [] }
};
