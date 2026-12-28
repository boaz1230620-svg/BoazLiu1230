/* 每次更新只需要改這個檔案：UPDATED 和 SIGNALS（今日情勢）。PARTS、THEMES 是經文和書報，平常不用動。 */
const UPDATED="2026/12/28";
const L={
 dan03:["但以理書生命讀經第三篇","https://www.lsmchinese.org/lifestudy/ot/dan03.html"],
 dan04:["但以理書生命讀經第四篇","https://www.lsmchinese.org/lifestudy/ot/dan04.html"],
 dan09:["但以理書生命讀經第九篇","https://www.lsmchinese.org/lifestudy/ot/dan09.html"],
 dan13:["但以理書生命讀經第十三篇","https://www.lsmchinese.org/lifestudy/ot/dan13.html"],
 dan13n:["但以理書二章經文與註解","https://logos-rhema.com/smdj8/0813.html"],
 dan14:["但以理書生命讀經第十四篇","https://www.lsmchinese.org/lifestudy/ot/dan14.html"],
 rev05:["啟示錄生命讀經第五篇","https://www.lsmchinese.org/lifestudy/Reve05.html"],
 rev43:["啟示錄生命讀經第四十三篇","https://www.lsmchinese.org/lifestudy/Reve43.html"],
 rev46:["啟示錄生命讀經第四十六篇","https://www.lsmchinese.org/lifestudy/Reve46.html"],
 rev52:["啟示錄生命讀經第五十二篇","https://www.lsmchinese.org/lifestudy/Reve52.html"],
 isa39:["以賽亞書生命讀經第三十九篇","https://www.lsmchinese.org/lifestudy/ot/isa39.html"],
 ws1:["世界局勢與主行動的方向，第一章（英文）","https://bibleread.online/all-books-by-Watchman-Nee-and-Witness-Lee/book-world-situation-and-the-direction-of-the-lords-move-the-Witness-Lee-read-online/1/"],
 wg1:["世界局勢與神的行動，第一章（英文）","https://bibleread.online/all-books-by-Watchman-Nee-and-Witness-Lee/book-world-situation-and-gods-move-the-Witness-Lee-read-online/1/"],
 bride:["豫備為著主的回來","https://www.lsmchinese.org/books/08-020-003-22.html"],
 cov:["聖經中四個七的豫言，第一篇","https://logos-rhema.com/books/4/4051-1.html"]
};
/* 大人像：七個部分 */
const PARTS=[
 {id:"head",name:"金頭",sub:"巴比倫",ref:"但二37～38，七4",m:"gold",st:"已應驗",
  txt:"金頭表徵尼布甲尼撒，就是巴比倫。和七章第一個獸，像獅子的，彼此相符。生命讀經指出，頭既是巴比倫，整個像也都是巴比倫：人類的政權從寧錄的巴別開始。",src:["dan03","dan04"],th:["rule"]},
 {id:"chest",name:"銀胸和膀臂",sub:"瑪代波斯",ref:"但二39，七5",m:"silver",st:"已應驗",
  txt:"銀的胸膛和膀臂表徵瑪代波斯，和七章第二個獸相符。",src:["dan03"],th:["rule"]},
 {id:"belly",name:"銅腹和腰股",sub:"希臘",ref:"但二39，七6",m:"bronze",st:"已應驗",
  txt:"銅的肚腹和腰股表徵希臘，包括馬其頓，和七章第三個獸相符。亞歷山大死後，帝國由四個將軍分治。",src:["dan03","dan09"],th:["rule"]},
 {id:"legs",name:"鐵腿",sub:"羅馬帝國",ref:"但二40，七7",m:"iron",st:"已應驗",
  txt:"兩條鐵腿表徵羅馬帝國，後來分為東、西兩部分。主後 476 年帝國的外形結束，但羅馬的精神、文化、法律和政治延續到今天。",src:["dan09","dan13n"],th:["europe","rule"]},
 {id:"feet",name:"半鐵半泥的腳",sub:"羅馬亡國後的列國",ref:"但二41～43",m:"clay",st:"現今的時期",
  txt:"腳表徵羅馬亡國以後，直到基督再來以前的列國，有些專制，有些民主。李弟兄研讀聖經和世界局勢六十多年後，相信我們今天是在腳那裏，「非常接近十個腳指頭」。",src:["dan13n","dan04"],th:["europe","clay","rule"]},
 {id:"toes",name:"十個腳指頭",sub:"十王",ref:"但二42～44，七24，啟十七12",m:"clay",st:"尚未應驗",
  txt:"十個腳指頭等於獸的十角，就是敵基督手下的十王。他們要在大災難以前，在復興的羅馬帝國裏忽然興起。這一段還沒有應驗。",src:["rev52","dan13"],th:["ten","israel","trade"]},
 {id:"stone",name:"非人手鑿出的石頭",sub:"基督同祂的新婦",ref:"但二34～35、44～45，啟十九7～21",m:"stone",st:"我們所等候的",
  txt:"石頭是基督。祂先迎娶新婦，再同新婦回來，從腳指頭到頭把整個像砸碎。石頭變成一座大山，充滿全地，就是神永遠的國。",src:["dan13","dan03"],th:["bride","gospel"]}
];
/* 八條線：經文＋書報 */
const THEMES=[
 {id:"europe",name:"歐洲是關鍵",ref:"但二40～43",parts:["legs","feet"],v:"",
  txt:"1991 年前後，李弟兄說歐洲在地理、人民、文化和才能上都很要緊，在但以理二章的應驗上更要緊；腳和腳指頭的事要發生在歐洲。",src:["ws1"]},
 {id:"clay",name:"鐵與泥不能相合",ref:"但二41～43",parts:["feet"],v:"那國的民也必人種攙雜，卻不能彼此相合，正如鐵與泥不能攙合一樣。",vr:"但二43",vs:"dan13n",
  txt:"腳那一段的列國半強半弱，有專制的，有民主的，合在一起卻不能真正成為一。",src:["dan13n"]},
 {id:"ten",name:"十王與帝國復興",ref:"但二42～44，啟十七12～14",parts:["toes"],v:"他們要與羔羊爭戰，羔羊必勝過他們，因為羔羊是萬主之主，萬王之王。",vr:"啟十七14",vs:"rev52",
  txt:"羅馬帝國的外形要在敵基督手下恢復，有十王興起。書報有兩處要一起讀：1991 年前後的信息說，當時的歐洲共同市場與將來的十國聯盟很相似；啟示錄生命讀經卻不同意把十王當作共同市場的十國，並說時候未到，「沒有人曉得他們是誰」。",src:["dan04","ws1","rev52"]},
 {id:"rule",name:"列國在神手中",ref:"但二21，四17",parts:["head","chest","belly","legs","feet"],v:"",
  txt:"世上一切的王和國，都在神的管理之下。各國的時期和疆界是神所安排的，世界局勢一直為著神的行動效力。",src:["dan13","wg1"]},
 {id:"israel",name:"以色列與七年盟約",ref:"但九24～27，路二一24",parts:["toes"],v:"耶路撒冷要被外邦人踐踏，直到外邦人的時期滿了。",vr:"路二一24",vs:"bride",
  txt:"1967 年耶路撒冷歸還以色列，李弟兄看這是主回來最大的兆頭。將來敵基督要與以色列人立七年的約，到一半毀約，大災難就開始。聖殿也要在那以前重建。",src:["bride","dan14","rev05"]},
 {id:"trade",name:"買賣要有印記",ref:"啟十三16～18",parts:["toes"],v:"",
  txt:"在敵基督的國裏，沒有獸的印記就不能作買賣。這是在他顯出以後，強迫人敬拜他的事。",src:["rev43"]},
 {id:"gospel",name:"主的恢復往歐洲去",ref:"太二四14，但十一32",parts:["stone"],v:"",
  txt:"李弟兄看見歐洲的變動以後說，主今日恢復的方向必須是往歐洲去；在大像被砸碎以前，要在那裏開展並扎根。以賽亞書生命讀經也說，世界局勢是為著福音。",src:["ws1","isa39"]},
 {id:"bride",name:"新婦預備好",ref:"啟十九7～9，十七14",parts:["stone"],v:"同著羔羊的，就是蒙召被選忠信的人。",vr:"啟十七14",vs:"rev52",
  txt:"主回來主要的目的是得著新婦。1936 年有人宣告主回來的時候到了，李弟兄說那是錯的，因為新婦還沒有預備好。重點在生命長大、變化和建造，不在推算日期。",src:["bride","dan13"]}
];
/* 今日情勢。th：{主題:"可以怎樣對照"}；not：不能推論什麼 */
const SIGNALS=[
 {id:"eu",name:"歐盟整合",tag:"27 國",facts:["執委會 10 月建議，在制裁等領域把一致決改為多數決，加快擴大。","成員國對這項改革還沒有共識。"],
  th:{europe:"歐洲各國仍在尋求更緊密的合作，和 1991 年所看見的方向一致。",clay:"要合一，又各有主張：一致決與多數決之爭，正是這種張力。",ten:"整合的趨勢值得留意，但現在的歐盟不是十國，也不是帝國。"},
  not:"歐盟不等於復興的羅馬帝國，它的成員也不是十王。",
  src:[["歐盟執委會","https://commission.europa.eu/news-and-media/news/preparing-wider-european-union-2026-10-06_en"],["跨大西洋對話中心","https://tdcenter.org/2026/09/03/future-of-the-european-union-scenarios-for-reform-enlargement-and-defense-integration/"]]},
 {id:"fr",name:"法國大選",tag:"4/11、4/25",facts:["首輪 4 月 11 日，決選 4 月 25 日。","勒龐能否參選，要看最高法院 4 月 1 日前後的裁決。"],
  people:[["勒龐，國民聯盟","31～32%","留在歐盟，但把權力收回各國；停止對烏克蘭的財政援助，保留防禦武器。"],["梅朗雄，不屈法國","18～19%","重談歐盟條約，逐步退出北約；反對烏克蘭加入歐盟。"],["利斯納爾，新能量黨","17～18%","大幅減少政府支出；國家主權優先於歐洲人權法院的判決。"],["格魯克斯曼，社會黨與公共廣場","10～11%","富人特別捐；2,000 億歐元生態轉型計畫。"],["菲利普，地平線","7.5～12%","完成單一市場，擴大歐洲自製軍備；支持烏克蘭加入北約。"]],
  th:{clay:"有人要把權力收回本國，有人要歐洲更緊密。同一個國家裏，兩種力量並存。",rule:"執政者上去下來，都在神的安排裏。可以為選舉的結果和法國的福音禱告。"},
  not:"任何候選人的政見或當選，都不能當作豫言應驗的證據。",
  src:[["Toute l’Europe","https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-des-nations-de-marine-le-pen/"],["Euodia","https://www.euodia.fr/blog/presidentielle-2027-quels-sont-les-programmes-economiques-des-candidats-declares/"],["LCP","https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793"],["Atlas News 民調","https://www.atlasnews.ro/europe-2027-electoral-calendar/"],["France Finance 民調","https://www.francefinance.ae/articles-blog/presidentielle-2027-programmes-candidats-patrimoine"],["Le Club des Juristes","https://www.leclubdesjuristes.com/droit/la-cour-de-cassation-va-examiner-les-questions-prioritaires-de-constitutionnalite-deposees-par-la-defense-de-marine-le-pen-19062/"]]},
 {id:"it",name:"義大利大選",tag:"最遲 12/22",facts:["兩大陣營民調接近平手，可能提前到春天投票。"],
  people:[["梅洛尼，義大利兄弟黨","27～28%","現任總理，爭取連任；司法改革在公投中遭否決。"],["施萊恩，民主黨","約 20%","支持繼續對烏克蘭提供軍事援助。"],["孔蒂，五星運動","約 13%","主張停止運送武器給烏克蘭。"],["凡納奇，國家未來黨","約 6%","主張移民遣返，重新檢討對烏克蘭的軍援。"]],
  th:{europe:"羅馬是古帝國的中心，義大利的動向自然受人注意。",clay:"連同一個陣營裏，對烏克蘭的立場也合不起來。",rule:"政府的更替在神手中。"},
  not:"地理上是羅馬，不代表現在的政府與豫言中的帝國有關。",
  src:[["Latin Times","https://www.latintimes.com/italy-center-left-2027-program-ukraine-arms-dispute-603340"],["Wikipedia","https://en.wikipedia.org/wiki/2027_Italian_general_election"]]},
 {id:"de",name:"德國與英國",tag:"民調",facts:["德國 Forsa 民調：另類選擇黨 29%，總理梅爾茨的聯盟黨 19%，社民黨 14%。","英國 Opinium 民調：伯納姆的工黨 29%，改革黨 22%。"],
  th:{clay:"原來的大黨支持度下滑，社會的意見更分散。",gospel:"神曾用德國恢復聖經的真理，也曾用英國開展福音；今天這兩國仍需要福音。"},
  not:"民調只反映當下，也不能用來解釋豫言。",
  src:[["IntelliNews","https://www.intellinews.com/germanys-afd-hits-record-29-in-forsa-poll-10-points-clear-of-merzs-bloc/"],["Opinium","https://www.opinium.com/resource-center/voting-intention-9th-december-2026/"]]},
 {id:"es",name:"西班牙與波蘭",tag:"組閣、改選",facts:["西班牙 11 月 29 日已投票，人民黨 134 席居首，正與呼聲黨商談組閣。","波蘭最遲 2027 年 11 月 11 日改選國會。"],
  people:[["費霍，西班牙人民黨","134 席","預料接任總理。"],["阿巴斯卡爾，西班牙呼聲黨","52 席","確認投票支持費霍，是否入閣未定。"],["圖斯克，波蘭公民聯盟","31.6%","現任總理，親歐盟，反對波蘭脫歐。"],["恰爾內克，波蘭法律與正義黨","18.6%","該黨的總理人選；黨主席批評歐洲整合。"]],
  th:{clay:"波蘭選舉的一大分歧，就是與歐盟的關係。",rule:"兩國都在政權交替的關口。"},
  not:"組閣和席次的變化，不能和「三角被拔出」之類的經文對號入座。",
  src:[["Reuters／US News","https://www.usnews.com/news/world/articles/2026-12-22/spains-far-right-vox-to-back-feijoo-as-pm-yet-to-decide-on-coalition"],["Atlas News","https://www.atlasnews.ro/europe-2027-electoral-calendar/"],["Wikipedia：波蘭","https://en.wikipedia.org/wiki/Next_Polish_parliamentary_election"]]},
 {id:"ua",name:"俄烏戰爭",tag:"停火脆弱",facts:["聖誕停火結束後，攻擊很快恢復。第二次 48 小時停火排在 12 月 31 日到 1 月 2 日。","新一輪談判可能在新年後舉行，日期未定。"],
  th:{europe:"戰爭使歐洲重新重視自己的防務，也更看重共同行動。",rule:"戰爭與和平都在神的權柄之下，我們當為受苦的人禱告。",gospel:"動盪使人的心轉向神，也使許多人遷移，成為福音的機會。"},
  not:"這場戰爭不等於哈米吉頓，也不能據此推算日期。",
  src:[["Euronews","https://www.euronews.com/2026/12/27/zelenskyy-warns-of-potential-massive-russian-attack-ahead-of-new-year"],["Anews","https://www.anews.com.tr/world/2026/12/18/zelenskyy-says-new-round-of-ukraine-peace-talks-in-abu-dhabi-possible-after-new-year"]]},
 {id:"eur",name:"能源與歐元",tag:"數位歐元",facts:["歐盟天然氣庫存 54.74%，接近同期最低紀錄。","歐洲央行的目標是 2029 年可能首次發行數位歐元，2027 年年中開始測試。"],
  th:{europe:"1991 年所豫期的歐洲共同貨幣，後來有了歐元。",trade:"支付越來越數位化，使人想到買賣可以受管制。"},
  not:"數位歐元的設計是補充現金，由人選用，不是獸的印記。印記的重點是敬拜敵基督。",
  src:[["Energy Connects","https://www.energyconnects.com/news/gas-lng/2026/december/eu-s-gas-buffer-depletion-slows-with-stocks-back-at-2021-levels/"],["Wikipedia：數位歐元","https://en.wikipedia.org/wiki/Digital_euro"]]},
 {id:"il",name:"以色列與中東",tag:"新政府",facts:["艾森科特接替納坦雅胡，出任以色列總理。","美國總統川普 12 月 22 日說，沙烏地阿拉伯與以色列建交已經很接近；沙國仍要求巴勒斯坦建國的途徑。"],
  th:{israel:"以色列復國、耶路撒冷歸還以後，中東一直是世界局勢的焦點。各樣的協議值得留意。",rule:"神沒有忘記祂的選民，以色列的定命在神手中。"},
  not:"目前談的任何協議，都不能說是但以理九章的七年盟約。",
  src:[["Times of Israel 12/22","https://www.timesofisrael.com/liveblog-december-22-2026/"],["Times of Israel 12/16","https://www.timesofisrael.com/liveblog-december-16-2026/"]]}
];
/* 末世的次序 */
const ORDER=[
 ["召會時代","從五旬節到現在。但以理九章的六十九個七和末一個七之間的空檔，基督在這時建造召會。","dan14",1],
 ["十王興起","在大災難以前，復興的羅馬帝國忽然有十王，他們要歸順敵基督。","rev52"],
 ["七年盟約","敵基督與以色列人堅定一個七的盟約，就是末了的七年。","dan14"],
 ["大災難，三年半","到七年的一半，敵基督毀約，使祭祀止息，逼迫神的子民。","dan14"],
 ["基督同新婦回來","羔羊勝過十王和敵基督，石頭砸碎大人像。","dan13"],
 ["神永遠的國","石頭變成大山，充滿全地。","dan03"]
];
