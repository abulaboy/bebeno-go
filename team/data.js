/* BEBENO go 籃球隊的資料。
   新增球員：在 TEAM_PLAYERS 加一筆；新增球隊消息：在 TEAM_NEWS 最前面加一筆（新的在前）。
   文字一律 zh、en 兩份。 */
window.TEAM_PLAYERS = [
  {id:'rudy', num:7, color:'#e8782a', img:'img/pop-rudy.jpg', kit:'home',
   name:{zh:'Rudy',en:'Rudy'}, pos:{zh:'控球後衛',en:'Point Guard'},
   nick:{zh:'橘色閃電',en:'Orange Flash'},
   stats:[[{zh:'每場助攻',en:'Assists/G'},'9.1'],[{zh:'每場分派任務',en:'Tasks assigned/G'},'27'],[{zh:'打翻咖啡次數',en:'Coffee spills'},'3']],
   bio:{zh:'球隊隊長兼小主管。開賽前一定先開會對齊戰術，然後一邊擦打翻的咖啡一邊上場。',en:'Captain and team lead. Always holds a strategy sync before tip-off, then plays while wiping up spilled coffee.'}},
  {id:'teju', num:3, color:'#6b2d6b', img:'img/pop-teju.jpg', kit:'home',
   name:{zh:'Teju',en:'Teju'}, pos:{zh:'大前鋒',en:'Power Forward'},
   nick:{zh:'紫色老將',en:'The Purple Veteran'},
   stats:[[{zh:'每場籃板',en:'Rebounds/G'},'11.4'],[{zh:'鬍子造型維護時間',en:'Mustache grooming'},'45 min'],[{zh:'場邊人生道理',en:'Life lessons shared'},'∞']],
   bio:{zh:'隊上最資深的球員，籃板球跟人生經驗一樣多。暫停時間大家都圍著他聽故事。',en:'The most senior player, with as many rebounds as life stories. Every timeout turns into story time.'}},
  {id:'idhu', num:11, color:'#3f8a4a', img:'img/pop-idhu.jpg', kit:'away',
   name:{zh:'Idhu',en:'Idhu'}, pos:{zh:'得分後衛',en:'Shooting Guard'},
   nick:{zh:'綠色程式手',en:'The Green Coder'},
   stats:[[{zh:'三分命中率',en:'3PT%'},'41.2%'],[{zh:'每場寫出程式行數',en:'Lines of code/G'},'1,024'],[{zh:'眼鏡被撞歪次數',en:'Glasses knocked askew'},'6']],
   bio:{zh:'隊上的工程師，投籃前會先在腦中算好拋物線。出手很準，但眼鏡常常被撞歪。',en:'The team engineer, who calculates the arc in his head before every shot. Deadly accurate, though his glasses keep getting knocked askew.'}},
  {id:'kazi', num:18, color:'#1f4f7a', img:'img/pop-kazi.jpg', kit:'away',
   name:{zh:'Kazi',en:'Kazi'}, pos:{zh:'小前鋒',en:'Small Forward'},
   nick:{zh:'藍帽遊俠',en:'The Blue-Hat Ranger'},
   stats:[[{zh:'每場抄截',en:'Steals/G'},'2.3'],[{zh:'帽子掉落次數',en:'Hat drops'},'0'],[{zh:'跑過的國家',en:'Countries visited'},'12']],
   bio:{zh:'從不脫帽的神祕前鋒，跑遍世界各地找新戰術。帽子從來沒有在比賽中掉下來過。',en:'A mysterious forward who never takes off his hat and travels the world for new plays. The hat has never fallen off mid-game.'}},
  {id:'migo', num:8, color:'#cfd6db', img:'img/migo.jpg', kit:'away', isNew:true,
   name:{zh:'MIGO',en:'MIGO'}, pos:{zh:'中鋒',en:'Center'},
   nick:{zh:'喜馬拉雅雪山野人',en:'The Himalayan Wild Man'},
   stats:[[{zh:'身高',en:'Height'},'8 ft（約 244 cm）'],[{zh:'每場火鍋',en:'Blocks/G'},'7.7'],[{zh:'隊友靠近他的距離',en:'Teammates’ safe distance'},'3 m']],
   bio:{zh:'球隊在喜馬拉雅雪山深處找到的巨人，從小在雪山長大，名字取自藏語 Migoi（意思是「野人」），只有這一個名字。白灰色亂髮和大鬍子、滿身濃密體毛、力大無窮、脾氣火爆，一聲低吼就能讓整個禁區清空。隊友到現在都不敢單獨跟他待在更衣室。',en:'A giant of a man the team found deep in the Himalayan snow, raised in the mountains. His name comes from the Tibetan Migoi ("wild man") and he has no other name. With wild gray hair, a huge beard and thick body hair, he is unbelievably strong and short-tempered; one growl clears the whole paint. His teammates still refuse to be alone with him in the locker room.'}}
];

window.TEAM_NEWS = [
  {d:'2026-12-17', big:true, img:'img/team-migo.jpg', player:'migo',
   zh:{t:'重磅消息！球隊在喜馬拉雅雪山簽下野人巨漢 MIGO',b:'BEBENO go 籃球隊宣布，簽下在喜馬拉雅雪山深處找到的野人巨漢 MIGO，身高約 8 呎，將擔任先發中鋒、穿 8 號球衣。四位創始球員第一次見到新隊友時嚇得臉色發白，球隊提醒球迷：請勿餵食。'},
   en:{t:'Breaking: the team signs MIGO, a giant wild man found in the Himalayas',b:'BEBENO go has signed MIGO, a giant wild man found deep in the Himalayan snow. Standing about 8 ft tall, he will start at center wearing #8. The four founders went pale meeting their new teammate. Fans are reminded: please do not feed the center.'}},
  {d:'2026-12-16', img:'img/team-front.jpg',
   zh:{t:'BEBENO go 籃球隊正式成立',b:'BEBENO go 籃球隊今天成立！四位創始球員 Rudy（7 號）、Teju（3 號）、Idhu（11 號）、Kazi（18 號）穿上主客場球衣拍下第一張球隊合照，主場就在世界地圖木地板球場。'},
   en:{t:'BEBENO go basketball team is founded',b:'The BEBENO go basketball team is officially founded! Founding players Rudy (#7), Teju (#3), Idhu (#11) and Kazi (#18) took the first team photo in home and away kits. Home court: the world-map hardwood.'}}
];
