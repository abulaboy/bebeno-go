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
  {id:'migo', num:8, gallery:[['img/news/migo-track.jpg',{zh:'海拔 5,800 公尺的暴風雪裡，雪地上出現一排巨大的赤腳腳印，遠方山脊有個黑影。',en:'At 5,800 m in a blizzard: giant bare footprints, and a shadow on the ridge.'}],['img/news/migo-cave.jpg',{zh:'冰洞前第一次見面：Rudy 遞上合約，其他三位躲在石頭後面偷拍。',en:'First meeting at the ice cave: Rudy offers the contract while the others hide.'}],['img/team-migo.jpg',{zh:'入隊合照：只有 Rudy 笑得出來。',en:'Welcome photo: only Rudy is smiling.'}]],
    color:'#cfd6db', img:'img/migo.jpg', kit:'away', isNew:true,
   name:{zh:'MIGO',en:'MIGO'}, pos:{zh:'中鋒',en:'Center'},
   nick:{zh:'喜馬拉雅雪山野人',en:'The Himalayan Wild Man'},
   stats:[[{zh:'身高（約 244 cm）',en:'Height (≈244 cm)'},'8 ft'],[{zh:'每場火鍋',en:'Blocks/G'},'7.7'],[{zh:'隊友靠近他的距離',en:'Teammates’ safe distance'},'3 m']],
   bio:{zh:'球隊在喜馬拉雅雪山深處找到的巨人，從小在雪山長大，名字取自藏語 Migoi（意思是「野人」），只有這一個名字。白灰色亂髮和大鬍子、滿身濃密體毛、力大無窮、脾氣火爆，一聲低吼就能讓整個禁區清空。隊友到現在都不敢單獨跟他待在更衣室。',en:'A giant of a man the team found deep in the Himalayan snow, raised in the mountains. His name comes from the Tibetan Migoi ("wild man") and he has no other name. With wild gray hair, a huge beard and thick body hair, he is unbelievably strong and short-tempered; one growl clears the whole paint. His teammates still refuse to be alone with him in the locker room.'}}
];

window.TEAM_NEWS = [
  {d:'2026-12-17', big:true, img:'img/news/migo-cave.jpg', player:'migo',
   gallery:[['img/news/migo-track.jpg',{zh:'海拔 5,800 公尺的暴風雪裡，Rudy 發現一排巨大的赤腳腳印。',en:'At 5,800 m in a blizzard, Rudy spots a trail of giant bare footprints.'}],
            ['img/news/migo-cave.jpg',{zh:'冰洞前的第一次接觸：Rudy 遞上合約，其他三位躲在石頭後面。',en:'First contact at the ice cave: Rudy offers the contract while the other three hide behind a rock.'}],
            ['img/team-migo.jpg',{zh:'入隊合照：Rudy 笑得合不攏嘴，其他三位還在發抖。',en:'Welcome photo: Rudy can’t stop grinning; the other three are still shaking.'}]],
   zh:{t:'重磅！Rudy 率隊攀上喜馬拉雅 5,800 公尺，把傳說中的雪山野人 MIGO 簽回來了',
    b:'BEBENO go 籃球隊宣布，隊長 Rudy 親自帶隊深入喜馬拉雅雪山，簽下傳說中的野人巨漢 MIGO。他身高約 8 呎，將擔任先發中鋒、穿 8 號球衣。',
    body:['【BEBENO go 籃球隊新聞稿／2026-12-17 喜馬拉雅山區】球隊成立隔天一早，隊長 Rudy 召開緊急會議，只說了一句話：「我們缺一個中鋒，一個很大、很大的中鋒。」他在桌上攤開一張泛黃的地圖，紅筆圈著喜馬拉雅山的最深處。山上的嚮導說，那裡住著一個沒人敢靠近的「Migoi」，藏語的意思是：野人。',
     '四個人當晚就出發。搭吉普車、再徒步三天，他們走到地圖上最後一個有茶館的村子。老闆娘聽說他們要找野人，把茶壺重重一放：「上個月，他把我們整座穀倉的門拆下來當扇子。」Teju 當場想回頭，Idhu 打開筆電開始算撤退路線，Kazi 把帽子壓得更低。Rudy 只是在筆記本上寫下一行字：「臂力：極佳。」',
     '第五天，海拔 5,800 公尺，暴風雪大到看不見彼此。雪地上突然出現一排赤腳腳印，每個都比人腳大三倍，步距將近兩公尺。Idhu 量完步幅，臉色比雪還白：「照這個步幅，他一步就能從罰球線跨到籃框。」Rudy 的眼睛亮了。',
     '腳印的盡頭是一個冰洞。一聲低吼，洞口的冰柱一根接一根震落。一個巨人彎著腰走出來：白灰色亂髮、大鬍子、滿身濃密的體毛，肩膀寬到把整個洞口塞滿。三位隊友一秒鐘躲到大石頭後面，只有 Rudy 往前走，雙手遞上一份合約和一顆籃球。',
     '巨人用一隻手抓起籃球，盯著看了很久，然後往二十公尺外的冰壁一砸，整面冰壁裂成兩半。Rudy 回頭對發抖的隊友大喊：「你們看到了嗎？這叫火鍋！」',
     '談判進行了整整三個小時。據在場的 Kazi 轉述，關鍵是 Rudy 帶上山的最後一包犛牛肉乾。巨人吃完以後，用手指沾了泥巴，在合約上按了一個比 A4 紙還大的指印。他沒有姓，也不需要名，從此就叫 MIGO。',
     '依合約，MIGO 加盟後穿 8 號、打中鋒。回程的直昇機上，他一個人占了四個座位，其他人擠在行李艙。球隊提醒球迷：MIGO 還在適應山下的生活，練球時請勿餵食，也請不要在他面前搶球。被問到下一步，Rudy 笑著說：「下一位，已經在路上了。」']},
   en:{t:'Breaking: Rudy leads an expedition to 5,800 m in the Himalayas and signs the legendary wild man MIGO',
    b:'BEBENO go announced that captain Rudy personally led an expedition deep into the Himalayan snow and signed MIGO, the legendary giant wild man. Standing about 8 ft tall, he will start at center wearing #8.',
    body:['[BEBENO go press release / 2026-12-17, the Himalayas] The morning after the team was founded, captain Rudy called an emergency meeting and said only one thing: "We need a center. A very, very big center." He unrolled a yellowed map with a red circle drawn deep in the Himalayas. Mountain guides say something lives there that no one dares approach. They call it Migoi, Tibetan for "wild man".',
     'The four left that night. After a jeep ride and three days on foot, they reached the last village on the map with a teahouse. When the owner heard they were looking for the wild man, she set down her teapot hard: "Last month he tore the door off our barn and used it as a fan." Teju wanted to turn back on the spot, Idhu opened his laptop to plot an escape route, and Kazi pulled his hat lower. Rudy just wrote one line in his notebook: "Arm strength: excellent."',
     'On day five, at 5,800 m, the blizzard was so thick they could not see each other. Suddenly a trail of bare footprints appeared in the snow, each three times the size of a human foot and nearly two meters apart. Idhu measured the stride and went whiter than the snow: "With a stride like that, he could step from the free-throw line to the rim." Rudy’s eyes lit up.',
     'The footprints ended at an ice cave. A low growl shook the icicles loose one by one. A giant stooped out of the cave: wild gray hair, a huge beard, thick body hair, shoulders so broad they filled the entrance. In one second the other three were behind a boulder. Only Rudy walked forward, holding out a contract and a basketball.',
     'The giant grabbed the ball with one hand, stared at it for a long time, then hurled it at an ice wall twenty meters away. The whole wall split in two. Rudy turned to his shaking teammates and shouted: "Did you see that? That’s a block!"',
     'Negotiations lasted three full hours. According to Kazi, who was there, the deal was sealed by the last bag of yak jerky Rudy had carried up the mountain. When he had finished it, the giant dipped a finger in mud and pressed a fingerprint bigger than a sheet of A4 paper onto the contract. He has no family name and needs no first name. From that day on, he is MIGO.',
     'Under the contract MIGO wears #8 and plays center. On the helicopter ride home he took up four seats while everyone else squeezed into the cargo hold. Fans are reminded that MIGO is still adjusting to life below the snow line: please do not feed him at practice, and do not try to steal the ball from him. Asked what comes next, Rudy smiled: "The next one is already on the way."']}},
  {d:'2026-12-16', img:'img/team-front.jpg',
   gallery:[['img/team-front.jpg',{zh:'創隊合照：四個人都還笑得很開心。',en:'Founding photo: all four are still smiling.'}],['img/team-back.jpg',{zh:'背面照：主場奶油白、客場孔雀藍，背上印著名字和背號。',en:'From behind: names and numbers on cream home and peacock-blue away kits.'}],['../works/brand/court-b.jpg',{zh:'主場：世界地圖木地板球場。',en:'Home court: the world-map hardwood.'}]],
   
   zh:{body:['【BEBENO go 籃球隊新聞稿／2026-12-16】走遍世界拍《這是哪裡啦？！》的四個人，今天在世界地圖木地板上宣布成立 BEBENO go 籃球隊。','隊長兼控球後衛 Rudy 穿 7 號，大前鋒 Teju 穿 3 號，得分後衛 Idhu 穿 11 號，小前鋒 Kazi 穿 18 號。主場球衣是奶油白配彩色 BEBENO，客場是深孔雀藍配金字，領口和球褲都有印度花紋鑲邊。','拍完創隊合照，Rudy 在記者會上只說了一句：「四個人還不夠。」其他三位當時還不知道這句話是什麼意思。'],t:'BEBENO go 籃球隊正式成立',b:'BEBENO go 籃球隊今天成立！四位創始球員 Rudy（7 號）、Teju（3 號）、Idhu（11 號）、Kazi（18 號）穿上主客場球衣拍下第一張球隊合照，主場就在世界地圖木地板球場。'},
   en:{body:['[BEBENO go press release / 2026-12-16] The four travelers behind Where on Earth?! announced today, on the world-map hardwood, that the BEBENO go basketball team is founded.','Captain and point guard Rudy wears #7, power forward Teju #3, shooting guard Idhu #11 and small forward Kazi #18. The home kit is cream with a multicolor BEBENO; the away kit is deep peacock blue with gold lettering, both with Indian-pattern trim.','After the founding photo, Rudy said only one thing at the press conference: "Four is not enough." The other three did not yet know what he meant.'],t:'BEBENO go basketball team is founded',b:'The BEBENO go basketball team is officially founded! Founding players Rudy (#7), Teju (#3), Idhu (#11) and Kazi (#18) took the first team photo in home and away kits. Home court: the world-map hardwood.'}}
];

/* 創隊理念與延攬球員的門路 */
window.TEAM_STORY = {
 zh:{
  motto:'身材就是戰術，傳說就是陣容。',
  creed:['BEBENO go 的四位成員本來是一支到處跑的旅行小隊。為了拍《這是哪裡啦？！》，他們走遍世界各個角落，也一路聽了很多當地傳說：雪山上的野人、森林深處的巨人、沼澤邊力大無窮的怪人……',
   '隊長 Rudy 從這些故事裡得出一個結論：只要身材夠驚人、體能夠特別，球隊就一定能贏球。於是在 2026 年冬天，他在世界地圖木地板上成立了 BEBENO go 籃球隊，立志把全世界傳說中的人物，一個一個網羅進來。',
   '這些新隊友通常很強，也通常很難控制。其他三位創始球員到現在還不確定這是不是個好主意，但 Rudy 非常確定。'],
  stepsT:'延攬球員的門路',
  steps:[['聽傳說','每到一個地方，先找最會講故事的人：茶館老闆、漁夫、山上的嚮導。只問一個問題：「這裡有沒有很大、很快，或很奇怪的人？」'],
   ['追蹤','照著傳說找線索：巨大的腳印、被拆掉的門、被連根拔起的樹。Idhu 負責量尺寸，Kazi 負責認路，Teju 負責提醒大家這很危險。'],
   ['接觸','由 Rudy 一個人上前，帶著三樣東西：合約、一顆籃球，還有當地最好吃的零食。其他三位負責躲好、拍照、準備撤退路線。'],
   ['試投','觀察對方第一次碰到籃球的反應。抓、丟、咬、砸牆都算數，Rudy 會在筆記本上打分數。'],
   ['簽約','簽名、蓋手印、按爪印一律有效。談判籌碼通常是零食。'],
   ['入隊合照','每位新球員都要拍團體照。目前的紀錄是：每多一位新球員，害怕的隊友就多一位，只有 Rudy 每一張都笑得最開心。']]},
 en:{
  motto:'Size is strategy. Legends are the roster.',
  creed:['The four members of BEBENO go started out as a travel crew. Filming Where on Earth?! took them to every corner of the world, and everywhere they went they heard local legends: the wild man of the snow mountains, the giant deep in the forest, the monstrously strong stranger by the swamp...',
   'From these stories, captain Rudy reached one conclusion: with an incredible body and extraordinary athleticism, a team cannot lose. So in the winter of 2026, on the world-map hardwood, he founded the BEBENO go basketball team, vowing to recruit the world’s legendary figures one by one.',
   'These new teammates are usually very strong and usually very hard to control. The other three founders are still not sure this is a good idea. Rudy is completely sure.'],
  stepsT:'How we recruit',
  steps:[['Listen to legends','In every new place, find the best storyteller: the teahouse owner, a fisherman, a mountain guide. Ask one question: "Is there anyone around here who is very big, very fast, or very strange?"'],
   ['Track','Follow the clues: giant footprints, doors torn off barns, trees pulled up by the roots. Idhu measures, Kazi navigates, and Teju reminds everyone this is dangerous.'],
   ['Make contact','Rudy goes forward alone with three things: a contract, a basketball and the best local snack. The other three hide, take photos and plan the escape route.'],
   ['Tryout','Watch how the candidate first reacts to a basketball. Grabbing, throwing, biting and smashing it into a wall all count. Rudy scores it in his notebook.'],
   ['Sign','Signatures, handprints and paw prints are all valid. Snacks are usually the deciding factor.'],
   ['Team photo','Every new player gets a team photo. So far the record holds: each new player adds one more frightened teammate, and Rudy is grinning in every single shot.']]}
};
