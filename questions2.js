// questions2.js — TOEIC Part5/6 文法・語彙トレーナー Vol.2 (Q51–100)
// category: setsuzoku(接続詞・前置詞・関係詞) / goi(語彙・語法) / part6(Part6・文脈)

const QUESTIONS2 = [
// ==================== 接続詞・前置詞・関係詞 51-70 ====================
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"The event was canceled ______ the bad weather.",
  options:["because","because of","although","while"],
  answer:1,
  explanation:"後ろが名詞句（the bad weather）なので前置詞。because of（〜のせいで）が正解。because は後ろに文（S+V）が必要です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"______ the rain, the outdoor event proceeded as planned.",
  options:["Although","Despite","Because","While"],
  answer:1,
  explanation:"後ろが名詞句（the rain）で「〜にもかかわらず」の意味。前置詞 Despite が正解。Although は接続詞で後ろに文が必要です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"Please turn off the lights ______ you leave the office.",
  options:["during","while","when","despite"],
  answer:2,
  explanation:"後ろに文（you leave）が続き「〜するとき」。接続詞 when が正解。during は前置詞で後ろに名詞が必要です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"The office remained open ______ the holiday season.",
  options:["while","during","although","because"],
  answer:1,
  explanation:"後ろが名詞句（the holiday season）で「〜の間」。前置詞 during が正解。while は接続詞で後ろに文が必要です。"
},
{
  category:"setsuzoku", catLabel:"関係詞",
  q:"The employee ______ won the award works in marketing.",
  options:["who","which","whose","whom"],
  answer:0,
  explanation:"先行詞が人（employee）で、関係詞が主語の働き。主格の who が正解です。"
},
{
  category:"setsuzoku", catLabel:"関係詞",
  q:"The report ______ you submitted was very detailed.",
  options:["who","which","whose","where"],
  answer:1,
  explanation:"先行詞が物（report）で目的格。which が正解です（that も可）。"
},
{
  category:"setsuzoku", catLabel:"関係詞",
  q:"We visited the factory ______ the products are manufactured.",
  options:["which","that","where","who"],
  answer:2,
  explanation:"先行詞が場所（factory）で、後ろが完全な文。関係副詞 where が正解です。"
},
{
  category:"setsuzoku", catLabel:"関係詞",
  q:"The manager ______ office is on the third floor is out today.",
  options:["who","which","whose","whom"],
  answer:2,
  explanation:"「その人のオフィス」という所有の関係。所有格の関係代名詞 whose が正解です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"______ you have any concerns, feel free to contact us.",
  options:["Should","Despite","During","Because of"],
  answer:0,
  explanation:"Should you ＝ If you should の倒置で「万一〜なら」。Should が正解です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"The project was completed on time ______ several difficulties.",
  options:["although","in spite of","because","even though"],
  answer:1,
  explanation:"後ろが名詞句（several difficulties）で「〜にもかかわらず」。前置詞句 in spite of が正解です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"Employees may work from home ______ they meet their deadlines.",
  options:["as long as","despite","during","in addition to"],
  answer:0,
  explanation:"後ろが文で「〜さえすれば」の条件。接続詞 as long as が正解です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"The store offers free delivery ______ orders over $50.",
  options:["for","during","while","although"],
  answer:0,
  explanation:"後ろが名詞句（orders over $50）で「〜に対して」。前置詞 for が正解です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"We hired two new staff members ______ the increased workload.",
  options:["due to","because","so","although"],
  answer:0,
  explanation:"後ろが名詞句（the increased workload）で「〜のために」。前置詞句 due to が正解です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"The instructions were unclear, ______ many customers complained.",
  options:["so","because","despite","during"],
  answer:0,
  explanation:"「〜だったので…」と結果を導く等位接続詞 so が正解です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"______ finishing the report, she sent it to her supervisor.",
  options:["After","During","Despite","Although"],
  answer:0,
  explanation:"後ろが動名詞句（finishing）で「〜した後で」。前置詞 After が正解（After doing）です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"The new system is easy to use ______ its many advanced features.",
  options:["despite","although","because","while"],
  answer:0,
  explanation:"後ろが名詞句（its many advanced features）で「〜にもかかわらず」。前置詞 despite が正解です。"
},
{
  category:"setsuzoku", catLabel:"関係詞",
  q:"This is the reason ______ the meeting was postponed.",
  options:["why","which","where","who"],
  answer:0,
  explanation:"先行詞が reason で、後ろが完全な文。関係副詞 why が正解です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"______ the budget was limited, the team achieved excellent results.",
  options:["Even though","Despite","Because of","During"],
  answer:0,
  explanation:"後ろが文（the budget was limited）で「〜だけれども」。接続詞 Even though が正解です。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"Customers can pay ______ credit card or cash.",
  options:["either by","both","despite","because of"],
  answer:0,
  explanation:"either A or B（AかBのどちらか）の相関表現。手段を表す by と合わせ either by が正解です。"
},

// ==================== 語彙・語法 71-88 ====================
{
  category:"goi", catLabel:"語彙・語法",
  q:"The manager will ______ a decision by the end of the week.",
  options:["make","do","take","give"],
  answer:0,
  explanation:"「決定を下す」は make a decision。動詞と名詞の組み合わせ（コロケーション）を覚えましょう。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The conference will ______ place in the main hall.",
  options:["make","take","do","give"],
  answer:1,
  explanation:"「行われる・開催される」は take place。決まった言い回しです。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"Please ______ to the attached document for details.",
  options:["refer","reflect","reserve","require"],
  answer:0,
  explanation:"refer to（〜を参照する）。「添付書類を参照してください」の意味で refer が正解です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The company is committed ______ providing excellent service.",
  options:["to","for","with","on"],
  answer:0,
  explanation:"be committed to doing（〜することに尽力する）。to は前置詞で後ろは動名詞。to が正解です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"We need to ______ the problem before it gets worse.",
  options:["address","express","impress","depress"],
  answer:0,
  explanation:"address a problem（問題に対処する）。address には「対処する」の意味があります。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The new employee quickly ______ to the company culture.",
  options:["adapted","adopted","accepted","admitted"],
  answer:0,
  explanation:"adapt to（〜に適応する）。adopt（採用する）と混同しやすいので注意。adapted が正解です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"All prices are ______ to change without notice.",
  options:["subject","object","project","reject"],
  answer:0,
  explanation:"be subject to（〜の対象となる・〜しがちである）。「予告なく変更されることがあります」の定型表現です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The manager asked the staff to ______ with the new guidelines.",
  options:["comply","apply","reply","supply"],
  answer:0,
  explanation:"comply with（〜に従う）。「新しいガイドラインに従う」の意味で comply が正解です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The two departments will ______ on the new project.",
  options:["collaborate","celebrate","calculate","circulate"],
  answer:0,
  explanation:"collaborate on（〜で協力する）。「2部署が新プロジェクトで協働する」の意味です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The report ______ the importance of customer feedback.",
  options:["emphasizes","memorizes","organizes","apologizes"],
  answer:0,
  explanation:"emphasize（強調する）。「顧客の声の重要性を強調する」の意味で emphasizes が正解です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"Employees are entitled ______ paid vacation after one year.",
  options:["to","for","with","of"],
  answer:0,
  explanation:"be entitled to（〜の権利がある）。to が正解です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The company plans to ______ its operations into Asia.",
  options:["expand","expend","expense","expect"],
  answer:0,
  explanation:"expand（拡大する）。「アジアへ事業を拡大する」の意味。expend（費やす）と混同しないよう注意です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"Thank you for your ______ to this matter.",
  options:["attention","attend","attentive","attentively"],
  answer:0,
  explanation:"attention to（〜への注意・対応）。前置詞 for の後の名詞 attention が正解です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The manual should be ______ available to all staff.",
  options:["readily","ready","readiness","readied"],
  answer:0,
  explanation:"be動詞 be ＋（副詞）＋形容詞 available。副詞 readily（すぐに・容易に）が正解です。readily available で「すぐに利用できる」。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"We apologize ______ any inconvenience caused.",
  options:["for","to","with","of"],
  answer:0,
  explanation:"apologize for（〜について謝る）。「ご不便をおかけして申し訳ありません」の定型表現です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The proposal was ______ approved by the board.",
  options:["unanimously","unanimous","unanimity","unanimousness"],
  answer:0,
  explanation:"動詞（過去分詞）approved を修飾する副詞。unanimously（満場一致で）が正解です。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"Sales have exceeded our ______ this quarter.",
  options:["expectations","exceptions","extensions","expressions"],
  answer:0,
  explanation:"exceed expectations（期待を上回る）。「今四半期は予想を超えた」の意味です。"
},

// ==================== Part6・文脈 89-100 ====================
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【メール】We are pleased to inform you that your order has been shipped. You ______ receive it within three business days.",
  options:["should","must not","cannot","were"],
  answer:0,
  explanation:"「3営業日以内に受け取るはずです」という見込み。文脈に合う should（〜のはずだ）が正解です。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【お知らせ】The office will be closed on Monday for maintenance. ______, all systems will be unavailable during this period.",
  options:["Therefore","However","Nevertheless","Instead"],
  answer:0,
  explanation:"前文（メンテで休業）→後文（システム使用不可）は当然の結果。「したがって」の Therefore が正解です。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【広告】Our new membership program offers many benefits. ______, members receive a 10% discount on all purchases.",
  options:["For example","In contrast","Otherwise","Nevertheless"],
  answer:0,
  explanation:"「多くの特典がある」→その具体例を挙げる流れ。「例えば」の For example が正解です。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【社内通知】The training session was rescheduled. Please note that it ______ now be held on Thursday instead of Wednesday.",
  options:["will","was","has","had"],
  answer:0,
  explanation:"now と instead of（今後は木曜に）から未来の予定。will be held の will が正解です。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【メール】Thank you for your application. We ______ your resume and will contact you soon.",
  options:["have received","receive","are receiving","will receive"],
  answer:0,
  explanation:"「履歴書を受け取った（そして連絡する）」という完了・現在への影響。現在完了 have received が自然です。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【案内】The parking lot is currently under renovation. In the ______, please use the parking garage across the street.",
  options:["meantime","moment","future","period"],
  answer:0,
  explanation:"in the meantime（その間・当面は）。「工事中の間は向かいの立体駐車場を」の文脈に合います。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【文挿入】We have updated our privacy policy. ______ The changes will take effect on July 1.",
  options:["Please review it carefully.","The store is now closed.","We are hiring new staff.","The weather is nice today."],
  answer:0,
  explanation:"前後（方針を更新した／変更は7月1日から）に自然につながるのは「よくご確認ください」。文脈に合う文を選びます。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【メール】Our team greatly appreciates your ______. Your feedback helps us improve our services.",
  options:["input","output","import","export"],
  answer:0,
  explanation:"「あなたのご意見（input）に感謝します」。次文の feedback とつながる input が正解です。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【通知】Due to high demand, the product is temporarily out of stock. We expect to ______ it next week.",
  options:["restock","restore","respond","reserve"],
  answer:0,
  explanation:"「在庫切れ→来週に再入荷する見込み」。restock（再入荷する）が文脈に合います。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【広告】Visit our website to learn more about our services. ______, you can sign up for our newsletter there.",
  options:["Additionally","However","Otherwise","Nevertheless"],
  answer:0,
  explanation:"「サイトを見て／さらにニュースレターも登録できる」と情報を追加。Additionally（さらに）が正解です。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【社内メモ】The new procedure is more efficient. As a ______, we expect to reduce processing time by 20%.",
  options:["result","reason","matter","point"],
  answer:0,
  explanation:"as a result（その結果）。「新手順は効率的→その結果、処理時間20%減の見込み」の流れです。"
},
{
  category:"part6", catLabel:"Part6・文脈",
  q:"【文挿入】Congratulations on your promotion! ______ We are confident you will do a great job in your new role.",
  options:["It is well deserved.","The meeting is canceled.","Please pay the invoice.","The printer is broken."],
  answer:0,
  explanation:"昇進の祝福→「あなたにふさわしい昇進です」が自然につながります。前後の文脈に合う一文を選びます。"
},
{
  category:"setsuzoku", catLabel:"接続詞・前置詞",
  q:"The manager reviewed the figures ______ making the final decision.",
  options:["before","during","despite","because"],
  answer:0,
  explanation:"後ろが動名詞句（making...）で「〜する前に」。前置詞 before が正解（before doing）です。during は後ろに名詞、because は文が必要。"
},
{
  category:"goi", catLabel:"語彙・語法",
  q:"The company took several measures to ______ costs.",
  options:["reduce","deduce","induce","produce"],
  answer:0,
  explanation:"reduce costs（コストを削減する）。「経費を削減するための対策」の意味で reduce が正解です。"
}
]; // end QUESTIONS2（50問）
