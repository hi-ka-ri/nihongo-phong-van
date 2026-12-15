// 60 Câu trả lời mẫu đơn giản, lịch sự, đúng trọng tâm cho các câu hỏi phỏng vấn (Phần 2 → Phần 8)
// Được tối ưu gọn dễ nhớ, phù hợp sinh viên CNTT (PTIT — Java, C++, Python) đi phỏng vấn thực tập / việc làm IT Nhật.

const SAMPLE_ANSWERS = {
  // ===== PHẦN 2 =====
  "p2_01": {
    jp: "貴社のシステム開発に興味があり、自分のプログラミング力を活かして成長したいと思ったからです。",
    ruby: "<ruby>貴社<rt>きしゃ</rt></ruby>のシステム<ruby>開発<rt>かいはつ</rt></ruby>に<ruby>興味<rt>きょうみ</rt></ruby>があり、<ruby>自分<rt>じぶん</rt></ruby>のプログラミング<ruby>力<rt>りょく</rt></ruby>を<ruby>活<rt>い</rt></ruby>かして<ruby>成長<rt>せいちょう</rt></ruby>したいと<ruby>思<rt>おも</rt></ruby>ったからです。",
    hira: "きしゃのシステムかいはつにきょうみがあり、じぶんのプログラミングりょくをいかしてせいちょうしたいとおもったからです。",
    tts: "貴社のシステム開発に興味があり、自分のプログラミング力を活かして成長したいと思ったからです。",
    romaji: "Kisha no shisutemu kaihatsu ni kyoumi ga ari, jibun no puroguramingu ryoku o ikashite seichou shitai to omotta kara desu.",
    vi: "Vì em hứng thú với mảng phát triển hệ thống của công ty và muốn phát huy kỹ năng lập trình để trưởng thành hơn ạ."
  },
  "p2_02": {
    jp: "新しい技術への好奇心と、チームワークを大切にできるところです。",
    ruby: "<ruby>新<rt>あたら</rt></ruby>しい<ruby>技術<rt>ぎじゅつ</rt></ruby>への<ruby>好奇心<rt>こうきしん</rt></ruby>と、チームワークを<ruby>大切<rt>たいせつ</rt></ruby>にできるところです。",
    hira: "あたらしいぎじゅつへのこうきしんと、チームワークをたいせつにできるところです。",
    tts: "新しい技術への好奇心と、チームワークを大切にできるところです。",
    romaji: "Atarashii gijutsu e no koukishin to, chiimuwaaku o taisetsu ni dekiru tokoro desu.",
    vi: "Điểm mạnh của em là sự ham học hỏi công nghệ mới và luôn đề cao tinh thần làm việc nhóm ạ."
  },
  "p2_03": {
    jp: "大学でJava、C++、Pythonの基礎を学び、チームで簡単なアプリを開発しました。",
    ruby: "<ruby>大学<rt>だいがく</rt></ruby>で<ruby>Java<rt>ジャバ</rt></ruby>、<ruby>C++<rt>シープラスプラス</rt></ruby>、<ruby>Python<rt>パイソン</rt></ruby>の<ruby>基礎<rt>きそ</rt></ruby>を<ruby>学<rt>まな</rt></ruby>び、チームで<ruby>簡単<rt>かんたん</rt></ruby>なアプリを<ruby>開発<rt>かいはつ</rt></ruby>しました。",
    hira: "だいがくでJava、C++、Pythonのきそをまなび、チームでかんたんなアプリをかいはつしました。",
    tts: "大学でジャバ、シープラスプラス、パイソンの基礎を学び、チームで簡単なアプリを開発しました。",
    romaji: "Daigaku de Java, C++, Python no kiso o manabi, chiimu de kantan na apuri o kaihatsu shimashita.",
    vi: "Ở đại học em đã học nền tảng Java, C++, Python và từng làm ứng dụng nhỏ theo nhóm ạ."
  },
  "p2_04": {
    jp: "はい、あります。大学の課題で4人チームで役割分担をして開発しました。",
    ruby: "はい、あります。<ruby>大学<rt>だいがく</rt></ruby>の<ruby>課題<rt>かだい</rt></ruby>で<ruby>4人<rt>よにん</rt></ruby>チームで<ruby>役割分担<rt>やくわりぶんたん</rt></ruby>をして<ruby>開発<rt>かいはつ</rt></ruby>しました。",
    hira: "はい、あります。だいがくのかだいでよにんチームでやくわりぶんたんをしてかいはつしました。",
    tts: "はい、あります。大学の課題で4人チームで役割分担をして開発しました。",
    romaji: "Hai, arimasu. Daigaku no kadai de yonin chiimu de yakuwari buntan o shite kaihatsu shimashita.",
    vi: "Dạ có ạ. Trong bài tập lớn ở trường, em đã phân chia vai trò và phát triển sản phẩm theo nhóm 4 người."
  },
  "p2_05": {
    jp: "基本的なオフィスソフトに加えて、Java、C++、PythonやGitが使えます。",
    ruby: "<ruby>基本的<rt>きほんてき</rt></ruby>なオフィスソフトに<ruby>加<rt>くわ</rt></ruby>えて、<ruby>Java<rt>ジャバ</rt></ruby>、<ruby>C++<rt>シープラスプラス</rt></ruby>、<ruby>Python<rt>パイソン</rt></ruby>や<ruby>Git<rt>ギット</rt></ruby>が<ruby>使<rt>つか</rt></ruby>えます。",
    hira: "きほんてきなオフィスソフトにくわえて、Java、C++、PythonやGitがつかえます。",
    tts: "基本的なオフィスソフトに加えて、ジャバ、シープラスプラス、パイソンやギットが使えます。",
    romaji: "Kihonteki na ofisu sofuto ni kuwaete, Java, C++, Python ya Git ga tsukaemasu.",
    vi: "Ngoài tin học văn phòng cơ bản, em có thể sử dụng Java, C++, Python và Git ạ."
  },
  "p2_06": {
    jp: "締め切りを守ることと、こまめに連絡・相談することを大切にしています。",
    ruby: "<ruby>締<rt>し</rt></ruby>め<ruby>切<rt>き</rt></ruby>りを<ruby>守<rt>まも</rt></ruby>ることと、こまめに<ruby>連絡<rt>れんらく</rt></ruby>・<ruby>相談<rt>そうだん</rt></ruby>することを<ruby>大切<rt>たいせつ</rt></ruby>にしています。",
    hira: "しめきりをまもることと、こまめにれんらく・そうだんすることをたいせつにしています。",
    tts: "締め切りを守ることと、こまめに連絡、相談することを大切にしています。",
    romaji: "Shimekiri o mamoru koto to, komame ni renraku, soudan suru koto o taisetsu ni shiteimasu.",
    vi: "Em luôn coi trọng việc giữ đúng thời hạn và chủ động liên lạc, trao đổi thường xuyên ạ."
  },
  "p2_07": {
    jp: "開発中に難しいエラーが出ましたが、原因を一つずつ調べて仲間と協力し解決しました。",
    ruby: "<ruby>開発中<rt>かいはつちゅう</rt></ruby>に<ruby>難<rt>むずか</rt></ruby>しいエラーが<ruby>出<rt>で</rt></ruby>ましたが、<ruby>原因<rt>げんいん</rt></ruby>を<ruby>一<rt>ひと</rt></ruby>つずつ<ruby>調<rt>しら</rt></ruby>べて<ruby>仲間<rt>なかま</rt></ruby>と<ruby>協力<rt>きょうりょく</rt></ruby>し<ruby>解決<rt>かいけつ</rt></ruby>しました。",
    hira: "かいはつちゅうにむずかしいエラーがでましたが、げんいんをひとつずつしらべてなかまときょうりょくしかいけつしました。",
    tts: "開発中に難しいエラーが出ましたが、原因を一つずつ調べて仲間と協力し解決しました。",
    romaji: "Kaihatsuchuu ni muzukashii eraa ga demashita ga, gen'in o hitotsu zutsu shirabete nakama to kyouryoku shi kaiketsu shimashita.",
    vi: "Khi lập trình gặp lỗi khó, em đã kiên trì tra cứu từng nguyên nhân và phối hợp cùng bạn bè để giải quyết xong ạ."
  },
  "p2_08": {
    jp: "まずは業務を早く覚え、丁寧な作業でチームの開発をサポートして貢献したいです。",
    ruby: "まずは<ruby>業務<rt>ぎょうむ</rt></ruby>を<ruby>早<rt>はや</rt></ruby>く<ruby>覚<rt>おぼ</rt></ruby>え、<ruby>丁寧<rt>ていねい</rt></ruby>な<ruby>作業<rt>さぎょう</rt></ruby>でチームの<ruby>開発<rt>かいはつ</rt></ruby>をサポートして<ruby>貢献<rt>こうけん</rt></ruby>したいです。",
    hira: "まずはぎょうむをはやくおぼえ、ていねいなさぎょうでチームのかいはつをサポートしてこうけんしたいです。",
    tts: "まずは業務を早く覚え、丁寧な作業でチームの開発をサポートして貢献したいです。",
    romaji: "Mazu wa gyoumu o hayaku oboe, teinei na sagyou de chiimu no kaihatsu o sapooto shite kouken shitai desu.",
    vi: "Trước hết em muốn nhanh chóng nắm vững quy trình và hỗ trợ team phát triển bằng sự cẩn thận, chỉn chu ạ."
  },
  "p2_09": {
    jp: "御社は高品質なシステム開発を行っており、若手も挑戦できる環境だと知っています。",
    ruby: "<ruby>御社<rt>おんしゃ</rt></ruby>は<ruby>高品質<rt>こうひんしつ</rt></ruby>なシステム<ruby>開発<rt>かいはつ</rt></ruby>を<ruby>行<rt>おこな</rt></ruby>っており、<ruby>若手<rt>わかて</rt></ruby>も<ruby>挑戦<rt>ちょうせん</rt></ruby>できる<ruby>環境<rt>かんきょう</rt></ruby>だと<ruby>知<rt>し</rt></ruby>っています。",
    hira: "おんしゃはこうひんしつなシステムかいはつをおこなっており、わかてもちょうせんできるかんきょうだとしっています。",
    tts: "御社は高品質なシステム開発を行っており、若手も挑戦できる環境だと知っています。",
    romaji: "Onsha wa kouhinshitsu na shisutemu kaihatsu o okonatte ori, wakate mo chousen dekiru kankyou da to shitteimasu.",
    vi: "Em biết công ty mình chuyên phát triển hệ thống chất lượng cao và có môi trường cho nhân sự trẻ thử sức ạ."
  },
  "p2_10": {
    jp: "はい、インターンまでに準備しておくと良い技術や知識はありますか？",
    ruby: "はい、インターンまでに<ruby>準備<rt>じゅんび</rt></ruby>しておくと<ruby>良<rt>よ</rt></ruby>い<ruby>技術<rt>ぎじゅつ</rt></ruby>や<ruby>知識<rt>ちしき</rt></ruby>はありますか？",
    hira: "はい、インターンまでにじゅんびしておくとよいぎじゅつやちしきはありますか？",
    tts: "はい、インターンまでに準備しておくと良い技術や知識はありますか？",
    romaji: "Hai, intaan made ni junbi shite oku to yoi gijutsu ya chishiki wa arimasu ka?",
    vi: "Dạ có ạ, trước khi vào thực tập em nên chuẩn bị trước công nghệ hay kiến thức gì để bắt nhịp tốt hơn ạ?"
  },

  // ===== PHẦN 3 =====
  "p3_01": {
    jp: "現在は学生ですが、より実践的な開発環境でスキルを伸ばしたいと思い応募しました。",
    ruby: "<ruby>現在<rt>げんざい</rt></ruby>は<ruby>学生<rt>がくせい</rt></ruby>ですが、より<ruby>実践的<rt>じっせんてき</rt></ruby>な<ruby>開発環境<rt>かいはつかんきょう</rt></ruby>でスキルを<ruby>伸<rt>の</rt></ruby>ばしたいと<ruby>思<rt>おも</rt></ruby>い<ruby>応募<rt>おうぼ</rt></ruby>しました。",
    hira: "げんざいはがくせいですが、よりじっせんてきなかいはつかんきょうでスキルをのばしたいとおもいおうぼしました。",
    tts: "現在は学生ですが、より実践的な開発環境でスキルを伸ばしたいと思い応募しました。",
    romaji: "Genzai wa gakusei desu ga, yori jissenteki na kaihatsu kankyou de sukiru o nobashitai to omoi oubo shimashita.",
    vi: "Hiện em là sinh viên ạ (nếu chuyển việc: vì muốn nâng cao kỹ năng trong môi trường phát triển thực chiến hơn nên em ứng tuyển)."
  },
  "p3_02": {
    jp: "御社の技術力の高さと、チームで学び合える文化に強く魅力を感じたからです。",
    ruby: "<ruby>御社<rt>おんしゃ</rt></ruby>の<ruby>技術力<rt>ぎじゅつりょく</rt></ruby>の<ruby>高<rt>たか</rt></ruby>さと、チームで<ruby>学<rt>まな</rt></ruby>び<ruby>合<rt>あ</rt></ruby>える<ruby>文化<rt>ぶんか</rt></ruby>に<ruby>強<rt>つよ</rt></ruby>く<ruby>魅力<rt>みりょく</rt></ruby>を<ruby>感<rt>かん</rt></ruby>じたからです。",
    hira: "おんしゃのぎじゅつりょくのたかさと、チームでまなびあえるぶんかにつよくみりょくをかんじたからです。",
    tts: "御社の技術力の高さと、チームで学び合える文化に強く魅力を感じたからです。",
    romaji: "Onsha no gijutsuryoku no takasa to, chiimu de manabiaeru bunka ni tsuyoku miryoku o kanjita kara desu.",
    vi: "Vì em rất ấn tượng với năng lực công nghệ cao và văn hóa cùng học hỏi trong nhóm của công ty ạ."
  },
  "p3_03": {
    jp: "5年後は、設計から開発まで一人で任せてもらえるエンジニアになっていたいです。",
    ruby: "<ruby>5年後<rt>ごねんご</rt></ruby>は、<ruby>設計<rt>せっけい</rt></ruby>から<ruby>開発<rt>かいはつ</rt></ruby>まで<ruby>一人<rt>ひとり</rt></ruby>で<ruby>任<rt>まか</rt></ruby>せてもらえるエンジニアになっていたいです。",
    hira: "ごねんごは、せっけいからかいはつまでひとりでまかせてもらえるエンジニアになっていたいです。",
    tts: "5年後は、設計から開発まで一人で任せてもらえるエンジニアになっていたいです。",
    romaji: "Go nen go wa, sekkei kara kaihatsu made hitori de makasete moraeru enjinia ni natte itai desu.",
    vi: "Sau 5 năm nữa, em muốn trở thành kỹ sư có thể tự đảm nhận từ khâu thiết kế đến lập trình ạ."
  },
  "p3_04": {
    jp: "慎重になりすぎる点ですが、優先順位と時間を決めて行動するよう改善しています。",
    ruby: "<ruby>慎重<rt>しんちょう</rt></ruby>になりすぎる<ruby>点<rt>てん</rt></ruby>ですが、<ruby>優先順位<rt>ゆうせんじゅんい</rt></ruby>と<ruby>時間<rt>じかん</rt></ruby>を<ruby>決<rt>き</rt></ruby>めて<ruby>行動<rt>こうどう</rt></ruby>するよう<ruby>改善<rt>かいぜん</rt></ruby>しています。",
    hira: "しんちょうになりすぎるてんですが、ゆうせんじゅんいとじかんをきめてこうどうするようかいぜんしています。",
    tts: "慎重になりすぎる点ですが、優先順位と時間を決めて行動するよう改善しています。",
    romaji: "Shinchou ni narisugiru ten desu ga, yuusen jun'i to jikan o kimete koudou suru you kaizen shiteimasu.",
    vi: "Điểm yếu của em là đôi khi hơi quá cẩn thận, nhưng em đang khắc phục bằng cách đặt thứ tự ưu tiên và giới hạn thời gian ạ."
  },
  "p3_05": {
    jp: "大学の授業と調整して、来月から開始可能です。日程は柔軟に合わせられます。",
    ruby: "<ruby>大学<rt>だいがく</rt></ruby>の<ruby>授業<rt>じゅぎょう</rt></ruby>と<ruby>調整<rt>ちょうせい</rt></ruby>して、<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>開始可能<rt>かいしかのう</rt></ruby>です。<ruby>日程<rt>にってい</rt></ruby>は<ruby>柔軟<rt>じゅうなん</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わせられます。",
    hira: "だいがくのじゅぎょうとちょうせいして、らいげつからかいしかのうです。にっていはじゅうなんにあわせられます。",
    tts: "大学の授業と調整して、来月から開始可能です。日程は柔軟に合わせられます。",
    romaji: "Daigaku no jugyou to chousei shite, raigetsu kara kaishi kanou desu. Nittei wa juunan ni awaseraremasu.",
    vi: "Sau khi sắp xếp lịch học trên trường, em có thể bắt đầu từ tháng sau và linh hoạt theo lịch công ty ạ."
  },
  "p3_06": {
    jp: "はい、学業に支障のない範囲であれば、必要な時は柔軟に対応可能です。",
    ruby: "はい、<ruby>学業<rt>がくぎょう</rt></ruby>に<ruby>支障<rt>ししょう</rt></ruby>のない<ruby>範囲<rt>はんい</rt></ruby>であれば、<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>時<rt>とき</rt></ruby>は<ruby>柔軟<rt>じゅうなん</rt></ruby>に<ruby>対応可能<rt>たいおうかのう</rt></ruby>です。",
    hira: "はい、がくぎょうにししょうのないはんいであれば、ひつようなときはじゅうなんにたいおうかのうです。",
    tts: "はい、学業に支障のない範囲であれば、必要な時は柔軟に対応可能です。",
    romaji: "Hai, gakugyou ni shishou no nai han'i de areba, hitsuyou na toki wa juunan ni taiou kanou desu.",
    vi: "Dạ có ạ, trong phạm vi không ảnh hưởng việc học thì khi cần em có thể linh hoạt hỗ trợ thêm giờ."
  },
  "p3_07": {
    jp: "はい、実際の開発チームではどのようなコミュニケーションツールを使っていますか？",
    ruby: "はい、<ruby>実際<rt>じっさい</rt></ruby>の<ruby>開発<rt>かいはつ</rt></ruby>チームではどのようなコミュニケーションツールを<ruby>使<rt>つか</rt></ruby>っていますか？",
    hira: "はい、じっさいのかいはつチームではどのようなコミュニケーションツールをつかっていますか？",
    tts: "はい、実際の開発チームではどのようなコミュニケーションツールを使っていますか？",
    romaji: "Hai, jissai no kaihatsu chiimu de wa dono you na komyunikeeshon tsuuru o tsukatte imasu ka?",
    vi: "Dạ có ạ, đội phát triển thực tế ở công ty mình thường dùng công cụ trao đổi nào ạ?"
  },
  "p3_08": {
    jp: "貴社の規定に従います。まずは実務経験を積むことを一番に考えております。",
    ruby: "<ruby>貴社<rt>きしゃ</rt></ruby>の<ruby>規定<rt>きてい</rt></ruby>に<ruby>従<rt>したが</rt></ruby>います。まずは<ruby>実務経験<rt>じつむけいけん</rt></ruby>を<ruby>積<rt>つ</rt></ruby>むことを<ruby>一番<rt>いちばん</rt></ruby>に<ruby>考<rt>かんが</rt></ruby>えております。",
    hira: "きしゃのきていにしたがいます。まずはじつむけいけんをつむことをいちばんにかんがえております。",
    tts: "貴社の規定に従います。まずは実務経験を積むことを一番に考えております。",
    romaji: "Kisha no kitei ni shitagaimasu. Mazu wa jitsumu keiken o tsumu koto o ichiban ni kangaete orimasu.",
    vi: "Em xin theo quy định của công ty ạ. Hiện tại em ưu tiên hàng đầu là được tích lũy kinh nghiệm thực tế."
  },
  "p3_10": {
    jp: "承知いたしました。ご連絡をお待ちしております。本日はありがとうございました。",
    ruby: "<ruby>承知<rt>しょうち</rt></ruby>いたしました。ご<ruby>連絡<rt>れんらく</rt></ruby>をお<ruby>待<rt>ま</rt></ruby>ちしております。<ruby>本日<rt>ほんじつ</rt></ruby>はありがとうございました。",
    hira: "しょうちいたしました。ごれんらくをおまちしております。ほんじつはありがとうございました。",
    tts: "承知いたしました。ご連絡をお待ちしております。本日はありがとうございました。",
    romaji: "Shouchi itashimashita. Gorenraku o omachi shite orimasu. Honjitsu wa arigatou gozaimashita.",
    vi: "Em đã rõ rồi ạ. Em rất mong chờ tin từ công ty. Hôm nay em xin chân thành cảm ơn anh/chị ạ."
  },

  // ===== PHẦN 4 =====
  "p4_10": {
    jp: "いいえ、十分に理解できました。丁寧にご説明いただきありがとうございました。",
    ruby: "いいえ、<ruby>十分<rt>じゅうぶん</rt></ruby>に<ruby>理解<rt>りかい</rt></ruby>できました。<ruby>丁寧<rt>ていねい</rt></ruby>にご<ruby>説明<rt>せつめい</rt></ruby>いただきありがとうございました。",
    hira: "いいえ、じゅうぶんにりかいできました。ていねいにごせつめいいただきありがとうございました。",
    tts: "いいえ、十分に理解できました。丁寧にご説明いただきありがとうございました。",
    romaji: "Iie, juubun ni rikai dekimashita. Teinei ni gosetsumei itadaki arigatou gozaimashita.",
    vi: "Dạ không còn ạ, em đã hiểu rất rõ rồi. Cảm ơn anh/chị đã giải thích tận tình cho em ạ."
  },

  // ===== PHẦN 5 =====
  "p5_01": {
    jp: "大学の紹介で貴社を知り、IT開発の取り組みに強く惹かれたのがきっかけです。",
    ruby: "<ruby>大学<rt>だいがく</rt></ruby>の<ruby>紹介<rt>しょうかい</rt></ruby>で<ruby>貴社<rt>きしゃ</rt></ruby>を<ruby>知<rt>し</rt></ruby>り、<ruby>IT<rt>アイティー</rt></ruby><ruby>開発<rt>かいはつ</rt></ruby>の<ruby>取<rt>と</rt></ruby>り<ruby>組<rt>く</rt></ruby>みに<ruby>強<rt>つよ</rt></ruby>く<ruby>惹<rt>ひ</rt></ruby>かれたのがきっかけです。",
    hira: "だいがくのしょうかいできしゃをしり、ITかいはつのとりくみにつよくひかれたのがきっかけです。",
    tts: "大学の紹介で貴社を知り、アイティー開発の取り組みに強く惹かれたのがきっかけです。",
    romaji: "Daigaku no shoukai de kisha o shiri, IT kaihatsu no torikumi ni tsuyoku hikareta no ga kikkake desu.",
    vi: "Cơ duyên là em biết đến công ty qua giới thiệu từ trường và rất ấn tượng với các dự án phát triển IT của công ty ạ."
  },
  "p5_02": {
    jp: "自分の書いたコードが正しく動き、人の役に立った時に一番やりがいを感じます。",
    ruby: "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>書<rt>か</rt></ruby>いたコードが<ruby>正<rt>ただ</rt></ruby>しく<ruby>動<rt>うご</rt></ruby>き、<ruby>人<rt>ひと</rt></ruby>の<ruby>役<rt>やく</rt></ruby>に<ruby>立<rt>た</rt></ruby>った<ruby>時<rt>とき</rt></ruby>に<ruby>一番<rt>いちばん</rt></ruby>やりがいを<ruby>感<rt>かん</rt></ruby>じます。",
    hira: "じぶんのかいたコードがただしくうごき、ひとのやくにたったときにいちばんやりがいをかんじます。",
    tts: "自分の書いたコードが正しく動き、人の役に立った時に一番やりがいを感じます。",
    romaji: "Jibun no kaita koodo ga tadashiku ugoki, hito no yaku ni tatta toki ni ichiban yarigai o kanjimasu.",
    vi: "Em thấy ý nghĩa nhất là khi đoạn code mình viết chạy trơn tru và mang lại ích lợi cho người dùng ạ."
  },
  "p5_03": {
    jp: "分からないことをすぐに調べ、最後まで諦めずにやり抜く粘り強さです。",
    ruby: "<ruby>分<rt>わ</rt></ruby>からないことをすぐに<ruby>調<rt>しら</rt></ruby>べ、<ruby>最後<rt>さいご</rt></ruby>まで<ruby>諦<rt>あきら</rt></ruby>めずにやり<ruby>抜<rt>ぬ</rt></ruby>く<ruby>粘<rt>ねば</rt></ruby>り<ruby>強<rt>づよ</rt></ruby>さです。",
    hira: "わからないことをすぐにしらべ、さいごまであきらめずにやりぬくねばりづよさです。",
    tts: "分からないことをすぐに調べ、最後まで諦めずにやり抜く粘り強さです。",
    romaji: "Wakaranai koto o sugu ni shirabe, saigo made akiramezu ni yarinuku nebarizuyosa desu.",
    vi: "Điểm mạnh của em là chủ động tra cứu ngay khi chưa hiểu và kiên trì làm đến cùng không bỏ cuộc ạ."
  },
  "p5_04": {
    jp: "毎日少しずつ日本語の会話練習とプログラミングの復習を続けています。",
    ruby: "<ruby>毎日<rt>まいにち</rt></ruby><ruby>少<rt>すこ</rt></ruby>しずつ<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>会話練習<rt>かいわれんしゅう</rt></ruby>とプログラミングの<ruby>復習<rt>ふくしゅう</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けています。",
    hira: "まいにちすこしずつにほんごのかいわれんしゅうとプログラミングのふくしゅうをつづけています。",
    tts: "毎日少しずつ日本語の会話練習とプログラミングの復習を続けています。",
    romaji: "Mainichi sukoshi zutsu Nihongo no kaiwa renshuu to puroguramingu no fukushuu o tsuzukete imasu.",
    vi: "Mỗi ngày em đều duy trì luyện giao tiếp tiếng Nhật và ôn luyện lập trình từng chút một ạ."
  },
  "p5_05": {
    jp: "まず問題を整理して原因を特定し、周りの意見も聞きながら解決しました。",
    ruby: "まず<ruby>問題<rt>もんだい</rt></ruby>を<ruby>整理<rt>せいり</rt></ruby>して<ruby>原因<rt>げんいん</rt></ruby>を<ruby>特定<rt>とくてい</rt></ruby>し、<ruby>周<rt>まわ</rt></ruby>りの<ruby>意見<rt>いけん</rt></ruby>も<ruby>聞<rt>き</rt></ruby>きながら<ruby>解決<rt>かいけつ</rt></ruby>しました。",
    hira: "まずもんだいをせいりしてげんいんをとくていし、まわりのいけんもききながらかいけつしました。",
    tts: "まず問題を整理して原因を特定し、周りの意見も聞きながら解決しました。",
    romaji: "Mazu mondai o seiri shite gen'in o tokutei shi, mawari no iken mo kikinagara kaiketsu shimashita.",
    vi: "Trước tiên em hệ thống lại vấn đề để tìm nguyên nhân gốc, đồng thời lắng nghe góp ý xung quanh để xử lý ạ."
  },
  "p5_06": {
    jp: "相手への思いやりと、正確な作業を心がけることを大切にしています。",
    ruby: "<ruby>相手<rt>あいて</rt></ruby>への<ruby>思<rt>おも</rt></ruby>いやりと、<ruby>正確<rt>せいかく</rt></ruby>な<ruby>作業<rt>さぎょう</rt></ruby>を<ruby>心<rt>こころ</rt></ruby>がけることを<ruby>大切<rt>たいせつ</rt></ruby>にしています。",
    hira: "あいてへのおもいやりと、せいかくなさぎょうをこころがけることをたいせつにしています。",
    tts: "相手への思いやりと、正確な作業を心がけることを大切にしています。",
    romaji: "Aite e no omoiyari to, seikaku na sagyou o kokorogakeru koto o taisetsu ni shiteimasu.",
    vi: "Em luôn đặt sự tôn trọng đối phương và tính chính xác trong công việc lên hàng đầu ạ."
  },
  "p5_07": {
    jp: "計画を立てて勉強を続け、大学のプログラミング課題で高評価を得られました。",
    ruby: "<ruby>計画<rt>けいかく</rt></ruby>を<ruby>立<rt>た</rt></ruby>てて<ruby>勉強<rt>べんきょう</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>け、<ruby>大学<rt>だいがく</rt></ruby>のプログラミング<ruby>課題<rt>かだい</rt></ruby>で<ruby>高評価<rt>こうひょうか</rt></ruby>を<ruby>得<rt>え</rt></ruby>られました。",
    hira: "けいかくをたててべんきょうをつづけ、だいがくのプログラミングかだいでこうひょうかをえられました。",
    tts: "計画を立てて勉強を続け、大学のプログラミング課題で高評価を得られました。",
    romaji: "Keikaku o tatete benkyou o tsuzuke, daigaku no puroguramingu kadai de kouhyouka o eraremashita.",
    vi: "Em đã lập kế hoạch học đều đặn và đạt đánh giá cao trong đồ án lập trình ở trường ạ."
  },
  "p5_08": {
    jp: "結論から簡潔に伝え、問題が起きた時は早めに報告するよう心がけています。",
    ruby: "<ruby>結論<rt>けつろん</rt></ruby>から<ruby>簡潔<rt>かんけつ</rt></ruby>に<ruby>伝<rt>つた</rt></ruby>え、<ruby>問題<rt>もんだい</rt></ruby>が<ruby>起<rt>お</rt></ruby>きた<ruby>時<rt>とき</rt></ruby>は<ruby>早<rt>はや</rt></ruby>めに<ruby>報告<rt>ほうこく</rt></ruby>するよう<ruby>心<rt>こころ</rt></ruby>がけています。",
    hira: "けつろんからかんけつにつたえ、もんだいがおきたときははやめにほうこくするようこころがけています。",
    tts: "結論から簡潔に伝え、問題が起きた時は早めに報告するよう心がけています。",
    romaji: "Ketsuron kara kanketsu ni tsutae, mondai ga okita toki wa hayame ni houkoku suru you kokorogakete imasu.",
    vi: "Em luôn chú ý trình bày ngắn gọn từ kết luận trước, và báo cáo sớm ngay khi phát sinh vấn đề ạ."
  },
  "p5_09": {
    jp: "一人で抱え込んで遅れた経験から、早めに相談することの大切さを学びました。",
    ruby: "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>抱<rt>かか</rt></ruby>え<ruby>込<rt>こ</rt></ruby>んで<ruby>遅<rt>おく</rt></ruby>れた<ruby>経験<rt>けいけん</rt></ruby>から、<ruby>早<rt>はや</rt></ruby>めに<ruby>相談<rt>そうだん</rt></ruby>することの<ruby>大切<rt>たいせつ</rt></ruby>さを<ruby>学<rt>まな</rt></ruby>びました。",
    hira: "ひとりでかかえこんでおくれたけいけんから、はやめにそうだんすることのたいせつさをまなびました。",
    tts: "一人で抱え込んで遅れた経験から、早めに相談することの大切さを学びました。",
    romaji: "Hitori de kakaekonde okureta keiken kara, hayame ni soudan suru koto no taisetsusa o manabimashita.",
    vi: "Từ lần tự ôm việc dẫn đến chậm tiến độ, em đã rút ra bài học phải trao đổi sớm với nhóm ạ."
  },
  "p5_10": {
    jp: "未経験のことも素直に学び、精一杯頑張ります。本日はありがとうございました。",
    ruby: "<ruby>未経験<rt>みけいけん</rt></ruby>のことも<ruby>素直<rt>すなお</rt></ruby>に<ruby>学<rt>まな</rt></ruby>び、<ruby>精一杯<rt>せいいっぱい</rt></ruby><ruby>頑張<rt>がんば</rt></ruby>ります。<ruby>本日<rt>ほんじつ</rt></ruby>はありがとうございました。",
    hira: "みけいけんのこともすなおにまなび、せいいっぱいがんばります。ほんじつはありがとうございました。",
    tts: "未経験のことも素直に学び、精一杯頑張ります。本日はありがとうございました。",
    romaji: "Mikeiken no koto mo sunao ni manabi, seiippai ganbarimasu. Honjitsu wa arigatou gozaimashita.",
    vi: "Dù những việc chưa có kinh nghiệm em cũng sẽ cầu thị học hỏi và cố gắng hết sức ạ. Hôm nay em cảm ơn anh/chị!"
  },

  // ===== PHẦN 6 =====
  "p6_01": {
    jp: "より専門的なIT開発に挑戦し、エンジニアとして成長するためです。",
    ruby: "より<ruby>専門的<rt>せんもんてき</rt></ruby>な<ruby>IT<rt>アイティー</rt></ruby><ruby>開発<rt>かいはつ</rt></ruby>に<ruby>挑戦<rt>ちょうせん</rt></ruby>し、エンジニアとして<ruby>成長<rt>せいちょう</rt></ruby>するためです。",
    hira: "よりせんもんてきなITかいはつにちょうせんし、エンジニアとしてせいちょうするためです。",
    tts: "より専門的なアイティー開発に挑戦し、エンジニアとして成長するためです。",
    romaji: "Yori senmonteki na IT kaihatsu ni chousen shi, enjinia to shite seichou suru tame desu.",
    vi: "Vì em muốn thử thách ở mảng phát triển IT chuyên sâu hơn và trưởng thành với vai trò kỹ sư ạ."
  },
  "p6_02": {
    jp: "お互いに意見を出し合い、助け合えるチーム環境で最も力を発揮できます。",
    ruby: "お<ruby>互<rt>たが</rt></ruby>いに<ruby>意見<rt>いけん</rt></ruby>を<ruby>出<rt>だ</rt></ruby>し<ruby>合<rt>あ</rt></ruby>い、<ruby>助<rt>たす</rt></ruby>け<ruby>合<rt>あ</rt></ruby>えるチーム<ruby>環境<rt>かんきょう</rt></ruby>で<ruby>最<rt>もっと</rt></ruby>も<ruby>力<rt>ちから</rt></ruby>を<ruby>発揮<rt>はっき</rt></ruby>できます。",
    hira: "おたがいにいけんをだしあい、たすけあえるチームかんきょうでもっともちからをはっきできます。",
    tts: "お互いに意見を出し合い、助け合えるチーム環境で最も力を発揮できます。",
    romaji: "Otagai ni iken o dashiai, tasukeaeru chiimu kankyou de mottomo chikara o hakki dekimasu.",
    vi: "Em phát huy tốt nhất trong môi trường làm việc nhóm cởi mở, cùng trao đổi và hỗ trợ lẫn nhau ạ."
  },
  "p6_03": {
    jp: "ユーザー目線で使いやすく、社会の課題を解決している点に魅力を感じます。",
    ruby: "ユーザー<ruby>目線<rt>めせん</rt></ruby>で<ruby>使<rt>つか</rt></ruby>いやすく、<ruby>社会<rt>しゃかい</rt></ruby>の<ruby>課題<rt>かだい</rt></ruby>を<ruby>解決<rt>かいけつ</rt></ruby>している<ruby>点<rt>てん</rt></ruby>に<ruby>魅力<rt>みりょく</rt></ruby>を<ruby>感<rt>かん</rt></ruby>じます。",
    hira: "ユーザーめせんでつかいやすく、しゃかいのかだいをかいけつしているてんにみりょくをかんじます。",
    tts: "ユーザー目線で使いやすく、社会の課題を解決している点に魅力を感じます。",
    romaji: "Yuuzaa mesen de tsukaiyasuku, shakai no kadai o kaiketsu shiteiru ten ni miryoku o kanjimasu.",
    vi: "Em thấy hấp dẫn ở chỗ sản phẩm dễ dùng theo góc nhìn người dùng và giải quyết bài toán thực tế ạ."
  },
  "p6_04": {
    jp: "はい、Webアプリや業務システムの開発プロジェクトに挑戦してみたいです。",
    ruby: "はい、<ruby>Web<rt>ウェブ</rt></ruby>アプリや<ruby>業務<rt>ぎょうむ</rt></ruby>システムの<ruby>開発<rt>かいはつ</rt></ruby>プロジェクトに<ruby>挑戦<rt>ちょうせん</rt></ruby>してみたいです。",
    hira: "はい、Webアプリやぎょうむシステムのかいはつプロジェクトにちょうせんしてみたいです。",
    tts: "はい、ウェブアプリや業務システムの開発プロジェクトに挑戦してみたいです。",
    romaji: "Hai, Web apuri ya gyoumu shisutemu no kaihatsu purojekuto ni chousen shite mitai desu.",
    vi: "Dạ có ạ, em rất muốn thử sức với các dự án phát triển ứng dụng Web hoặc hệ thống nghiệp vụ."
  },
  "p6_05": {
    jp: "誠実に向き合うことと、常に学び続ける姿勢を大切にしています。",
    ruby: "<ruby>誠実<rt>せいじつ</rt></ruby>に<ruby>向<rt>む</rt></ruby>き<ruby>合<rt>あ</rt></ruby>うことと、<ruby>常<rt>つね</rt></ruby>に<ruby>学<rt>まな</rt></ruby>び<ruby>続<rt>つづ</rt></ruby>ける<ruby>姿勢<rt>しせい</rt></ruby>を<ruby>大切<rt>たいせつ</rt></ruby>にしています。",
    hira: "せいじつにむきあうことと、つねにまなびつづけるしせいをたいせつにしています。",
    tts: "誠実に向き合うことと、常に学び続ける姿勢を大切にしています。",
    romaji: "Seijitsu ni mukiau koto to, tsune ni manabi tsuzukeru shisei o taisetsu ni shiteimasu.",
    vi: "Em luôn đề cao sự chân thành trong công việc và tinh thần không ngừng học hỏi ạ."
  },
  "p6_06": {
    jp: "技術と日本語の両方を磨き、チームから信頼される存在になって貢献したいです。",
    ruby: "<ruby>技術<rt>ぎじゅつ</rt></ruby>と<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>両方<rt>りょうほう</rt></ruby>を<ruby>磨<rt>みが</rt></ruby>き、チームから<ruby>信頼<rt>しんらい</rt></ruby>される<ruby>存在<rt>そんざい</rt></ruby>になって<ruby>貢献<rt>こうけん</rt></ruby>したいです。",
    hira: "ぎじゅつとにほんごのりょうほうをみがき、チームからしんらいされるそんざいになってこうけんしたいです。",
    tts: "技術と日本語の両方を磨き、チームから信頼される存在になって貢献したいです。",
    romaji: "Gijutsu to Nihongo no ryouhou o migaki, chiimu kara shinrai sareru sonzai ni natte kouken shitai desu.",
    vi: "Em muốn trau dồi cả kỹ thuật lẫn tiếng Nhật để trở thành thành viên đáng tin cậy và đóng góp lâu dài ạ."
  },
  "p6_07": {
    jp: "大学のチーム開発でバグを直し切り、無事に発表を成功させた時に達成感を感じました。",
    ruby: "<ruby>大学<rt>だいがく</rt></ruby>のチーム<ruby>開発<rt>かいはつ</rt></ruby>でバグを<ruby>直<rt>なお</rt></ruby>し<ruby>切<rt>き</rt></ruby>り、<ruby>無事<rt>ぶじ</rt></ruby>に<ruby>発表<rt>はっぴょう</rt></ruby>を<ruby>成功<rt>せいこう</rt></ruby>させた<ruby>時<rt>とき</rt></ruby>に<ruby>達成感<rt>たっせいかん</rt></ruby>を<ruby>感<rt>かん</rt></ruby>じました。",
    hira: "だいがくのチームかいはつでバグをなおしきり、ぶじにはっぴょうをせいこうさせたときにたっせいかんをかんじました。",
    tts: "大学のチーム開発でバグを直し切り、無事に発表を成功させた時に達成感を感じました。",
    romaji: "Daigaku no chiimu kaihatsu de bagu o naoshikiri, buji ni happyou o seikou saseta toki ni tasseikan o kanjimashita.",
    vi: "Em thấy trọn vẹn nhất khi sửa xong toàn bộ lỗi trong đồ án nhóm và bảo vệ thành công trước lớp ạ."
  },
  "p6_08": {
    jp: "VS Code、GitHub、IntelliJ IDEA、そしてOfficeソフトを使ったことがあります。",
    ruby: "<ruby>VS Code<rt>ブイエスコード</rt></ruby>、<ruby>GitHub<rt>ギットハブ</rt></ruby>、<ruby>IntelliJ<rt>インテリジェイ</rt></ruby>、そしてオフィスソフトを<ruby>使<rt>つか</rt></ruby>ったことがあります。",
    hira: "VS Code、GitHub、IntelliJ、そしてオフィスソフトをつかったことがあります。",
    tts: "ブイエスコード、ギットハブ、インテリジェイ、そしてオフィスソフトを使ったことがあります。",
    romaji: "VS Code, GitHub, IntelliJ, soshite ofisu sofuto o tsukatta koto ga arimasu.",
    vi: "Em đã từng sử dụng VS Code, GitHub, IntelliJ và bộ phần mềm Office ạ."
  },
  "p6_09": {
    jp: "はい、第一希望です。貴社で開発の実務経験を積みたいと強く思っています。",
    ruby: "はい、<ruby>第一希望<rt>だいいちきぼう</rt></ruby>です。<ruby>貴社<rt>きしゃ</rt></ruby>で<ruby>開発<rt>かいはつ</rt></ruby>の<ruby>実務経験<rt>じつむけいけん</rt></ruby>を<ruby>積<rt>つ</rt></ruby>みたいと<ruby>強<rt>つよ</rt></ruby>く<ruby>思<rt>おも</rt></ruby>っています。",
    hira: "はい、だいいちきぼうです。きしゃでかいはつのじつむけいけんをつみたいとつよくおもっています。",
    tts: "はい、第一希望です。貴社で開発の実務経験を積みたいと強く思っています。",
    romaji: "Hai, daiichi kibou desu. Kisha de kaihatsu no jitsumu keiken o tsumitai to tsuyoku omotteimasu.",
    vi: "Dạ đúng, công ty mình là nguyện vọng số 1 của em ạ. Em rất mong được tích lũy kinh nghiệm phát triển tại đây."
  },
  "p6_10": {
    jp: "本日は貴重なお時間をありがとうございました。ぜひ貴社で頑張りたいです。",
    ruby: "<ruby>本日<rt>ほんじつ</rt></ruby>は<ruby>貴重<rt>きちょう</rt></ruby>なお<ruby>時間<rt>じかん</rt></ruby>をありがとうございました。ぜひ<ruby>貴社<rt>きしゃ</rt></ruby>で<ruby>頑張<rt>がんば</rt></ruby>りたいです。",
    hira: "ほんじつはきちょうなおじかんをありがとうございました。ぜひきしゃでがんばりたいです。",
    tts: "本日は貴重なお時間をありがとうございました。ぜひ貴社で頑張りたいです。",
    romaji: "Honjitsu wa kichou na ojikan o arigatou gozaimashita. Zehi kisha de ganbaritai desu.",
    vi: "Hôm nay em cảm ơn anh/chị đã dành thời gian quý báu ạ. Em rất mong có cơ hội nỗ lực tại công ty mình!"
  },

  // ===== PHẦN 7 =====
  "p7_01": {
    jp: "チームで工夫して作った機能がうまく動き、皆で喜んだ瞬間です。",
    ruby: "チームで<ruby>工夫<rt>くふう</rt></ruby>して<ruby>作<rt>つく</rt></ruby>った<ruby>機能<rt>きのう</rt></ruby>がうまく<ruby>動<rt>うご</rt></ruby>き、<ruby>皆<rt>みな</rt></ruby>で<ruby>喜<rt>よろこ</rt></ruby>んだ<ruby>瞬間<rt>しゅんかん</rt></ruby>です。",
    hira: "チームでくふうしてつくったきのうがうまくうごき、みんなでよろこんだしゅんかんです。",
    tts: "チームで工夫して作った機能がうまく動き、皆で喜んだ瞬間です。",
    romaji: "Chiimu de kufuu shite tsukutta kinou ga umaku ugoki, minna de yorokonda shunkan desu.",
    vi: "Đó là khoảnh khắc tính năng cả nhóm cùng nghĩ cách làm chạy mượt mà và mọi người cùng vui mừng ạ."
  },
  "p7_02": {
    jp: "まず開発ルールとコードの書き方を覚え、小さなタスクから確実にこなしたいです。",
    ruby: "まず<ruby>開発<rt>かいはつ</rt></ruby>ルールとコードの<ruby>書<rt>か</rt></ruby>き<ruby>方<rt>かた</rt></ruby>を<ruby>覚<rt>おぼ</rt></ruby>え、<ruby>小<rt>ちい</rt></ruby>さなタスクから<ruby>確実<rt>かくじつ</rt></ruby>にこなしたいです。",
    hira: "まずかいはつルールとコードのかきかたをおぼえ、ちいさなタスクからかくじつにこなしたいです。",
    tts: "まず開発ルールとコードの書き方を覚え、小さなタスクから確実にこなしたいです。",
    romaji: "Mazu kaihatsu ruuru to koodo no kakikata o oboe, chiisana tasuku kara kakujitsu ni konashitai desu.",
    vi: "Đầu tiên em muốn nắm vững quy tắc phát triển và chuẩn code của team, rồi hoàn thành thật chắc từ các task nhỏ ạ."
  },
  "p7_03": {
    jp: "分からないことを整理して質問し、自分で解決する力が一番成長しました。",
    ruby: "<ruby>分<rt>わ</rt></ruby>からないことを<ruby>整理<rt>せいり</rt></ruby>して<ruby>質問<rt>しつもん</rt></ruby>し、<ruby>自分<rt>じぶん</rt></ruby>で<ruby>解決<rt>かいけつ</rt></ruby>する<ruby>力<rt>ちから</rt></ruby>が<ruby>一番<rt>いちばん</rt></ruby><ruby>成長<rt>せいちょう</rt></ruby>しました。",
    hira: "わからないことをせいりしてしつもんし、じぶんでかいけつするちからがいちばんせいちょうしました。",
    tts: "分からないことを整理して質問し、自分で解決する力が一番成長しました。",
    romaji: "Wakaranai koto o seiri shite shitsumon shi, jibun de kaiketsu suru chikara ga ichiban seichou shimashita.",
    vi: "Khả năng hệ thống vấn đề để đặt câu hỏi rõ ràng và tự tìm cách giải quyết là điều em trưởng thành nhất ạ."
  },
  "p7_04": {
    jp: "新しい挑戦を歓迎し、チームで価値を生み出す姿勢にとても共感しました。",
    ruby: "<ruby>新<rt>あたら</rt></ruby>しい<ruby>挑戦<rt>ちょうせん</rt></ruby>を<ruby>歓迎<rt>かんげい</rt></ruby>し、チームで<ruby>価値<rt>かち</rt></ruby>を<ruby>生<rt>う</rt></ruby>み<ruby>出<rt>だ</rt></ruby>す<ruby>姿勢<rt>しせい</rt></ruby>にとても<ruby>共感<rt>きょうかん</rt></ruby>しました。",
    hira: "あたらしいちょうせんをかんげいし、チームでかちをうみだすしせいにとてもきょうかんしました。",
    tts: "新しい挑戦を歓迎し、チームで価値を生み出す姿勢にとても共感しました。",
    romaji: "Atarashii chousen o kangei shi, chiimu de kachi o umidasu shisei ni totemo kyoukan shimashita.",
    vi: "Em rất đồng cảm với tinh thần khuyến khích thử thách mới và cùng tập thể tạo ra giá trị của công ty ạ."
  },
  "p7_05": {
    jp: "まず双方の意見を丁寧に聞き、目的に一番合う方法を話し合って決めます。",
    ruby: "まず<ruby>双方<rt>そうほう</rt></ruby>の<ruby>意見<rt>いけん</rt></ruby>を<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>聞<rt>き</rt></ruby>き、<ruby>目的<rt>もくてき</rt></ruby>に<ruby>一番<rt>いちばん</rt></ruby><ruby>合<rt>あ</rt></ruby>う<ruby>方法<rt>ほうほう</rt></ruby>を<ruby>話<rt>はな</rt></ruby>し<ruby>合<rt>あ</rt></ruby>って<ruby>決<rt>き</rt></ruby>めます。",
    hira: "まずそうほうのいけんをていねいにきき、もくてきにいちばんあうほうほうをはなしあってきめます。",
    tts: "まず双方の意見を丁寧に聞き、目的に一番合う方法を話し合って決めます。",
    romaji: "Mazu souhou no iken o teinei ni kiki, mokuteki ni ichiban au houhou o hanashiatte kimemasu.",
    vi: "Trước hết em lắng nghe kỹ ý kiến hai bên rồi cùng thảo luận chọn phương án phù hợp nhất với mục tiêu chung ạ."
  },
  "p7_06": {
    jp: "好きな音楽を聴いたり、軽く散歩をしたりして気分を切り替えています。",
    ruby: "<ruby>好<rt>す</rt></ruby>きな<ruby>音楽<rt>おんがく</rt></ruby>を<ruby>聴<rt>き</rt></ruby>いたり、<ruby>軽<rt>かる</rt></ruby>く<ruby>散歩<rt>さんぽ</rt></ruby>をしたりして<ruby>気分<rt>きぶん</rt></ruby>を<ruby>切<rt>き</rt></ruby>り<ruby>替<rt>か</rt></ruby>えています。",
    hira: "すきなおんがくをきいたり、かるくさんぽをしたりしてきぶんをきりかえています。",
    tts: "好きな音楽を聴いたり、軽く散歩をしたりして気分を切り替えています。",
    romaji: "Suki na ongaku o kiitari, karuku sanpo o shitari shite kibun o kirikaete imasu.",
    vi: "Em thường nghe nhạc yêu thích hoặc đi dạo nhẹ nhàng để đổi không khí và lấy lại tinh thần ạ."
  },
  "p7_07": {
    jp: "技術力とコミュニケーション力を兼ね備え、頼られるエンジニアになりたいです。",
    ruby: "<ruby>技術力<rt>ぎじゅつりょく</rt></ruby>とコミュニケーション<ruby>力<rt>りょく</rt></ruby>を<ruby>兼<rt>か</rt></ruby>ね<ruby>備<rt>そな</rt></ruby>え、<ruby>頼<rt>たよ</rt></ruby>られるエンジニアになりたいです。",
    hira: "ぎじゅつりょくとコミュニケーションりょくをかねそなえ、たよられるエンジニアになりたいです。",
    tts: "技術力とコミュニケーション力を兼ね備え、頼られるエンジニアになりたいです。",
    romaji: "Gijutsuryoku to komyunikeeshon ryoku o kanesonae, tayorareru enjinia ni naritai desu.",
    vi: "Em muốn trở thành một kỹ sư đáng tin cậy, vững cả kỹ thuật lẫn khả năng giao tiếp ạ."
  },
  "p7_08": {
    jp: "実務は初めてですが、分からないことは積極的に質問して乗り越えたいです。",
    ruby: "<ruby>実務<rt>じつむ</rt></ruby>は<ruby>初<rt>はじ</rt></ruby>めてですが、<ruby>分<rt>わ</rt></ruby>からないことは<ruby>積極的<rt>せっきょくてき</rt></ruby>に<ruby>質問<rt>しつもん</rt></ruby>して<ruby>乗<rt>の</rt></ruby>り<ruby>越<rt>こ</rt></ruby>えたいです。",
    hira: "じつむははじめてですが、わからないことはせっきょくてきにしつもんしてのりこえたいです。",
    tts: "実務は初めてですが、分からないことは積極的に質問して乗り越えたいです。",
    romaji: "Jitsumu wa hajimete desu ga, wakaranai koto wa sekkyokuteki ni shitsumon shite norikoetai desu.",
    vi: "Dù lần đầu làm thực tế còn chút bỡ ngỡ, em sẽ chủ động hỏi và học hỏi để vượt qua ạ."
  },
  "p7_09": {
    jp: "経験豊富な先輩から直接学びながら、実践的なスキルを早く身につけられる点です。",
    ruby: "<ruby>経験豊富<rt>けいけんほうふ</rt></ruby>な<ruby>先輩<rt>せんぱい</rt></ruby>から<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>学<rt>まな</rt></ruby>びながら、<ruby>実践的<rt>じっせんてき</rt></ruby>なスキルを<ruby>早<rt>はや</rt></ruby>く<ruby>身<rt>み</rt></ruby>につけられる<ruby>点<rt>てん</rt></ruby>です。",
    hira: "けいけんほうふなせんぱいからちょくせつまなびながら、じっせんてきなスキルをはやくみにつけられるてんです。",
    tts: "経験豊富な先輩から直接学びながら、実践的なスキルを早く身につけられる点です。",
    romaji: "Keiken houfu na senpai kara chokusetsu manabinagara, jissenteki na sukiru o hayaku mi ni tsukerareru ten desu.",
    vi: "Lợi ích lớn nhất là được học hỏi trực tiếp từ các anh chị giàu kinh nghiệm và nắm nhanh kỹ năng thực chiến ạ."
  },
  "p7_10": {
    jp: "本日はお話しできて大変勉強になりました。ぜひよろしくお願いいたします。",
    ruby: "<ruby>本日<rt>ほんじつ</rt></ruby>はお<ruby>話<rt>はな</rt></ruby>しできて<ruby>大変<rt>たいへん</rt></ruby><ruby>勉強<rt>べんきょう</rt></ruby>になりました。ぜひよろしくお<ruby>願<rt>ねが</rt></ruby>いいたします。",
    hira: "ほんじつはおはなしできてたいへんべんきょうになりました。ぜひよろしくおねがいいたします。",
    tts: "本日はお話しできて大変勉強になりました。ぜひよろしくお願いいたします。",
    romaji: "Honjitsu wa ohanashi dekite taihen benkyou ni narimashita. Zehi yoroshiku onegai itashimasu.",
    vi: "Hôm nay được trò chuyện cùng anh/chị em học hỏi được rất nhiều ạ. Rất mong nhận được sự giúp đỡ!"
  },

  // ===== PHẦN 8 =====
  "p8_01": {
    jp: "高い学習意欲とチームワークで、新しい技術にも柔軟に対応しチームに貢献できます。",
    ruby: "<ruby>高<rt>たか</rt></ruby>い<ruby>学習意欲<rt>がくしゅういよく</rt></ruby>とチームワークで、<ruby>新<rt>あたら</rt></ruby>しい<ruby>技術<rt>ぎじゅつ</rt></ruby>にも<ruby>柔軟<rt>じゅうなん</rt></ruby>に<ruby>対応<rt>たいおう</rt></ruby>しチームに<ruby>貢献<rt>こうけん</rt></ruby>できます。",
    hira: "たかいがくしゅういよくとチームワークで、あたらしいぎじゅつにもじゅうなんにたいおうしチームにこうけんできます。",
    tts: "高い学習意欲とチームワークで、新しい技術にも柔軟に対応しチームに貢献できます。",
    romaji: "Takai gakushuu iyoku to chiimuwaaku de, atarashii gijutsu ni mo juunan ni taiou shi chiimu ni kouken dekimasu.",
    vi: "Với tinh thần ham học hỏi và phối hợp nhóm tốt, em có thể nhanh chóng thích ứng công nghệ mới và hỗ trợ team hiệu quả ạ."
  },
  "p8_02": {
    jp: "最初の3ヶ月で開発の流れとツールを覚え、簡単な機能実装やテストで貢献したいです。",
    ruby: "<ruby>最初<rt>さいしょ</rt></ruby>の<ruby>3ヶ月<rt>さんかげつ</rt></ruby>で<ruby>開発<rt>かいはつ</rt></ruby>の<ruby>流<rt>なが</rt></ruby>れとツールを<ruby>覚<rt>おぼ</rt></ruby>え、<ruby>簡単<rt>かんたん</rt></ruby>な<ruby>機能実装<rt>きのうじっそう</rt></ruby>やテストで<ruby>貢献<rt>こうけん</rt></ruby>したいです。",
    hira: "さいしょのさんかげつでかいはつのながれとツールをおぼえ、かんたんなきのうじっそうやテストでこうけんしたいです。",
    tts: "最初の3ヶ月で開発の流れとツールを覚え、簡単な機能実装やテストで貢献したいです。",
    romaji: "Saisho no san kagetsu de kaihatsu no nagare to tsuuru o oboe, kantan na kinou jissou ya tesuto de kouken shitai desu.",
    vi: "Trong 3 tháng đầu em muốn nắm quy trình, công cụ phát triển và đóng góp qua việc code tính năng nhỏ hoặc kiểm thử ạ."
  },
  "p8_03": {
    jp: "周囲の意見をよく聞き、報連相を意識することで早く馴染めると思います。",
    ruby: "<ruby>周囲<rt>しゅうい</rt></ruby>の<ruby>意見<rt>いけん</rt></ruby>をよく<ruby>聞<rt>き</rt></ruby>き、<ruby>報連相<rt>ほうれんそう</rt></ruby>を<ruby>意識<rt>いしき</rt></ruby>することで<ruby>早<rt>はや</rt></ruby>く<ruby>馴染<rt>なじ</rt></ruby>めると<ruby>思<rt>おも</rt></ruby>います。",
    hira: "しゅういのいけんをよくきき、ほうれんそうをいしきすることではやくなじめるとおもいます。",
    tts: "周囲の意見をよく聞き、報連相を意識することで早く馴染めると思います。",
    romaji: "Shuui no iken o yoku kiki, hourensou o ishiki suru koto de hayaku najimeru to omoimasu.",
    vi: "Bằng cách lắng nghe mọi người và chú trọng Ho-Ren-So (báo cáo - liên lạc - trao đổi), em tin mình sẽ hòa nhập nhanh ạ."
  },
  "p8_04": {
    jp: "基礎的な技術力に加えて、チームと正確に意思疎通できる力だと思います。",
    ruby: "<ruby>基礎的<rt>きそてき</rt></ruby>な<ruby>技術力<rt>ぎじゅつりょく</rt></ruby>に<ruby>加<rt>くわ</rt></ruby>えて、チームと<ruby>正確<rt>せいかく</rt></ruby>に<ruby>意思疎通<rt>いしそつう</rt></ruby>できる<ruby>力<rt>ちから</rt></ruby>だと<ruby>思<rt>おも</rt></ruby>います。",
    hira: "きそてきなぎじゅつりょくにくわえて、チームとせいかくにいしそつうできるちからだとおもいます。",
    tts: "基礎的な技術力に加えて、チームと正確に意思疎通できる力だと思います。",
    romaji: "Kisoteki na gijutsuryoku ni kuwaete, chiimu to seikaku ni ishisotsuu dekiru chikara da to omoimasu.",
    vi: "Em nghĩ ngoài nền tảng kỹ thuật vững, kỹ năng quan trọng nhất là giao tiếp chính xác và ăn ý với đồng đội ạ."
  },
  "p8_05": {
    jp: "まずは開発の基礎を固め、将来的にはチームを引っ張れるエンジニアを目指したいです。",
    ruby: "まずは<ruby>開発<rt>かいはつ</rt></ruby>の<ruby>基礎<rt>きそ</rt></ruby>を<ruby>固<rt>かた</rt></ruby>め、<ruby>将来的<rt>しょうらいてき</rt></ruby>にはチームを<ruby>引<rt>ひ</rt></ruby>っ<ruby>張<rt>ぱ</rt></ruby>れるエンジニアを<ruby>目指<rt>めざ</rt></ruby>したいです。",
    hira: "まずはかいはつのきそをかため、しょうらいてきにはチームをひっぱれるエンジニアをめざしたいです。",
    tts: "まずは開発の基礎を固め、将来的にはチームを引っ張れるエンジニアを目指したいです。",
    romaji: "Mazu wa kaihatsu no kiso o katame, shouraiteki ni wa chiimu o hippareru enjinia o mezashitai desu.",
    vi: "Trước hết em muốn xây nền tảng phát triển thật chắc, về lâu dài hướng tới trở thành kỹ sư dẫn dắt được nhóm ạ."
  },
  "p8_06": {
    jp: "大学で培ったプログラミングの基礎と問題解決力を、日々の開発業務に活かします。",
    ruby: "<ruby>大学<rt>だいがく</rt></ruby>で<ruby>培<rt>つちか</rt></ruby>ったプログラミングの<ruby>基礎<rt>きそ</rt></ruby>と<ruby>問題解決力<rt>もんだいかいけつりょく</rt></ruby>を、<ruby>日々<rt>ひび</rt></ruby>の<ruby>開発業務<rt>かいはつぎょうむ</rt></ruby>に<ruby>活<rt>い</rt></ruby>かします。",
    hira: "だいがくでつちかったプログラミングのきそともんだいかいけつりょくを、ひびのかいはつぎょうむにいかします。",
    tts: "大学で培ったプログラミングの基礎と問題解決力を、日々の開発業務に活かします。",
    romaji: "Daigaku de tsuchikatta puroguramingu no kiso to mondai kaiketsuryoku o, hibi no kaihatsu gyoumu ni ikashimasu.",
    vi: "Em sẽ áp dụng nền tảng lập trình và khả năng giải quyết vấn đề đã rèn luyện ở trường vào công việc hàng ngày ạ."
  },
  "p8_07": {
    jp: "一人で悩むより、早めに共有して協力した方が良い結果につながるという学びです。",
    ruby: "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>悩<rt>なや</rt></ruby>むより、<ruby>早<rt>はや</rt></ruby>めに<ruby>共有<rt>きょうゆう</rt></ruby>して<ruby>協力<rt>きょうりょく</rt></ruby>した<ruby>方<rt>ほう</rt></ruby>が<ruby>良<rt>よ</rt></ruby>い<ruby>結果<rt>けっか</rt></ruby>につながるという<ruby>学<rt>まな</rt></ruby>びです。",
    hira: "ひとりでなやむより、はやめにきょうゆうしてきょうりょくしたほうがよいけっかにつながるというまなびです。",
    tts: "一人で悩むより、早めに共有して協力した方が良い結果につながるという学びです。",
    romaji: "Hitori de nayamu yori, hayame ni kyouyuu shite kyouryoku shita hou ga yoi kekka ni tsunagaru to iu manabi desu.",
    vi: "Bài học lớn nhất là thay vì tự loay hoay một mình, chia sẻ sớm và hợp tác sẽ cho kết quả tốt hơn nhiều ạ."
  },
  "p8_08": {
    jp: "メモを取って確認を徹底し、小さなミスを防ぐことを普段から心がけています。",
    ruby: "メモを<ruby>取<rt>と</rt></ruby>って<ruby>確認<rt>かくにん</rt></ruby>を<ruby>徹底<rt>てってい</rt></ruby>し、<ruby>小<rt>ちい</rt></ruby>さなミスを<ruby>防<rt>ふせ</rt></ruby>ぐことを<ruby>普段<rt>ふだん</rt></ruby>から<ruby>心<rt>こころ</rt></ruby>がけています。",
    hira: "メモをとってかくにんをてっていし、ちいさなミスをふせぐことをふだんからこころがけています。",
    tts: "メモを取って確認を徹底し、小さなミスを防ぐことを普段から心がけています。",
    romaji: "Memo o totte kakunin o tettei shi, chiisana misu o fusegu koto o fudan kara kokorogakete imasu.",
    vi: "Em luôn có thói quen ghi chép và kiểm tra kỹ lại để tránh những lỗi nhỏ ạ."
  },
  "p8_09": {
    jp: "品質へのこだわりと、顧客のニーズに柔軟に対応できる技術力が強みだと思います。",
    ruby: "<ruby>品質<rt>ひんしつ</rt></ruby>へのこだわりと、<ruby>顧客<rt>こきゃく</rt></ruby>のニーズに<ruby>柔軟<rt>じゅうなん</rt></ruby>に<ruby>対応<rt>たいおう</rt></ruby>できる<ruby>技術力<rt>ぎじゅつりょく</rt></ruby>が<ruby>強<rt>つよ</rt></ruby>みだと<ruby>思<rt>おも</rt></ruby>います。",
    hira: "ひんしつへのこだわりと、こきゃくのニーズにじゅうなんにたいおうできるぎじゅつりょくがつよみだとおもいます。",
    tts: "品質へのこだわりと、顧客のニーズに柔軟に対応できる技術力が強みだと思います。",
    romaji: "Hinshitsu e no kodawari to, kokyaku no niizu ni juunan ni taiou dekiru gijutsuryoku ga tsuyomi da to omoimasu.",
    vi: "Em nghĩ điểm mạnh của công ty là sự chỉn chu về chất lượng và năng lực kỹ thuật đáp ứng linh hoạt nhu cầu khách hàng ạ."
  },
  "p8_10": {
    jp: "1年後は基礎を固め、3年後は一人で開発を任され、5年後はチームを支える人になりたいです。",
    ruby: "<ruby>1年後<rt>いちねんご</rt></ruby>は<ruby>基礎<rt>きそ</rt></ruby>を<ruby>固<rt>かた</rt></ruby>め、<ruby>3年後<rt>さんねんご</rt></ruby>は<ruby>一人<rt>ひとり</rt></ruby>で<ruby>開発<rt>かいはつ</rt></ruby>を<ruby>任<rt>まか</rt></ruby>され、<ruby>5年後<rt>ごねんご</rt></ruby>はチームを<ruby>支<rt>ささ</rt></ruby>える<ruby>人<rt>ひと</rt></ruby>になりたいです。",
    hira: "いちねんごはきそをかため、さんねんごはひとりでかいはつをまかされ、ごねんごはチームをささえるひとになりたいです。",
    tts: "1年後は基礎を固め、3年後は一人で開発を任され、5年後はチームを支える人になりたいです。",
    romaji: "Ichinengo wa kiso o katame, sannengo wa hitori de kaihatsu o makasare, gonengo wa chiimu o sasaeru hito ni naritai desu.",
    vi: "Sau 1 năm em muốn vững nền tảng, sau 3 năm tự đảm nhận được dự án phát triển, và sau 5 năm trở thành trụ cột hỗ trợ cả nhóm ạ."
  }
};
