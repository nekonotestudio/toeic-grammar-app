// questions.js — TOEIC Part5/6 文法・語彙トレーナー Vol.1 (Q1–50)
// category: hinshi(品詞) / jisei(時制・態・一致) / junbudoushi(準動詞)
// ※すべてオリジナルの例文。実際の試験問題の転載はしていません。

const QUESTIONS = [
// ==================== 品詞 1-20 ====================
{
  category:"hinshi", catLabel:"品詞",
  q:"The new software will significantly ______ the efficiency of our workflow.",
  options:["improve","improvement","improved","improvingly"],
  answer:0,
  explanation:"助動詞 will ＋副詞 significantly の後は動詞の原形。improve（動詞）が正解。improvement は名詞なので不可です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"All employees must submit their reports in a ______ manner.",
  options:["time","timely","timing","times"],
  answer:1,
  explanation:"空所は名詞 manner を修飾する形容詞の位置。timely（時宜を得た・タイムリーな）が正解。timely は -ly でも形容詞です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The manager reviewed the proposal ______ before the meeting.",
  options:["care","careful","carefully","caring"],
  answer:2,
  explanation:"動詞 reviewed を修飾するのは副詞。carefully（注意深く）が正解。careful は形容詞なので動詞は修飾できません。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The company announced a significant ______ in quarterly profits.",
  options:["increase","increasing","increasingly","increased"],
  answer:0,
  explanation:"形容詞 significant の後、冠詞 a に続く名詞が必要。increase（増加）が名詞。increasingly は副詞で不可です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The presentation was highly ______ to the new investors.",
  options:["inform","information","informative","informatively"],
  answer:2,
  explanation:"be動詞 was ＋副詞 highly の後は形容詞（補語）。informative（有益な）が正解。informatively は副詞なので補語になれません。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"We appreciate your ______ during the system maintenance.",
  options:["patient","patiently","patience","patients"],
  answer:2,
  explanation:"所有格 your の後は名詞。patience（忍耐）が正解。patient は形容詞または「患者」、patients は複数名詞で文意に合いません。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The technician fixed the machine ______ than expected.",
  options:["quick","quickly","more quickly","quickest"],
  answer:2,
  explanation:"than があるので比較級。動詞 fixed を修飾する副詞の比較級 more quickly が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"Our team is responsible for the ______ of new products.",
  options:["develop","developing","development","developed"],
  answer:2,
  explanation:"冠詞 the の後、前置詞 of の前は名詞。development（開発）が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The instructions were written ______ so that anyone could follow them.",
  options:["clear","clearly","clarity","cleared"],
  answer:1,
  explanation:"動詞（過去分詞）written を修飾するのは副詞。clearly（明確に）が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"There has been a noticeable ______ in customer satisfaction this year.",
  options:["improve","improving","improvement","improved"],
  answer:2,
  explanation:"形容詞 noticeable の後、冠詞 a に続く名詞が必要。improvement（改善）が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The new policy applies to all ______ employees.",
  options:["full-time","fully-time","full-timely","fullness"],
  answer:0,
  explanation:"名詞 employees を修飾する形容詞（複合形容詞）が必要。full-time（常勤の）が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"Sales figures rose ______ after the marketing campaign.",
  options:["dramatic","dramatically","drama","dramatize"],
  answer:1,
  explanation:"自動詞 rose を修飾するのは副詞。dramatically（劇的に）が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The board made a ______ decision to expand overseas.",
  options:["strategy","strategic","strategically","strategize"],
  answer:1,
  explanation:"冠詞 a と名詞 decision の間は形容詞。strategic（戦略的な）が正解です。strategically は副詞で不可。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"Please contact the help desk for further ______.",
  options:["assist","assistant","assistance","assisted"],
  answer:2,
  explanation:"形容詞 further の後、前置詞 for の目的語となる名詞が必要。assistance（援助）が正解。assistant は「助手」で文意に合いません。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The results of the survey were quite ______.",
  options:["surprise","surprising","surprisingly","surprised"],
  answer:1,
  explanation:"物事が「驚かせる」性質は現在分詞由来の形容詞。surprising（驚くべき）が正解。surprised は「（人が）驚いた」で主語 results に合いません。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"He handled the difficult situation with great ______.",
  options:["profession","professional","professionally","professionalism"],
  answer:3,
  explanation:"前置詞 with と形容詞 great の後は名詞。professionalism（プロ意識）が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The factory operates ______ throughout the night.",
  options:["continuous","continuously","continue","continuity"],
  answer:1,
  explanation:"自動詞 operates を修飾する副詞が必要。continuously（継続的に）が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"Their ______ to quality has earned them a strong reputation.",
  options:["commit","committed","commitment","committing"],
  answer:2,
  explanation:"所有格 Their の後、主語となる名詞が必要。commitment（献身・こだわり）が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"The manual provides a ______ overview of the procedure.",
  options:["comprehend","comprehensive","comprehensively","comprehension"],
  answer:1,
  explanation:"冠詞 a と名詞 overview の間は形容詞。comprehensive（包括的な）が正解です。"
},
{
  category:"hinshi", catLabel:"品詞",
  q:"Employees are encouraged to work ______ on the project.",
  options:["collaborate","collaborative","collaboratively","collaboration"],
  answer:2,
  explanation:"自動詞 work を修飾するのは副詞。collaboratively（協力して）が正解です。"
},

// ==================== 時制・態・一致 21-38 ====================
{
  category:"jisei", catLabel:"時制・態",
  q:"By the time the manager arrived, the meeting ______ already started.",
  options:["has","had","have","having"],
  answer:1,
  explanation:"By the time ＋過去形（arrived）で、それより前の動作は過去完了。had already started が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"The report ______ by the assistant yesterday.",
  options:["prepared","was prepared","has prepared","preparing"],
  answer:1,
  explanation:"report は「準備される」側なので受動態。yesterday より過去の受動態 was prepared が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"She ______ for this company since 2015.",
  options:["works","worked","has worked","is working"],
  answer:2,
  explanation:"since ＋過去の時点があるので現在完了。has worked（ずっと働いている）が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"The new store ______ next month.",
  options:["opened","opens","will open","has opened"],
  answer:2,
  explanation:"next month は未来を表すので未来形。will open が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"All applications must ______ by Friday.",
  options:["submit","be submitted","submitting","submitted"],
  answer:1,
  explanation:"applications は「提出される」側なので受動態。助動詞 must の後は be submitted が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"The technicians ______ the equipment when the power went out.",
  options:["repair","were repairing","have repaired","repairs"],
  answer:1,
  explanation:"「〜していた最中に…した」は過去進行形。were repairing が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"Each of the participants ______ a name tag at the entrance.",
  options:["receive","receives","are receiving","have received"],
  answer:1,
  explanation:"Each of ＋複数名詞は単数扱い。三人称単数現在の receives が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"The documents ______ to the client as soon as they are ready.",
  options:["will send","will be sent","sent","sending"],
  answer:1,
  explanation:"documents は「送られる」側なので受動態。未来の受動態 will be sent が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"If you ______ any questions, please contact our support team.",
  options:["have","will have","had","having"],
  answer:0,
  explanation:"条件を表す if節では未来のことも現在形で表します。have が正解（will have は不可）です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"The building ______ constructed over ten years ago.",
  options:["is","was","has","will be"],
  answer:1,
  explanation:"ten years ago（過去の時点）より、過去の受動態 was constructed が適切。was が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"Prices ______ since the beginning of the year.",
  options:["rise","rose","have risen","are rising"],
  answer:2,
  explanation:"since ＋過去の起点があるので現在完了。have risen（上がってきている）が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"The team ______ working on the new design at the moment.",
  options:["is","are","was","has"],
  answer:0,
  explanation:"team は集合名詞で単数扱い（アメリカ英語）。at the moment があるので現在進行形 is working。is が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"The award ______ to the best employee every year.",
  options:["gives","is given","giving","has given"],
  answer:1,
  explanation:"award は「与えられる」側なので受動態。every year（習慣）で現在形の受動態 is given が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"Neither the manager nor the employees ______ aware of the change.",
  options:["was","were","is","has been"],
  answer:1,
  explanation:"Neither A nor B では B（近い方 employees）に動詞を合わせます。複数なので were が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"The conference ______ next week has been postponed.",
  options:["schedule","scheduled","scheduling","schedules"],
  answer:1,
  explanation:"名詞 conference を後ろから修飾する過去分詞（受動）。scheduled（予定された）が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"The number of online orders ______ increasing rapidly.",
  options:["are","is","have","were"],
  answer:1,
  explanation:"The number of ＋複数名詞は「数」が主語で単数扱い。is が正解です（A number of なら複数扱い）。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"After the contract ______ signed, we will begin the project.",
  options:["is","was","has","will be"],
  answer:0,
  explanation:"時を表す after節では未来のことも現在形。受動態 is signed が正解です。"
},
{
  category:"jisei", catLabel:"時制・態",
  q:"They ______ the results by the end of this week.",
  options:["announce","will have announced","announced","announcing"],
  answer:1,
  explanation:"by the end of this week（未来の期限までに完了）は未来完了。will have announced が正解です。"
},

// ==================== 準動詞 39-50 ====================
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"The company plans ______ a new branch overseas.",
  options:["open","to open","opening","opened"],
  answer:1,
  explanation:"plan は to不定詞を目的語にとる動詞。to open が正解です（plan to do）。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"We look forward to ______ from you soon.",
  options:["hear","hearing","heard","be heard"],
  answer:1,
  explanation:"look forward to の to は前置詞なので後ろは動名詞。hearing が正解です。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"The staff members enjoyed ______ at the company retreat.",
  options:["participate","to participate","participating","participated"],
  answer:2,
  explanation:"enjoy は動名詞を目的語にとる動詞。participating が正解です（enjoy doing）。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"The manager asked the team ______ the deadline.",
  options:["meet","to meet","meeting","met"],
  answer:1,
  explanation:"ask ＋人＋to do の形。to meet が正解です。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"______ the report on time, she stayed late at the office.",
  options:["Finish","To finish","Finished","Finishing"],
  answer:1,
  explanation:"文頭で「〜するために」の目的を表す to不定詞。To finish が正解です。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"The products ______ in this factory are exported worldwide.",
  options:["make","made","making","to make"],
  answer:1,
  explanation:"名詞 products を後ろから修飾する過去分詞（受動：作られる）。made が正解です。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"The customer suggested ______ the delivery date.",
  options:["change","to change","changing","changed"],
  answer:2,
  explanation:"suggest は動名詞を目的語にとる動詞。changing が正解です（suggest doing）。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"The employees are required ______ safety training.",
  options:["complete","to complete","completing","completed"],
  answer:1,
  explanation:"be required to do（〜することを求められる）の形。to complete が正解です。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"______ from the top floor, the city looks beautiful.",
  options:["See","Seen","Seeing","To see"],
  answer:1,
  explanation:"分詞構文で「〜されると（見られると）」の受動の意味。過去分詞 Seen が正解です。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"The company avoided ______ additional costs by planning ahead.",
  options:["incur","to incur","incurring","incurred"],
  answer:2,
  explanation:"avoid は動名詞を目的語にとる動詞。incurring が正解です（avoid doing）。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"There are several issues ______ before the launch.",
  options:["resolve","to resolve","resolving","resolved"],
  answer:1,
  explanation:"名詞 issues を修飾し「これから解決すべき」未来・必要を表す to不定詞。to resolve が正解です。"
},
{
  category:"junbudoushi", catLabel:"準動詞",
  q:"The presentation was designed ______ the audience's attention.",
  options:["capture","to capture","capturing","captured"],
  answer:1,
  explanation:"be designed to do（〜するように設計されている）の形。目的を表す to capture が正解です。"
}
]; // end QUESTIONS（50問）
