/* 語言學習：世界語言家族樹（#language/tree）＋ 學習方式與互學語言（#language/learn）
   國旗圖 language-tree-flags.webp 由 flag-icons（MIT）合成。
   要新增語言：在 TREE 加一筆 [名稱, 國旗, 課程資料夾]，再視需要放進 GROUPS。 */
(function () {
  "use strict";
  var treeRoot = document.getElementById("langTree"), learnRoot = document.getElementById("langLearn");
  if (!treeRoot || !learnRoot) return;

  var FLAGS = "gb de nl se dk no is ie gb-wls lt lv gr al am fr es pt it ro ru ua pl cz bg sk si hr rs ba me mk in bd pk ir np af fi ee hu tr kz uz kg az mn tw cn mm bt kr kp jp sa il so et vn kh id my ph mg tz ke ng za ge py br th la hk tibet".split(" ");

  /* ---------- 語系資料 ---------- */
  var TREE = [
    { id: "ie", n: "印歐語系", c: "#123A6B", w: "#CFE0F5", b: [
      { n: "日耳曼語族", side: "l", l: [["英語", "gb", "english"], ["德語", "de", "german"], ["荷蘭語", "nl"], ["瑞典語", "se"], ["丹麥語", "dk"], ["挪威語", "no"], ["冰島語", "is"]] },
      { n: "凱爾特語族", side: "l", l: [["愛爾蘭語", "ie"], ["威爾斯語", "gb-wls"]] },
      { n: "波羅的語族", side: "l", l: [["立陶宛語", "lt", "lithuanian"], ["拉脫維亞語", "lv"]] },
      { n: "", side: "l", l: [["希臘語", "gr", "greek"], ["阿爾巴尼亞語", "al", "albanian"], ["亞美尼亞語", "am", "armenian"]] },
      { n: "羅曼語族", side: "r", l: [["法語", "fr", "french"], ["西班牙語", "es", "spanish"], ["葡萄牙語", "pt", "portuguese"], ["義大利語", "it", "italian"], ["羅馬尼亞語", "ro", "romanian"]] },
      { n: "斯拉夫語族", side: "r", l: [["俄語", "ru", "russian"], ["烏克蘭語", "ua"], ["波蘭語", "pl", "polish"], ["捷克語", "cz", "czech"], ["斯洛伐克語", "sk", "slovak"], ["保加利亞語", "bg", "bulgarian"], ["馬其頓語", "mk", "macedonian"], ["塞爾維亞語", "rs", "serbian"], ["克羅埃西亞語", "hr", "croatian"], ["波士尼亞語", "ba", "bosnian"], ["蒙特內哥羅語", "me", "montenegrin"], ["斯洛維尼亞語", "si", "slovenian"]] },
      { n: "印度－伊朗語族", side: "r", l: [["印地語", "in", "hindi"], ["烏爾都語", "pk", "urdu"], ["孟加拉語", "bd", "bengali"], ["尼泊爾語", "np", "nepali"], ["波斯語", "ir", "persian"], ["普什圖語", "af", "pashto"]] }
    ] },
    { id: "ural", n: "烏拉爾語系", c: "#4B6520", w: "#E3EACB", l: [["芬蘭語", "fi"], ["愛沙尼亞語", "ee"], ["匈牙利語", "hu", "hungarian"]] },
    { id: "turk", n: "突厥語系", c: "#93441A", w: "#F6DDC8", l: [["土耳其語", "tr", "turkish"], ["亞塞拜然語", "az", "azerbaijani"], ["哈薩克語", "kz"], ["烏茲別克語", "uz"], ["吉爾吉斯語", "kg"]] },
    { id: "mong", n: "蒙古語系", c: "#7F5C12", w: "#F4E6C2", l: [["蒙古語", "mn"]] },
    { id: "sino", n: "漢藏語系", c: "#8E1F2D", w: "#F8D8D8", l: [["漢語", "tw cn"], ["粵語", "hk", "cantonese"], ["藏語", "tibet"], ["緬甸語", "mm", "burmese"], ["宗喀語", "bt"]] },
    { id: "kor", n: "朝鮮語系", c: "#553079", w: "#E8DBF3", half: 1, l: [["韓語", "kr kp", "korean"], ["濟州語", "kr"]] },
    { id: "jap", n: "日本語系", c: "#8A2F6E", w: "#F6DAE9", half: 1, l: [["日語", "jp", "japanese"], ["琉球諸語", "jp"]] },
    { id: "afro", n: "亞非語系", c: "#1C6656", w: "#D3E9DF", l: [["阿拉伯語", "sa", "arabic"], ["希伯來語", "il", "hebrew"], ["索馬利語", "so"], ["阿姆哈拉語", "et"]] },
    { id: "aa", n: "南亞語系", c: "#5B3A86", w: "#E6DCF3", l: [["越南語", "vn", "vietnamese"], ["高棉語", "kh", "khmer"]] },
    { id: "an", n: "南島語系", c: "#1B587C", w: "#CFE6F2", l: [["印尼語", "id", "indonesian"], ["馬來語", "my"], ["他加祿語", "ph"], ["馬達加斯加語", "mg", "malagasy"], ["阿美語", "tw"], ["泰雅語", "tw"]] },
    { id: "tai", n: "壯侗語系", c: "#A03A55", w: "#F8DCE3", l: [["泰語", "th", "thai"], ["寮語", "la", "lao"]] },
    { id: "niger", n: "尼日－剛果語系", c: "#80590F", w: "#F3E3BD", l: [["史瓦希里語", "tz ke"], ["約魯巴語", "ng"], ["祖魯語", "za"]] },
    { id: "kart", n: "卡特維爾語系", c: "#643689", w: "#E8DAF2", l: [["喬治亞語", "ge"]] },
    { id: "tupi", n: "圖皮語系", c: "#486418", w: "#E0E9C6", l: [["瓜拉尼語", "py"], ["圖皮語", "br"]] }
  ];

  /* ---------- 互學關係（lv 3 幾乎能互通／2 學起來省力／1 有共通點） ---------- */
  var GROUPS = [
    { lv: 3, t: "塞、克、波、蒙", l: ["塞爾維亞語", "克羅埃西亞語", "波士尼亞語", "蒙特內哥羅語"], s: "語法和基本詞彙幾乎一樣，學會一個就能和四國的人談話。", w: "塞爾維亞語常用西里爾字母，也用拉丁字母；部分日常用詞各國不同。", o: "先學克羅埃西亞語（只用拉丁字母），再認西里爾字母。" },
    { lv: 3, t: "捷克與斯洛伐克", l: ["捷克語", "斯洛伐克語"], s: "兩國人各說各的，通常也聽得懂；字母、格變化、基本詞彙都很近。", w: "捷克語的 ř 是斯洛伐克語沒有的音；有些詞長得像，意思不同。", o: "從你會先去的那一國開始。" },
    { lv: 3, t: "印地語與烏爾都語", l: ["印地語", "烏爾都語"], s: "日常口語的語法和用詞幾乎相同，會說一個就能和另一邊聊天。", w: "文字完全不同：印地語用天城體，烏爾都語用阿拉伯字母；正式詞彙也各走各的。", o: "先學一種的口語，再補另一種文字。" },
    { lv: 3, t: "泰語與寮語", l: ["泰語", "寮語"], s: "基本詞彙、語序很接近，字母也同源。本站的泰語課附有寮語對照。", w: "同一個字的聲調常不一樣，不能直接照搬。", o: "先學泰語（教材多），再用對照轉到寮語。" },
    { lv: 3, t: "印尼語與馬來語", l: ["印尼語", "馬來語"], s: "都以馬來語為底，正式場合大致可以互通，也都沒有聲調和動詞變位。", w: "日常用詞、借詞有差別，各地口語差得更多。", o: "先學印尼語，再補馬來西亞的常用詞。" },
    { lv: 3, t: "北歐三語", l: ["挪威語", "瑞典語", "丹麥語"], s: "書面文字大半看得懂，口語也能互通不少。", w: "丹麥語的發音最難聽懂，聽和讀要分開練。", o: "先學挪威語，往兩邊都比較好接。" },
    { lv: 3, t: "保加利亞語與馬其頓語", l: ["保加利亞語", "馬其頓語"], s: "都用西里爾字母，名詞幾乎沒有格變化，定冠詞都接在詞尾。", w: "重音位置和部分字母不同。", o: "先學保加利亞語，再聽馬其頓語。" },
    { lv: 3, t: "西班牙語與葡萄牙語", l: ["西班牙語", "葡萄牙語"], s: "詞彙和動詞變化高度相近，文章互相看得懂大半。", w: "葡萄牙語的鼻音和弱化母音多，會西班牙語的人聽葡萄牙語比反過來吃力。", o: "先學西班牙語，再花時間練葡萄牙語聽力。" },

    { lv: 2, t: "拉丁語的後代", l: ["西班牙語", "葡萄牙語", "義大利語", "法語", "羅馬尼亞語"], s: "都從拉丁語來，大量單字同源，名詞分性、動詞變位的想法一樣。", w: "法語的發音離拼字最遠；羅馬尼亞語還保留格變化。", o: "西班牙語或義大利語起步，再到法語、羅馬尼亞語。" },
    { lv: 2, t: "英、德、荷", l: ["英語", "德語", "荷蘭語"], s: "基本詞彙同源，例如「水」：water、Wasser、water。荷蘭語正好在英語和德語中間。", w: "德語有四個格、三個性，動詞位置也和英語不同。", o: "用英語當橋樑學德語，再學荷蘭語很快。" },
    { lv: 2, t: "英語與法語", l: ["英語", "法語"], s: "英語從法語和拉丁語借了大量單字，如 nation、important，看字就能猜。", w: "拼法一樣，發音不同；也有長得像但意思不同的「假朋友」。", o: "先從已經認識的英文字學法語發音。" },
    { lv: 2, t: "西斯拉夫三語", l: ["波蘭語", "捷克語", "斯洛伐克語"], s: "都用拉丁字母加符號，格變化系統和許多字根相同。", w: "波蘭語有鼻母音，重音在倒數第二音節；捷克語和斯洛伐克語重音在第一音節。", o: "捷克語或斯洛伐克語熟了，再學波蘭語。" },
    { lv: 2, t: "俄語與烏克蘭語", l: ["俄語", "烏克蘭語"], s: "都用西里爾字母，格變化和動詞的「完成／未完成」觀念相通。", w: "詞彙差異不小，不能當成同一種語言來說。", o: "先把西里爾字母和六個格學穩。" },
    { lv: 2, t: "烏克蘭語與波蘭語", l: ["烏克蘭語", "波蘭語"], s: "歷史上來往密切，共用的詞彙很多。", w: "一個用西里爾字母，一個用拉丁字母。", o: "波蘭語熟了，再認西里爾字母。" },
    { lv: 2, t: "南斯拉夫語支", l: ["斯洛維尼亞語", "克羅埃西亞語", "塞爾維亞語", "波士尼亞語", "蒙特內哥羅語", "馬其頓語", "保加利亞語"], s: "同一語支，從斯洛維尼亞到保加利亞，相鄰的語言彼此最像。", w: "斯洛維尼亞語有「雙數」，馬其頓語和保加利亞語則幾乎沒有格變化。", o: "從塞爾維亞語或克羅埃西亞語往兩邊學。" },
    { lv: 2, t: "北印度的語言", l: ["印地語", "烏爾都語", "孟加拉語", "尼泊爾語"], s: "都從古印度雅利安語來，動詞放句尾。尼泊爾語和印地語都用天城體。", w: "孟加拉語有自己的字母，名詞不分陰陽性。", o: "先學印地語，再到尼泊爾語、孟加拉語。" },
    { lv: 2, t: "波斯語與普什圖語", l: ["波斯語", "普什圖語"], s: "同屬伊朗語支，字母大半相同，阿富汗也兩種都通行。", w: "彼此不能直接聽懂；普什圖語有陰陽性和格，還有捲舌音。", o: "先學波斯語，語法簡單許多。" },
    { lv: 2, t: "土耳其語與亞塞拜然語", l: ["土耳其語", "亞塞拜然語"], s: "部分可以互通：語法骨架一樣，後綴一個接一個，母音要和諧。", w: "常用詞有些意思不同，亞塞拜然語多了 ə、x、q 等字母。", o: "先學土耳其語（教材多），再對照亞塞拜然語。" },
    { lv: 2, t: "中亞突厥語", l: ["哈薩克語", "吉爾吉斯語", "烏茲別克語"], s: "哈薩克語和吉爾吉斯語尤其接近，三者語法都靠後綴。", w: "烏茲別克語受波斯語影響深，母音和諧大多消失。", o: "哈薩克語和吉爾吉斯語先挑一個。" },
    { lv: 2, t: "芬蘭語與愛沙尼亞語", l: ["芬蘭語", "愛沙尼亞語"], s: "同屬芬蘭語支，格尾多、不分陰陽性，許多基本詞同源。", w: "不能完全互通，有些詞同形不同義。", o: "先學芬蘭語，拼寫和詞形比較規則。" },
    { lv: 2, t: "立陶宛語與拉脫維亞語", l: ["立陶宛語", "拉脫維亞語"], s: "是現今僅存的兩個波羅的語，格變化和字根相近。", w: "彼此不能直接聽懂；拉脫維亞語重音多在第一音節，立陶宛語不固定。", o: "先學立陶宛語，再對照拉脫維亞語。" },
    { lv: 2, t: "閃語：聖經的語言", l: ["希伯來語", "阿拉伯語", "阿姆哈拉語"], s: "單字多由三個子音的字根變化而來。例如「平安」：希伯來語 shalom、阿拉伯語 salām。", w: "三種文字都不同；希伯來語和阿拉伯語由右往左寫，阿姆哈拉語由左往右。", o: "讀舊約從希伯來語開始，字根觀念可帶到阿拉伯語。" },
    { lv: 2, t: "日語與韓語", l: ["日語", "韓語"], s: "語序幾乎能一對一：動詞在最後，都用助詞和敬語，也共有很多漢字詞。", w: "兩者不是同一語系，固有詞和發音差很多。", o: "先挑一個學穩，另一個的語法會很快。" },
    { lv: 2, t: "漢語與粵語", l: ["漢語", "粵語"], s: "共用漢字和書面語，會中文的人閱讀幾乎沒有門檻。", w: "口語不能直接聽懂；粵語一般算六個聲調，還保留 -p、-t、-k 入聲。", o: "會漢語的人直接練聽和說。" },
    { lv: 2, t: "藏語與宗喀語", l: ["藏語", "宗喀語"], s: "都用藏文字母，書面傳統相同。", w: "口語差異大，不能直接互通。", o: "先學藏文字母。" },
    { lv: 2, t: "韓語與濟州語", l: ["韓語", "濟州語"], s: "同一語系，都用韓文字母，語法相近。", w: "濟州語保留許多古詞，本土的韓國人常聽不懂，使用者也越來越少。", o: "先學韓語。" },
    { lv: 2, t: "日語與琉球諸語", l: ["日語", "琉球諸語"], s: "同一語系，語序和許多字根相通。", w: "口語不能互通，現在主要是年長者使用。", o: "先學日語。" },
    { lv: 2, t: "瓜拉尼語與圖皮語", l: ["瓜拉尼語", "圖皮語"], s: "同一語系的近親，許多字根相同。", w: "瓜拉尼語是巴拉圭的官方語言；古圖皮語如今已不是日常用語。", o: "先學瓜拉尼語。" },

    { lv: 1, t: "漢字詞的鄰居", l: ["漢語", "粵語", "日語", "韓語", "越南語"], s: "都借用大量漢字詞。例如「注意」：日語 chūi、韓語 juui、越南語 chú ý。會中文就先賺到一批單字。", w: "分屬不同語系，語法不同；有些漢字詞的意思已經改變。", o: "會中文的人從漢字詞開始背最快。" },
    { lv: 1, t: "阿拉伯字母與借詞", l: ["阿拉伯語", "波斯語", "烏爾都語", "普什圖語", "土耳其語", "亞塞拜然語"], s: "共用許多阿拉伯語借詞，例如「書」：阿拉伯語 kitāb、波斯語 ketāb、土耳其語 kitap。前四種也共用阿拉伯字母。", w: "語系不同，語法不能互套；土耳其語和亞塞拜然語（亞塞拜然國內）用拉丁字母。", o: "學會阿拉伯字母，就打開四種語言的門。" },
    { lv: 1, t: "中南半島的文字親戚", l: ["泰語", "寮語", "高棉語", "緬甸語"], s: "字母都源自古印度文字，母音可以寫在子音的上下左右，也共用巴利語、梵語借詞。", w: "分屬三個語系；高棉語沒有聲調，緬甸語的動詞放句尾。", o: "先學泰文字母，再看寮文、高棉文會眼熟。" },
    { lv: 1, t: "越南語與高棉語", l: ["越南語", "高棉語"], s: "同屬南亞語系，語序都是主詞、動詞、受詞，形容詞放在名詞後面。", w: "彼此聽不懂：越南語有六個聲調，高棉語沒有。", o: "依需要各自學，不必講究先後。" },
    { lv: 1, t: "南島大家庭", l: ["印尼語", "馬來語", "他加祿語", "馬達加斯加語", "阿美語", "泰雅語"], s: "從台灣到馬達加斯加都是親戚。例如「五」：阿美語、印尼語、他加祿語都是 lima，馬達加斯加語是 dimy。", w: "除了印尼語和馬來語，彼此都不能直接聽懂。", o: "先學印尼語，再認其他語言的同源詞。" },
    { lv: 1, t: "突厥大家庭", l: ["土耳其語", "亞塞拜然語", "哈薩克語", "吉爾吉斯語", "烏茲別克語"], s: "詞根加後綴的造句方式一致，數字和身體部位等基本詞也相近。", w: "土耳其語和中亞的語言不能流利互通，文字也不全相同。", o: "先學土耳其語，再往東。" },
    { lv: 1, t: "巴爾幹鄰居", l: ["希臘語", "阿爾巴尼亞語", "羅馬尼亞語", "保加利亞語", "馬其頓語"], s: "長期相鄰，語法互相影響：現代口語都少用動詞不定式，除了希臘語，定冠詞都接在詞尾。", w: "只是鄰居，分屬不同語族，單字大多不同。本站希臘文是新約希臘文，與現代希臘語也不同。", o: "依要去的國家來選。" },
    { lv: 1, t: "波羅的與斯拉夫", l: ["立陶宛語", "拉脫維亞語", "俄語", "波蘭語"], s: "都有豐富的格變化，也有同源詞。例如「手」：立陶宛語 ranka、波蘭語 ręka、俄語 ruka。", w: "彼此不能互通。", o: "學過俄語或波蘭語，再學立陶宛語的格會輕鬆些。" },
    { lv: 1, t: "亞美尼亞語與波斯語", l: ["亞美尼亞語", "波斯語"], s: "亞美尼亞語在歷史上從伊朗語言借了許多詞。", w: "亞美尼亞語在印歐語系裡自成一支，有自己的字母，沒有真正的近親。", o: "先花一週學亞美尼亞字母。" },
    { lv: 1, t: "匈牙利語的遠親", l: ["匈牙利語", "芬蘭語", "愛沙尼亞語"], s: "同屬烏拉爾語系，都用很多格尾、講母音和諧（愛沙尼亞語已消失），也不分陰陽性。", w: "分開了幾千年，單字幾乎認不出來。", o: "把匈牙利語當成全新的語言學。" },
    { lv: 1, t: "冰島語與北歐三語", l: ["冰島語", "挪威語", "瑞典語", "丹麥語"], s: "都從古諾斯語來，許多字根相同。", w: "冰島語保留古老的格變化，和其他三種不能互通。", o: "先學挪威語，再學冰島語。" },
    { lv: 1, t: "愛爾蘭語與威爾斯語", l: ["愛爾蘭語", "威爾斯語"], s: "都是動詞放句首，單字開頭的子音會隨語法改變。", w: "屬於不同分支，彼此聽不懂。", o: "威爾斯語拼寫較規則，可以先學。" },
    { lv: 1, t: "蒙古語與哈薩克語", l: ["蒙古語", "哈薩克語"], s: "都靠後綴、講母音和諧、動詞放句尾，也有一些互借的詞。", w: "分屬不同語系，單字大多不同。", o: "熟悉其中一個，另一個的語序就不陌生。" },
    { lv: 1, t: "班圖語的名詞分類", l: ["史瓦希里語", "祖魯語"], s: "同屬班圖語，名詞分成許多類，動詞和形容詞要跟著改字頭。", w: "祖魯語有聲調和搭嘴音，史瓦希里語都沒有。", o: "先學史瓦希里語。" }
  ];
  var LV = {
    3: { n: "幾乎能互通", d: "學會一個，另一個已經聽懂一大半。" },
    2: { n: "學起來省力", d: "不一定能直接溝通，但單字或語法可以搬過去用。" },
    1: { n: "有共通點", d: "多半是遠親或鄰居，共用一些借詞、文字或語法習慣。" }
  };

  /* ---------- 索引 ---------- */
  var L = {};
  TREE.forEach(function (f) {
    (f.b || [{ n: "", l: f.l }]).forEach(function (b) {
      b.l.forEach(function (x) { L[x[0]] = { n: x[0], f: x[1].split(" "), u: x[2] ? x[2] + "/" : "", fam: f, br: b.n }; });
    });
  });
  function mates(name) {
    var m = {};
    GROUPS.forEach(function (g) {
      if (g.l.indexOf(name) < 0) return;
      g.l.forEach(function (o) { if (o !== name && (!m[o] || m[o].lv < g.lv)) m[o] = g; });
    });
    return m;
  }

  /* ---------- 小工具 ---------- */
  function flag(c) {
    var i = FLAGS.indexOf(c);
    return '<i class="lt-flag" style="background-position:' + (i % 10) / 9 * 100 + "% " + Math.floor(i / 10) / 7 * 100 + '%"></i>';
  }
  function flags(x) { return x.f.map(flag).join(""); }
  function bars(n) { return '<span class="lt-bars" aria-hidden="true"><b></b><b' + (n < 2 ? ' class="o"' : "") + "></b><b" + (n < 3 ? ' class="o"' : "") + "></b></span>"; }
  function chip(n) {
    var x = L[n], inner = flags(x) + n;
    return x.u ? '<a class="lt-chip" href="' + x.u + '">' + inner + "</a>" : '<span class="lt-chip off">' + inner + "</span>";
  }
  function matesHTML(name) {
    var m = mates(name), out = "";
    [3, 2, 1].forEach(function (lv) {
      var seen = [];
      Object.keys(m).forEach(function (o) { if (m[o].lv === lv && seen.indexOf(m[o]) < 0) seen.push(m[o]); });
      if (!seen.length) return;
      out += '<div class="lt-lv"><h4>' + bars(lv) + LV[lv].n + "</h4>" + seen.map(function (g) {
        return '<div class="lt-m"><div class="lt-chips">' + Object.keys(m).filter(function (o) { return m[o] === g; }).map(chip).join("") + "</div><p>" + g.s + "</p><p class=\"w\">留意：" + g.w + "</p></div>";
      }).join("") + "</div>";
    });
    return out || '<p class="lt-none">這張圖上沒有它的近親，當成全新的語言，從文字和發音開始學。</p>';
  }

  /* ---------- 樣式 ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".lt-flag{display:inline-block;flex:none;width:24px;height:18px;border-radius:3px;background:url(language-tree-flags.webp) 0 0/1000% 800%;box-shadow:0 0 0 1px rgba(40,30,10,.16)}",
    ".lt-title{text-align:center;margin:26px 0 4px;font-family:var(--serif);color:#14284D;font-size:42px;font-weight:900;letter-spacing:6px;line-height:1.3}",
    ".lt-subt{display:flex;align-items:center;justify-content:center;gap:14px;margin:0 0 12px;font-family:var(--serif);font-weight:700;font-size:19px;letter-spacing:3px;color:#4A3420;font-variant-numeric:lining-nums}.lt-subt span{white-space:nowrap}.lt-steps b{font-variant-numeric:lining-nums}",
    ".lt-subt::before,.lt-subt::after{content:'';flex:0 1 90px;height:1px;background:#8d7a5f}",
    ".lt-key{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 20px;margin:0 0 18px;font-size:15px;color:#5b503f}",
    ".lt-key span{display:inline-flex;align-items:center;gap:7px}.lt-key i{width:10px;height:10px;border-radius:50%;background:#14284D}.lt-key i.o{background:#fff;box-shadow:inset 0 0 0 2px #8b8577}",
    ".lt-paper{background:#FBF4E6;border:1px solid var(--line);border-radius:20px;padding:6px 12px 18px}",
    ".lt-top{display:grid;grid-template-columns:minmax(0,1.62fr) minmax(0,1fr);gap:14px}",
    ".lt-col{display:flex;flex-direction:column;gap:12px}.lt-col>.lt-fam{flex:auto}.lt-duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}",
    ".lt-bot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px}.lt-bot .lt-fam{column-gap:18px;padding:14px 10px}.lt-bot .lt-hub{font-size:19px;padding:8px 13px}",
    ".lt-fam{position:relative;isolation:isolate;padding:14px 16px;display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;column-gap:26px}",
    ".lt-fam.half{padding:14px 8px;grid-template-columns:auto;row-gap:6px;align-content:center}.lt-fam.half .lt-hub{justify-self:start}.lt-fam.half .lt-list{padding-left:10px}",
    ".lt-fam::before{content:'';position:absolute;inset:2px;z-index:-2;background:var(--w);border-radius:46px 60px 40px 66px/54px 40px 62px 44px;filter:url(#ltWash)}",
    ".lt-fam>svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1;overflow:visible;pointer-events:none}",
    ".lt-fam path{fill:none;stroke:var(--c);stroke-linecap:round;transition:opacity .2s}",
    ".lt-hub{justify-self:center;background:var(--c);color:#fff;font-family:var(--serif);font-weight:900;font-size:20px;letter-spacing:1px;line-height:1.35;padding:8px 16px;border-radius:46% 54% 50% 50%/58% 52% 48% 42%;box-shadow:inset 0 0 0 2px var(--c),inset 0 0 0 3px rgba(255,255,255,.4);text-align:center;margin:0;white-space:nowrap}",
    ".lt-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}",
    ".lt-l{appearance:none;border:0;background:none;font:inherit;color:#231c12;font-family:var(--serif);font-weight:700;font-size:17px;line-height:1.3;display:flex;align-items:center;gap:7px;padding:3px 6px;margin:0;border-radius:8px;cursor:pointer;white-space:nowrap;min-height:29px;transition:opacity .2s,background .2s}",
    ".lt-l .d{flex:none;width:9px;height:9px;border-radius:50%;background:var(--c)}",
    ".lt-l.off{color:#6a6152;font-weight:500}.lt-l.off .d{background:#fff;box-shadow:inset 0 0 0 2px var(--c)}",
    ".lt-l:hover{background:rgba(255,255,255,.75)}.lt-l:focus-visible,.lt-chip:focus-visible,.lt-x:focus-visible,.lt-seg button:focus-visible,.lt-go:focus-visible{outline:3px solid var(--gold);outline-offset:1px}",
    ".lt-picked .lt-l{opacity:.38}.lt-picked .lt-l.rel,.lt-picked .lt-l.sel{opacity:1}.lt-l.rel{background:#fff;box-shadow:0 0 0 1.5px var(--c)}.lt-l.sel,.lt-l.sel.off{background:var(--c);color:#fff}.lt-l.sel .d{background:#fff}",
    ".lt-ie{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);column-gap:0;align-items:stretch;padding:18px 8px}",
    ".lt-ie>.lt-hub{grid-column:2;grid-row:1;align-self:start;font-size:27px;padding:12px 18px;margin:208px -60px 0;z-index:1}",
    ".lt-side{display:flex;flex-direction:column;justify-content:space-around;gap:12px;grid-row:1}.lt-side.l{grid-column:1}.lt-side.r{grid-column:3}",
    ".lt-br{display:flex;align-items:center;gap:22px}.lt-side.l .lt-br{flex-direction:row-reverse;justify-content:flex-end}.lt-side.r .lt-br{justify-content:flex-end}",
    ".lt-side.l .lt-l{flex-direction:row-reverse;margin-left:auto}",
    ".lt-pill{flex:none;font-family:var(--serif);font-weight:700;font-size:16px;color:#14284D;background:#B9D1EE;box-shadow:inset 0 0 0 1px rgba(18,58,107,.28);border-radius:999px;padding:4px 11px;white-space:nowrap}",
    ".lt-foot{text-align:center;margin:16px 0 0;font-size:14px;color:#6a5c46}",
    /* 詳細資料 */
    ".lt-sheet{position:fixed;left:50%;bottom:0;transform:translateX(-50%);z-index:30;width:min(760px,100%);max-height:52vh;overflow:auto;overscroll-behavior:contain;background:#fff;border-radius:20px 20px 0 0;box-shadow:0 -10px 40px rgba(30,25,10,.28);padding:16px 20px 24px}",
    ".lt-sheet[hidden]{display:none}",
    ".lt-hd{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;padding-right:44px}.lt-hd h3{margin:0;font-family:var(--serif);font-size:24px;color:#14284D}.lt-hd small{font-size:14px;color:#6a6152}",
    ".lt-x{position:absolute;right:12px;top:12px;width:40px;height:40px;border:0;border-radius:50%;background:#EEF3F8;color:#245A75;font-size:22px;line-height:1;cursor:pointer}",
    ".lt-go{display:inline-block;background:#245A75;color:#fff;text-decoration:none;font-weight:700;border-radius:999px;padding:6px 18px;font-size:16px}.lt-go:hover{background:#14384B}",
    ".lt-lv{margin-top:16px}.lt-lv h4{margin:0 0 6px;font-size:16px;color:#245A75;display:flex;align-items:center;gap:8px}",
    ".lt-bars{display:inline-flex;align-items:flex-end;gap:2px;height:14px}.lt-bars b{width:5px;height:6px;border-radius:1px;background:#C9962E}.lt-bars b:nth-child(2){height:10px}.lt-bars b:nth-child(3){height:14px}.lt-bars b.o{background:#DDD6C6}",
    ".lt-m{padding:10px 0;border-top:1px solid #E6EDF2}.lt-m p,.lt-g p{margin:6px 0 0;font-size:15.5px;line-height:1.7}.lt-m .w,.lt-g .w{color:#6a5a3c}",
    ".lt-chips{display:flex;flex-wrap:wrap;gap:7px}",
    ".lt-chip{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:3px 11px 3px 8px;border-radius:999px;font-size:15px;font-weight:700;text-decoration:none;color:#1C4A61;background:#E4F0F7;border:1px solid #9CC3D8}a.lt-chip:hover{background:#245A75;color:#fff}.lt-chip.off{background:#fff;border:1px dashed #b9b2a2;color:#6a6152;font-weight:500}",
    ".lt-none{margin:14px 0 0}",
    /* 學習方式 */
    ".lt-learn h3{font-family:var(--serif);font-size:25px;color:#245A75;letter-spacing:2px;margin:36px 0 4px}.lt-learn>p{margin:0 0 14px;font-size:16px;color:#5b503f}",
    ".lt-box{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px 20px}",
    ".lt-box label{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;font-family:var(--serif);font-weight:700;font-size:20px;color:#14284D}.lt-box select{font:500 17px var(--sans);padding:8px 12px;border-radius:10px;border:1px solid #7FA9C0;background:#F4F9FC;color:#14384B;max-width:100%}",
    ".lt-seg{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}.lt-seg button{display:inline-flex;align-items:center;gap:8px;font:700 16px var(--sans);border:1px solid #9CC3D8;background:#fff;color:#245A75;border-radius:999px;padding:8px 16px;cursor:pointer}.lt-seg button[aria-pressed=true]{background:#245A75;color:#fff;border-color:#245A75}",
    ".lt-gs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}.lt-g{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px}.lt-g h4{margin:0 0 10px;font-family:var(--serif);font-size:20px;color:#14284D}",
    ".lt-steps{list-style:none;counter-reset:s;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.lt-steps li{counter-increment:s;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px;font-size:15.5px;line-height:1.75}.lt-steps b{display:block;font-family:var(--serif);font-size:20px;color:#14284D;margin-bottom:4px}.lt-steps b::before{content:counter(s);display:inline-block;min-width:1.1em;color:#A87713}",
    ".lt-types{margin:0;background:#fff;border:1px solid var(--line);border-radius:16px;padding:4px 20px}.lt-types div{display:grid;grid-template-columns:150px 1fr;gap:4px 18px;padding:14px 0}.lt-types div+div{border-top:1px solid #E6EDF2}.lt-types dt{font-family:var(--serif);font-weight:700;font-size:18px;color:#14284D}.lt-types dd{margin:0;font-size:15.5px;line-height:1.75}.lt-types small{display:block;color:#6a5a3c;font-size:14.5px}",
    ".lt-src{font-size:14px!important;margin-top:18px!important}.lt-src a{color:#245A75}",
    "@media(max-width:900px){.lt-top,.lt-bot{grid-template-columns:minmax(0,1fr)}.lt-steps{grid-template-columns:1fr 1fr}}",
    "@media(max-width:600px){.lt-title{font-size:31px;letter-spacing:3px;margin-top:18px}.lt-subt{font-size:16px;letter-spacing:1px}.lt-paper{margin:0 -8px;padding:4px 8px 14px}.lt-l{min-height:36px}.lt-fam{column-gap:24px;padding:12px 8px}.lt-sheet{padding:14px 16px 22px}.lt-gs,.lt-steps{grid-template-columns:minmax(0,1fr)}.lt-types div{grid-template-columns:1fr}",
    ".lt-ie{display:flex;flex-direction:column;gap:14px;padding:18px 8px 18px 26px}.lt-ie>.lt-hub{margin:0;align-self:flex-start;margin-left:-14px}.lt-side{gap:14px}.lt-br,.lt-side.l .lt-br{flex-direction:row;justify-content:flex-start}.lt-side.l .lt-l{flex-direction:row;margin-left:0}.lt-pill{font-size:15px;padding:4px 9px}}",
    "@media(max-width:374px){.lt-l{font-size:15px;gap:5px;padding:3px 3px}.lt-hub{font-size:17px;padding:7px 10px}.lt-fam,.lt-bot .lt-fam{column-gap:16px;padding:10px 4px}.lt-bot .lt-hub{font-size:17px;padding:7px 10px}.lt-br{gap:12px}.lt-pill{font-size:13px;padding:3px 6px}.lt-ie{padding-left:22px}}",
    "@media(prefers-reduced-motion:reduce){.lt-l,.lt-fam path{transition:none}}"
  ].join("");
  document.head.appendChild(css);

  /* ---------- 家族樹 ---------- */
  function item(x) {
    return '<li><button type="button" class="lt-l' + (x[2] ? "" : " off") + '" data-l="' + x[0] + '" aria-pressed="false"><span class="d"></span>' + x[0] + x[1].split(" ").map(flag).join("") + "</button></li>";
  }
  function list(l) { return '<ul class="lt-list">' + l.map(item).join("") + "</ul>"; }
  function fam(f) {
    var h = '<div class="lt-fam' + (f.b ? " lt-ie" : f.half ? " half" : "") + '" style="--c:' + f.c + ";--w:" + f.w + '"><svg aria-hidden="true"></svg><h3 class="lt-hub">' + f.n.replace("－", "－<br>") + "</h3>";
    if (!f.b) return h + list(f.l) + "</div>";
    return h + ["l", "r"].map(function (s) {
      return '<div class="lt-side ' + s + '">' + f.b.filter(function (b) { return b.side === s; }).map(function (b) {
        return '<div class="lt-br">' + (b.n ? '<span class="lt-pill">' + b.n + "</span>" : "") + list(b.l) + "</div>";
      }).join("") + "</div>";
    }).join("") + "</div>";
  }
  function by(ids) { return ids.split(" ").map(function (i) { return fam(TREE.filter(function (f) { return f.id === i; })[0]); }).join(""); }
  treeRoot.innerHTML =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ltWash" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="22"/></filter></svg>' +
    '<h2 class="lt-title">世界語言家族樹</h2><p class="lt-subt"><span>' + TREE.length + "個代表性語系與語言分支</span></p>" +
    '<p class="lt-key"><span><i></i>本站有課程</span><span><i class="o"></i>還沒有課程</span><span>點一個語言，看它可以和誰一起學</span></p>' +
    '<div class="lt-paper"><div class="lt-top">' + by("ie") + '<div class="lt-col">' + by("ural turk mong sino") + '<div class="lt-duo">' + by("kor jap") + "</div></div></div>" +
    '<div class="lt-bot">' + by("afro an") + '<div class="lt-col">' + by("aa tai") + "</div>" + by("niger tupi kart") + "</div>" +
    '<p class="lt-foot">旗幟為代表性使用地區；分支為簡化示意。</p></div>';

  function draw(box) {
    var o = box.getBoundingClientRect(), svg = box.querySelector("svg"), hub = box.querySelector(".lt-hub").getBoundingClientRect(), out = "";
    if (!o.width) return;
    function r(e) { var q = e.getBoundingClientRect(); return { l: q.left - o.left, r: q.right - o.left, y: q.top - o.top + q.height / 2 }; }
    function curve(x1, y1, x2, y2, w) { var m = (x1 + x2) / 2; out += '<path stroke-width="' + w + '" d="M' + [x1, y1].join() + "C" + [m, y1, m, y2, x2, y2].join() + '"/>'; }
    var h = { l: hub.left - o.left, r: hub.right - o.left, x: hub.left - o.left + hub.width / 2, y: hub.top - o.top + hub.height / 2, b: hub.bottom - o.top, t: hub.top - o.top };
    function dots(root, x, y, left) { [].forEach.call(root.querySelectorAll(".d"), function (d) { var p = r(d); curve(x, y, left ? p.r - 2 : p.l + 2, p.y, 2); }); }
    if (box.classList.contains("half")) {
      [].forEach.call(box.querySelectorAll(".d"), function (d) { var p = r(d), x = h.l + 14; out += '<path stroke-width="2" d="M' + [x, h.b - 6] + "C" + [x - 6, p.y, x - 4, p.y, p.l + 2, p.y] + '"/>'; });
      svg.innerHTML = out; return;
    }
    if (!box.classList.contains("lt-ie")) { dots(box, h.r - 6, h.y, false); svg.innerHTML = out; return; }
    var narrow = getComputedStyle(box).display === "flex";
    [].forEach.call(box.querySelectorAll(".lt-br"), function (b) {
      var left = !narrow && b.parentNode.classList.contains("l"), pill = b.querySelector(".lt-pill"), p;
      function trunk(x, y, w) {
        if (narrow) { out += '<path stroke-width="' + w + '" d="M12,' + (h.y) + "V" + (y - 14) + "Q12," + y + " 26," + y + "H" + x + '"/>'; return; }
        var up = y < h.y, sx = h.x + (left ? -1 : 1) * 16, sy = Math.abs(y - h.y) < 40 ? h.y : (up ? h.t + 8 : h.b - 8);
        out += '<path stroke-width="' + w + '" d="M' + [sx, sy].join() + "C" + [sx, sy + (y - sy) * .55, sx, y, x, y].join() + '"/>';
      }
      if (pill) { p = r(pill); trunk(left ? p.r - 4 : p.l + 4, p.y, 5); dots(b, left ? p.l + 4 : p.r - 4, p.y, left); }
      else [].forEach.call(b.querySelectorAll(".d"), function (d) { var q = r(d); trunk(left ? q.r - 2 : q.l + 2, q.y, 3); });
    });
    svg.innerHTML = out;
  }
  var fams = [].slice.call(treeRoot.querySelectorAll(".lt-fam"));
  function drawAll() { fams.forEach(draw); }
  if (window.ResizeObserver) { var ro = new ResizeObserver(function (es) { es.forEach(function (e) { draw(e.target); }); }); fams.forEach(function (f) { ro.observe(f); }); }
  else window.addEventListener("resize", drawAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawAll);
  window.addEventListener("hashchange", function () { close(); requestAnimationFrame(drawAll); });

  /* ---------- 點選語言 ---------- */
  var sheet = document.createElement("div"), last = null;
  sheet.className = "lt-sheet"; sheet.hidden = true; sheet.tabIndex = -1;
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "語言資料");
  document.body.appendChild(sheet);
  function mark(name) {
    var m = name ? mates(name) : {};
    treeRoot.classList.toggle("lt-picked", !!name);
    [].forEach.call(treeRoot.querySelectorAll(".lt-l"), function (b) {
      var on = b.dataset.l === name;
      b.classList.toggle("sel", on); b.classList.toggle("rel", !!m[b.dataset.l]); b.setAttribute("aria-pressed", on);
    });
  }
  function close() { if (sheet.hidden) return; sheet.hidden = true; treeRoot.style.paddingBottom = ""; mark(null); if (last) last.focus({ preventScroll: true }); last = null; }
  function open(btn) {
    var x = L[btn.dataset.l];
    if (last === btn) return close();
    last = btn; mark(x.n);
    sheet.innerHTML = '<button type="button" class="lt-x" aria-label="關閉">×</button><div class="lt-hd">' + flags(x) + "<h3>" + x.n + "</h3><small>" + x.fam.n + (x.br ? " › " + x.br : "") + "</small>" + (x.u ? '<a class="lt-go" href="' + x.u + '">開始上課</a>' : "<small>本站還沒有課程</small>") + "</div>" + matesHTML(x.n);
    sheet.hidden = false; sheet.scrollTop = 0; sheet.focus({ preventScroll: true });
    treeRoot.style.paddingBottom = sheet.offsetHeight + "px";
    var gap = btn.getBoundingClientRect().bottom - (window.innerHeight - sheet.offsetHeight - 60);
    if (gap > 0) window.scrollBy({ top: gap });
  }
  treeRoot.addEventListener("click", function (e) { var b = e.target.closest(".lt-l"); if (b) open(b); });
  sheet.addEventListener("click", function (e) { if (e.target.closest(".lt-x")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  /* ---------- 學習方式 ---------- */
  var opts = TREE.map(function (f) {
    var ls = Object.keys(L).filter(function (n) { return L[n].fam === f; });
    return '<optgroup label="' + f.n + '">' + ls.map(function (n) { return "<option" + (n === "漢語" ? " selected" : "") + ' value="' + n + '">' + (n === "漢語" ? "漢語（中文）" : n) + "</option>"; }).join("") + "</optgroup>";
  }).join("");
  learnRoot.className += " lt-learn";
  learnRoot.innerHTML =
    "<h3>我會這個語言，接下來學什麼？</h3><p>選一個你已經會的語言，看看哪些語言最好接著學。點藍色的語言就能上課。</p>" +
    '<div class="lt-box"><label>我已經會 <select id="ltPick">' + opts + '</select></label><div id="ltOut" aria-live="polite"></div></div>' +
    "<h3>哪些語言可以彼此學習</h3><p>依照相近的程度分成三級。</p>" +
    '<div class="lt-seg">' + [3, 2, 1].map(function (n) { return '<button type="button" data-lv="' + n + '" aria-pressed="' + (n === 3) + '">' + bars(n) + LV[n].n + "</button>"; }).join("") + '</div><div id="ltGroups"></div>' +
    "<h3>學語言的方式</h3><p>每種語言都可以照這六步走。</p>" +
    '<ol class="lt-steps">' + [
      ["先聽，再跟著說", "每天十分鐘，點課程裡的字聽發音，馬上跟著唸。先求聽得出差別，再求唸得準。"],
      ["把文字學起來", "遇到新字母，先用一兩週認熟。近似音只是拐杖，認得字母以後就放下它。"],
      ["學整句，不只背單字", "從問安、介紹自己、問路這些常用句開始，把新單字換進同一個句型。"],
      ["蓋住答案，自己想", "先試著說出來再看答案，並在第 1、3、7、14、30 天各複習一次。這比一直重讀更記得住。"],
      ["早一點開口", "每課選三句，當週就對人說。可以從召會生活的問安、禱告和傳福音的短句開始。"],
      ["站穩了，再學鄰居", "能用簡單句子談話以後，再學相近的語言，用對照表只記不同的地方。"]
    ].map(function (s) { return "<li><b>" + s[0] + "</b>" + s[1] + "</li>"; }).join("") + "</ol>" +
    "<h3>兩個很像的語言，不要同時起步</h3><p>相近的語言學得快，也最容易混淆。先把一個學到能談話，再開始第二個。想同時學兩種，就挑差別大的，例如泰語配西班牙語。</p>" +
    "<h3>依語言特點調整</h3>" +
    '<dl class="lt-types">' + [
      ["有聲調", "聲調要和單字一起記，不要事後再補。用手勢畫出高低，錄音和原音比對。", "泰語、寮語、越南語、粵語、緬甸語"],
      ["名詞有格變化", "不要硬背整張表。先記「介詞＋名詞」的整組說法，再回頭看表。", "俄語、波蘭語、捷克語、立陶宛語、德語、匈牙利語"],
      ["動詞放最後", "聽到句尾才知道意思。練習先說時間、地點、對象，最後才說動作。", "日語、韓語、土耳其語、印地語、波斯語、緬甸語"],
      ["由右往左寫", "先學字母在詞首、詞中、詞尾的樣子。母音常省略不寫，所以單字要連著聲音記。", "阿拉伯語、波斯語、烏爾都語、普什圖語、希伯來語"]
    ].map(function (t) { return "<div><dt>" + t[0] + "</dt><dd>" + t[1] + "<small>" + t[2] + "</small></dd></div>"; }).join("") + "</dl>" +
    '<p class="lt-src">互通程度因人、因地而異，這裡是簡化整理。參考：<a href="https://en.wikipedia.org/wiki/Mutual_intelligibility">語言互通性（維基百科）</a>、<a href="https://www.scientificamerican.com/article/what-works-what-doesn-t/">有效學習法（Scientific American）</a></p>';

  var pick = document.getElementById("ltPick"), outBox = document.getElementById("ltOut"), gBox = document.getElementById("ltGroups");
  function showPick() { outBox.innerHTML = matesHTML(pick.value); }
  function showLv(n) {
    [].forEach.call(learnRoot.querySelectorAll("[data-lv]"), function (b) { b.setAttribute("aria-pressed", b.dataset.lv === String(n)); });
    gBox.innerHTML = "<p>" + LV[n].d + '</p><div class="lt-gs">' + GROUPS.filter(function (g) { return g.lv === n; }).map(function (g) {
      return '<div class="lt-g"><h4>' + g.t + '</h4><div class="lt-chips">' + g.l.map(chip).join("") + "</div><p>" + g.s + '</p><p class="w">留意：' + g.w + "</p><p><strong>怎麼學：</strong>" + g.o + "</p></div>";
    }).join("") + "</div>";
  }
  pick.addEventListener("change", showPick);
  learnRoot.querySelector(".lt-seg").addEventListener("click", function (e) { var b = e.target.closest("[data-lv]"); if (b) showLv(+b.dataset.lv); });
  showPick(); showLv(3);
})();
