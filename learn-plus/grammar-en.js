/* 英語 句子結構拆解（入門 第 1–15 堂）
   格式："原句":{e:圖示, c:"片段=成分 / 片段=成分", n:提示}
   成分：S 主詞 V 動詞 O 受詞 C 補語 AUX 助動詞 NEG 否定 M 時間地點方式 Q 疑問詞 P 介系詞 CJ 連接詞 X 語氣／其他 */
window.LP_SCENES=Object.assign(window.LP_SCENES||{},{1:'classroom',2:'classroom',3:'park',4:'home',5:'home',6:'street',7:'cafe',8:'shop',9:'home',10:'shop',11:'classroom',12:'home',13:'bedroom',14:'home',15:'classroom'});
Object.assign(window.LP_GRAMMAR,{
/* 1–2 */
"A is for apple.":{e:"🍎",c:"A=S / is=V / for apple=M",n:"「X is for …」是教字母的固定說法：X 是 … 的 X。"},
"How do you spell your name?":{e:"✍️",c:"How=Q / do=AUX / you=S / spell=V / your name=O",n:"一般動詞的問句要請 do 來幫忙：疑問詞＋do＋主詞＋動詞原形。"},
"Can you say the ABCs?":{e:"🔤",c:"Can=AUX / you=S / say=V / the ABCs=O",n:"Can 放句首就變成問句：「你會……嗎？」"},
"Yes, I can.":{e:"🙋",c:"Yes,=X / I=S / can=AUX",n:"簡答只要主詞＋助動詞，後面的動詞可以省略。"},
/* 3 */
"The cat is fat.":{e:"🐱",c:"The cat=S / is=V / fat=C",n:"be 動詞（is）後面接形容詞，用來描述主詞。"},
"The bed is red.":{e:"🛏️",c:"The bed=S / is=V / red=C",n:"顏色也是形容詞，放在 is 後面描述主詞。"},
"Sit on the mat.":{e:"🧘",c:"Sit=V / on the mat=M",n:"祈使句：省略主詞 you，直接用動詞原形開頭，表示請對方做某事。"},
"The pot is hot.":{e:"🍲",c:"The pot=S / is=V / hot=C"},
"Run to the bus!":{e:"🚌",c:"Run=V / to the bus=M",n:"祈使句加驚嘆號，語氣比較急。"},
/* 4 */
"I like cake.":{e:"🍰",c:"I=S / like=V / cake=O",n:"最基本的句型：主詞＋動詞＋受詞。"},
"My bike is at home.":{e:"🚲",c:"My bike=S / is=V / at home=M",n:"be 動詞＋地點＝「在某處」。"},
"The baby is cute.":{e:"👶",c:"The baby=S / is=V / cute=C"},
"I see a boat.":{e:"⛵",c:"I=S / see=V / a boat=O"},
"It's a rainy day.":{e:"🌧️",c:"It=S / 's=V / a rainy day=C",n:"It's＝It is。說天氣時常用 it 當主詞。"},
/* 5 */
"Thank you very much.":{e:"🙏",c:"Thank=V / you=O / very much=M",n:"口語省略了主詞 I；very much 放句尾加強語氣。"},
"This is my mother.":{e:"👩",c:"This=S / is=V / my mother=C",n:"介紹人時用 This is …，不用 She is …。"},
"I think it's right.":{e:"🤔",c:"I=S / think=V / it's right=O",n:"think 後面可以接一整句話當受詞（中間省略了 that）。"},
"I love the light.":{e:"💡",c:"I=S / love=V / the light=O"},
/* 6 */
"How are you today?":{e:"😊",c:"How=Q / are=V / you=S / today=M",n:"疑問詞放句首，be 動詞移到主詞前面。"},
"I'm great, thanks. And you?":{e:"👍",c:"I=S / 'm=V / great=C / thanks. And you?=X",n:"回答之後加 And you? 把問題丟回給對方，對話就接得下去。"},
"See you tomorrow!":{e:"👋",c:"See=V / you=O / tomorrow=M",n:"省略了 I'll，是很常用的道別。"},
"Have a nice day!":{e:"☀️",c:"Have=V / a nice day=O",n:"祈使句也可以用來祝福別人。"},
/* 7 */
"My name is Grace Wang.":{e:"🪪",c:"My name=S / is=V / Grace Wang=C",n:"英文名字先名後姓：Grace（名）Wang（姓）。"},
"I'm from Taiwan.":{e:"🇹🇼",c:"I=S / 'm=V / from Taiwan=M",n:"be from＋地方＝來自哪裡。"},
"I live in Taichung.":{e:"🏙️",c:"I=S / live=V / in Taichung=M",n:"城市前面用 in。"},
"I'm an engineer.":{e:"👷",c:"I=S / 'm=V / an engineer=C",n:"說職業要加 a／an；母音開頭的字用 an。"},
"I like reading and hiking.":{e:"📚",c:"I=S / like=V / reading and hiking=O",n:"like＋動詞-ing，表示喜歡做的事。"},
/* 8 */
"How old are you?":{e:"🎂",c:"How old=Q / are=V / you=S",n:"How old 一起當疑問詞，問年紀。"},
"I'm thirty-two years old.":{e:"3️⃣",c:"I=S / 'm=V / thirty-two years old=C",n:"21–99 的數字中間加連字號：thirty-two。"},
"What's your phone number?":{e:"📱",c:"What=Q / 's=V / your phone number=S"},
"It's 0912-345-678.":{e:"☎️",c:"It=S / 's=V / 0912-345-678=C",n:"電話號碼一個數字一個數字唸，0 常唸成 oh。"},
"Is it thirteen or thirty?":{e:"❓",c:"Is=V / it=S / thirteen or thirty=C",n:"be 動詞放句首就是問句。-teen 重音在後，-ty 重音在前。"},
/* 9 */
"This is my family.":{e:"👨‍👩‍👧",c:"This=S / is=V / my family=C"},
"She is my older sister.":{e:"👧",c:"She=S / is=V / my older sister=C",n:"英文的姊姊、妹妹要說 older sister／younger sister。"},
"His name is Peter.":{e:"🧑",c:"His name=S / is=V / Peter=C",n:"his 是「他的」，her 是「她的」。"},
"I have two brothers.":{e:"👬",c:"I=S / have=V / two brothers=O",n:"兩個以上的名詞要加 s。"},
"My grandmother is eighty.":{e:"👵",c:"My grandmother=S / is=V / eighty=C",n:"說年齡時 years old 可以省略。"},
/* 10 */
"What color is your bag?":{e:"🎒",c:"What color=Q / is=V / your bag=S"},
"It's black and white.":{e:"⚫",c:"It=S / 's=V / black and white=C"},
"I have a small brown dog.":{e:"🐕",c:"I=S / have=V / a small brown dog=O",n:"兩個形容詞的順序：大小在前，顏色在後，再接名詞。"},
"Her hair is long.":{e:"💇",c:"Her hair=S / is=V / long=C"},
"This phone is new.":{e:"📱",c:"This phone=S / is=V / new=C"},
/* 11 */
"What's this?":{e:"❔",c:"What=Q / 's=V / this=S"},
"It's an eraser.":{e:"🧽",c:"It=S / 's=V / an eraser=C",n:"eraser 是母音開頭，所以用 an。"},
"These are my keys.":{e:"🔑",c:"These=S / are=V / my keys=C",n:"複數：these＋are，名詞也要加 s。"},
"Is that your phone?":{e:"📱",c:"Is=V / that=S / your phone=C",n:"this 指近的，that 指遠的。"},
"Please open the window.":{e:"🪟",c:"Please=X / open=V / the window=O",n:"祈使句前面加 Please，聽起來比較客氣。"},
/* 12 */
"What day is it today?":{e:"📅",c:"What day=Q / is=V / it=S / today=M",n:"問星期幾用 What day，問日期用 What's the date。"},
"It's Wednesday.":{e:"🗓️",c:"It=S / 's=V / Wednesday=C",n:"星期的第一個字母要大寫。"},
"What's the date today?":{e:"📆",c:"What=Q / 's=V / the date=S / today=M"},
"It's December sixth.":{e:"🎄",c:"It=S / 's=V / December sixth=C",n:"日期用序數：first、second、third、sixth。"},
"My birthday is on April third.":{e:"🎉",c:"My birthday=S / is=V / on April third=M",n:"某一天前面用 on；只有月份時用 in。"},
/* 13 */
"What time is it?":{e:"⏰",c:"What time=Q / is=V / it=S"},
"It's a quarter past nine.":{e:"🕘",c:"It=S / 's=V / a quarter past nine=C",n:"a quarter＝15 分鐘，past＝過了。"},
"I get up at six thirty.":{e:"🌅",c:"I=S / get up=V / at six thirty=M",n:"幾點幾分前面用 at。get up 兩個字一起當一個動詞。"},
"I go to work at eight.":{e:"💼",c:"I=S / go=V / to work=M / at eight=M",n:"地點在前、時間在後，是英文常見的順序。"},
"I go to bed at eleven p.m.":{e:"🌙",c:"I=S / go=V / to bed=M / at eleven p.m.=M",n:"go to bed 是上床睡覺，bed 前面不加 the。"},
/* 14 */
"I'm hungry.":{e:"😋",c:"I=S / 'm=V / hungry=C"},
"I like noodles, but I don't like beef.":{e:"🍜",c:"I=S / like=V / noodles=O / but=CJ / I=S / don't=NEG / like=V / beef=O",n:"but 連接兩個相反的意思；否定用 don't＋動詞原形。"},
"Can I have a glass of water?":{e:"🥛",c:"Can=AUX / I=S / have=V / a glass of water=O",n:"Can I have …? 是點餐、要東西最常用的禮貌說法。"},
"She likes fruit very much.":{e:"🍓",c:"She=S / likes=V / fruit=O / very much=M",n:"主詞是 he／she／it 時，動詞要加 s：likes。"},
"This chicken is delicious!":{e:"🍗",c:"This chicken=S / is=V / delicious=C"},
/* 15 */
"Let me introduce myself.":{e:"🙋",c:"Let=V / me=O / introduce=V / myself=O",n:"Let＋人＋動詞原形＝讓某人做某事。"},
"My favorite food is beef noodles.":{e:"🍜",c:"My favorite food=S / is=V / beef noodles=C"},
"I usually get up at seven.":{e:"⏰",c:"I=S / usually=M / get up=V / at seven=M",n:"usually、always 這類頻率副詞放在一般動詞前面。"},
"Could you say that again, please?":{e:"🔁",c:"Could=AUX / you=S / say=V / that=O / again=M / please?=X",n:"Could you …? 比 Can you …? 更客氣。"},
"Sorry, I don't understand.":{e:"😅",c:"Sorry,=X / I=S / don't=NEG / understand=V",n:"聽不懂時可以放心這樣說，再請對方說一次。"}
});
