/* كرت — Business Card: رسم الكرت على canvas من القالب + معلومات الزبون.
   KBC.render(canvas, data, {base, logo}) ; data = {s,n,t,p,e,w,i,l,lb,lf,lg} */
window.KBC=(()=>{
const ICO={
 wa:{vb:32,f:1,d:'M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.7-.5z'},
 mail:{vb:24,d:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-10 6L2 7'},
 web:{vb:24,d:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20'},
 map:{vb:24,d:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6z'},
 ig:{vb:24,d:'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8zM17.5 6.5h.01'},
};
const GOLD=['#8f6218','#ffe9a8','#d9a63c','#7a5212'],SILV=['#7d8799','#ffffff','#b9c2d0','#6d7789'];
const PILL={c:'#ffffff',ic:'glyph',fg:'#f0c45a',glow:'rgba(255,196,96,.45)',tsh:'rgba(0,0,0,.55)'},QRW={light:'#ffffff',dark:'#111111'};
const T={
 1:{w:1672,h:941,med:{x:522,y:392,d:420,ring:['#6b3f1f','#f0cf86','#a8742f','#5a3519']},
    name:{x:522,y:688,s:54,c:'#3c2412'},title:{x:522,y:750,s:30,c:'#7a5532'},
    rows:{ix:1028,tx:1100,ys:[212,305,399,494],cap:27,c:'#33200f',max:1515,ic:'tile',tile:{s:62,r:13,bg:['#7a4b28','#4f2e16'],fg:'#f6e3c2'},
          lines:{x0:1083,x1:1478,ys:[258,350,443],c:'rgba(74,44,23,.28)'},sh:'rgba(255,250,240,.9)'},
    qr:{b:[1296,600,1473,775],r:9,light:'#f6eee0',q:[1302,606,1467,769],dark:'#34200f'}},
 2:{w:1536,h:1024,med:{x:528,y:352,d:390,ring:GOLD},
    name:{x:528,y:622,s:48,c:GOLD},title:{x:528,y:682,s:27,c:'#eadcbc'},
    rows:{ix:948,tx:1018,ys:[252,334,413,493],cap:25,c:'#faf3e2',max:1402,ic:'glyph',gs:44,fg:'#e6b84c',glow:'rgba(255,210,130,.35)'},
    qr:{b:[1199,569,1376,761],r:10,light:'#e2ba62',q:[1209,580,1366,750],dark:'#16110a'}},
 3:{w:1536,h:1024,med:{x:566,y:352,d:430,ring:['#a8641a','#ffe0a0','#ffb648','#8a4f12']},
    name:{x:566,y:650,s:50,c:['#ffe6a8','#ffb648','#d9851e']},title:{x:566,y:712,s:28,c:'#efe3ff'},
    rows:{ix:1026,tx:1100,ys:[247,333,418,509],cap:25.5,c:'#ffffff',max:1448,ic:'tile',tile:{s:62,r:13,bg:['#2a1747','#170c2c'],fg:'#ffc35a',bd:'#ffb648',glow:'rgba(176,47,201,.55)'},glow:'rgba(255,190,120,.3)'},
    qr:{b:[1092,592,1279,783],r:10,light:'#faf1e4',q:[1100,601,1271,775],dark:'#140e1e'}},
 4:{w:1672,h:941,med:{x:551,y:430,d:470,ring:SILV},
    name:{x:930,y:262,s:56,c:SILV,al:'left'},title:{x:930,y:330,s:28,c:'#d5dceb',al:'left'},bar:{x0:930,x1:1175,y:376,c:'#3b82f6'},
    rows:{ix:958,tx:1017,ys:[455,536,616,694],cap:23.5,c:'#f4f7fb',max:1316,ic:'glyph',gs:46,fg:'#dfe5ee',glow:'rgba(150,190,255,.3)'},
    qr:{b:[1333,572,1492,738],r:12,light:'#eceff4',q:[1342,580,1484,722],dark:'#0a1020',fin:'#1e50be'}},
 // 5–11: صفوف بكبسولات جاهزة بالقالب (L = [مركز الأيقونة x,y ، بداية النص، آخر النص])
 5:{w:1254,h:1254,lb:'d',med:{x:640,y:250,d:330,ring:GOLD},name:{x:640,y:482,s:60,c:GOLD,max:560},title:{x:640,y:548,s:32,c:'#eadcbc',max:560},
    rows:{L:[[665,693,728,985],[675,755,733,990],[680,815,737,995],[683,877,742,1000]],cap:24,...PILL,gs:32},
    qr:{b:[355,694,535,868],r:8,...QRW,q:[364,703,526,859]}},
 6:{w:1536,h:1024,lb:'d',med:{x:555,y:398,d:230,ring:GOLD},name:{x:560,y:548,s:46,c:GOLD,rot:-5,max:290},title:{x:563,y:604,s:26,c:'#eadcbc',rot:-5,max:290},
    n2:{x:930,y:830,s:50,c:GOLD,rot:-5,max:240},
    rows:{L:[[774,330,816,1005],[782,394,823,1012],[788,455,830,1020],[796,514,837,1028]],rot:-4.5,cap:21,...PILL,gs:25},
    qr:{b:[1072,312,1243,478],r:8,rot:-4.5,...QRW,q:[1080,320,1235,470]}},
 7:{w:1672,h:941,lb:'d',med:{x:585,y:360,d:330,ring:GOLD},name:{x:585,y:598,s:62,c:GOLD,max:500},title:{x:585,y:664,s:32,c:'#efe3ff',max:500},
    rows:{L:[[944,279,1009,1235],[952,365,1012,1240],[956,444,1015,1245],[956,526,1017,1245]],rot:2.5,cap:23,...PILL,gs:36},
    qr:{b:[1300,288,1497,497],r:8,...QRW,q:[1309,297,1488,488]}},
 8:{w:1536,h:1024,lb:'d',med:{x:890,y:195,d:240,ring:GOLD},name:{x:892,y:372,s:48,c:GOLD,max:440},title:{x:892,y:432,s:26,c:'#dfe8f6',max:440},
    n2:{x:847,y:964,s:34,c:GOLD,max:190},
    rows:{L:[[701,535,746,940],[707,592,754,950],[715,646,762,960],[721,705,769,970]],rot:-1,cap:20,...PILL,gs:25},
    qr:{b:[996,528,1168,684],r:8,...QRW,q:[1004,536,1160,676]}},
 9:{w:1536,h:1024,lb:'d',med:{x:465,y:400,d:350,ring:GOLD},name:{x:1085,y:292,s:50,c:'#3c2412',rot:-3,max:420},title:{x:1087,y:356,s:28,c:'#7a5532',rot:-3,max:420},
    seal:{x:1108,y:562,s:54,c:['#6e430c','#f6d58a','#9a6a1c']},
    rows:{L:[[446,682,504,760],[441,744,500,790],[435,803,495,790]],rot:1.5,cap:21,...PILL,gs:28},
    qr:{b:[170,651,335,812],r:8,...QRW,q:[178,659,327,804]}},
 10:{w:1672,h:941,lb:'d',med:{x:515,y:280,d:300,ring:GOLD},name:{x:515,y:478,s:56,c:GOLD,max:460},title:{x:515,y:540,s:28,c:'#eadcbc',max:460},
    rows:{L:[[896,229,969,1235],[896,315,969,1235],[896,396,969,1235],[896,475,969,1235]],cap:22,...PILL,gs:32},
    qr:{b:[1310,298,1508,508],r:8,...QRW,q:[1319,307,1499,499]}},
 11:{w:1672,h:941,lb:'d',med:{x:632,y:360,d:330,ring:GOLD},name:{x:632,y:600,s:62,c:GOLD,max:450},title:{x:632,y:668,s:32,c:'#eadcbc',max:450},
    rows:{L:[[964,289,1020,1255],[970,363,1024,1258],[974,439,1028,1262],[978,519,1031,1265]],rot:2,cap:24,...PILL,gs:31},
    qr:{b:[1345,287,1519,476],r:8,...QRW,q:[1353,295,1511,468]}},
 // 12–21: كروت بالمنظور — العناصر بتنرسم على طبقة مسطحة (fw×fh) وبعدين بتنلف على وجه الكرت (quad)
 12:{w:1536,h:1008,lb:'l',quad:[[102,120],[1432.5,120],[1432.5,885],[102,885]],fw:1330,fh:765,
    med:{x:1150,y:185,d:200,ring:['#c9705c','#fff4ef','#f0b9a8','#b8604c']},name:{x:125,y:215,s:84,c:'#1d4636',al:'left',max:800},title:{x:128,y:305,s:34,c:'#3d6b59',al:'left',max:780},
    rows:{L:[[160,427,230,900],[160,512,230,900],[160,597,230,880]],cap:28,c:'#1f4234',ic:'tile',tile:{s:62,r:31,bg:['#6a8f7b','#466a58'],fg:'#ffffff',glow:'rgba(40,80,60,.25)'}},
    qr:{b:[957,342,1232,622],r:22,light:'#f8f3ee',q:[975,360,1214,604],dark:'#1d3b30'}},
 13:{w:1536,h:1008,lb:'l',quad:[[168,145.5],[1422,145.5],[1422,832.5],[168,832.5]],fw:1254,fh:687,
    med:{x:1085,y:170,d:190,ring:['#9c7f60','#fff6e8','#e9d6bb','#8a6d50']},name:{x:387,y:225,s:62,c:'#fbefe3',al:'left',max:570},title:{x:390,y:300,s:33,c:'#f6e0cc',al:'left',max:560},
    rows:{L:[[411,400,455,940],[411,462,455,940],[411,524,455,940],[411,586,455,940]],cap:22,c:'#fbeee2',ic:'glyph',gs:30,fg:'#f6e2cf'},
    qr:{b:[972,357,1189,577],r:16,light:'#efe2cf',q:[987,372,1174,562],dark:'#3a2116'}},
 14:{w:1536,h:1008,lb:'d',quad:[[126,142.5],[1413,142.5],[1413,828],[126,828]],fw:1287,fh:685,
    med:{x:1033,y:118,d:160,ring:['#7a4526','#f3c9a0','#c98b5a','#6a3a1e']},name:{x:304,y:215,s:62,c:['#b87545','#f3c9a0','#c98b5a'],al:'left',max:600},title:{x:306,y:292,s:32,c:'#d9a27a',al:'left',max:580},
    rows:{L:[[324,395,375,900],[324,457,375,900],[324,519,375,960],[324,581,375,960]],cap:23,c:'#ecd3bb',ic:'glyph',gs:30,fg:'#d9a27a'},
    qr:{b:[930,225,1137,432],r:4,light:'#f4efe6',q:[944,239,1123,418],dark:'#1d2b22'}},
 15:{w:1536,h:1008,lb:'d',quad:[[112.5,108],[1425,108],[1425,829.5],[112.5,829.5]],fw:1312,fh:721,
    med:{x:1060,y:140,d:170,ring:['#5a189a','#f0c8ff','#b45cff','#4a1080']},name:{x:97,y:175,s:76,c:['#ffffff','#f3dcff','#d8a8ff'],al:'left',max:780},title:{x:100,y:255,s:30,c:'#c86bff',al:'left',max:700},
    rows:{L:[[135,399,211,800],[135,500,211,800],[135,597,211,800]],cap:26,c:'#ffffff',ic:'tile',tile:{s:74,r:37,bg:['#24113a','#12081f'],fg:'#efd6ff',bd:'#c06cff',glow:'rgba(192,108,255,.75)'},glow:'rgba(200,107,255,.45)'},
    qr:{b:[905,303,1210,605],r:10,light:'#ffffff',q:[918,316,1197,592],dark:'#14081f'}},
 16:{w:1672,h:1114,lb:'d',quad:[[523,216.7],[1382.1,487.5],[1208,856.3],[265.1,487.5]],fw:1200,fh:750,
    med:{x:250,y:250,d:210,ring:GOLD},name:{x:395,y:212,s:82,c:GOLD,al:'left',max:660},title:{x:397,y:290,s:38,c:'#e6d3a3',al:'left',max:580},
    rows:{L:[[415,380,460,770],[415,448,460,770],[415,516,460,770]],cap:30,...PILL,gs:38},
    qr:{b:[795,300,1055,560],r:12,light:'#f3e2b0',q:[807,312,1043,548],dark:'#111111'}},
 17:{w:1350,h:1800,lb:'l',quad:[[222.7,748.4],[937.5,568],[1142.2,1000.8],[360.2,1277.3]],fw:1200,fh:800,
    med:{x:150,y:170,d:190,ring:['#4a2a12','#e8c08a','#a8742f','#3a200c']},name:{x:270,y:130,s:84,c:'#3a2212',al:'left',max:440,sh:'rgba(255,230,200,.35)'},title:{x:272,y:205,s:36,c:'#4a2c17',al:'left',max:420,sh:'rgba(255,230,200,.3)'},
    rows:{L:[[288,258,325,640],[288,306,325,600]],cap:24,c:'#3a2212',ic:'glyph',gs:30,fg:'#3a2212',sh:'rgba(255,230,200,.35)'},
    qr:{b:[870,530,1130,790],r:14,light:'#f1e4cf',q:[886,546,1114,774],dark:'#2b1a0e'}},
 18:{w:1350,h:1800,lb:'l',quad:[[295.1,555.7],[1074.9,508],[1111.1,1100.6],[331.4,1148.3]],fw:1000,fh:760,
    med:{x:180,y:545,d:150,ring:SILV},name:{x:110,y:170,s:76,c:['#8f96a0','#ffffff','#c9ced6'],al:'left',max:430,sh:'rgba(0,0,0,.25)'},title:{x:113,y:245,s:30,c:'#f4f6f8',al:'left',max:420,sh:'rgba(0,0,0,.3)'},
    texts:[{x:280,y:525,s:30,c:'#f4f6f8',al:'left',txt:'SCAN TO',sh:'rgba(0,0,0,.3)'},{x:280,y:565,s:30,c:'#f4f6f8',al:'left',txt:'CONNECT',sh:'rgba(0,0,0,.3)'}],
    rows:{L:[[130,322,168,540],[130,378,168,540]],cap:25,c:'#ffffff',ic:'glyph',gs:30,fg:'#ffffff',tsh:'rgba(0,0,0,.35)'},
    qr:{b:[575,135,895,455],r:12,light:'#f4f6f8',q:[593,153,877,437],dark:'#1b1f26'}},
 19:{w:1350,h:1800,lb:'l',quad:[[252.3,432],[912.5,339.8],[1118.8,1340.6],[422.7,1482.8]],fw:800,fh:1250,
    med:{x:265,y:272,d:350,ring:['#d9a898','#fff6f0','#f2d7cc','#c99282']},name:{x:92,y:560,s:84,c:'#ee8670',al:'left',max:640,sh:'rgba(150,60,40,.25)'},title:{x:95,y:650,s:40,c:'#6cc3b6',al:'left',max:620},
    texts:[{x:140,y:860,s:30,c:'#ee8670',al:'left',txt:'SCAN TO',w:700},{x:140,y:897,s:30,c:'#ee8670',al:'left',txt:'CONNECT',w:700}],
    rows:{L:[[112,712,145,660],[112,762,145,660]],cap:24,c:'#c46e5c',ic:'glyph',gs:28,fg:'#ee8670'},
    qr:{b:[448,848,742,1150],r:26,light:'#fdf8f1',q:[466,866,724,1132],dark:'#2f6f68'}},
 20:{w:1350,h:1800,lb:'d',quad:[[121.1,919.5],[831.2,464.8],[1235.9,919.5],[546.9,1431.2]],fw:1200,fh:760,
    med:{x:585,y:375,d:210,ring:GOLD},name:{x:70,y:115,s:64,c:GOLD,al:'left',max:820,sh:'rgba(0,0,0,.5)'},title:{x:72,y:178,s:30,c:'#d9c08a',al:'left',max:700},
    texts:[{x:582,y:602,s:30,c:'#1a1408',txt:'SCAN TO CONNECT',w:700}],
    rows:{L:[[95,260,130,455],[95,320,130,455],[95,380,130,455]],cap:22,...PILL,gs:28},
    qr:{b:[38,452,288,690],r:12,light:'#e9c77a',q:[50,464,276,678],dark:'#141210'}},
 21:{w:1350,h:1800,lb:'l',quad:[[230.5,590.6],[814.1,410.2],[1175.8,1109.4],[564.8,1350.8]],fw:800,fh:1100,
    med:{x:178,y:210,d:270,ring:SILV},name:{x:350,y:150,s:58,c:['#9aa3b2','#ffffff','#c5ccd8'],al:'left',max:320,sh:'rgba(0,0,0,.35)'},title:{x:352,y:240,s:31,c:'#e8edf5',al:'left',max:320},
    texts:[{x:425,y:692,s:30,c:'#f4f6fb',txt:'SCAN TO CONNECT',w:700}],
    rows:{L:[[255,460,295,660],[255,522,295,660],[255,584,295,660]],cap:25,c:'#ffffff',ic:'glyph',gs:28,fg:'#e8eefc',glow:'rgba(120,170,255,.5)'},
    qr:{b:[470,800,745,1075],r:16,light:'#f6f8fb',q:[488,818,727,1057],dark:'#10131a'}},
 // 22–37: كروت مسطحة 1344×756 (تصاميم صاحب كرت)
 22:{w:1344,h:756,lb:'l',med:{x:905,y:240,d:112,ring:['#b9806c','#ffeee6','#e0ab97','#a56d5a']},
    name:{x:455,y:322,s:60,c:'#3b3335',al:'left',max:350,sh:'rgba(255,255,255,.5)'},title:{x:457,y:388,s:28,c:'#6b5558',al:'left',max:340},
    rows:{L:[[470,550,494,760],[805,550,829,1000]],cap:19,c:'#3b3335',ic:'glyph',gs:22,fg:'#b07a68'},
    qr:{b:[818,318,982,482],r:12,light:'#fffaf7',q:[830,330,970,470],dark:'#3b2f33'}},
 23:{w:1344,h:756,lb:'d',med:{x:512,y:318,d:170,ring:['#8a5a3c','#f6cfb0','#c98c66','#6e4630']},
    name:{x:512,y:455,s:50,c:['#fbeee2','#f0dccb'],max:400,sh:'rgba(0,0,0,.45)'},title:{x:512,y:503,s:26,c:'#e3c3a8',max:400},
    rows:{L:[[778,527,804,1045],[778,566,804,1045]],cap:20,c:'#f3e6da',ic:'glyph',gs:22,fg:'#d99a72'},
    qr:{b:[820,275,980,435],r:10,light:'#f5dcc8',q:[831,286,969,424],dark:'#2a1a12'}},
 24:{w:1344,h:756,lb:'d',med:{x:378,y:254,d:104,ring:SILV},
    name:{x:452,y:238,s:46,c:['#c9d1dc','#ffffff','#aeb8c6'],al:'left',max:500,sh:'rgba(0,0,0,.5)'},title:{x:454,y:288,s:26,c:'#d6dde8',al:'left',max:400},
    rows:{L:[[350,481,386,700],[350,538,386,700]],cap:22,c:'#ffffff',ic:'glyph',gs:28,fg:'#5fd0ff',glow:'rgba(80,200,255,.6)'},
    qr:{b:[866,340,1010,484],r:8,light:'#eef3f8',q:[876,350,1000,474],dark:'#0d141c'}},
 25:{w:1344,h:756,lb:'l',med:{x:429,y:282,d:112,ring:['#3fc99a','#dcfff1','#8ff0c8','#2fae84']},
    name:{x:522,y:269,s:42,c:'#ffffff',al:'left',max:450,sh:'rgba(40,80,120,.35)'},title:{x:524,y:314,s:24,c:'#eef6ff',al:'left',max:440},
    rows:{L:[[720,488,752,985],[720,536,752,985]],cap:19,c:'#ffffff',ic:'tile',tile:{s:34,r:9,bg:['#ffffff','#e6eef7'],fg:'#4f7fae'},tsh:'rgba(30,60,100,.35)'},
    qr:{b:[400,348,532,480],r:12,light:'#ffffff',q:[409,357,523,471],dark:'#1e3a56'}},
 26:{w:1344,h:756,lb:'l',med:{x:462,y:322,d:160,ring:['#b85c44','#f8d2c2','#d27a62','#9c4a36']},
    name:{x:565,y:290,s:56,c:'#c0604a',al:'left',max:415,sh:'rgba(255,255,255,.6)'},title:{x:567,y:352,s:27,c:'#8a4a3a',al:'left',max:260},
    rows:{L:[[412,467,434,668],[412,523,434,612]],cap:18,c:'#8a3f2e',ic:'glyph',gs:20,fg:'#c0604a'},
    qr:{b:[845,398,985,538],r:12,light:'#fffaf5',q:[855,408,975,528],dark:'#7a3424'}},
 27:{w:1344,h:756,lb:'l',med:{x:433,y:380,d:150,ring:['#2f9d92','#dafff9','#6fd3c6','#227a72']},
    name:{x:556,y:378,s:44,c:'#1d2a38',al:'left',max:420},title:{x:558,y:420,s:27,c:'#2a9d8f',al:'left',max:400},
    rows:{L:[[565,530,586,800],[828,530,849,1012]],cap:17,c:'#1d2a38',ic:'glyph',gs:20,fg:'#1d2a38'},
    qr:{b:[872,195,1008,331],r:10,light:'#ffffff',q:[882,205,998,321],dark:'#1d2a38'}},
 28:{w:1344,h:756,lb:'d',med:{x:450,y:300,d:110,ring:['#c2581a','#ffd3b0','#ff8a3d','#a0450f']},
    name:{x:686,y:345,s:50,c:['#e8ecf2','#ffffff'],al:'left',max:330,sh:'rgba(0,0,0,.4)'},title:{x:688,y:396,s:25,c:'#c8d2e0',al:'left',max:320},
    rows:{L:[[698,476,724,1010],[698,518,724,1010]],cap:20,c:'#ffffff',ic:'glyph',gs:24,fg:'#ff8a3d'},
    qr:{b:[378,378,522,522],r:8,light:'#f3f5f8',q:[388,388,512,512],dark:'#14203a'}},
 29:{w:1344,h:756,lb:'d',med:{x:413,y:256,d:180,ring:GOLD},
    name:{x:672,y:420,s:60,c:GOLD,max:740,sh:'rgba(0,0,0,.5)'},title:{x:672,y:482,s:26,c:'#d9b870',max:520},
    rows:{L:[[548,572,572,830],[548,610,572,830]],cap:20,c:'#e9cf86',ic:'glyph',gs:22,fg:'#d9b870'},
    qr:{b:[905,160,1058,313],r:10,light:'#f0d68a',q:[915,170,1048,303],dark:'#2a0a0e'}},
 30:{w:1344,h:756,lb:'d',med:{x:672,y:200,d:76,ring:SILV},
    name:{x:672,y:272,s:40,c:['#d8dee6','#ffffff','#bfc7d2'],max:320,sh:'rgba(0,0,0,.45)'},title:{x:672,y:315,s:22,c:'#d0d8e2',max:300},
    rows:{L:[[562,510,582,810],[562,545,582,810]],cap:16,c:'#ffffff',ic:'glyph',gs:19,fg:'#e6ebf2'},
    qr:{b:[610,348,734,472],r:8,light:'#eef2f6',q:[618,356,726,464],dark:'#1b2533'}},
 31:{w:1344,h:756,lb:'d',med:{x:672,y:232,d:60,ring:['#3fae9a','#d8fff6','#7fe0cc','#2c8a78']},
    name:{x:672,y:300,s:40,c:'#ffffff',max:320,sh:'rgba(0,0,0,.45)'},title:{x:672,y:342,s:22,c:'#cfe8e2',max:280},
    rows:{L:[[570,518,590,800],[570,552,590,800]],cap:16,c:'#ffffff',ic:'glyph',gs:19,fg:'#cfe8e2'},
    qr:{b:[610,362,734,486],r:8,light:'#effaf7',q:[617,369,727,479],dark:'#0f2a26'}},
 32:{w:1344,h:756,lb:'d',med:{x:810,y:214,d:56,ring:GOLD},
    name:{x:810,y:268,s:34,c:GOLD,max:300,sh:'rgba(0,0,0,.4)'},title:{x:810,y:303,s:21,c:'#d9c08a',max:280},
    rows:{L:[[700,345,720,940],[700,377,720,940]],cap:16,c:'#e9d29a',ic:'glyph',gs:18,fg:'#d9b870'},
    qr:{b:[752,402,868,518],r:8,light:'#f1dfa8',q:[759,409,861,511],dark:'#141a2c'}},
 33:{w:1344,h:756,lb:'d',med:{x:1025,y:497,d:100,ring:['#ff4d4d','#ffd0d0','#ff7a7a','#c82a2a']},
    name:{x:672,y:282,s:40,c:'#ffffff',max:330,sh:'rgba(0,0,0,.4)'},title:{x:672,y:320,s:22,c:'#d6d6d6',max:300},
    rows:{L:[[282,500,304,520],[300,538,322,540]],rot:-30,cap:17,c:'#f2f2f2',ic:'glyph',gs:20,fg:'#f2f2f2'},
    qr:{b:[800,308,940,448],r:8,rot:36,light:'#f4f4f4',q:[810,318,930,438],dark:'#151515'}},
 34:{w:1344,h:756,lb:'l',med:{x:672,y:272,d:60,ring:['#b9b2d6','#ffffff','#d9d2f0','#9a93bd']},
    name:{x:672,y:335,s:34,c:'#2a2f3a',max:300,sh:'rgba(255,255,255,.6)'},title:{x:672,y:370,s:21,c:'#3d4350',max:260},
    rows:{L:[[585,410,604,800],[585,438,604,800]],cap:15,c:'#2a2f3a',ic:'glyph',gs:17,fg:'#3d4350'},
    qr:{b:[618,458,726,566],r:8,light:'#ffffff',q:[624,464,720,560],dark:'#2a2f3a'}},
 35:{w:1344,h:756,lb:'l',med:{x:441,y:441,d:92,ring:['#1f3d30','#cfe3d6','#4f7a63','#16302a']},
    name:{x:388,y:265,s:52,c:'#1f3d30',al:'left',max:400},title:{x:390,y:309,s:26,c:'#2d3b35',al:'left',max:360},
    rows:{L:[[707,478,732,975],[707,516,732,975]],cap:20,c:'#1f2a25',ic:'glyph',gs:22,fg:'#1f3d30'},
    qr:{b:[935,186,1078,329],r:8,light:'#f4f1e8',q:[944,195,1069,320],dark:'#1f3d30'}},
 36:{w:1344,h:756,lb:'d',med:{x:905,y:250,d:84,ring:['#3fb8e8','#d8f6ff','#7fd8f8','#2a8fc0']},
    name:{x:427,y:278,s:48,c:'#ffffff',al:'left',max:400,sh:'rgba(0,0,0,.35)'},title:{x:429,y:333,s:26,c:'#e2eef4',al:'left',max:360},
    rows:{L:[[440,428,470,790],[440,478,470,790]],cap:21,c:'#ffffff',ic:'glyph',gs:24,fg:'#ffffff',tsh:'rgba(0,0,0,.3)'},
    qr:{b:[828,330,978,480],r:10,light:'#f2f8fb',q:[838,340,968,470],dark:'#152430'}},
 37:{w:1344,h:756,lb:'d',med:{x:675,y:172,d:76,ring:['#9a6a4c','#f6d2b8','#c99273','#7a5038']},
    name:{x:675,y:240,s:38,c:'#f4ebe4',max:290,sh:'rgba(0,0,0,.45)'},title:{x:675,y:282,s:22,c:'#dcc9bb',max:260},
    rows:{L:[[577,530,598,800],[577,570,598,800]],cap:16,c:'#f4ebe4',ic:'glyph',gs:19,fg:'#d8b49a'},
    qr:{b:[612,335,738,461],r:8,light:'#f3e7dc',q:[620,343,730,453],dark:'#2a1e17'}},
 // 38–53: الدفعة الثانية من تصاميم صاحب كرت (1344×756)
 38:{w:1344,h:756,lb:'l',med:{x:556,y:212,d:96,ring:['#7fa384','#e6f2e6','#a9c7ab','#5f8a66']},
    name:{x:526,y:312,s:44,c:'#2c3a40',al:'left',max:320,sh:'rgba(255,255,255,.6)'},title:{x:527,y:354,s:25,c:'#3d4a50',al:'left',max:310},
    texts:[{x:722,y:554,s:20,c:'#2c3a40',txt:'SCAN TO SAVE',w:800}],
    rows:{L:[[540,418,566,840],[540,460,566,840]],cap:19,c:'#2c3a40',ic:'glyph',gs:22,fg:'#7fa384'},
    qr:{b:[518,500,622,604],r:12,light:'#fbfaf6',q:[526,508,614,596],dark:'#2c3a40'}},
 39:{w:1344,h:756,lb:'l',med:{x:672,y:200,d:86,ring:['#9a9aa6','#ffffff','#d6d0e2','#7d7d8a']},
    name:{x:672,y:312,s:52,c:'#1f2023',max:330},title:{x:672,y:364,s:26,c:'#2d2e33',max:320},
    rows:{L:[[548,456,572,800],[548,500,572,800]],cap:20,c:'#1f2023',ic:'glyph',gs:22,fg:'#5b5d66'},
    qr:{b:[862,322,972,432],r:12,light:'#ffffff',q:[870,330,964,424],dark:'#1f2023'}},
 40:{w:1344,h:756,lb:'d',med:{x:672,y:190,d:56,ring:['#2bb8d8','#d8f8ff','#6fe0f8','#1a8aa8']},
    name:{x:672,y:246,s:32,c:'#ffffff',max:340,sh:'rgba(0,0,0,.5)'},title:{x:672,y:279,s:19,c:'#cfe9f2',max:300},
    rows:{L:[[568,501,590,790],[568,534,590,790]],cap:17,c:'#ffffff',ic:'glyph',gs:20,fg:'#5fd8f5',glow:'rgba(80,210,255,.6)'},
    qr:{b:[620,325,724,429],r:10,light:'#eafcff',q:[627,332,717,422],dark:'#0b1a22'}},
 41:{w:1344,h:756,lb:'d',med:{x:425,y:435,d:76,ring:['#a8674a','#f6d2bc','#d79a7c','#8a4f36']},
    name:{x:672,y:282,s:42,c:'#f3ecdc',max:340,sh:'rgba(0,0,0,.4)'},title:{x:672,y:326,s:26,c:'#e6dcc6',max:300},
    rows:{L:[[540,470,564,840],[540,510,564,840]],cap:20,c:'#f3ecdc',ic:'glyph',gs:22,fg:'#d79a7c'},
    qr:{b:[862,340,970,448],r:10,light:'#f3ecdc',q:[870,348,962,440],dark:'#163a24'}},
 42:{w:1344,h:756,lb:'d',med:{x:672,y:272,d:136,ring:GOLD},
    name:{x:672,y:388,s:40,c:GOLD,max:390,sh:'rgba(0,0,0,.5)'},title:{x:672,y:429,s:24,c:'#d9b870',max:300},
    rows:{L:[[540,500,565,820],[540,537,565,820]],cap:19,c:'#e9cf86',ic:'glyph',gs:21,fg:'#d9b870'},
    qr:{b:[812,222,916,326],r:8,light:'#f0d68a',q:[820,230,908,318],dark:'#16130c'}},
 43:{w:1344,h:756,lb:'d',med:{x:1003,y:378,d:84,ring:['#8a5cf0','#efe6ff','#b89af8','#6a3fd0']},
    name:{x:672,y:342,s:54,c:'#ffffff',max:440,sh:'rgba(60,20,120,.5)'},title:{x:672,y:395,s:27,c:'#d8d2e8',max:400},
    rows:{L:[[452,467,474,684],[719,467,742,935]],cap:18,c:'#ece8f6',ic:'glyph',gs:20,fg:'#d8d2e8'},
    qr:{b:[300,322,416,438],r:12,light:'#f4f1fb',q:[309,331,407,429],dark:'#1c1630'}},
 44:{w:1344,h:756,lb:'d',med:{x:672,y:252,d:80,ring:SILV},
    name:{x:672,y:357,s:44,c:['#c9d1dc','#ffffff','#aeb8c6'],max:440,sh:'rgba(0,0,0,.5)'},title:{x:672,y:407,s:27,c:'#d6dde8',max:320},
    rows:{L:[[532,490,556,790],[532,527,556,790]],cap:19,c:'#e6ebf2',ic:'glyph',gs:21,fg:'#c5ccd8'},
    qr:{b:[812,446,914,548],r:8,light:'#eef3f8',q:[819,453,907,541],dark:'#0d1a33'}},
 45:{w:1344,h:756,lb:'l',med:{x:672,y:172,d:72,ring:['#ff7a45','#ffe2d0','#ffb07a','#e0552a']},
    name:{x:672,y:262,s:52,c:'#ffffff',max:340,sh:'rgba(150,40,10,.35)'},title:{x:672,y:316,s:27,c:'#fff3ea',max:300},
    rows:{L:[[545,425,571,800],[545,470,571,800]],cap:20,c:'#ffffff',ic:'glyph',gs:22,fg:'#ffffff',tsh:'rgba(120,30,0,.35)'},
    qr:{b:[620,504,724,608],r:12,light:'#fff8f0',q:[628,512,716,600],dark:'#6a2410'}},
 46:{w:1344,h:756,lb:'d',med:{x:832,y:272,d:80,ring:['#b87a55','#f8d8c0','#e0a07a','#8f5a3a']},
    name:{x:400,y:332,s:40,c:'#f0f0f0',al:'left',max:300,sh:'rgba(0,0,0,.4)'},title:{x:401,y:372,s:25,c:'#d8d8d8',al:'left',max:260},
    rows:{L:[[411,432,434,665],[411,467,434,665]],cap:18,c:'#f0f0f0',ic:'glyph',gs:20,fg:'#e0a07a'},
    qr:{b:[838,345,944,451],r:8,light:'#f2ece6',q:[845,352,937,444],dark:'#1e2226'}},
 47:{w:1344,h:756,lb:'d',med:{x:395,y:265,d:76,ring:GOLD},
    name:{x:672,y:262,s:50,c:GOLD,max:420,sh:'rgba(0,0,0,.5)'},title:{x:672,y:312,s:26,c:'#e2c47e',max:320},
    rows:{L:[[430,460,452,830],[430,495,452,830],[430,530,452,830]],cap:18,c:'#ebd08a',ic:'glyph',gs:20,fg:'#d9b870'},
    qr:{b:[870,430,976,536],r:8,light:'#f0d68a',q:[878,438,968,528],dark:'#2a0a10'}},
 48:{w:1344,h:756,lb:'d',med:{x:420,y:250,d:92,ring:['#5fd8c8','#e0fff8','#a08cf0','#3fb0a0']},
    name:{x:380,y:362,s:46,c:'#ffffff',al:'left',max:420,sh:'rgba(0,0,0,.35)'},title:{x:381,y:405,s:26,c:'#e8eef4',al:'left',max:360},
    rows:{L:[[391,478,413,720],[391,510,413,720],[391,543,413,720]],cap:18,c:'#ffffff',ic:'glyph',gs:20,fg:'#e8eef4',tsh:'rgba(0,0,0,.3)'},
    qr:{b:[822,230,944,352],r:12,light:'#f4f8fb',q:[831,239,935,343],dark:'#121826'}},
 49:{w:1344,h:756,lb:'l',med:{x:993,y:278,d:84,ring:['#a8704a','#f8dcc4','#d4a07a','#8a5434']},
    name:{x:308,y:212,s:54,c:'#9a6a4a',al:'left',max:390,sh:'rgba(255,255,255,.5)'},title:{x:309,y:256,s:27,c:'#7a5038',al:'left',max:380},
    rows:{L:[[320,540,343,590],[320,574,343,590],[320,608,343,590]],cap:19,c:'#6a4430',ic:'glyph',gs:21,fg:'#9a6a4a'},
    qr:{b:[310,308,446,444],r:10,light:'#fbf6ee',q:[320,318,436,434],dark:'#4a2e1e'}},
 50:{w:1344,h:756,lb:'l',med:{x:445,y:287,d:112,ring:['#b8aed8','#ffffff','#dcd4f0','#9a90c0']},
    name:{x:588,y:255,s:54,c:'#2a1838',al:'left',max:400},title:{x:589,y:308,s:28,c:'#3a2848',al:'left',max:380},
    rows:{L:[[620,406,652,995],[620,477,652,995],[620,549,652,995]],cap:20,c:'#2a1838',ic:'glyph',gs:24,fg:'#6a5a80'},
    qr:{b:[392,392,498,498],r:12,light:'#ffffff',q:[400,400,490,490],dark:'#2a1838'}},
 51:{w:1344,h:756,lb:'d',med:{x:940,y:515,d:74,ring:['#ff9a3a','#ffe2c0','#ffc07a','#d9701a']},
    name:{x:392,y:280,s:40,c:'#ffffff',al:'left',max:420,sh:'rgba(0,0,0,.45)'},title:{x:393,y:320,s:25,c:'#e8e8e8',al:'left',max:360},
    rows:{L:[[402,453,424,660],[402,488,424,660],[402,522,424,660]],cap:18,c:'#ffffff',ic:'glyph',gs:20,fg:'#ffffff'},
    qr:{b:[800,330,916,446],r:8,light:'#f3f3f3',q:[808,338,908,438],dark:'#141414'}},
 52:{w:1344,h:756,lb:'l',med:{x:430,y:350,d:92,ring:['#a8c8f0','#ffffff','#e0c8f0','#90d8d0']},
    name:{x:520,y:337,s:44,c:'#2a2a2a',al:'left',max:400},title:{x:521,y:380,s:25,c:'#3a3a3a',al:'left',max:360},
    rows:{L:[[532,481,556,830],[532,516,556,830],[532,550,556,830]],cap:18,c:'#2a2a2a',ic:'glyph',gs:20,fg:'#2a2a2a'},
    qr:{b:[870,430,990,550],r:12,light:'#ffffff',q:[878,438,982,542],dark:'#222222'}},
 53:{w:1344,h:756,lb:'l',med:{x:408,y:392,d:84,ring:['#c08a72','#fbe2d6','#e0b09a','#a06e58']},
    name:{x:358,y:250,s:46,c:'#3a3535',al:'left',max:420},title:{x:359,y:294,s:25,c:'#3e3a3a',al:'left',max:360},
    rows:{L:[[687,462,714,1000],[687,503,714,1000],[687,544,714,1000]],cap:19,c:'#2e2a2a',ic:'glyph',gs:21,fg:'#c08a72'},
    qr:{b:[350,448,468,566],r:10,light:'#ffffff',q:[358,456,460,558],dark:'#3a2a26'}},
 // 54–63: الدفعة الثالثة
 54:{w:1344,h:756,lb:'d',med:{x:968,y:245,d:112,ring:['#3fd65a','#d8ffd8','#8af08a','#2aa040']},
    name:{x:332,y:345,s:50,c:'#f2f2f2',al:'left',max:460,sh:'rgba(0,0,0,.5)'},title:{x:333,y:396,s:28,c:'#e0e0e0',al:'left',max:400},
    rows:{L:[[345,485,373,720],[345,526,373,720],[345,567,373,720]],cap:20,c:'#ffffff',ic:'glyph',gs:24,fg:'#5ae86a',glow:'rgba(90,232,106,.5)'},
    qr:{b:[860,328,976,444],r:10,light:'#f2f2f2',q:[868,336,968,436],dark:'#0e140e'}},
 55:{w:1344,h:756,lb:'d',med:{x:402,y:284,d:118,ring:['#3fd0f0','#e0f8ff','#a080f0','#2aa0d0']},
    name:{x:494,y:262,s:52,c:'#ffffff',al:'left',max:420,sh:'rgba(0,0,0,.35)'},title:{x:495,y:315,s:27,c:'#b8c8d8',al:'left',max:380},
    rows:{L:[[364,434,397,760],[364,483,397,760],[364,532,397,760]],cap:21,c:'#ffffff',ic:'glyph',gs:26,fg:'#6fd8f0',glow:'rgba(80,210,255,.5)'},
    qr:{b:[904,450,1008,554],r:10,light:'#eef8ff',q:[912,458,1000,546],dark:'#0c1a2a'}},
 56:{w:1344,h:756,lb:'d',med:{x:986,y:214,d:72,ring:['#2a5fd0','#e0e8ff','#7fa0f0','#1a40a0']},
    name:{x:342,y:302,s:46,c:'#ffffff',al:'left',max:370,sh:'rgba(0,0,40,.35)'},title:{x:343,y:349,s:25,c:'#e6ecff',al:'left',max:360},
    rows:{L:[[355,429,387,720],[355,473,387,720],[355,518,387,720]],cap:20,c:'#ffffff',ic:'glyph',gs:24,fg:'#ffffff',tsh:'rgba(0,0,40,.3)'},
    qr:{b:[808,282,1004,478],r:18,light:'#ffffff',q:[822,296,990,464],dark:'#1a3fa8'}},
 57:{w:1344,h:756,lb:'l',med:{x:940,y:262,d:66,ring:['#e8806a','#ffe0d8','#f4a090','#c86050']},
    name:{x:672,y:348,s:50,c:'#2f5a66',max:440,sh:'rgba(255,255,255,.6)'},title:{x:672,y:396,s:27,c:'#e07060',max:300},
    rows:{L:[[440,475,464,660],[724,475,748,925],[563,551,588,800]],cap:18,c:'#2a3a40',ic:'glyph',gs:22,fg:'#e0906a'},
    qr:{b:[616,184,728,296],r:14,light:'#ffffff',q:[624,192,720,288],dark:'#2f5a66'}},
 58:{w:1344,h:756,lb:'d',med:{x:1036,y:206,d:80,ring:['#f0a0b0','#fff0f4','#c090e0','#d07090']},
    name:{x:282,y:212,s:62,c:'#ffffff',al:'left',max:520,sh:'rgba(40,0,60,.35)'},title:{x:283,y:268,s:30,c:'#f4eaff',al:'left',max:400},
    rows:{L:[[790,474,815,1070],[790,521,815,1070],[790,569,815,1070]],cap:21,c:'#ffffff',ic:'glyph',gs:24,fg:'#ffffff',tsh:'rgba(60,0,60,.35)'},
    qr:{b:[284,478,400,594],r:12,light:'#ffffff',q:[292,486,392,586],dark:'#3a1850'}},
 59:{w:1344,h:756,lb:'l',med:{x:942,y:253,d:100,ring:['#b0c4e8','#ffffff','#d0d8f4','#8ea4d0']},
    name:{x:345,y:233,s:54,c:'#2a3545',al:'left',max:440},title:{x:346,y:288,s:28,c:'#5a6575',al:'left',max:400},
    rows:{L:[[360,460,390,700],[360,503,390,700],[360,547,390,700]],cap:20,c:'#2a3545',ic:'glyph',gs:24,fg:'#2a3545'},
    qr:{b:[866,440,982,556],r:12,light:'#ffffff',q:[874,448,974,548],dark:'#2a3545'}},
 60:{w:1344,h:756,lb:'d',med:{x:938,y:254,d:78,ring:SILV},
    name:{x:380,y:290,s:50,c:'#f0f0f0',al:'left',max:440,sh:'rgba(0,0,0,.5)'},title:{x:381,y:340,s:25,c:'#d0d0d0',al:'left',max:300},
    rows:{L:[[392,445,414,690],[392,478,414,690],[392,512,414,690]],cap:18,c:'#e8e8e8',ic:'glyph',gs:18,fg:'#bdbdbd'},
    qr:{b:[892,450,1000,558],r:8,light:'#ffffff',q:[898,456,994,552],dark:'#1a1a1a'}},
 61:{w:1344,h:756,lb:'d',med:{x:672,y:255,d:108,ring:GOLD},
    name:{x:672,y:365,s:50,c:GOLD,max:520,sh:'rgba(0,0,0,.5)'},title:{x:672,y:410,s:24,c:'#d9b870',max:400},
    rows:{L:[[556,490,580,840],[556,522,580,840],[556,554,580,840]],cap:18,c:'#e9cf86',ic:'glyph',gs:20,fg:'#d9b870'},
    qr:{b:[900,452,1010,562],r:8,light:'#f0d68a',q:[907,459,1003,555],dark:'#141210'}},
 62:{w:1344,h:756,lb:'l',med:{x:350,y:222,d:80,ring:SILV},
    name:{x:315,y:345,s:46,c:'#111111',al:'left',max:460},title:{x:316,y:390,s:26,c:'#222222',al:'left',max:400},
    rows:{L:[[798,465,823,1045],[798,506,823,1045],[798,547,823,1045]],cap:20,c:'#111111',ic:'glyph',gs:24,fg:'#333333'},
    qr:{b:[580,440,696,556],r:10,light:'#ffffff',q:[586,446,690,550],dark:'#111111'}},
 63:{w:1344,h:756,lb:'d',med:{x:330,y:215,d:140,ring:['#a8704a','#f6d0b0','#d49a70','#8a5434']},
    name:{x:240,y:362,s:56,c:['#c08a62','#f0c8a0','#b07850'],al:'left',max:560,sh:'rgba(0,0,0,.35)'},title:{x:241,y:418,s:30,c:'#e0b890',al:'left',max:400},
    rows:{L:[[257,511,290,720],[257,558,290,720],[257,606,290,720]],cap:21,c:'#ead0b0',ic:'glyph',gs:24,fg:'#d4a07a'},
    qr:{b:[982,484,1124,626],r:8,light:'#f0d6b8',q:[991,493,1115,617],dark:'#0f2a1e'}},
 // 64–77: الدفعة الرابعة (64–68 بالمنظور، 69–77 بالطول 1350×1800)
 64:{w:1350,h:1800,lb:'l',quad:[[207,742],[940,567],[1148,1040],[372,1232]],fw:1200,fh:760,
    med:{x:960,y:150,d:150,ring:['#3a7ad8','#e0ecff','#8ab4f0','#2a5ab8']},name:{x:70,y:110,s:70,c:'#1d3460',al:'left',max:480},title:{x:72,y:180,s:30,c:'#3a6ab8',al:'left',max:460},
    rows:{L:[[180,650,215,520],[180,712,215,520]],cap:24,c:'#1d3460',ic:'glyph',gs:28,fg:'#3a7ad8'},
    qr:{b:[860,350,1120,630],r:14,light:'#ffffff',q:[874,364,1106,616],dark:'#1d3460'}},
 65:{w:1350,h:1800,lb:'d',quad:[[372,458],[1222,800],[1036,1352],[134,962]],fw:1200,fh:740,
    med:{x:190,y:190,d:170,ring:['#c08a72','#fbe2d6','#e0b09a','#a06e58']},name:{x:310,y:165,s:60,c:['#e8b8a0','#fbe2d6','#c08a72'],al:'left',max:560,sh:'rgba(0,0,0,.5)'},title:{x:312,y:228,s:28,c:'#e0c0b0',al:'left',max:520},
    rows:{L:[[330,330,365,820],[330,392,365,820],[330,454,365,820]],cap:24,c:'#f4e8e2',ic:'glyph',gs:28,fg:'#e0a890'},
    qr:{b:[915,530,1075,690],r:8,light:'#f4e2d8',q:[925,540,1065,680],dark:'#1a1414'}},
 66:{w:1350,h:1800,lb:'l',quad:[[236,616],[1026,560],[1140,1050],[316,1180]],fw:1200,fh:740,
    med:{x:440,y:530,d:120,ring:GOLD},name:{x:170,y:170,s:62,c:['#8f6218','#d9a63c','#7a5212'],al:'left',max:800},title:{x:172,y:236,s:28,c:'#5a4a32',al:'left',max:700},
    rows:{L:[[680,430,712,1040],[680,490,712,1040]],cap:22,c:'#4a3a22',ic:'glyph',gs:26,fg:'#a07a2c'},
    qr:{b:[160,455,360,640],r:6,light:'#efe4cf',q:[170,465,350,630],dark:'#4a3416'}},
 67:{w:1350,h:1800,lb:'l',quad:[[207,742],[940,567],[1148,1040],[372,1232]],fw:1200,fh:760,
    med:{x:940,y:160,d:150,ring:['#3fd690','#d8ffe8','#8af0b8','#2aa060']},name:{x:80,y:130,s:68,c:'#2a1a0e',al:'left',max:480,sh:'rgba(255,220,180,.25)'},title:{x:82,y:200,s:28,c:'#3a2414',al:'left',max:460},
    rows:{L:[[180,665,215,520],[180,720,215,520]],cap:22,c:'#2a1a0e',ic:'glyph',gs:26,fg:'#1f8a50'},
    qr:{b:[865,385,1105,645],r:10,light:'#f2e6d8',q:[877,397,1093,633],dark:'#2a1a0e'}},
 68:{w:1350,h:1800,lb:'l',med:{x:745,y:495,d:120,ring:SILV},
    name:{x:380,y:715,s:62,c:['#e8ecf2','#ffffff','#c8ced8'],al:'left',max:360,sh:'rgba(0,0,0,.35)'},title:{x:382,y:830,s:28,c:'#f4f6fa',al:'left',max:340},
    rows:{L:[[400,930,430,720],[400,985,430,720]],cap:20,c:'#f4f6fa',ic:'glyph',gs:22,fg:'#ffffff',tsh:'rgba(0,0,0,.35)'},
    qr:{b:[755,645,995,895],r:8,light:'#f4f6fa',q:[765,655,985,885],dark:'#2a2e36'}},
 69:{w:1350,h:1800,lb:'l',med:{x:266,y:270,d:230,ring:['#e8806a','#ffe0d8','#7fd8e0','#c86050']},
    name:{x:815,y:470,s:62,c:'#3a3535',max:600},title:{x:450,y:735,s:32,c:'#e0705f',max:420},
    texts:[{x:900,y:1490,s:34,c:'#e0705f',txt:'SCAN TO CONNECT',w:700}],
    rows:{L:[[790,965,820,1240],[790,1020,820,1240],[790,1075,820,1240]],cap:24,c:'#3a3535',ic:'glyph',gs:26,fg:'#e0705f'},
    qr:{b:[150,1370,400,1620],r:8,light:'#ffffff',q:[160,1380,390,1610],dark:'#3a3535'}},
 70:{w:1350,h:1800,lb:'d',med:{x:376,y:396,d:290,ring:['#a8641a','#ffe0a0','#e8a050','#8a4f12']},
    name:{x:950,y:258,s:56,c:['#f0c890','#e8a050','#c07830'],max:460},title:{x:950,y:338,s:28,c:'#d8d8dc',max:460},
    texts:[{x:923,y:1104,s:26,c:'#e8a050',txt:'SCAN TO CONNECT',w:700}],
    rows:{L:[[205,770,245,880],[205,850,245,880],[205,930,245,880]],cap:26,c:'#f0f0f2',ic:'glyph',gs:30,fg:'#e8a050',glow:'rgba(232,160,80,.45)'},
    qr:{b:[818,1238,1172,1602],r:14,light:'#e8b070',q:[836,1256,1154,1584],dark:'#141418'}},
 71:{w:1350,h:1800,lb:'l',med:{x:676,y:420,d:230,ring:['#a89ad8','#ffffff','#d8d0f0','#8a7cc0']},
    name:{x:675,y:730,s:56,c:'#4a3f6e',max:600},title:{x:675,y:800,s:28,c:'#7a6aa8',max:560},
    rows:{L:[[400,950,435,990],[400,1020,435,990]],cap:24,c:'#4a3f6e',ic:'glyph',gs:28,fg:'#8a7cc0'},
    qr:{b:[585,1345,765,1525],r:10,light:'#ffffff',q:[593,1353,757,1517],dark:'#3a2f55'}},
 72:{w:1350,h:1800,lb:'d',med:{x:414,y:380,d:290,ring:['#a8643a','#ffd8b0','#d08a5a','#7a4422']},
    name:{x:945,y:470,s:58,c:'#3a3633',max:440,sh:'rgba(255,255,255,.35)'},title:{x:945,y:545,s:28,c:'#8a4a22',max:440},
    rows:{L:[[480,705,520,1160],[480,775,520,1160],[480,845,520,1160]],cap:26,c:'#2e2a28',ic:'glyph',gs:30,fg:'#a8643a'},
    qr:{b:[236,1366,504,1626],r:6,light:'#dcd8d2',q:[248,1378,492,1614],dark:'#4a2810'}},
 73:{w:1350,h:1800,lb:'l',med:{x:676,y:376,d:330,ring:GOLD},
    name:{x:676,y:720,s:64,c:['#8f6218','#d9a63c','#7a5212'],max:820},title:{x:676,y:792,s:30,c:'#6a5638',max:760},
    rows:{L:[[195,1015,230,600],[775,1015,810,1180]],cap:24,c:'#4a3a22',ic:'glyph',gs:28,fg:'#a07a2c'},
    qr:{b:[530,1390,815,1675],r:6,light:'#f2e8d4',q:[544,1404,801,1661],dark:'#4a3414'}},
 74:{w:1350,h:1800,lb:'d',med:{x:676,y:380,d:320,ring:['#3fd690','#d8ffe8','#8af0b8','#2aa060']},
    name:{x:465,y:805,s:56,c:'#ffffff',max:560,sh:'rgba(0,0,0,.5)'},title:{x:465,y:880,s:28,c:'#7af0b0',max:560},
    texts:[{x:295,y:1382,s:22,c:'#0b2a1a',txt:'SCAN TO CONNECT',w:700}],
    rows:{L:[[205,1105,245,860],[205,1175,245,860],[205,1245,245,860]],cap:24,c:'#e8fff0',ic:'glyph',gs:28,fg:'#5ae8a0',glow:'rgba(90,232,160,.5)'},
    qr:{b:[985,1430,1200,1650],r:10,light:'#d8f4e8',q:[995,1440,1190,1640],dark:'#0b1a14'}},
 75:{w:1350,h:1800,lb:'l',med:{x:676,y:380,d:340,ring:['#c08a72','#fbe2d6','#e0b09a','#a06e58']},
    name:{x:676,y:860,s:62,c:'#3a3030',max:820},title:{x:676,y:940,s:30,c:'#b07860',max:760},
    rows:{L:[[300,1200,330,650],[715,1200,745,1080]],cap:22,c:'#3a3030',ic:'glyph',gs:26,fg:'#b07860'},
    qr:{b:[540,1360,820,1640],r:10,light:'#ffffff',q:[552,1372,808,1628],dark:'#7a3e2e'}},
 76:{w:1350,h:1800,lb:'d',med:{x:676,y:366,d:330,ring:GOLD},
    name:{x:672,y:725,s:54,c:GOLD,max:580,sh:'rgba(0,0,0,.4)'},title:{x:419,y:902,s:26,c:'#e9d6a0',max:400},
    rows:{L:[[750,902,785,1140],[240,1335,275,630],[240,1602,275,630]],cap:22,c:'#f4ead0',ic:'glyph',gs:26,fg:'#e0b85a'},
    qr:{b:[800,1330,1080,1610],r:6,light:'#e9c77a',q:[812,1342,1068,1598],dark:'#141210'}},
 77:{w:1350,h:1800,lb:'l',med:{x:695,y:642,d:330,ring:['#9fd8e0','#ffffff','#d8eef4','#7ab8c8']},
    name:{x:655,y:985,s:56,c:'#3d4a5a',max:480},title:{x:655,y:1048,s:24,c:'#5a6878',max:480},
    rows:{L:[[440,1165,470,690],[440,1215,470,690]],cap:18,c:'#3d4a5a',ic:'glyph',gs:20,fg:'#5a8aa8'},
    qr:{b:[746,1132,880,1266],r:10,light:'#ffffff',q:[752,1138,874,1260],dark:'#2a3440'}}
};
const AR=/[\u0600-\u06FF]/,V=7;
const digits=s=>String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+]/g,'');
function intl(p){let d=digits(p).replace(/^\+/,'').replace(/^00/,'');if(/^07\d{8}$/.test(d))d='962'+d.slice(1);if(/^7\d{8}$/.test(d))d='962'+d;return d}
function fmtPhone(p){const d=intl(p);if(/^9627\d{8}$/.test(d))return '+962 '+d.slice(3,5)+' '+d.slice(5,8)+' '+d.slice(8);return d?'+'+d:''}
function rows(D){const r=[];if(D.p)r.push(['wa',fmtPhone(D.p)]);if(D.e)r.push(['mail',D.e]);if(D.w)r.push(['web',String(D.w).replace(/^https?:\/\//,'').replace(/\/$/,'')]);
 if(D.i)r.push(['ig','@'+String(D.i).replace(/^@/,'').replace(/^https?:\/\/(www\.)?instagram\.com\//,'').replace(/\/.*$/,'')]);if(D.l)r.push(['map',D.l]);return r}
function grad(x,c,x0,y0,x1,y1){if(typeof c==='string')return c;const g=x.createLinearGradient(x0,y0,x1,y1);c.forEach((s,i)=>g.addColorStop(i/(c.length-1),s));return g}
function fit(x,txt,font,size,max){let s=size;x.font=font(s);while(s>10&&x.measureText(txt).width>max){s-=1;x.font=font(s)}return s}
function icon(x,k,cx,cy,sz,col,lw){const I=ICO[k],p=new Path2D(I.d),sc=sz/I.vb;x.save();x.translate(cx-sz/2,cy-sz/2);x.scale(sc,sc);
 if(I.f){x.fillStyle=col;x.fill(p)}else{x.strokeStyle=col;x.lineWidth=lw/sc;x.lineCap='round';x.lineJoin='round';x.stroke(p)}x.restore()}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function initials(n){const w=String(n||'').replace(/^(م\.|د\.|أ\.|المحامي|المهندس|الدكتور|Dr\.?|Eng\.?)\s*/i,'').trim().split(/\s+/).filter(Boolean);
 if(!w.length)return '';if(AR.test(w[0]))return w[0][0]==='ه'?'هـ':w[0][0];return (w[0][0]+(w[1]?w[1][0]:'')).toUpperCase()}
function mecard(D){const e=s=>String(s).replace(/([\\;,:"])/g,'\\$1');let s='MECARD:N:'+e(D.n||'')+';';if(D.p)s+='TEL:+'+intl(D.p)+';';if(D.e)s+='EMAIL:'+e(D.e)+';';
 if(D.w)s+='URL:'+e(/^https?:/.test(D.w)?D.w:'https://'+D.w)+';';return s+';'}
const cache={};
const logoURL=id=>'https://drive.google.com/thumbnail?id='+encodeURIComponent(id)+'&sz=w700';
// اللوجو بـ CORS أول (عشان نقدر ننزّل صورة الكرت)، وإذا ما زبط بدونه
function logoImg(id){const ld=c=>new Promise((ok,no)=>{const i=new Image();if(c)i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=no;i.src=logoURL(id)});return ld(1).catch(()=>ld(0))}
// حفظ صورة: على الموبايل بنفتح قائمة المشاركة (فيها "حفظ الصورة")، وعلى الكمبيوتر تنزيل عادي. لازم تنادى مباشرة من الكبسة والـ blob جاهز
function saveImg(blob,name){const f=new File([blob],name,{type:blob.type||'image/jpeg'});
 if(navigator.canShare&&navigator.share&&/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&navigator.canShare({files:[f]}))return navigator.share({files:[f]}).then(()=>1,e=>e&&e.name==='AbortError'?0:dl());
 return Promise.resolve(dl());function dl(){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return 1}}
// اسم الملف: الاسم إذا بالإنجليزي، وإلا business-card (بعض المتصفحات بتخرب الأسماء العربية)
const fileName=n=>{n=String(n||'').replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/\s+/g,'-');return (n?n+'-':'')+'business-card.jpg'};
const toBlob=cv=>new Promise((ok,no)=>{try{cv.toBlob(b=>b?ok(b):no(new Error('blob')),'image/jpeg',.92)}catch(e){no(e)}});
function img(src){return cache[src]||(cache[src]=new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=no;i.src=src}))}
const rad=d=>(d||0)*Math.PI/180;
const nRows=t=>t.rows.L?t.rows.L.length:t.rows.ys.length;
// o.disp=true: نسخة العرض (لوجو كرت بالقالب d) ؛ o.qr: نص الـ QR بدل جهة الاتصال
async function render(cv,D,o={}){if(o.logo===undefined&&D.lg)o.logo=await logoImg(D.lg).catch(()=>null);
 const k=T[D.s]?D.s:1,t=T[k],base=o.base||'',disp=!!o.disp;
 await Promise.all(['500 20px "Open Sans"','700 20px "Open Sans"','800 20px Tajawal','700 20px Tajawal','500 20px Tajawal'].map(f=>document.fonts.load(f).catch(()=>0)));
 const bg=await img(base+(o.tpl||'assets/bc/'+(disp?'d':'t')+k+'.jpg?v='+V));
 cv.width=t.w;cv.height=t.h;const x=cv.getContext('2d');x.drawImage(bg,0,0);
 if(t.quad){const off=document.createElement('canvas');off.width=t.fw;off.height=t.fh;paint(off.getContext('2d'),t,t.fw,D,o,disp);try{pwarp(x,off,t.quad,t.fw,t.fh)}catch(e){warp(x,off,t.quad,t.fw,t.fh)}}
 else paint(x,t,t.w,D,o,disp);
 return cv}
function paint(x,t,W,D,o,disp){
 const dark=(D.lb||t.lb)==='d';
 // text helper (centered/left, rotation)
 const tx=(st,txt,w)=>{if(!st||!txt)return;const ar=AR.test(txt),al=st.al||'center';x.save();x.translate(st.x,st.y);x.rotate(rad(st.rot));x.direction=ar?'rtl':'ltr';x.textAlign=al;x.textBaseline='middle';
  const max=st.max||(al==='center'?Math.min(620,(Math.min(st.x,W-st.x)-40)*2):380);const s=fit(x,txt,z=>w+' '+z+'px '+(ar||w>700?'Tajawal':'"Open Sans"'),st.s,max);
  const tw=x.measureText(txt).width,x0=al==='center'?-tw/2:0;if(st.sh){x.fillStyle=st.sh;x.fillText(txt,0,1.5)}x.fillStyle=grad(x,st.c,x0,-s/2,x0+tw,s/2);x.fillText(txt,0,0);x.restore()};
 if(!disp){
  // medallion
  const m=t.med,R=m.d/2;x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=36;x.shadowOffsetY=14;x.beginPath();x.arc(m.x,m.y,R,0,7);x.fillStyle=grad(x,m.ring,m.x-R,m.y-R,m.x+R,m.y+R);x.fill();x.restore();
  const ir=R-Math.max(7,R*.045);x.beginPath();x.arc(m.x,m.y,ir,0,7);
  const ig=x.createRadialGradient(m.x-ir*.3,m.y-ir*.35,ir*.1,m.x,m.y,ir);
  if(dark){ig.addColorStop(0,'#2b2620');ig.addColorStop(1,'#0c0b0a')}else{ig.addColorStop(0,'#ffffff');ig.addColorStop(1,'#efe9df')}
  x.fillStyle=ig;x.fill();
  if(o.logo){x.save();x.beginPath();x.arc(m.x,m.y,ir,0,7);x.clip();const L=o.logo,cover=D.lf==='c';
   const sc=cover?Math.max(2*ir/L.width,2*ir/L.height):Math.min(1.42*ir/L.width,1.42*ir/L.height);const w=L.width*sc,h=L.height*sc;x.drawImage(L,m.x-w/2,m.y-h/2,w,h);x.restore()}
  else{const s=initials(D.n);if(s){const ar=AR.test(s);x.fillStyle=dark?'#e8c46a':'#5a3a1c';x.textAlign='center';x.textBaseline='middle';x.direction=ar?'rtl':'ltr';
   x.font=(ar?'800 ':'700 ')+Math.round(ir*(ar?.95:.72))+'px '+(ar?'Tajawal':'"Open Sans"');x.fillText(s,m.x,m.y+(ar?ir*.08:ir*.02))}}
  tx(t.name,D.n,800);tx(t.title,D.t,500);tx(t.n2,D.n,800);(t.texts||[]).forEach(e=>tx(e,e.txt,e.w||600));
  if(t.seal){const s=initials(D.n);if(s){const ar=AR.test(s);x.save();x.textAlign='center';x.textBaseline='middle';x.font=(ar?'800 ':'700 ')+t.seal.s+'px '+(ar?'Tajawal':'"Open Sans"');
   x.shadowColor='rgba(60,30,0,.6)';x.shadowBlur=3;x.shadowOffsetY=2;x.fillStyle=grad(x,t.seal.c,t.seal.x-30,t.seal.y-30,t.seal.x+30,t.seal.y+30);x.fillText(s,t.seal.x,t.seal.y+(ar?5:1));x.restore()}}
  if(t.bar){const g=x.createLinearGradient(t.bar.x0,0,t.bar.x1,0);g.addColorStop(0,t.bar.c);g.addColorStop(.6,'#9fc4ff');g.addColorStop(1,t.bar.c);x.fillStyle=g;rr(x,t.bar.x0,t.bar.y-3,t.bar.x1-t.bar.x0,6,3);x.fill()}
 }
 // rows
 const r=t.rows,L=r.L||r.ys.map(y=>[r.ix,y,r.tx,r.max]),n=disp&&t.dn?t.dn:L.length,list=rows(D).slice(0,n),rot=rad(r.rot);
 const FF=ar=>z=>'500 '+z+'px '+(ar?'Tajawal':'"Open Sans"');
 // نفس حجم الخط لكل الصفوف (أصغر حجم بيوسع)
 const F0=list.reduce((m,[k2,v],i)=>{const ar=AR.test(v),[ix,iy,X0,X1]=L[i];return Math.min(m,fit(x,v,FF(ar),r.cap/.714*(ar?.92:1),(X1-X0)/Math.cos(rot))/(ar?.92:1))},r.cap/.714);const F0c=Math.max(F0,r.cap/.714*.8);
 list.forEach(([k2,v],i)=>{const [ix,iy,X0,X1]=L[i];
  if(r.ic==='tile'){const s=r.tile.s,a=ix-s/2,b=iy-s/2;x.save();x.shadowColor=r.tile.glow||'rgba(60,30,10,.35)';x.shadowBlur=r.tile.glow?16:8;x.shadowOffsetY=r.tile.glow?0:3;
    rr(x,a,b,s,s,r.tile.r);x.fillStyle=grad(x,r.tile.bg,a,b,a+s,b+s);x.fill();x.restore();if(r.tile.bd){rr(x,a+1,b+1,s-2,s-2,r.tile.r);x.strokeStyle=r.tile.bd;x.lineWidth=2.5;x.stroke()}
    icon(x,k2,ix,iy,s*.58,r.tile.fg,2.2)}
  else{x.save();if(r.glow){x.shadowColor=r.glow;x.shadowBlur=10}x.translate(ix,iy);x.rotate(rot);icon(x,k2,0,0,r.gs,r.fg,2.1);x.restore()}
  const ar=AR.test(v),ty=iy+(X0-ix)*Math.tan(rot);x.save();x.translate(X0,ty);x.rotate(rot);x.direction=ar?'rtl':'ltr';x.textAlign='left';x.textBaseline='alphabetic';
  const fs=Math.min(fit(x,v,FF(ar),r.cap/.714*(ar?.92:1),(X1-X0)/Math.cos(rot)),F0c*(ar?.92:1));x.font=FF(ar)(fs);
  const by=ar?fs*.33:r.cap/2;if(r.sh){x.fillStyle=r.sh;x.fillText(v,0,by+1.2)}if(r.tsh){x.shadowColor=r.tsh;x.shadowBlur=4;x.shadowOffsetY=1.5}else if(r.glow){x.shadowColor=r.glow;x.shadowBlur=8}x.fillStyle=r.c;x.fillText(v,0,by);x.restore()});
 if(r.lines)r.lines.ys.slice(0,Math.max(0,list.length-1)).forEach(y=>{x.fillStyle=r.lines.c;x.fillRect(r.lines.x0,y,r.lines.x1-r.lines.x0,1.6)});
 // QR (جهة الاتصال)
 const q=t.qr,cx=(q.b[0]+q.b[2])/2,cy=(q.b[1]+q.b[3])/2;x.save();x.translate(cx,cy);x.rotate(rad(q.rot));
 rr(x,q.b[0]-cx,q.b[1]-cy,q.b[2]-q.b[0],q.b[3]-q.b[1],q.r);x.fillStyle=q.light;x.fill();
 if(window.qrcode){qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];const Q=qrcode(0,'M');Q.addData(o.qr||mecard(D),'Byte');Q.make();const N=Q.getModuleCount();
  const [a,b,c,d]=q.q,cs=Math.min(c-a,d-b)/N,ox=a-cx+((c-a)-cs*N)/2,oy=b-cy+((d-b)-cs*N)/2;x.fillStyle=q.dark;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(Q.isDark(i,j))x.fillRect(ox+j*cs-.25,oy+i*cs-.25,cs+.5,cs+.5);
  if(q.fin){x.fillStyle=q.fin;[[0,0],[0,N-7],[N-7,0]].forEach(([R2,C])=>x.fillRect(ox+(C+2)*cs,oy+(R2+2)*cs,cs*3,cs*3))}}
 x.restore();
}
// المنظور: نقطة الكرت (u,v) من 0 لـ 1 → مكانها بالصورة
function homo(Q){const [p0,p1,p2,p3]=Q,dx1=p1[0]-p2[0],dx2=p3[0]-p2[0],dy1=p1[1]-p2[1],dy2=p3[1]-p2[1],sx=p0[0]-p1[0]+p2[0]-p3[0],sy=p0[1]-p1[1]+p2[1]-p3[1];
 let g=0,h=0;if(Math.abs(sx)>1e-9||Math.abs(sy)>1e-9){const dn=dx1*dy2-dx2*dy1;g=(sx*dy2-dx2*sy)/dn;h=(dx1*sy-sx*dy1)/dn}
 return [p1[0]-p0[0]+g*p1[0],p3[0]-p0[0]+h*p3[0],p0[0],p1[1]-p0[1]+g*p1[1],p3[1]-p0[1]+h*p3[1],p0[1],g,h,1]}
// رسم بكسل بكسل (أنعم، 4 عينات لكل بكسل)؛ إذا الطبقة مقفولة (لوجو بدون CORS) بنرجع لطريقة المثلثات
function pwarp(x,src,Q,fw,fh){const S=src.getContext('2d').getImageData(0,0,fw,fh).data,m=homo(Q);
 const [a,b,c,d,e,f,g,h,i]=m,A=e*i-f*h,B=-(b*i-c*h),C=b*f-c*e,Dd=-(d*i-f*g),E=a*i-c*g,F=-(a*f-c*d),G=d*h-e*g,H=-(a*h-b*g),I=a*e-b*d;
 const xs=Q.map(p=>p[0]),ys=Q.map(p=>p[1]),X0=Math.max(0,Math.floor(Math.min(...xs))),Y0=Math.max(0,Math.floor(Math.min(...ys))),X1=Math.min(x.canvas.width,Math.ceil(Math.max(...xs))),Y1=Math.min(x.canvas.height,Math.ceil(Math.max(...ys)));
 const W=X1-X0,Hh=Y1-Y0;if(W<=0||Hh<=0)return;const im=x.getImageData(X0,Y0,W,Hh),O=im.data,OF=[.25,.75];
 for(let yy=0;yy<Hh;yy++)for(let xx=0;xx<W;xx++){let r=0,gg=0,bb=0,al=0;
  for(const oy of OF)for(const ox of OF){const X=X0+xx+ox,Y=Y0+yy+oy,w=G*X+H*Y+I,u=(A*X+B*Y+C)/w,v=(Dd*X+E*Y+F)/w;if(u<0||u>1||v<0||v>1)continue;
   const sx=u*fw-.5,sy=v*fh-.5,ix=Math.floor(sx),iy=Math.floor(sy),fx=sx-ix,fy=sy-iy;
   for(let k=0;k<4;k++){const px=ix+(k&1),py=iy+(k>>1);if(px<0||py<0||px>=fw||py>=fh)continue;const wt=((k&1)?fx:1-fx)*((k>>1)?fy:1-fy),j=(py*fw+px)*4,aa=S[j+3]*wt;
    if(!aa)continue;r+=S[j]*aa;gg+=S[j+1]*aa;bb+=S[j+2]*aa;al+=aa}}
  if(!al)continue;const A4=al/4/255,j=(yy*W+xx)*4,q=1-A4;
  O[j]=r/al*A4+O[j]*q;O[j+1]=gg/al*A4+O[j+1]*q;O[j+2]=bb/al*A4+O[j+2]*q}
 x.putImageData(im,X0,Y0)}
// رسم الطبقة المسطحة على وجه الكرت بالمنظور (homography مقسمة مثلثات)
function warp(x,src,Q,fw,fh){const [A,B,C,Dd,E,F,g,h]=homo(Q);
 const M=(u,v)=>{const w=g*u+h*v+1;return [(A*u+B*v+C)/w,(Dd*u+E*v+F)/w]};
 const N=24,P=[];for(let j=0;j<=N;j++){P[j]=[];for(let i=0;i<=N;i++)P[j][i]=M(i/N,j/N)}
 x.save();x.imageSmoothingQuality='high';
 const tri=(s0,s1,s2,d0,d1,d2)=>{const u1x=s1[0]-s0[0],u1y=s1[1]-s0[1],u2x=s2[0]-s0[0],u2y=s2[1]-s0[1],v1x=d1[0]-d0[0],v1y=d1[1]-d0[1],v2x=d2[0]-d0[0],v2y=d2[1]-d0[1],dt=u1x*u2y-u2x*u1y;
  const a=(v1x*u2y-v2x*u1y)/dt,c=(v2x*u1x-v1x*u2x)/dt,b=(v1y*u2y-v2y*u1y)/dt,d=(v2y*u1x-v1y*u2x)/dt,e=d0[0]-a*s0[0]-c*s0[1],f=d0[1]-b*s0[0]-d*s0[1];
  const cx=(d0[0]+d1[0]+d2[0])/3,cy=(d0[1]+d1[1]+d2[1])/3,ex=p=>{const vx=p[0]-cx,vy=p[1]-cy,l=Math.hypot(vx,vy)||1;return [p[0]+vx/l*.8,p[1]+vy/l*.8]};
  x.save();x.beginPath();[d0,d1,d2].map(ex).forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.clip();x.setTransform(a,b,c,d,e,f);x.drawImage(src,0,0);x.restore()};
 const cw=fw/N,ch=fh/N;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const s00=[i*cw,j*ch],s10=[(i+1)*cw,j*ch],s01=[i*cw,(j+1)*ch],s11=[(i+1)*cw,(j+1)*ch];
  tri(s00,s10,s11,P[j][i],P[j][i+1],P[j+1][i+1]);tri(s00,s11,s01,P[j][i],P[j+1][i+1],P[j+1][i])}
 x.restore()}
// بيانات الرابط: JSON → base64url
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
const NAMES={1:'Ivory',2:'Black Gold',3:'Violet',4:'Navy Silver',5:'Royal Round',6:'Gift Box',7:'Neon Glass',8:'Smart Phone',9:'Golden Envelope',10:'Crystal',11:'Gold Glass',12:'Mint Coral',13:'Terracotta Arch',14:'Emerald Leaves',15:'Neon Purple',16:'Floating Gold',17:'Wood & Light',18:'Glass Orbit',19:'Clay Pop',20:'Executive Black',21:'Glass Phone',22:'Rose Glass',23:'Copper Roast',24:'Tech Circuit',25:'Medical Glass',26:'Clay Boutique',27:'Clinic Glass',28:'Orange Pulse',29:'Burgundy Law',30:'Steel Shield',31:'Crystal Pentagon',32:'Golden Orbit',33:'Neon Boomerang',34:'Pearl Star',35:'Forest Slate',36:'Neon Bubble',37:'Copper Keyhole',38:'Sage Stamp',39:'Pearl Pebble',40:'Neon Ring',41:'Velvet Leaf',42:'Golden Hive',43:'Violet Capsule',44:'Sapphire Cut',45:'Sunset Pick',46:'Copper Facets',47:'Royal Burgundy',48:'Aurora Glass',49:'Paper Arches',50:'Lavender Soft',51:'Amber Contour',52:'Holo White',53:'Marble Rose',54:'Carbon Neon',55:'Holo Frame',56:'Blue Panel',57:'Clay Blocks',58:'Liquid Violet',59:'Glass Bubbles',60:'Mono Module',61:'Classic Gold',62:'Blueprint White',63:'Emerald Deco',64:'Blue Wave',65:'Carbon Rose',66:'Travertine Gold',67:'Walnut Glow',68:'Liquid Glass',69:'Paper Fold',70:'Dark Modules',71:'Lavender Ribbons',72:'Concrete Copper',73:'Marble Palace',74:'Cyber Green',75:'Rose Waves',76:'Navy Gold Panels',77:'Soft Frame'};
// الاسم بالعربي لكل ستايل
const AR_NAMES={1:'كريمي وبني',2:'أسود وذهبي',3:'بنفسجي وذهبي',4:'كحلي وفضي',5:'الدائرة الملكية',6:'علبة الهدية',7:'زجاج نيون',8:'شاشة الموبايل',9:'الظرف الذهبي',10:'الكريستال',11:'الزجاج الذهبي',12:'نعناع ومرجان',13:'القوس الطيني',14:'أوراق الزمرد',15:'البنفسجي النيون',16:'الأسود العائم',17:'الخشب المضيء',18:'المدار الزجاجي',19:'الصلصال الملوّن',20:'الأسود التنفيذي',21:'زجاج على الموبايل',22:'الزجاج الوردي',23:'النحاسي',24:'الدوائر التقنية',25:'الزجاج الطبي',26:'الطين البوتيك',27:'زجاج العيادة',28:'النبض البرتقالي',29:'الخمري القانوني',30:'الدرع الفضي',31:'الخماسي الكريستالي',32:'المدار الذهبي',33:'البوميرانغ النيون',34:'النجمة اللؤلؤية',35:'الأخضر الهندسي',36:'فقاعة النيون',37:'ثقب المفتاح النحاسي',38:'الطابع الأخضر',39:'حصاة اللؤلؤ',40:'الحلقة النيون',41:'ورقة المخمل',42:'خلية الذهب',43:'الكبسولة البنفسجية',44:'الياقوت الأزرق',45:'ريشة الغروب',46:'الأوجه النحاسية',47:'الخمري الملكي',48:'زجاج الشفق',49:'أقواس الورق',50:'اللافندر الناعم',51:'الكونتور الكهرماني',52:'الأبيض الهولوغرامي',53:'الرخام والنحاس',54:'الكربون النيون',55:'الإطار الهولوغرامي',56:'اللوح الأزرق',57:'مكعبات الصلصال',58:'الموج البنفسجي',59:'فقاعات الزجاج',60:'الأسود والأبيض',61:'الذهبي الكلاسيكي',62:'المخطط الأبيض',63:'الزمردي الفاخر',64:'موجة زرقاء',65:'كربون وروز جولد',66:'ترافرتين ذهبي',67:'خشب الجوز',68:'زجاج سائل',69:'ورق مطوي',70:'وحدات داكنة',71:'شرائط لافندر',72:'باطون ونحاس',73:'رخام القصر',74:'سايبر أخضر',75:'أمواج روز جولد',76:'ألواح كحلي وذهبي',77:'إطار ناعم'};
const KEYS=Object.keys(T).map(Number);
return {logoURL,saveImg,fileName,toBlob,render,rows,nRows,fmtPhone,intl,mecard,enc,dec,T,NAMES,AR_NAMES,KEYS,img,V}})();
