// ============================================================
// data.js  ―  マスタデータ・税額表・定数
// ============================================================

const OTD = {
  company: '株式会社 One Table Design',
  address: '茨城県東茨城郡大洗町港中央9-4',
  tel: '',
  stores: ['本店（えんやどっと丸）', 'パスタのマルコ'],
};

// -------- 従業員マスタ (LocalStorage から復元) --------
const DEFAULT_EMPLOYEES = [
  // 正社員（職能給あり）
  { id:1,  name:'青木 優介',      kana:'アオキ ユウスケ',   type:'正社員',  dept:'ホール',   payType:'月給',  baseSalary:250000, hourlyWage:0, commute:15000, positionAllowance:0, fixedOTHours:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:8000, store:'本店',  hireDate:'', birthDate:'' },
  { id:2,  name:'原 孝志',        kana:'ハラ タカシ',       type:'正社員',  dept:'キッチン', payType:'月給',  baseSalary:250000, hourlyWage:0, commute:15000, positionAllowance:0, fixedOTHours:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:8000, store:'本店',  hireDate:'', birthDate:'' },
  { id:3,  name:'小沼 太一',      kana:'オヌマ タイチ',     type:'正社員',  dept:'キッチン', payType:'月給',  baseSalary:250000, hourlyWage:0, commute:15000, positionAllowance:0, fixedOTHours:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:8000, store:'本店',  hireDate:'', birthDate:'' },
  { id:4,  name:'石井 眞弓',      kana:'イシイ マユミ',     type:'パート',  dept:'ホール',   payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'本店',  hireDate:'', birthDate:'' },
  { id:5,  name:'半谷 和津江',    kana:'ハンヤ カツエ',     type:'パート',  dept:'ホール',   payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'本店',  hireDate:'', birthDate:'' },
  { id:6,  name:'武田 あさ子',    kana:'タケダ アサコ',     type:'パート',  dept:'キッチン', payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'本店',  hireDate:'', birthDate:'' },
  { id:7,  name:'仲田 友子',      kana:'ナカタ トモコ',     type:'パート',  dept:'ホール',   payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'マルコ', hireDate:'', birthDate:'' },
  { id:8,  name:'石田 良子',      kana:'イシダ ヨシコ',     type:'パート',  dept:'ホール',   payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'本店',  hireDate:'', birthDate:'' },
  { id:9,  name:'梅原 みゆき',    kana:'ウメハラ ミユキ',   type:'パート',  dept:'ホール',   payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'本店',  hireDate:'', birthDate:'' },
  { id:10, name:'勘田 尚人',      kana:'カンダ ナオト',     type:'パート',  dept:'キッチン', payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'本店',  hireDate:'', birthDate:'' },
  { id:11, name:'TRAN THI THAO', kana:'',                 type:'アルバイト',dept:'ホール', payType:'時給',  baseSalary:0,      hourlyWage:1100, commute:2000, positionAllowance:0, targetGross:0, dependents:0, shakai:'未加入',koyo:'未加入',tax:'甲',juminzei:0,  store:'本店',  hireDate:'', birthDate:'' },
  { id:12, name:'箕輪 栞',        kana:'ミノワ シオリ',     type:'アルバイト',dept:'ホール', payType:'時給',  baseSalary:0,      hourlyWage:1100, commute:2000, positionAllowance:0, targetGross:0, dependents:0, shakai:'未加入',koyo:'未加入',tax:'甲',juminzei:0,  store:'本店',  hireDate:'', birthDate:'' },
  { id:13, name:'寺山 由紀子',    kana:'テラヤマ ユキコ',   type:'パート',  dept:'キッチン', payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'マルコ', hireDate:'', birthDate:'' },
  { id:14, name:'ダラガン ジャスミン エデュラン', kana:'', type:'アルバイト',dept:'ホール', payType:'時給',  baseSalary:0,      hourlyWage:1100, commute:2000, positionAllowance:0, targetGross:0, dependents:0, shakai:'未加入',koyo:'未加入',tax:'甲',juminzei:0,  store:'マルコ', hireDate:'', birthDate:'' },
  { id:15, name:'エデュラン アイコ', kana:'',              type:'アルバイト',dept:'ホール', payType:'時給',  baseSalary:0,      hourlyWage:1100, commute:2000, positionAllowance:0, targetGross:0, dependents:0, shakai:'未加入',koyo:'未加入',tax:'甲',juminzei:0,  store:'マルコ', hireDate:'', birthDate:'' },
  { id:16, name:'SAPKOTA SUSHMA',kana:'',                 type:'アルバイト',dept:'ホール', payType:'時給',  baseSalary:0,      hourlyWage:1100, commute:2000, positionAllowance:0, targetGross:0, dependents:0, shakai:'未加入',koyo:'未加入',tax:'甲',juminzei:0,  store:'マルコ', hireDate:'', birthDate:'' },
  { id:17, name:'小島 まゆこ',    kana:'コジマ マユコ',     type:'パート',  dept:'ホール',   payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'マルコ', hireDate:'', birthDate:'' },
  { id:18, name:'大原 瑠奈',      kana:'オオハラ ルナ',     type:'パート',  dept:'ホール',   payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'マルコ', hireDate:'', birthDate:'' },
  { id:19, name:'檜山 明子',      kana:'ヒヤマ アキコ',     type:'正社員',  dept:'ホール',   payType:'月給',  baseSalary:220000, hourlyWage:0, commute:15000, positionAllowance:0, fixedOTHours:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:8000, store:'マルコ', hireDate:'', birthDate:'' },
  { id:20, name:'直井',           kana:'ナオイ',            type:'正社員',  dept:'キッチン', payType:'月給',  baseSalary:220000, hourlyWage:0, commute:15000, positionAllowance:0, fixedOTHours:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:8000, store:'マルコ', hireDate:'', birthDate:'' },
  { id:21, name:'黒羽',           kana:'クロハ',            type:'パート',  dept:'キッチン', payType:'時給',  baseSalary:0,      hourlyWage:1200, commute:5000, positionAllowance:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:0,    store:'本店',  hireDate:'', birthDate:'' },
  // 追加
  { id:22, name:'圷 竜司',        kana:'アクツ リュウジ',   type:'正社員',  dept:'ホール',   payType:'月給',  baseSalary:220000, hourlyWage:0, commute:15000, positionAllowance:0, fixedOTHours:0, targetGross:0, dependents:0, shakai:'加入', koyo:'加入', tax:'甲', juminzei:8000, store:'マルコ', hireDate:'', birthDate:'' },
  // 役員（給与計算対象外・総支給固定）
  { id:23, name:'清水 佳澄',      kana:'シミズ カスミ',     type:'役員',    dept:'管理',     payType:'役員報酬', baseSalary:0,   hourlyWage:0, commute:0,     positionAllowance:0, targetGross:360000, dependents:0, shakai:'加入', koyo:'未加入', tax:'甲', juminzei:0,   store:'本店',  hireDate:'', birthDate:'' },
  { id:24, name:'清水 裕久',      kana:'シミズ ヒロヒサ',   type:'役員',    dept:'管理',     payType:'役員報酬', baseSalary:0,   hourlyWage:0, commute:0,     positionAllowance:0, targetGross:100000, dependents:0, shakai:'加入', koyo:'未加入', tax:'甲', juminzei:0,   store:'本店',  hireDate:'', birthDate:'' },
];

// -------- 源泉徴収税額表（甲欄 令和8年度） --------
// [以上, 未満, 扶養0人, 1人, 2人, 3人, 4人, 5人, 6人, 7人, 乙欄]
const TAX_TABLE_R8 = [
  [0,105000,0,0,0,0,0,0,0,0,null],
  [105000,107000,170,0,0,0,0,0,0,0,3800],
  [107000,109000,280,0,0,0,0,0,0,0,3800],
  [109000,111000,380,0,0,0,0,0,0,0,3900],
  [111000,113000,480,0,0,0,0,0,0,0,4000],
  [113000,115000,580,0,0,0,0,0,0,0,4100],
  [115000,117000,680,0,0,0,0,0,0,0,4100],
  [117000,119000,790,0,0,0,0,0,0,0,4200],
  [119000,121000,890,0,0,0,0,0,0,0,4300],
  [121000,123000,990,0,0,0,0,0,0,0,4300],
  [123000,125000,1090,0,0,0,0,0,0,0,4400],
  [125000,127000,1190,0,0,0,0,0,0,0,4700],
  [127000,129000,1300,0,0,0,0,0,0,0,5000],
  [129000,131000,1400,0,0,0,0,0,0,0,5300],
  [131000,133000,1500,0,0,0,0,0,0,0,5500],
  [133000,135000,1600,0,0,0,0,0,0,0,5800],
  [135000,137000,1710,0,0,0,0,0,0,0,6100],
  [137000,139000,1810,190,0,0,0,0,0,0,6400],
  [139000,141000,1910,300,0,0,0,0,0,0,6700],
  [141000,143000,2010,400,0,0,0,0,0,0,7000],
  [143000,145000,2110,500,0,0,0,0,0,0,7400],
  [145000,147000,2220,600,0,0,0,0,0,0,7700],
  [147000,149000,2320,700,0,0,0,0,0,0,8000],
  [149000,151000,2420,810,0,0,0,0,0,0,8300],
  [151000,153000,2520,910,0,0,0,0,0,0,8600],
  [153000,155000,2620,1010,0,0,0,0,0,0,8900],
  [155000,157000,2730,1110,0,0,0,0,0,0,9200],
  [157000,159000,2830,1210,0,0,0,0,0,0,9500],
  [159000,161000,2910,1300,0,0,0,0,0,0,9800],
  [161000,163000,2980,1370,0,0,0,0,0,0,10100],
  [163000,165000,3050,1440,0,0,0,0,0,0,10400],
  [165000,167000,3120,1510,0,0,0,0,0,0,10700],
  [167000,169000,3200,1580,0,0,0,0,0,0,11000],
  [169000,171000,3270,1650,0,0,0,0,0,0,11300],
  [171000,173000,3340,1730,100,0,0,0,0,0,11500],
  [173000,175000,3410,1800,170,0,0,0,0,0,11800],
  [175000,177000,3480,1870,250,0,0,0,0,0,12100],
  [177000,179000,3550,1940,320,0,0,0,0,0,12500],
  [179000,181000,3620,2010,390,0,0,0,0,0,12800],
  [181000,183000,3700,2080,460,0,0,0,0,0,13300],
  [183000,185000,3770,2150,530,0,0,0,0,0,14000],
  [185000,187000,3840,2230,600,0,0,0,0,0,14700],
  [187000,189000,3910,2300,670,0,0,0,0,0,15400],
  [189000,191000,3980,2370,750,0,0,0,0,0,16100],
  [191000,193000,4050,2440,820,0,0,0,0,0,16800],
  [193000,195000,4120,2510,890,0,0,0,0,0,17600],
  [195000,197000,4200,2580,960,0,0,0,0,0,18300],
  [197000,199000,4270,2650,1030,0,0,0,0,0,19000],
  [199000,201000,4340,2730,1100,0,0,0,0,0,19700],
  [201000,203000,4410,2800,1170,0,0,0,0,0,20400],
  [203000,205000,4480,2870,1250,0,0,0,0,0,21000],
  [205000,207000,4550,2940,1320,0,0,0,0,0,21700],
  [207000,209000,4630,3010,1390,0,0,0,0,0,22500],
  [209000,211000,4700,3080,1460,0,0,0,0,0,23000],
  [211000,213000,4770,3150,1530,0,0,0,0,0,23600],
  [213000,215000,4840,3230,1600,0,0,0,0,0,24100],
  [215000,217000,4910,3300,1670,0,0,0,0,0,24700],
  [217000,219000,4980,3370,1750,130,0,0,0,0,25300],
  [219000,221000,5050,3440,1820,200,0,0,0,0,25800],
  [221000,224000,5150,3520,1910,300,0,0,0,0,26400],
  [224000,227000,5250,3630,2020,400,0,0,0,0,27500],
  [227000,230000,5360,3740,2120,510,0,0,0,0,28500],
  [230000,233000,5460,3850,2240,610,0,0,0,0,29500],
  [233000,236000,5570,3950,2340,720,0,0,0,0,30500],
  [236000,239000,5680,4060,2450,830,0,0,0,0,31500],
  [239000,242000,5790,4170,2550,940,0,0,0,0,32600],
  [242000,245000,5890,4280,2660,1040,0,0,0,0,33600],
  [245000,248000,6000,4380,2770,1150,0,0,0,0,34600],
  [248000,251000,6110,4490,2880,1260,0,0,0,0,35500],
  [251000,254000,6220,4590,2980,1370,0,0,0,0,36600],
  [254000,257000,6320,4710,3090,1470,0,0,0,0,37600],
  [257000,260000,6430,4810,3200,1580,0,0,0,0,38600],
  [260000,263000,6530,4920,3310,1680,0,0,0,0,39600],
  [263000,266000,6650,5020,3410,1800,170,0,0,0,40600],
  [266000,269000,6750,5140,3520,1900,290,0,0,0,41700],
  [269000,272000,6860,5240,3620,2010,390,0,0,0,42700],
  [272000,275000,6960,5350,3740,2110,500,0,0,0,43700],
  [275000,278000,7080,5450,3840,2230,600,0,0,0,44700],
  [278000,281000,7180,5560,3950,2330,710,0,0,0,45600],
  [281000,284000,7290,5670,4050,2440,820,0,0,0,46700],
  [284000,287000,7390,5780,4170,2540,930,0,0,0,47800],
  [287000,290000,7500,5880,4270,2650,1030,0,0,0,48900],
  [290000,293000,7610,5990,4380,2760,1140,0,0,0,50000],
  [293000,296000,7720,6100,4480,2870,1250,0,0,0,51300],
  [296000,299000,7820,6210,4590,2970,1360,0,0,0,52400],
  [299000,302000,7930,6320,4700,3080,1470,0,0,0,53600],
  [302000,305000,8060,6440,4820,3210,1590,0,0,0,54500],
  [305000,308000,8180,6570,4940,3330,1720,0,0,0,55200],
  [308000,311000,8300,6690,5060,3450,1840,210,0,0,56100],
  [311000,314000,8550,6810,5190,3570,1960,340,0,0,56900],
  [314000,317000,8790,6930,5310,3700,2080,460,0,0,57700],
  [317000,320000,9040,7060,5430,3820,2210,580,0,0,58500],
  [320000,323000,9280,7180,5550,3940,2330,700,0,0,59500],
  [323000,326000,9530,7300,5680,4060,2450,830,0,0,60500],
  [326000,329000,9770,7420,5800,4190,2570,950,0,0,61600],
  [329000,332000,10020,7550,5920,4310,2700,1070,0,0,62600],
  [332000,335000,10260,7670,6040,4430,2820,1190,0,0,63700],
  [335000,338000,10510,7790,6170,4550,2940,1320,0,0,64700],
  [338000,341000,10750,7910,6290,4680,3060,1440,0,0,65800],
  [341000,344000,11000,8040,6410,4800,3190,1560,0,0,66800],
  [344000,347000,11240,8160,6530,4920,3310,1680,0,0,67800],
  [347000,350000,11490,8280,6660,5040,3430,1810,190,0,68800],
  [350000,353000,11730,8500,6780,5170,3550,1930,320,0,69800],
  [353000,356000,11980,8750,6900,5290,3680,2050,440,0,70900],
  [356000,359000,12220,9000,7020,5410,3800,2170,560,0,71900],
  [359000,362000,12470,9240,7150,5530,3920,2300,680,0,72900],
  [362000,365000,12710,9490,7270,5660,4040,2420,810,0,73900],
  [365000,368000,12960,9730,7390,5780,4170,2540,930,0,74900],
  [368000,371000,13200,9980,7510,5900,4290,2660,1050,0,76000],
  [371000,374000,13450,10220,7640,6020,4410,2790,1170,0,76900],
  [374000,377000,13690,10470,7760,6150,4530,2910,1300,0,77800],
  [377000,380000,13940,10710,7880,6270,4660,3030,1420,0,78700],
  [380000,383000,14180,10960,8000,6390,4780,3150,1540,0,79600],
  [383000,386000,14430,11200,8130,6510,4900,3280,1660,0,80600],
  [386000,389000,14670,11450,8250,6640,5020,3400,1790,170,82000],
  [389000,392000,14920,11690,8450,6760,5150,3520,1910,300,83600],
  [392000,395000,15160,11940,8700,6880,5270,3640,2030,420,85400],
  [395000,398000,15410,12180,8940,7000,5390,3770,2150,540,87100],
  [398000,401000,15650,12430,9190,7130,5510,3890,2280,660,88700],
  [401000,404000,15900,12670,9430,7250,5640,4010,2400,790,90500],
  [404000,407000,16140,12920,9680,7370,5760,4140,2520,910,92200],
  [407000,410000,16390,13160,9920,7490,5880,4260,2640,1030,93800],
  [410000,413000,16630,13410,10170,7620,6000,4380,2770,1150,95600],
  [413000,416000,16880,13650,10410,7740,6130,4500,2890,1280,97300],
  [416000,419000,17120,13900,10660,7860,6250,4630,3010,1400,98900],
  [419000,422000,17370,14140,10900,7980,6370,4750,3130,1520,100700],
  [422000,425000,17610,14390,11150,8110,6490,4870,3260,1640,102400],
  [425000,428000,17860,14630,11390,8230,6620,4990,3380,1770,104000],
  [428000,431000,18100,14880,11640,8400,6740,5120,3500,1890,105800],
  [431000,434000,18350,15120,11880,8650,6860,5240,3620,2010,107500],
  [434000,437000,18590,15370,12130,8890,6980,5360,3750,2130,109100],
  [437000,440000,18840,15610,12370,9140,7110,5480,3870,2260,110900],
  [440000,443000,19080,15860,12620,9380,7230,5610,3990,2380,112600],
  [443000,446000,19330,16100,12860,9630,7350,5730,4110,2500,114200],
  [446000,449000,19570,16350,13110,9870,7470,5850,4240,2620,116000],
  [449000,452000,19860,16590,13350,10120,7600,5970,4360,2750,117600],
  [452000,455000,20350,16840,13600,10360,7720,6100,4480,2870,119400],
  [455000,458000,20840,17080,13840,10610,7840,6220,4600,2990,121100],
  [458000,461000,21330,17330,14090,10850,7960,6340,4730,3110,122700],
  [461000,464000,21820,17570,14330,11100,8090,6460,4850,3240,124500],
  [464000,467000,22310,17820,14580,11340,8210,6590,4970,3360,126200],
  [467000,470000,22800,18060,14820,11590,8360,6710,5090,3480,127800],
  [470000,473000,23290,18310,15070,11830,8610,6830,5220,3600,129600],
  [473000,476000,23780,18550,15320,12080,8850,6950,5340,3730,131200],
  [476000,479000,24270,18800,15560,12320,9100,7080,5460,3850,132800],
  [479000,482000,24760,19040,15810,12570,9340,7200,5580,3970,134500],
  [482000,485000,25250,19290,16050,12810,9590,7320,5710,4090,136100],
  [485000,488000,25740,19530,16300,13060,9830,7440,5830,4220,137600],
  [488000,491000,26230,19780,16540,13300,10080,7570,5950,4340,139300],
  [491000,494000,26720,20260,16790,13550,10320,7690,6070,4460,140900],
  [494000,497000,27210,20750,17030,13790,10570,7810,6200,4580,142500],
  [497000,500000,27700,21240,17280,14040,10810,7930,6320,4710,144100],
  [500000,503000,28190,21730,17520,14280,11060,8060,6440,4830,145700],
  [503000,506000,28680,22220,17770,14530,11300,8180,6570,4950,147300],
  [506000,509000,29170,22710,18010,14770,11550,8310,6690,5070,149000],
  [509000,512000,29660,23200,18260,15020,11790,8560,6810,5200,150500],
  [512000,515000,30150,23690,18500,15260,12040,8800,6930,5320,152100],
  [515000,518000,30640,24180,18750,15510,12280,9050,7060,5440,153800],
  [518000,521000,31130,24670,18990,15750,12530,9290,7180,5560,155400],
  [521000,524000,31620,25160,19240,16000,12770,9540,7300,5690,156900],
  [524000,527000,32110,25650,19480,16240,13020,9780,7420,5810,158600],
  [527000,530000,32600,26140,19730,16490,13260,10030,7550,5930,160200],
  [530000,533000,33090,26630,20160,16730,13510,10270,7670,6050,161600],
  [533000,536000,33580,27120,20650,16980,13750,10520,7790,6180,163200],
  [536000,539000,34070,27610,21140,17220,14000,10760,7910,6300,164600],
  [539000,542000,34560,28100,21630,17470,14240,11010,8040,6420,166000],
  [542000,545000,35050,28590,22130,17710,14490,11250,8160,6540,167500],
  [545000,548000,35540,29080,22620,17960,14730,11500,8280,6670,169000],
  [548000,551000,36030,29570,23110,18200,14980,11740,8500,6790,170500],
  [551000,554000,36570,30110,23650,18480,15240,12020,8780,6920,171900],
  [554000,557000,37120,30660,24200,18760,15520,12290,9060,7060,173400],
  [557000,560000,37670,31210,24750,19030,15790,12570,9330,7200,174900],
  [560000,563000,38230,31760,25300,19310,16070,12840,9610,7330,176300],
  [563000,566000,38780,32310,25850,19580,16350,13120,9880,7470,177900],
  [566000,569000,39330,32870,26400,19930,16620,13400,10160,7610,179300],
  [569000,572000,39880,33420,26950,20480,16900,13670,10430,7750,180700],
  [572000,575000,40430,33970,27510,21030,17170,13950,10710,7880,182200],
  [575000,578000,40980,34520,28060,21580,17450,14220,10990,8030,183700],
  [578000,581000,41530,35070,28610,22140,17720,14500,11260,8160,185200],
  [581000,584000,42090,35620,29160,22690,18000,14770,11540,8300,186600],
  [584000,587000,42640,36170,29710,23240,18280,15050,11810,8580,188100],
  [587000,590000,43190,36730,30260,23790,18550,15330,12090,8850,189600],
  [590000,593000,43740,37280,30810,24340,18830,15600,12360,9130,191000],
  [593000,596000,44290,37830,31370,24890,19100,15880,12640,9400,192600],
  [596000,599000,44840,38380,31920,25440,19380,16150,12920,9680,194000],
  [599000,602000,45390,38930,32470,25990,19650,16430,13190,9950,195400],
  [602000,605000,45950,39480,33020,26550,20080,16700,13470,10230,197000],
  [605000,608000,46500,40030,33570,27100,20630,16980,13740,10510,198400],
  [608000,611000,47050,40580,34120,27650,21190,17250,14020,10780,199900],
  [611000,614000,47600,41140,34670,28200,21740,17530,14290,11060,201300],
  [614000,617000,48150,41690,35220,28750,22290,17810,14570,11330,202800],
  [617000,620000,48700,42240,35780,29300,22840,18080,14850,11610,204300],
  [620000,623000,49250,42790,36330,29850,23390,18360,15120,11880,205700],
  [623000,626000,49800,43340,36880,30410,23940,18630,15400,12160,207300],
  [626000,629000,50360,43890,37430,30960,24490,18910,15670,12440,208700],
  [629000,632000,50910,44440,37980,31510,25050,19180,15950,12710,210100],
  [632000,635000,51460,45000,38530,32060,25600,19460,16220,12990,211700],
  [635000,638000,52010,45550,39080,32610,26150,19740,16500,13260,213100],
  [638000,641000,52560,46100,39640,33160,26700,20240,16780,13540,214600],
  [641000,644000,53110,46650,40190,33710,27250,20790,17050,13810,215900],
  [644000,647000,53660,47200,40740,34260,27800,21340,17330,14090,217000],
  [647000,650000,54220,47750,41290,34820,28350,21890,17600,14370,218000],
  [650000,653000,54770,48300,41840,35370,28900,22440,17880,14640,219000],
  [653000,656000,55320,48850,42390,35920,29460,22990,18150,14920,220000],
  [656000,659000,55870,49410,42940,36470,30010,23540,18430,15190,221000],
  [659000,662000,56420,49960,43490,37020,30560,24100,18700,15470,222100],
  [662000,665000,56970,50510,44050,37570,31110,24650,18980,15740,223100],
  [665000,668000,57520,51060,44600,38120,31660,25200,19260,16020,224100],
  [668000,671000,58070,51610,45150,38680,32210,25750,19530,16300,225000],
  [671000,674000,58630,52160,45700,39230,32760,26300,19830,16570,226000],
  [674000,677000,59180,52710,46250,39780,33320,26850,20380,16850,227100],
  [677000,680000,59730,53270,46800,40330,33870,27400,20930,17120,228100],
  [680000,683000,60280,53820,47350,40880,34420,27950,21480,17400,229100],
  [683000,686000,60830,54370,47910,41430,34970,28510,22030,17670,230100],
  [686000,689000,61380,54920,48460,41980,35520,29060,22580,17950,231500],
  [689000,692000,61930,55470,49010,42530,36070,29610,23140,18220,233000],
  [692000,695000,62490,56020,49560,43090,36620,30160,23690,18500,234500],
  [695000,698000,63040,56570,50110,43640,37170,30710,24240,18780,236100],
  [698000,701000,63590,57120,50660,44190,37730,31260,24790,19050,237600],
  [701000,704000,64140,57680,51210,44740,38280,31810,25340,19330,239100],
  [704000,707000,64690,58230,51760,45290,38830,32370,25890,19600,240800],
  [707000,710000,65250,58780,52320,45850,39380,32920,26450,19980,242300],
  [710000,713000,65860,59390,52930,46470,39990,33530,27070,20590,243800],
  [713000,716000,66480,60000,53540,47080,40610,34140,27680,21210,245300],
  [716000,719000,67090,60620,54150,47690,41220,34750,28290,21820,246900],
  [719000,722000,67700,61230,54770,48300,41830,35370,28900,22430,248400],
  [722000,725000,68320,61840,55380,48920,42440,35980,29520,23040,250000],
  [725000,728000,68930,62450,55990,49530,43060,36590,30130,23660,251600],
  [728000,731000,69540,63070,56600,50140,43670,37210,30740,24270,253100],
  [731000,734000,70150,63680,57220,50750,44280,37820,31350,24880,254600],
  [734000,737000,70770,64290,57830,51370,44890,38430,31970,25490,256200],
  [737000,740000,71380,64900,58440,51980,45510,39040,32580,26110,257700],
  // 740,000円以上：速算式で計算（別途）
];

// 乙欄（740,000円以上は給与×3.063%）
const TAX_OTU_RATE_HIGH = 0.03063;

// -------- 健康保険・厚生年金（全国健康保険協会 茨城支部 2025年度） --------
// 健康保険（介護保険第2号被保険者以外）: 10.06% → 本人5.03%
// 健康保険（介護保険第2号被保険者・40歳〜64歳）: 11.86% → 本人5.93%
// 厚生年金: 18.30% → 本人9.15%
// 令和8年度（2026年3月分〜）協会けんぽ茨城支部
const KENPO_RATE       = 0.0476; // 健保（介護なし）茨城支部 9.52%÷2
const KENPO_KAIGO_RATE = 0.0557; // 健保（介護あり・40〜64歳）(9.52+1.62)%÷2
const KOSEI_RATE       = 0.0915; // 厚生年金 18.30%÷2（変更なし）
const SHIENKIN_RATE    = 0.00115; // 子ども・子育て支援金（0.23%÷2）2026年5月納付分〜

// 【追加 R8.10.9】法令準拠の計算修正（端数処理・賞与税率表・雇保再計算・休日/深夜の判定など）を
//   適用する開始月（給与支給月）。これより前の月は「実際に支払った計算」を再現するため従来ロジックのまま。
const LEGAL_FIX_YM = 202610;
function legalFixOn(year, month) { return !year || (year * 100 + month) >= LEGAL_FIX_YM; }

// 【追加 R8.10.9】給与から控除する被保険者負担分の端数処理（協会けんぽ・年金機構の原則）
//   50銭以下切捨て／50銭超切上げ（四捨五入と違い、ちょうど50銭は切捨て）。
//   例）標準報酬190,000×0.115%＝218.5 → 218円（従来の四捨五入では219円）
function roundDeduction(x) {
  const rin = Math.round(x * 1000);           // 厘単位に丸めて浮動小数の誤差を除去
  const yen = Math.floor(rin / 1000);
  return (rin - yen * 1000 <= 500) ? yen : yen + 1;
}

// 【追加 R8.10.9】社会保険料の徴収月ずれ（翌月徴収＝当月支給の給与から前月分の保険料を控除）。
//   介護保険の対象月判定に使う。当月徴収の会社は 0 にする。
const SHAKAI_COLLECT_LAG = 1;

// 介護保険の対象か（40歳到達月〜65歳到達月の前月の保険料が対象）
//   【修正 R8.10.9】従来は「今日の年齢」で判定しており、過去月を開くと現在の年齢で
//   計算し直され、また40歳・65歳の到達月の判定もずれていた。
//   year/month（給与支給月）を渡すと、その給与で控除する保険料の月で判定する。
//   到達日＝誕生日の前日。到達日がその保険料月の末日以前なら40歳到達済み。
function isKaigoTarget(birthDateStr, year, month, lag = SHAKAI_COLLECT_LAG) {
  if (!birthDateStr) return false;
  const birth = new Date(birthDateStr);
  if (isNaN(birth)) return false;
  let pm;   // 保険料月の末日
  if (year && month) {
    let y = year, m = month - lag;
    while (m < 1) { m += 12; y--; }
    pm = new Date(y, m, 0);
  } else {
    pm = new Date();
  }
  const reach = age => { const d = new Date(birth.getFullYear() + age, birth.getMonth(), birth.getDate()); d.setDate(d.getDate() - 1); return d; };
  return reach(40) <= pm && reach(65) > pm;
}

// 健保・厚年 標準報酬月額等級表（報酬月額 → 標準報酬月額）
// 健保50等級、報酬月額の範囲 → 標準報酬月額
const KENPO_GRADE_TABLE = [
  [0,63000,58000],[63000,73000,68000],[73000,83000,78000],[83000,93000,88000],
  [93000,101000,98000],[101000,107000,104000],[107000,114000,110000],[114000,122000,118000],
  [122000,130000,126000],[130000,138000,134000],[138000,146000,142000],[146000,155000,150000],
  [155000,165000,160000],[165000,175000,170000],[175000,185000,180000],[185000,195000,190000],
  [195000,210000,200000],[210000,230000,220000],[230000,250000,240000],[250000,270000,260000],
  [270000,290000,280000],[290000,310000,300000],[310000,330000,320000],[330000,350000,340000],
  [350000,370000,360000],[370000,395000,380000],[395000,425000,410000],[425000,455000,440000],
  [455000,485000,470000],[485000,515000,500000],[515000,545000,530000],[545000,575000,560000],
  [575000,605000,590000],[605000,635000,620000],[635000,665000,650000],[665000,695000,680000],
  [695000,730000,710000],[730000,770000,750000],[770000,810000,790000],[810000,855000,830000],
  [855000,905000,880000],[905000,955000,930000],[955000,1005000,980000],[1005000,1055000,1030000],
  [1055000,1115000,1090000],[1115000,1175000,1150000],[1175000,1235000,1210000],[1235000,1295000,1270000],
  [1295000,1355000,1330000],[1355000,Infinity,1390000],
];
function getHyojunKenpo(reportMonthly) {
  for (const [min, max, std] of KENPO_GRADE_TABLE) {
    if (reportMonthly >= min && reportMonthly < max) return std;
  }
  return Math.round(reportMonthly / 1000) * 1000;
}

// 社会保険料計算（標準報酬月額ベース）
// hyojunFixed: 従業員マスタの固定標準報酬月額（設定済みの場合はこちらを優先）
// 【追加 R8.10.9】厚生年金の標準報酬月額は1〜32等級（下限88,000円・上限650,000円）。
//   健保の等級表（下限58,000円・上限1,390,000円）をそのまま使うと範囲外で厚年が誤る。
function clampKoseiHyojun(h) { return Math.min(650000, Math.max(88000, h)); }

function calcShakai(grossForShakai, birthDateStr = '', hyojunFixed = 0, year, month) {
  // 固定値があればそれを使う・なければ等級表で判定
  const hyojun = hyojunFixed > 0
    ? hyojunFixed
    : getHyojunKenpo(grossForShakai);
  const kaigo  = isKaigoTarget(birthDateStr, year, month);
  // 【修正 R8.10.9】端数は50銭以下切捨て（従来は四捨五入）。厚年は等級の上下限を適用。
  //   LEGAL_FIX_YM より前の月は従来の計算（四捨五入・上下限なし）を再現する。
  const fix = legalFixOn(year, month);
  const rd  = fix ? roundDeduction : Math.round;
  const kenpo  = rd(hyojun * (kaigo ? KENPO_KAIGO_RATE : KENPO_RATE));
  const kosei  = rd((fix ? clampKoseiHyojun(hyojun) : hyojun) * KOSEI_RATE);
  // 子ども・子育て支援金（2026年4月分〜・社保加入者のみ・標準報酬月額ベース）
  const shienkin = rd(hyojun * SHIENKIN_RATE);
  return { kenpo, kosei, kaigo, shienkin, hyojun };
}

// 雇用保険料率（2025年度〜）: 一般事業 本人負担 5/1000
const KOYO_RATE = 0.005;

// 雇用保険料の端数処理（源泉控除の原則）
// 50銭以下 → 切り捨て、50銭1厘以上 → 切り上げ
// ※四捨五入と異なり、端数がちょうど50銭のときは切り捨てる
function calcKoyoHoken(amount) {
  const rin = Math.round(amount * KOYO_RATE * 1000); // 厘（0.001円）単位に丸めてFP誤差を除去
  const yen = Math.floor(rin / 1000);
  return (rin - yen * 1000 <= 500) ? yen : yen + 1;
}
// 【R8.7.14】距離計算方式の交通費単価（円/km・往復それぞれに適用）と会社住所
const COMMUTE_YEN_PER_KM = 10;
const COMPANY_ADDRESS = '茨城県東茨城郡大洗町港中央9-4';

// -------- 所得税計算 --------
function calcIncomeTax(taxableGross, dependents = 0, taxType = '甲', year, month) {
  if (taxableGross <= 0) return 0;
  const _fix = legalFixOn(year, month);
  const depRaw = Math.max(parseInt(dependents) || 0, 0);
  const dep = Math.min(depRaw, 7);

  // 乙欄
  if (taxType === '乙') {
    // 【修正 R8.10.9】3.063%相当額は1円未満切捨て（従来は四捨五入）
    if (taxableGross < 105000) return _fix ? Math.floor(taxableGross * 0.03063) : Math.round(taxableGross * 0.03063);
    for (const row of TAX_TABLE_R8) {
      if (taxableGross >= row[0] && taxableGross < row[1]) {
        const otuBase = row[10];
        if (otuBase === null) return _fix ? Math.floor(taxableGross * 0.03063) : Math.round(taxableGross * 0.03063);
        return otuBase;
      }
    }
    // 【修正 R8.10.9】乙欄 740,000円以上：259,200円＋超過額×40.84%（従来は3.063%で過少）
    return Math.floor(259200 + (taxableGross - 740000) * 0.4084);
  }

  // 甲欄（令和8年度）
  if (taxableGross < 105000) return 0;
  for (const row of TAX_TABLE_R8) {
    if (taxableGross >= row[0] && taxableGross < row[1]) {
      // row[2]〜row[9] = 扶養0〜7人
      const base = row[2 + dep];
      // 扶養7人超: 7人の金額から1人ごとに1,610円控除
      // 【修正 R8.10.9】dep は7で頭打ちのため従来この控除が効いていなかった
      const extra = depRaw > 7 ? (depRaw - 7) * 1610 : 0;
      return Math.max(0, base - extra);
    }
  }
  // 【修正 R8.10.9】740,000円以上（令和8年分 月額表）。
  //   740,000〜790,000円未満：740,000円の税額＋超過額×20.42%（従来の速算式は誤り）。
  //   790,000円以上は扶養0人のみ式が判明（790,000円の税額81,890円＋超過額×23.483%）。
  //   それ以外は表の確認が必要なため、740,000円の税額＋20.42%で近似する。
  const T740 = [71680, 65210, 58750, 52290, 45810, 39350, 32890, 26410];
  const extra7 = depRaw > 7 ? (depRaw - 7) * 1610 : 0;
  if (taxableGross >= 790000 && dep === 0) {
    return Math.floor(81890 + (taxableGross - 790000) * 0.23483);
  }
  return Math.max(0, Math.floor(T740[dep] + (taxableGross - 740000) * 0.2042) - extra7);
}

// -------- 給与締め・支払・休日設定 --------
const PAY_CONFIG = {
  cutoffDay: 20,       // 締め日（20日）
  payDay: 'lastDay',   // 支払日: 'lastDay'=末日, または数値(例: 25)
  legalHolidayDow: 4,  // 法定休日の曜日: 0=日,1=月,2=火,3=水,4=木,5=金,6=土 → 4=木曜
  nonLegalHolidayDow: 3, // 法定外休日の曜日 → 3=水曜
};

const DOW_NAMES = ['日','月','火','水','木','金','土'];

// 給与計算期間の開始・終了日を返す
// 例: year=2026, month=6 → 2026/5/21 〜 2026/6/20
function getPayPeriod(year, month) {
  const cutoff = PAY_CONFIG.cutoffDay;
  // 開始: 前月(month-1)の締め日翌日
  const prevMonth = month === 1 ? 12 : month - 1;
  const prevYear  = month === 1 ? year - 1 : year;
  const startDate = `${prevYear}-${String(prevMonth).padStart(2,'0')}-${String(cutoff + 1).padStart(2,'0')}`;
  // 終了: 当月締め日
  const endDate   = `${year}-${String(month).padStart(2,'0')}-${String(cutoff).padStart(2,'0')}`;
  // 支払日
  let payDateStr;
  if (PAY_CONFIG.payDay === 'lastDay') {
    const lastDay = new Date(year, month, 0).getDate();
    payDateStr = `${year}-${String(month).padStart(2,'0')}-${String(lastDay).padStart(2,'0')}`;
  } else {
    payDateStr = `${year}-${String(month).padStart(2,'0')}-${String(PAY_CONFIG.payDay).padStart(2,'0')}`;
  }
  return { startDate, endDate, payDateStr };
}

// 日付が給与計算期間内かどうかを判定
function isInPayPeriod(dateStr, year, month) {
  const { startDate, endDate } = getPayPeriod(year, month);
  return dateStr >= startDate && dateStr <= endDate;
}

// -------- Firebase 初期化 --------
const firebaseConfig = {
  apiKey: "AIzaSyA3YVQwyAudMEZJs_rfEW8IHfxh4Grvlbw",
  authDomain: "wcsa-shift.firebaseapp.com",
  databaseURL: "https://wcsa-shift-default-rtdb.firebaseio.com",
  projectId: "wcsa-shift",
  storageBucket: "wcsa-shift.firebasestorage.app",
  messagingSenderId: "521554404721",
  appId: "1:521554404721:web:f59a570dd7e10f3aed82d0"
};

// Firebase が未初期化の場合のみ初期化
if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// -------- Firebase パス --------
const FB = {
  employees:  () => db.ref('payroll/employees'),
  attendance: () => db.ref('payroll/attendance'),
  timecard:   () => db.ref('timecard'), // 打刻キオスクのライブデータ
  makanaiDuty: () => db.ref('payroll/makanaiDuty'), // 賄い担当のローテーション設定
  paidLeave:  () => db.ref('payroll/paidLeave'),
  article36:  () => db.ref('payroll/article36'),
  salaryAdj:  (ym) => db.ref(`payroll/salaryAdj/${ym}`),
  targetGrossHistory: () => db.ref('payroll/targetGrossHistory'),
  employeeHistory: () => db.ref('payroll/employeeHistory'),
};

// -------- State --------
let employees  = [];
let attendance = {};
let timecardLive = {}; // 打刻キオスク(timecard/)のライブ打刻（取込前でも表示に反映）
let paidLeave  = {};
let article36  = {};
let salaryAdj  = {}; // 給与調整値 { ym: { empId: { field: value } } }
let targetGrossHistory = {}; // 月別目標総支給 { empId: { '2026-07': 400000, ... } }
let employeeHistory = {};    // 従業員マスタの月別履歴 { empId: { '2000-01': {...}, '2026-10': {...} } }
let _fbLoaded  = false; // 初回ロード完了フラグ

// -------- 給与調整値 API --------
function getAdj(year, month, empId) {
  const ym = `${year}-${String(month).padStart(2,'0')}`;
  return (salaryAdj[ym] || {})[empId] || {};
}

function setAdj(year, month, empId, field, value) {
  const ym = `${year}-${String(month).padStart(2,'0')}`;
  if (!salaryAdj[ym]) salaryAdj[ym] = {};
  if (!salaryAdj[ym][empId]) salaryAdj[ym][empId] = {};
  salaryAdj[ym][empId][field] = value;
  FB.salaryAdj(ym).child(String(empId)).update({ [field]: value });
}

// 調整値を適用して給与を再計算
function calcSalaryWithAdj(emp, year, month) {
  emp = resolveEmpForMonth(emp, year, month); // 【追加 R8.10.9】扶養・税区分なども当月のマスタ内容
  const sal = calcSalary(emp, year, month);
  const adj = getAdj(year, month, emp.id);
  sal.netAdj = 0;
  if (!adj || Object.keys(adj).length === 0) return sal;

  // 各項目に調整値を上書き
  const fields = ['basePay','skillPay','otPay','midnightPay',
    'holidayLegalPay','commute','chouseikin','kenpo','kosei','shienkin','koyoHoken',
    'incomeTax','juminzei','chutaikyoAmount'];
  sal.positionAllowancePay = 0; // 役職手当廃止（調整データが残っていても無視）
  for (const f of fields) {
    if (adj[f] !== undefined) sal[f] = adj[f];
  }

  // 支給合計・控除合計・振込額を再計算
  // 【修正 R8.7.14】中退共掛金は全額事業主負担のため控除合計に算入しない
  sal.grossTotal    = sal.basePay + sal.skillPay + sal.positionAllowancePay
    + sal.otPay + sal.midnightPay + sal.holidayLegalPay + sal.commute
    + (sal.chouseikin || 0);

  // 【追加 R8.10.9】雇用保険料は実際の支給総額に課すため、支給項目を調整した場合も
  //   総支給から計算し直す（従来は調整前の総支給のままで、調整金などに雇保がかかっていなかった）。
  //   雇用保険料そのものを手入力で調整している場合はその値を優先。
  if (adj.koyoHoken === undefined && emp.koyo === '加入' && legalFixOn(year, month)
      && !hasFixedDeduction(emp.koyoFixed)) { // 【R8.10.16】マスタ固定額があれば再計算しない
    sal.koyoHoken = calcKoyoHoken(sal.grossTotal);
  }

  // 【追加 R8.7.26】調整金は課税手当のため、所得税の課税対象額に含めて再計算する。
  //   calcSalary 本体の grossTotal には調整金が入らない（調整金は salaryAdj で
  //   後付け）ため、調整金込みの課税対象額で所得税を計算し直さないと、調整金分の
  //   源泉が漏れる（例：タオ 調整金¥11,842 が課税されず所得税が1ランク過少）。
  //   課税対象額の作り方は calcSalary の給与欄（通勤費=非課税、社保・雇保を控除）
  //   に合わせ、そこへ調整金を上乗せする。
  //   ・所得税が手動調整されている場合（adj.incomeTax）は本人の指定を尊重し上書きしない
  //   ・業務委託（乙欄 or 対象外）は本体の別ロジックで確定済みのため再計算しない
  if (adj.incomeTax === undefined && emp.type !== '業務委託'
      && !hasFixedDeduction(emp.incomeTaxFixed)) { // 【R8.10.16】マスタ固定額があれば再計算しない
    const taxable = sal.grossTotal - sal.commute
      - sal.kenpo - sal.kosei - sal.shienkin - sal.koyoHoken;
    sal.incomeTax = calcIncomeTax(Math.max(0, taxable), emp.dependents, emp.tax, year, month);
  }

  sal.totalDeduction = sal.kenpo + sal.kosei + sal.shienkin + sal.koyoHoken
    + sal.incomeTax + sal.juminzei;

  // 【追加 R8.11.27】差引調整（前月精算）。前月の支給しすぎ・不足を手取りで精算する。
  //   支給合計・控除合計の外で差引支給額に直接加減するため、社会保険料・雇用保険料・
  //   所得税には一切影響しない（課税の調整金 chouseikin とは別項目）。プラス＝追加支給、マイナス＝回収。
  sal.netAdj = Number(adj.netAdj) || 0;
  sal.netPay = Math.round(sal.grossTotal - sal.totalDeduction + sal.netAdj);

  // 【追加 R8.8】手動調整後の値で「今月分の差額」を再計算して表示を一致させる。
  //   （calcSettlementPay も同じ調整後ロジックで差額を積むため、表示と精算が整合する）
  if ((sal.targetShortfall || 0) >= 0 && emp.payType === '月給' && isShortfallTarget(emp)) {
    const _ym = `${year}-${String(month).padStart(2,'0')}`;
    const monthlyTG = (targetGrossHistory[String(emp.id)] || {})[_ym];
    const targetGross = (monthlyTG !== undefined) ? monthlyTG : (emp.targetGross || 0);
    if (targetGross > 0 && (year * 100 + month) >= SHORTFALL_START_YM) {
      const sf = Math.max(0, targetGross - sal.basePay - sal.otPay
        - sal.midnightPay - sal.holidayLegalPay - sal.commute);
      sal.targetShortfall = sf;
      sal.targetShortfallNote = sf > 0
        ? '目標総支給（¥' + targetGross.toLocaleString() + '）までの差額。9月・3月に賞与としてまとめて支払います。'
        : '';
    }
  }
  return sal;
}

// salaryAdj の Firebase 購読（月が変わった時に呼ぶ）
let _adjUnsub = null;
let _adjSubYm = null; // 購読中の年月（再購読ループ防止）
function subscribeAdj(year, month) {
  const ym = `${year}-${String(month).padStart(2,'0')}`;
  // 精算月なら対象期間の過去月調整を先読み（同じ精算月では一度だけ実行）
  preloadSettlementAdj(year, month);
  // 同じ月を既に購読中なら何もしない
  // （renderPayslip等がページ再描画のたびに呼んでも、購読の張り直し→
  //   Firebaseの即時value発火→再描画→再購読…の無限ループにならない）
  if (_adjSubYm === ym && _adjUnsub) return;
  if (_adjUnsub) _adjUnsub();
  _adjSubYm = ym;
  const ref = FB.salaryAdj(ym);
  const handler = snap => {
    const val = snap.val() || {};
    // 値が変わった時だけ再描画（初回購読の即時発火で中身が同じなら再描画しない）
    const changed = JSON.stringify(salaryAdj[ym] || {}) !== JSON.stringify(val);
    salaryAdj[ym] = val;
    if (changed) invalidateShortfallCache();
    if (changed && _fbLoaded && ['salary','payslip','dashboard'].includes(currentPage)) refreshCurrentPageData();
  };
  ref.on('value', handler);
  _adjUnsub = () => { ref.off('value', handler); _adjSubYm = null; };
}

// 【追加 R8.8】精算月（9月・3月）を表示する際、対象期間の各ソース月の給与調整を
//   Firebaseから先読みして salaryAdj に載せる。subscribeAdj は表示中の1か月分しか
//   購読しないため、これを行わないと過去月の手動調整が精算額に反映されない。
//   期間中の各月を once で取得し、完了後に一度だけ再描画する。
let _preloadedSettleKey = null;
function preloadSettlementAdj(year, month) {
  if (!isSettlementMonth(month)) return;
  const key = `${year}-${month}`;
  if (_preloadedSettleKey === key) return; // 同じ精算月は一度だけ
  _preloadedSettleKey = key;
  const period = settlementPeriod(year, month);
  let pending = 0, anyLoaded = false;
  for (const { y, m } of period) {
    const ym = `${y}-${String(m).padStart(2,'0')}`;
    if (ym === `${year}-${String(month).padStart(2,'0')}`) continue; // 当月はsubscribeAdjが担当
    if (salaryAdj[ym] !== undefined) continue; // 既にメモリにあるならスキップ
    pending++;
    FB.salaryAdj(ym).once('value').then(snap => {
      salaryAdj[ym] = snap.val() || {};
      anyLoaded = true;
      invalidateShortfallCache();
      if (--pending === 0 && anyLoaded && _fbLoaded
          && ['salary','payslip','dashboard'].includes(currentPage)) {
        refreshCurrentPageData();
      }
    }).catch(() => { pending--; });
  }
}

// 在籍中スタッフのみ
function activeEmployees() {
  return employees.filter(e => e.status !== 'inactive' && e.status !== 'leave');
}

// -------- 両店スタッフ対応ヘルパー --------
function isBothStoreId(empId) {
  return String(empId).includes('_enya') || String(empId).includes('_marco');
}
function getBaseId(empId) {
  return parseInt(String(empId).replace('_enya','').replace('_marco',''));
}
// 両店スタッフを本店・マルコの2行に展開した一覧を返す（勤怠入力・週次・月次など店舗別ページ専用）
function activeEmployeesExpanded() {
  const list = [];
  for (const e of activeEmployees()) {
    if (e.store === '両店') {
      list.push({ ...e, id: `${e.id}_enya`,  name: `${e.name}【本店】`,  _origId: e.id });
      list.push({ ...e, id: `${e.id}_marco`, name: `${e.name}【マルコ】`, _origId: e.id });
    } else {
      list.push(e);
    }
  }
  return list;
}

// 給与計算用：両店スタッフは _enya+_marco を合算して1つの給与オブジェクトを返す
// 通常スタッフは calcSalary をそのまま呼ぶ
function calcSalaryBoth(emp, year, month) {
  if (emp.store !== '両店') return calcSalary(emp, year, month);
  const empE = { ...emp, id: `${emp.id}_enya`,  name: `${emp.name}【本店】` };
  const empM = { ...emp, id: `${emp.id}_marco`, name: `${emp.name}【マルコ】` };
  const salE = calcSalary(empE, year, month);
  const salM = calcSalary(empM, year, month);
  // 【修正 R8.7.12】_enya側は両店マージ済みの勤怠で基本給・残業・控除まで
  // 全額計算済み＝会社としての正しい総支給。従来はここに salM.basePay /
  // salM.grossTotal / salM.workDays を加算していたため、マルコ分の時間・日数が
  // 二重計上になっていた（基本給・総支給・振込額が過大）。_marco側の値は
  // 店舗別コストの内訳表示用の参考値としてのみ保持する。
  return {
    ...salE,
    _marcoActual:  salM.totalActual, // マルコ側実働（明細の内訳表示用）
    _marcoBasePay: salM.basePay,     // マルコ側人件費（店舗別コスト参考値）
  };
}

function calcSalaryWithAdjBoth(emp, year, month) {
  if (emp.store !== '両店') return calcSalaryWithAdj(emp, year, month);
  const empE = { ...emp, id: `${emp.id}_enya`,  name: `${emp.name}【本店】` };
  const empM = { ...emp, id: `${emp.id}_marco`, name: `${emp.name}【マルコ】` };
  const salE = calcSalaryWithAdj(empE, year, month);
  const salM = calcSalaryWithAdj(empM, year, month);
  // 【修正 R8.7.12】calcSalaryBothと同様、_enya側が両店合算済みのためsalMは加算しない。
  // 調整値は _enya側のID（例: 10_enya）に対して入力すれば合算後の明細に反映される。
  return {
    ...salE,
    _marcoActual:  salM.totalActual,
    _marcoBasePay: salM.basePay,
  };
}

// -------- Firebase 読み込み・リアルタイム購読 --------

// Firebase更新時にページ全体を再描画せず必要部分だけ更新する
let _salaryRefreshTimer = null;
function refreshCurrentPageData() {
  switch (currentPage) {
    case 'attendance':
      if (typeof renderAttendanceTable === 'function') {
        const y = parseInt(document.getElementById('targetYear')?.value);
        const m = parseInt(document.getElementById('targetMonth')?.value);
        if (!isNaN(y) && !isNaN(m)) setTimeout(() => renderAttendanceTable(y, m), 0);
      }
      break;
    case 'weekly':
      if (typeof renderWeekDetail === 'function') {
        const y = parseInt(document.getElementById('targetYear')?.value);
        const m = parseInt(document.getElementById('targetMonth')?.value);
        if (!isNaN(y) && !isNaN(m)) setTimeout(() => renderWeekDetail(y, m), 0);
      }
      break;
    case 'monthly':
    case 'employees':
    case 'dashboard':
    case 'payslip':
    case 'paid_leave':
    case 'article36':
    case 'labor_report':
    case 'freelance':
      renderPage(currentPage);
      break;
    case 'salary':
      // デバウンス300ms：連続発火を間引いてボタン操作を妨げない
      clearTimeout(_salaryRefreshTimer);
      _salaryRefreshTimer = setTimeout(() => {
        if (typeof refreshSalaryTable === 'function') {
          const y = parseInt(document.getElementById('targetYear')?.value);
          const m = parseInt(document.getElementById('targetMonth')?.value);
          if (!isNaN(y) && !isNaN(m)) refreshSalaryTable(y, m);
          else renderPage(currentPage);
        } else {
          renderPage(currentPage);
        }
      }, 300);
      break;
    default:
      break;
  }
}

// 【R8.12.7】打刻画面（ログインなし）用に、名前・店舗・在籍状況・並び順だけを payroll_public/staff に置く。給与・住所などは載せない
let _publicStaffJson = '';
function syncPublicStaff(list) {
  const out = {};
  (list || []).forEach(e => { if (e && e.id != null && e.name) out[e.id] = { id: e.id, name: e.name, store: e.store || '', status: e.status || '', order: e.order ?? null }; });
  const j = JSON.stringify(out);
  if (j === _publicStaffJson) return;
  _publicStaffJson = j;
  db.ref('payroll_public/staff').set(out).catch(err => console.warn('payroll_public/staff の更新に失敗', err));
}

function initFirebaseData() {
  showLoadingOverlay(true);

  // 4つのノードを並行購読
  let loaded = 0;
  const onLoad = () => { if (++loaded >= 4) { showLoadingOverlay(false); _fbLoaded = true; renderPage(currentPage); } };

  FB.employees().on('value', snap => {
    const val = snap.val();
    if (val) {
      employees = Array.isArray(val) ? val.filter(Boolean) : Object.values(val);
      // まずidでソートしてorderを付与（orderがない場合のみ）
      employees.sort((a, b) => a.id - b.id);
      employees.forEach((e, i) => { if (e.order === undefined) e.order = i * 10; });
      // orderでソート
      employees.sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id));
    } else {
      const empObj = {};
      DEFAULT_EMPLOYEES.forEach((e, i) => { empObj[e.id] = { ...e, order: i * 10 }; });
      FB.employees().set(empObj);
      employees = DEFAULT_EMPLOYEES.map((e, i) => ({ ...e, order: i * 10 }));
    }
    syncPublicStaff(employees);
    if (!_fbLoaded) {
      onLoad();
    } else {
      // employees更新時：ページ全体を再描画せずデータだけ反映
      // ページ内の必要な部分だけ更新してちらつきを防ぐ
      refreshCurrentPageData();
      showToast('データが更新されました ✓');
    }
  });

  FB.attendance().on('value', snap => {
    attendance = snap.val() || {};
    invalidateShortfallCache();
    if (!_fbLoaded) onLoad(); else if (currentPage === 'attendance' || currentPage === 'weekly' || currentPage === 'monthly' || currentPage === 'freelance') refreshCurrentPageData();
  });

  // 【追加 R8.7.26】打刻キオスクのライブ購読。
  // 従来は admin/firebase-sync.html の「給与システムへ取込」を手動実行するまで
  // 勤怠に反映されなかった（新規スタッフの打刻が見えない原因）。
  FB.timecard().on('value', snap => {
    timecardLive = snap.val() || {};
    invalidateShortfallCache();
    if (_fbLoaded) {
      if (currentPage === 'timecard_manage') renderPage('timecard_manage');
      else if (['attendance','weekly','monthly','salary','payslip'].includes(currentPage)) refreshCurrentPageData();
    }
  });

  // 【追加 R8.12.5】賄い担当ローテーション設定（臨時休業日の追加など）
  FB.makanaiDuty().on('value', snap => {
    makanaiDutyCfg = { ...MAKANAI_DUTY_DEFAULT, ...(snap.val() || {}) };
    if (_fbLoaded && currentPage === 'timecard_manage') renderPage('timecard_manage');
  });

  FB.paidLeave().on('value', snap => {
    paidLeave = snap.val() || {};
    if (!_fbLoaded) onLoad(); else if (currentPage === 'paid_leave') refreshCurrentPageData();
  });

  FB.article36().on('value', snap => {
    article36 = snap.val() || {};
    if (!_fbLoaded) onLoad(); else if (currentPage === 'article36') refreshCurrentPageData();
  });
  FB.targetGrossHistory().on('value', snap => {
    targetGrossHistory = snap.val() || {};
    invalidateShortfallCache();
  });
  FB.employeeHistory().on('value', snap => {
    employeeHistory = snap.val() || {};
    invalidateShortfallCache();
    if (_fbLoaded) refreshCurrentPageData();
  });
}

// -------- 保存関数（Firebase書き込み） --------
function saveData() {
  const empObj = {};
  employees.forEach(e => { empObj[e.id] = e; });
  FB.employees().set(empObj);
  FB.attendance().set(attendance);
  FB.paidLeave().set(paidLeave);
  FB.article36().set(article36);
  showToast('保存しました ✓');
}

// 個別保存ヘルパー
function saveLS(key, val) {
  // Firebase に保存（後方互換のため関数名は保持）
  if (key === 'employees') {
    const empObj = {};
    val.forEach(e => { empObj[e.id] = e; });
    FB.employees().set(empObj);
  } else if (key === 'attendance') {
    FB.attendance().set(val);
  } else if (key === 'paidLeave') {
    FB.paidLeave().set(val);
  } else if (key === 'article36') {
    FB.article36().set(val);
  }
}

// ローディングオーバーレイ
function showLoadingOverlay(show) {
  let el = document.getElementById('fbLoadingOverlay');
  if (!el && show) {
    el = document.createElement('div');
    el.id = 'fbLoadingOverlay';
    el.style.cssText = 'position:fixed;inset:0;background:rgba(15,25,35,0.85);z-index:9998;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:inherit';
    el.innerHTML = '<div style="font-size:28px;margin-bottom:12px">⏳</div><div style="font-size:15px;font-weight:600">データを読み込み中...</div><div style="font-size:12px;color:#888;margin-top:6px">Firebase に接続しています</div>';
    document.body.appendChild(el);
  }
  if (el) el.style.display = show ? 'flex' : 'none';
}

// -------- Util --------
function getYM(year, month) {
  return `${year}-${String(month).padStart(2,'0')}`;
}

// 指定年月の打刻データを取得
function getMonthAttendance(year, month, empId) {
  const ym = getYM(year, month);
  return (attendance[ym] && (attendance[ym][empId] || attendance[ym][String(empId)])) || {};
}

// 週マタギ残業計算（日8h超・週40h超・月60h超・深夜・休日 完全対応）
//
// 【割増率一覧】
//   日8h超残業（dailyOT）      → +25%
//   週40h超残業（weekOT）      → +25%（日8h超と重複しない）
//   月60h超残業               → さらに+25%（合計+50%）
//   深夜のみ（midnight）       → +25%
//   深夜かつ残業（midnightOT） → +25%+25%=+50%（残業割増と深夜割増が合算）
//   深夜かつ月60h超残業        → +50%+25%=+75%
//   法定休日（holidayLegal）   → +35%（深夜なら+60%）週40h計算から除外
//   法定外休日（holidayNonLegal）→ 通常賃金。週40h超分は残業として計算
//
// 入力フィールド:
//   actual        : その日の実労働時間合計（h）
//   dailyOT       : 日8h超の残業時間（h）
//   midnight      : 22時〜5時の労働時間合計（h）
//   midnightOT    : 22時〜5時 かつ 残業（日8h超 or 週40h超）の時間（h）
//   holidayLegal  : 法定休日（木曜）実働時間（h）
//   holidayNonLegal:法定外休日（水曜）実働時間（h）
// 週40h超残業を「日」に帰属させる（労基法準拠）
// 日次残業(8h超)と法定休日(木曜)労働を除いた実働を時系列に累積し、
// 累計40h(2400分)を超えた分をその日の週次残業として帰属する。
// ※法定外休日(水曜)の労働は週40hの算定に含める（超過分が25%対象になるため）
// 月マタギ週でも「40hを超えた日が属する給与月」に全額計上される。
// 戻り値: { 'YYYY-MM-DD': 分, ... }
function attributeWeeklyOT(days) {
  const sorted = [...days].sort((a, b) => (a.date < b.date ? -1 : 1));
  let cumMins = 0;
  const otByDate = {};
  for (const d of sorted) {
    const actualM   = Math.round((d.actual       || 0) * 60);
    const dailyOTM  = Math.round((d.dailyOT      || 0) * 60);
    const holLegalM = Math.round((d.holidayLegal || 0) * 60); // 法定休日労働は35%側で別計上
    const regM = Math.max(0, actualM - dailyOTM - holLegalM); // 週40h判定の対象時間
    const before = cumMins;
    cumMins += regM;
    const over = Math.max(0, cumMins - 2400) - Math.max(0, before - 2400);
    if (over > 0) otByDate[d.date] = over;
  }
  return otByDate;
}

function calcWeeklyOT(dailyList, year, month) {
  if (!dailyList.length) return {
    weeks:[], monthOT:0, monthDailyOT:0, monthWeekOT:0,
    monthMidnight:0, monthMidnightOT:0,
    monthHolidayLegal:0, monthHolidayNonLegal:0,
    monthHoliday:0, totalActual:0
  };

  const byWeek = {};
  for (const d of dailyList) {
    const dt  = new Date(d.date);
    const day = dt.getDay() || 7;
    const monday = new Date(dt);
    monday.setDate(dt.getDate() - day + 1);
    const wk = monday.toISOString().slice(0,10);
    if (!byWeek[wk]) byWeek[wk] = { start: wk, days: [] };
    byWeek[wk].days.push(d);
  }

  let monthOT=0, monthDailyOT=0, monthWeekOT=0;
  let monthMidnight=0, monthMidnightOT=0;
  let monthHolidayLegal=0, monthHolidayNonLegal=0, totalActual=0;
  const weeks = [];

  for (const [wkStart, wkData] of Object.entries(byWeek).sort()) {
    const endDt = new Date(wkStart);
    endDt.setDate(endDt.getDate() + 6);
    const wkEnd = endDt.toISOString().slice(0,10);

    const { startDate, endDate } = getPayPeriod(year, month);

    // （週全体の40h判定は attributeWeeklyOT 内で日別に累積計算する）

    // 当月期間内の日だけ（深夜・休日・表示用実働は当月分のみ）
    let wkActualMins=0, wkDailyOTMins=0, wkMidnightMins=0, wkMidnightOTMins=0;
    let wkHolidayLegalMins=0, wkHolidayNonLegalMins=0;

    for (const d of wkData.days) {
      if (d.date < startDate || d.date > endDate) continue;
      wkActualMins          += Math.round((d.actual       ||0) * 60);
      wkDailyOTMins         += Math.round((d.dailyOT      ||0) * 60);
      wkMidnightMins        += Math.round((d.midnight     ||0) * 60);
      wkMidnightOTMins      += Math.round((d.midnightOT   ||0) * 60);
      wkHolidayLegalMins    += Math.round((d.holidayLegal ||0) * 60);
      wkHolidayNonLegalMins += Math.round((d.holidayNonLegal||0) * 60);
      if (d.holiday && !d.holidayLegal && !d.holidayNonLegal) wkHolidayNonLegalMins += Math.round((d.holiday||0) * 60);
    }
    // 分単位 → h変換
    const wkActual          = wkActualMins          / 60;
    const wkDailyOT         = wkDailyOTMins         / 60;
    const wkMidnight        = wkMidnightMins        / 60;
    const wkMidnightOT      = wkMidnightOTMins      / 60;
    const wkHolidayLegal    = wkHolidayLegalMins    / 60;
    const wkHolidayNonLegal = wkHolidayNonLegalMins / 60;

    // 週40h超残業：週全日の合計で判定（法的に正しい）
    // 週40h超残業：週全日を通しで「日」に帰属させ、当月給与期間内の日の分のみ計上する。
    // 【旧方式のバグ】期末マタギは全額翌月送り／期首マタギは実働比按分という非対称な
    // 設計だったため、翌月側では按分分しか受け取れず差額が計上漏れになっていた。
    // 日別帰属方式なら「累計40hを超えた日が属する給与月」に全額計上され、月をまたいでも
    // 合計が必ず週の法定残業と一致する。
    const otByDate = attributeWeeklyOT(wkData.days);
    let wkWeekOTMins = 0;
    for (const dDate in otByDate) {
      if (dDate >= startDate && dDate <= endDate) wkWeekOTMins += otByDate[dDate];
    }
    const wkOT = wkDailyOT + wkWeekOTMins / 60;
    monthOT              += (wkDailyOTMins + wkWeekOTMins) / 60;
    monthDailyOT         += wkDailyOTMins         / 60;
    monthWeekOT          += wkWeekOTMins           / 60;
    monthMidnight        += wkMidnightMins         / 60;
    monthMidnightOT      += wkMidnightOTMins       / 60;
    monthHolidayLegal    += wkHolidayLegalMins     / 60;
    monthHolidayNonLegal += wkHolidayNonLegalMins  / 60;
    const daysInPeriod = wkData.days.filter(d => isInPayPeriod(d.date, year, month)).length;

    const actualInPeriod = wkData.days
      .filter(d => isInPayPeriod(d.date, year, month))
      .reduce((s,d) => s + Math.round((d.actual||0) * 60), 0); // 分単位で集計
    totalActual += actualInPeriod;

    weeks.push({ start:wkStart, end:wkEnd, actual:wkActual,
      dailyOT:wkDailyOT, weekOT:wkWeekOTMins/60, overtime:wkOT,
      midnight:wkMidnight, midnightOT:wkMidnightOT,
      holidayLegal:wkHolidayLegal, holidayNonLegal:wkHolidayNonLegal, daysInPeriod });
  }

  // 分単位精度でhに変換（×60/60で誤差なし）
  const rm = v => Math.round(v * 60) / 60;
  return {
    weeks,
    monthOT:              rm(monthOT),
    monthDailyOT:         rm(monthDailyOT),
    monthWeekOT:          rm(monthWeekOT),
    monthMidnight:        rm(monthMidnight),
    monthMidnightOT:      rm(monthMidnightOT),
    monthHolidayLegal:    rm(monthHolidayLegal),
    monthHolidayNonLegal: rm(monthHolidayNonLegal),
    monthHoliday:         rm(monthHolidayLegal + monthHolidayNonLegal),
    totalActual:          totalActual / 60, // 分単位集計→h変換（誤差なし）
  };
}

// 給与計算期間（前月21日〜当月20日）＋週マタギのため前後1週間を含む打刻を取得
// punchOut から midnight/dailyOT をリアルタイム再計算（Firebase保存値の精度誤差を上書き）
// 両店マージ済みレコード（_merged:true）はactualが既に合算済みなのでスキップ
// 【追加 R8.10.9】この日付以降の勤怠は、深夜時間を「出退勤の全区間×22時〜5時の重なり−休憩」で、
//   法定休日を「チェック＝その日の実働全体」で計算する（2026年10月支給分の初日）。
//   それより前の日は支払時の計算を再現するため従来ロジックのまま。
const ATT_FIX_FROM_DATE = '2026-09-21';

// 法定休日・法定外休日のチェック（1/true）を時間に置き換える。
//   従来は 1（チェック値）をそのまま「1時間」として集計しており、法定休日に8時間働いても
//   1時間分の35%しか付かなかった。法定休日労働は時間外（日8h超）とは別枠で35%のため、
//   その日の日8h超・深夜残業は0にする（深夜の+25%は深夜手当で別途加算）。
function applyHolidayHours(rec) {
  const out = { ...rec };
  const act = out.actual || 0;
  if (out.holidayLegal) {
    out.holidayLegal = act;
    out.dailyOT = 0;
    out.midnightOT = 0;
  }
  if (out.holidayNonLegal) out.holidayNonLegal = act;
  return out;
}

function recomputeRec(rec, dateStr) {
  if (rec._merged) return rec; // マージ済みは再計算しない
  const fix = !!dateStr && dateStr >= ATT_FIX_FROM_DATE;
  // 打刻キー正規化（timecard は 'in'/'out'、手動入力は 'punchIn'/'punchOut'）
  if (!rec.punchIn  && rec.in)  rec = { ...rec, punchIn:  rec.in  };
  if (!rec.punchOut && rec.out) rec = { ...rec, punchOut: rec.out };
  // ゼロパディング：'7:48' → '07:48'（input[type=time]はHH:mm形式が必要）
  const _padT = t => t && /^\d:\d\d$/.test(t) ? '0'+t : t;
  rec = { ...rec, punchIn: _padT(rec.punchIn), punchOut: _padT(rec.punchOut) };
  if (!rec.punchIn || !rec.punchOut) return fix ? applyHolidayHours(rec) : rec;
  // punchIn === punchOut（00:00/00:00など）は無効データとして返す
  if (rec.punchIn === rec.punchOut) return { ...rec, actual: 0, midnight: 0, dailyOT: 0, midnightOT: 0 };
  const toMins = t => { const [h,m] = t.split(':').map(Number); return h*60+m; };

  // actual を punchIn/punchOut/breaks から再計算（休憩変更を反映）
  const inMins  = toMins(rec.punchIn);
  let   outMins = toMins(rec.punchOut);
  if (outMins <= inMins) outMins += 24 * 60; // 日またぎ
  const breakMins = (rec.breaks || []).reduce((s, b) => s + (b.minutes || 0), 0);
  const netMins   = Math.max(0, outMins - inMins - breakMins);
  const actual    = Math.round(netMins) / 60;

  // 深夜・残業を再計算
  let midnightMins = 0;
  if (fix) {
    // 【修正 R8.10.9】従来は退勤時刻だけで判定しており、①5時前の早朝出勤 ②22時以降の出勤
    //   ③深夜帯の休憩 が正しく扱えなかった。出退勤区間と深夜帯の重なりから深夜帯の休憩を引く。
    const NIGHT = [[0, 300], [1320, 1740], [2760, 3180]]; // 0-5時, 22-翌5時, 翌22-翌々5時
    const ov = (a1, a2) => NIGHT.reduce((t, [n1, n2]) => t + Math.max(0, Math.min(a2, n2) - Math.max(a1, n1)), 0);
    midnightMins = ov(inMins, outMins);
    for (const b of (rec.breaks || [])) {
      if (!b || !b.start || !b.end) continue;
      let bs = toMins(_padT(b.start)), be = toMins(_padT(b.end));
      if (bs < inMins) bs += 1440;
      if (be <= bs) be += 1440;
      midnightMins -= ov(Math.max(bs, inMins), Math.min(be, outMins));
    }
    midnightMins = Math.max(0, midnightMins);
  } else {
    const rawOut = toMins(rec.punchOut);
    if (rawOut >= 22*60) midnightMins = rawOut - 22*60;
    else if (rawOut < 5*60) midnightMins = rawOut + 2*60;
  }
  const midnight    = Math.round(midnightMins) / 60;
  const dailyOTMins = Math.max(0, netMins - 480);
  const dailyOT     = dailyOTMins / 60;
  const midnightOT  = Math.min(midnight, dailyOT);
  const out = { ...rec, actual, midnight, dailyOT, midnightOT };
  return fix ? applyHolidayHours(out) : out;
}

// ============================================================
// 【追加 R8.12.5】賄いの有無
// 打刻キオスクが timecard/{支給月}/{empKey}/{日付}/makanai に true/false を保存する。
// 未記録は undefined（集計では「なし」扱い）。給与控除には使わず記録・集計のみ。
// 両店スタッフは _enya/_marco キーで別々に記録される。
// ============================================================
function makanaiPayYM(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  let yy = y, mm = d >= 21 ? m + 1 : m;
  if (mm > 12) { mm = 1; yy++; }
  return `${yy}-${String(mm).padStart(2, '0')}`;
}
// 戻り値: true（あり）/ false（なし）/ undefined（未記録）
function getMakanai(empId, dateStr) {
  const mon = timecardLive[makanaiPayYM(dateStr)] || {};
  const rec = (mon[empId] || mon[String(empId)] || {})[dateStr];
  if (!rec || typeof rec.makanai !== 'boolean') return undefined;
  return rec.makanai;
}
// 管理画面からの修正。打刻データと同じ場所に書く（出退勤の値には触れない）
function setMakanaiAdmin(empId, dateStr, val) {
  const ym = makanaiPayYM(dateStr);
  const ref = db.ref(`timecard/${ym}/${empId}/${dateStr}`);
  if (val === undefined || val === null) {
    return ref.update({ makanai: null, makanaiTs: null, makanaiBy: null });
  }
  return ref.update({ makanai: !!val, makanaiTs: Date.now(), makanaiBy: 'admin' });
}

// ============================================================
// 【追加 R8.12.5】賄い担当ローテーション（本店のみ）
// 青木(1)→小沼(3)→勘田(10) を1日ごとに順番に回す。店休日（毎週木曜＋臨時休業日）は数えない。
// 起点：2026-12-05 = 青木。設定は Firebase payroll/makanaiDuty（未設定なら下の既定値）。
// 打刻キオスク（timecard/index.html）にも同じ計算があるので、変更時は両方を直すこと。
// ============================================================
const MAKANAI_DUTY_DEFAULT = {
  members:     [1, 3, 10],      // 順番（従業員id）
  anchorDate:  '2026-12-05',    // この日が members[0] の担当
  closedDows:  [4],             // 毎週の店休日 0=日…4=木
  closedDates: {},              // 臨時休業日 { 'YYYY-MM-DD': true }
};
let makanaiDutyCfg = { ...MAKANAI_DUTY_DEFAULT };

function isHontenClosed(dateStr, cfg = makanaiDutyCfg) {
  const dow = new Date(dateStr + 'T00:00:00').getDay();
  return (cfg.closedDows || []).includes(dow) || !!(cfg.closedDates || {})[dateStr];
}
// 戻り値: 担当の従業員id／店休日は null
function getMakanaiDutyId(dateStr, cfg = makanaiDutyCfg) {
  const members = cfg.members || [];
  if (!members.length || isHontenClosed(dateStr, cfg)) return null;
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const a = new Date(cfg.anchorDate + 'T00:00:00');
  const t = new Date(dateStr + 'T00:00:00');
  const step = t >= a ? 1 : -1;
  let n = 0; // 起点から数えた営業日の数（起点の日＝0）
  for (const d = new Date(a); ymd(d) !== dateStr; d.setDate(d.getDate() + step)) {
    const next = new Date(d); next.setDate(next.getDate() + step);
    if (!isHontenClosed(ymd(next), cfg)) n += step;
  }
  return members[((n % members.length) + members.length) % members.length];
}
function getMakanaiDutyName(dateStr) {
  const id = getMakanaiDutyId(dateStr);
  if (id === null) return '';
  const emp = (employees || []).find(e => String(e.id) === String(id));
  return emp ? emp.name : `id${id}`;
}
function setHontenClosedDate(dateStr, closed) {
  return FB.makanaiDuty().child('closedDates').child(dateStr).set(closed ? true : null);
}

function getExtendedDailyList(empId, year, month, noMerge) {
  const list = [];
  const { startDate, endDate } = getPayPeriod(year, month);

  // 週マタギのため、給与期間の前後1週間（7日）だけを取得範囲とする
  const start = new Date(startDate);
  const end   = new Date(endDate);
  const rangeStart = new Date(start); rangeStart.setDate(rangeStart.getDate() - 6);
  const rangeEnd   = new Date(end);   rangeEnd.setDate(rangeEnd.getDate() + 6);

  // スキャン対象月を絞る（前月・当月・翌月の3ヶ月だけ）
  const prev = month === 1 ? [year-1, 12] : [year, month-1];
  const next = month === 12 ? [year+1, 1] : [year, month+1];
  const monthsToScan = [prev, [year, month], next];

  // 両店スタッフ判定：empIdが '_enya' or '_marco' 形式か
  // noMerge=true の場合（勤怠入力ページなど店舗ごとに完全に独立させたい画面）は
  // 旧キー互換読み込み・パートナー店舗マージを行わず、自分のキーのデータのみ返す
  const bothStore = isBothStoreId(empId) && !noMerge;
  const baseId    = bothStore ? getBaseId(empId) : null;
  // 両店の場合、もう片方のキーを求める
  const partnerKey = bothStore
    ? (String(empId).includes('_enya') ? `${baseId}_marco` : `${baseId}_enya`)
    : null;

  for (const [y,m] of monthsToScan) {
    const ym = getYM(y,m);

    // 【旧キー互換】両店スタッフの場合、数値IDのデータも読む（店舗選択導入前のデータ）
    // _enya/_marco どちらから見ても旧データは表示する
    if (bothStore) {
      const oldData = (attendance[ym] && (attendance[ym][baseId] || attendance[ym][String(baseId)])) || {};
      for (const [date, rec] of Object.entries(oldData)) {
        const d = new Date(date);
        if (d < rangeStart || d > rangeEnd) continue;
        const existing = list.findIndex(r=>r.date===date);
        if (existing === -1) {
          list.push({ date, ...recomputeRec(rec, date), _legacy: true });
        } else if (rec.source === 'manual') {
          list[existing] = { date, ...recomputeRec(rec, date), _legacy: true };
        }
      }
    }

    const empData = (attendance[ym] && attendance[ym][empId]) || {};
    for (const [date, rec] of Object.entries(empData)) {
      const d = new Date(date);
      if (d < rangeStart || d > rangeEnd) continue;

      const existing = list.findIndex(r=>r.date===date);
      if (existing === -1) {
        list.push({ date, ...recomputeRec(rec, date) });
      } else if (rec.source === 'manual') {
        list[existing] = { date, ...recomputeRec(rec, date) };
      } else if ((rec.source === 'csv' || rec.source === 'timecard') && list[existing].source !== 'manual') {
        list[existing] = { date, ...recomputeRec(rec, date) };
      }
    }

    // 両店スタッフ：パートナー（もう片方の店）の同日データをマージ
    if (bothStore && partnerKey) {
      const partnerData = (attendance[ym] && attendance[ym][partnerKey]) || {};
      for (const [date, partnerRec] of Object.entries(partnerData)) {
        const d = new Date(date);
        if (d < rangeStart || d > rangeEnd) continue;

        const existing = list.findIndex(r=>r.date===date);
        const pRec = recomputeRec(partnerRec, date);

        if (existing === -1) {
          list.push({ date, ...pRec });
        } else if (list[existing]._legacy) {
          // 旧データしかない日に新キーのデータが来たら新キーで上書き
          list[existing] = { date, ...pRec };
        } else {
          // 同日に両店の新キーデータがある → 合算
          const myRec = list[existing];
          const mergedActualMins = Math.round((myRec.actual||0)*60) + Math.round((pRec.actual||0)*60);
          const mergedMidnightMins = Math.round((myRec.midnight||0)*60) + Math.round((pRec.midnight||0)*60);
          // 【追加 R8.10.9】どちらかの店で法定休日チェックがあれば、合算実働の全体を法定休日労働とする
          const _holFix  = date >= ATT_FIX_FROM_DATE;
          const _holL    = _holFix && (myRec.holidayLegal || pRec.holidayLegal);
          const _holNL   = _holFix && (myRec.holidayNonLegal || pRec.holidayNonLegal);
          const mergedDailyOTMins = _holL ? 0 : Math.max(0, mergedActualMins - 480);
          const mergedMidnightOT = Math.min(mergedMidnightMins/60, mergedDailyOTMins/60);
          list[existing] = {
            date,
            actual:     mergedActualMins / 60,
            dailyOT:    mergedDailyOTMins / 60,
            midnight:   mergedMidnightMins / 60,
            midnightOT: mergedMidnightOT,
            breaks: [...(myRec.breaks||[]), ...(pRec.breaks||[])],
            breakMins: (myRec.breakMins||0) + (pRec.breakMins||0),
            punchIn:  myRec.punchIn  || pRec.punchIn,
            punchOut: myRec.punchOut || pRec.punchOut,
            source: myRec.source === 'manual' || pRec.source === 'manual' ? 'manual' : 'timecard',
            ...(_holL  ? { holidayLegal: mergedActualMins / 60 } : {}),
            ...(_holNL ? { holidayNonLegal: mergedActualMins / 60 } : {}),
            _merged: true,
          };
        }
      }
    }

    // 【追加 R8.7.26】打刻キオスク(timecard/)のライブ打刻を補完表示。
    // 優先順位: payroll/attendance の既存レコード（手動編集・取込済み）＞ ライブ打刻。
    // 既にその日付のレコードがある場合は追加しない（二重計上防止）。
    // 両店スタッフはキオスクが素の数値IDで打刻するため baseId で参照する。
    {
      const liveKey  = bothStore ? baseId : empId;
      const liveData = (timecardLive[ym] && (timecardLive[ym][liveKey] || timecardLive[ym][String(liveKey)])) || {};
      for (const [date, rec] of Object.entries(liveData)) {
        const d = new Date(date);
        if (d < rangeStart || d > rangeEnd) continue;
        if (!rec || !rec.in) continue;
        if (rec.in === rec.out) continue; // 無効データ
        if (list.findIndex(r => r.date === date) !== -1) continue;
        list.push({ date, ...recomputeRec({ ...rec, source: 'timecard', _live: true }, date) });
      }
    }
  }
  return list.sort((a,b)=>a.date.localeCompare(b.date));
}

// 月次サマリ取得（週マタギ計算込み・給与計算期間基準）
function getMonthSummary(empId, year, month, noMerge) {
  const extended = getExtendedDailyList(empId, year, month, noMerge);
  const result = calcWeeklyOT(extended, year, month);

  // 勤怠入力ページと一致させるため 期間内の日を直接合算
  const { startDate, endDate } = getPayPeriod(year, month);
  const start = new Date(startDate);
  const end   = new Date(endDate);

  // empMapを構築（recomputeRec済みのextendedから）
  const empMap = {};
  for (const d of extended) empMap[d.date] = d;

  let sumActualMins = 0, sumDailyOTMins = 0;
  let sumMidnightMins = 0, sumMidnightOTMins = 0;
  let sumHolidayLegalMins = 0, sumHolidayNonLegalMins = 0;
  let workDays = 0, paidDays = 0, absentDays = 0, lateDays = 0;

  for (let dt = new Date(start); dt <= end; dt.setDate(dt.getDate()+1)) {
    const d = empMap[dt.toISOString().slice(0,10)] || {};
    sumActualMins          += Math.round((d.actual          ||0) * 60);
    sumDailyOTMins         += Math.round((d.dailyOT         ||0) * 60);
    sumMidnightMins        += Math.round((d.midnight        ||0) * 60);
    sumMidnightOTMins      += Math.round((d.midnightOT      ||0) * 60);
    sumHolidayLegalMins    += Math.round((d.holidayLegal    ||0) * 60);
    sumHolidayNonLegalMins += Math.round((d.holidayNonLegal ||0) * 60);
    if (d.actual > 0) workDays++;
    if (d.paidLeave) paidDays++; // 勤怠入力のチェック（後方互換）
    if (d.absent) absentDays++;
    if (d.late > 0) lateDays++;
  }

  // 有給管理簿の取得記録を優先してpaidDaysを上書き
  // paidLeave[empId].used の日付が給与期間内にあればカウント
  const baseEmpId = isBothStoreId(empId) ? getBaseId(empId) : empId;
  const plRecord = paidLeave[baseEmpId] || paidLeave[String(baseEmpId)] || {};
  const usedInPeriod = (plRecord.used || []).filter(u => u.date >= startDate && u.date <= endDate);
  if (usedInPeriod.length > 0) {
    paidDays = usedInPeriod.reduce((s, u) => s + (u.days || 1), 0);
  }

  const totalActual      = sumActualMins          / 60;
  const monthDailyOT     = sumDailyOTMins         / 60;
  const monthMidnight    = sumMidnightMins        / 60;
  const monthMidnightOT  = sumMidnightOTMins      / 60;
  const monthHolidayLegal    = sumHolidayLegalMins    / 60;
  const monthHolidayNonLegal = sumHolidayNonLegalMins / 60;
  // 週超残業 = calcWeeklyOTの総残業 - 直接合算の日超（勤怠入力ページと同じ計算）
  const monthWeekOT      = Math.max(0, result.monthOT - monthDailyOT);
  const monthOT          = monthDailyOT + monthWeekOT;

  return {
    ...result,
    totalActual, monthOT, monthDailyOT, monthWeekOT,
    monthMidnight, monthMidnightOT,
    monthHolidayLegal, monthHolidayNonLegal,
    monthHoliday: monthHolidayLegal + monthHolidayNonLegal,
    workDays, paidDays, absentDays, lateDays
  };
}

// ============================================================
// 目標総支給 差額の精算（9月・3月支給でまとめ払い）
// ------------------------------------------------------------
//   2026年8月支給分から、交通費調整を廃止し、目標総支給までの差額を
//   各月 targetShortfall として積み立て、9月・3月支給でまとめて支払う。
//   ・9月精算の対象期間 : 同年4月〜9月支給
//   ・3月精算の対象期間 : 前年10月〜当年3月支給
//   （新モード開始が2026年8月支給のため、初回2026年9月精算は
//     4〜7月に差額が存在せず、実質8月・9月の2か月分になる）
//   ・精算月S自身の差額も、そのSの精算に含める（当月上乗せで支払い）
// ============================================================
const SHORTFALL_START_YM = 202608; // 差額積立の開始（支給月）

// 【追加 R8.8】差額精算の対象スタッフ（社員ID）。ここに載っている月給者だけが
//   交通費調整の廃止＋目標差額の賞与精算の対象になる。対象を変える時はこの配列を編集する。
//   現状: 青木(1)・原(2)・小沼(3)・圷(25)
//   【修正 R8.8】旧[1,2,3,22]は誤り。id:22は澤さん（パート・時給・差額精算対象外）、
//   圷さんの正しいIDは25。人違いにより圷が対象から漏れ旧方式（交通費張付き）に落ちていた。
const SHORTFALL_TARGET_IDS = [1, 2, 3, 25];

// 【追加 R8.10.9】従業員マスタの月別履歴（マスタ編集は「適用開始月」以降にだけ効く）
//   payroll/employeeHistory/{社員ID}/{'YYYY-MM'} に、その月から有効な給与関連項目を保存する。
//   各月の計算は「その月以前で最も新しい適用開始月」の内容を使う。'2000-01' は初回編集前の状態
//   （＝それより前のすべての月）。履歴の無いスタッフは従来どおりマスタの値を使う。
//   月キーは給与計算月（'2026-10' = 2026/9/21〜10/20）。
const EMP_HIST_FIELDS = [
  'type','dept','payType','baseSalary','hourlyWage',
  'commute','commuteType','commutePerDay','commuteKm',
  'positionAllowance','fixedOTHours','targetGross','dependents',
  'shakai','koyo','chutaikyo','chutaikyoAmount','tax','juminzei','hyojunHoshu',
  'birthDate','monthlyHours',
  // 【追加 R8.10.16】控除額の固定値（空欄＝自動計算）
  'kenpoFixed','koseiFixed','shienkinFixed','koyoFixed','incomeTaxFixed',
];
// 【追加 R8.10.16】従業員マスタで直接入力する控除額（月額）。
//   値が数値なら計算値の代わりにその額を控除する（0も「0円で固定」として有効）。
//   null/未設定なら従来どおり自動計算。住民税(juminzei)は従来から固定額入力。
//   月別履歴（employeeHistory）に載るため、適用開始月より前の月は変わらない。
const DEDUCTION_FIXED_FIELDS = ['kenpoFixed','koseiFixed','shienkinFixed','koyoFixed','incomeTaxFixed'];
function hasFixedDeduction(v) {
  return v !== null && v !== undefined && v !== '' && !isNaN(Number(v));
}
function pickEmpHistFields(e) {
  const o = {};
  for (const f of EMP_HIST_FIELDS) if (e && e[f] !== undefined) o[f] = e[f];
  // 控除額の固定値は「未設定」も状態として持つ（null。Firebaseでは項目なしとして保存される）
  for (const f of DEDUCTION_FIXED_FIELDS) if (!hasFixedDeduction(o[f])) o[f] = null;
  return o;
}
// 今日が属する給与計算月（21日以降は翌月分）
function currentPayrollYm(d) {
  d = d || new Date();
  let y = d.getFullYear(), m = d.getMonth() + 1;
  if (d.getDate() > 20) { m++; if (m > 12) { m = 1; y++; } }
  return `${y}-${String(m).padStart(2,'0')}`;
}
// その月に有効なマスタ内容を emp に重ねて返す（id・氏名・店舗などはそのまま）
function resolveEmpForMonth(emp, year, month) {
  if (!emp) return emp;
  const ym = `${year}-${String(month).padStart(2,'0')}`;
  if (emp._histFor === ym) return emp;
  const hist = employeeHistory[String(getBaseId(emp.id))];
  if (!hist) return emp;
  let best = null;
  for (const k of Object.keys(hist)) {
    if (k <= ym && (best === null || k > best)) best = k;
  }
  if (best === null) return emp;
  // 【追加 R8.10.16】控除額の固定値は履歴に無ければ「自動計算」。マスタの最新値が
  //   過去月（固定値を入れる前の履歴）に漏れないよう、いったん null で上書きしてから履歴を重ねる。
  const nulls = {};
  for (const f of DEDUCTION_FIXED_FIELDS) nulls[f] = null;
  return Object.assign({}, emp, nulls, hist[best], { _histFor: ym });
}

// 【追加 R8.10.16】控除額の固定値を計算結果に適用する（calcSalary 内で使用）
//   社保・雇保は「加入」のときだけ適用。所得税は業務委託以外に適用。
function applyFixedDeductions(emp, d) {
  if (emp.shakai === '加入') {
    if (hasFixedDeduction(emp.kenpoFixed))    d.kenpo    = Number(emp.kenpoFixed);
    if (hasFixedDeduction(emp.koseiFixed))    d.kosei    = Number(emp.koseiFixed);
    if (hasFixedDeduction(emp.shienkinFixed)) d.shienkin = Number(emp.shienkinFixed);
  }
  if (emp.koyo === '加入' && hasFixedDeduction(emp.koyoFixed)) d.koyoHoken = Number(emp.koyoFixed);
  return d;
}
// 明細の表示用：どの控除がマスタ固定額か（料率の表記を出し分ける）
function fixedDeductionFlags(emp) {
  const sh = emp.shakai === '加入', ky = emp.koyo === '加入';
  return {
    kenpo:     sh && hasFixedDeduction(emp.kenpoFixed),
    kosei:     sh && hasFixedDeduction(emp.koseiFixed),
    shienkin:  sh && hasFixedDeduction(emp.shienkinFixed),
    koyoHoken: ky && hasFixedDeduction(emp.koyoFixed),
    incomeTax: fixedIncomeTax(emp) !== null,
  };
}
function fixedIncomeTax(emp) {
  return (emp.type !== '業務委託' && hasFixedDeduction(emp.incomeTaxFixed)) ? Number(emp.incomeTaxFixed) : null;
}
// マスタ保存時に履歴を書く。初回は編集前の状態を '2000-01' として残す。
//   適用開始月より後の履歴がある場合は、今回変更した項目だけそちらにも反映する。
function buildEmpHistoryUpdate(id, before, after, effYm) {
  const hist = employeeHistory[String(id)] || {};
  const upd = {};
  const beforeF = pickEmpHistFields(before), afterF = pickEmpHistFields(after);
  if (Object.keys(hist).length === 0) upd['2000-01'] = beforeF;
  const changed = {};
  for (const f of EMP_HIST_FIELDS) {
    if (JSON.stringify(beforeF[f]) !== JSON.stringify(afterF[f]) && afterF[f] !== undefined) changed[f] = afterF[f];
  }
  // 適用開始月のスナップショット = 直前の有効内容 + 今回の変更
  let prev = null;
  for (const k of Object.keys(hist)) if (k <= effYm && (prev === null || k > prev)) prev = k;
  const baseSnap = prev !== null ? hist[prev] : beforeF;
  upd[effYm] = Object.assign({}, baseSnap, changed);
  for (const k of Object.keys(hist)) {
    if (k > effYm) upd[k] = Object.assign({}, hist[k], changed);
  }
  return { upd, changed };
}

// 【追加 R8.10.13】時給改定の履歴修正
//   月別履歴の仕組み（R8.10.9）より前に時給を書き換えた場合や、古いJSがブラウザに
//   キャッシュされたまま編集した場合は履歴が作られず、過去月まで新時給で計算される。
//   「改定前の時給・改定後の時給・適用開始月」から履歴を作り直し、過去月を旧時給に戻す。
//   ・適用開始月より前の履歴（'2000-01' 含む）はすべて 時給=改定前 にする
//   ・適用開始月の履歴は 時給=改定後 にする（無ければ直前の内容をもとに作る）
//   ・適用開始月より後の履歴は触らない
//   【修正 R8.10.24】マスタの給与形態を「月給」に変えたスタッフ（例：時給→月給へ切替）も
//   扱えるよう、適用開始月より前は 給与形態=時給 にそろえる。適用開始月は、その月に
//   有効な内容（月給ならそのまま）を固定して残し、newWage が null なら時給は変えない。
function buildWageRepairUpdate(emp, oldWage, newWage, effYm) {
  const id = String(getBaseId(emp.id));
  const hist = employeeHistory[id] || {};
  const [ey, em] = effYm.split('-').map(Number);
  // 修正前の時点で適用開始月に有効だった内容（これを適用開始月以降の基準として残す）
  const effSnap = hist[effYm] || pickEmpHistFields(resolveEmpForMonth(emp, ey, em));
  const past = { hourlyWage: oldWage, payType: '時給' };
  const upd = {};
  if (!hist['2000-01']) upd['2000-01'] = Object.assign({}, pickEmpHistFields(emp), past);
  for (const k of Object.keys(hist)) {
    if (k < effYm) upd[k] = Object.assign({}, hist[k], past);
  }
  upd[effYm] = Object.assign({}, effSnap, newWage ? { hourlyWage: newWage } : {});
  return upd;
}
// その月に有効な給与形態・時給・基本給
function getPayForMonth(emp, ym) {
  const [y, m] = ym.split('-').map(Number);
  const r = resolveEmpForMonth(emp, y, m);
  return { payType: r.payType, hourlyWage: r.hourlyWage || 0, baseSalary: r.baseSalary || 0 };
}
// その月に有効な時給（履歴反映後）
function getWageForMonth(emp, ym) {
  const [y, m] = ym.split('-').map(Number);
  return resolveEmpForMonth(emp, y, m).hourlyWage || 0;
}

// 【追加 R8.10】基本給の月別履歴（最低賃金改定 R8.10.18 = 1,136円 対応）
//   マスタの baseSalary は1つしか持てず、書き換えると過去月の再計算（明細再印刷・
//   賃金台帳・差額精算）まで新額で計算し直されてしまう。そこで「適用開始月 → 基本給」
//   の履歴を持ち、各月はその月以前で最も新しい適用開始月の額を使う。
//   月キーは給与計算月（'2026-10' = 2026/9/21〜10/20 の期間）。
//   '2000-01' は「改定前のすべての月」を表す（過去月を従来額のまま固定するため）。
//   履歴の無いスタッフ・履歴より前の月はマスタの baseSalary を使う。
//   次回改定時はここに新しい適用開始月を追記する（マスタも同額に更新してよい）。
const BASE_SALARY_HISTORY = {
  1:  { '2000-01': 190000, '2026-10': null }, // 青木
  2:  { '2000-01': 190000, '2026-10': null }, // 原
  3:  { '2000-01': 190000, '2026-10': null }, // 小沼
  25: { '2000-01': 190000, '2026-10': null }, // 圷
};
// 【修正 R8.10.9】値が null の月は「従業員マスタ（月別履歴）の基本給を使う」の意味。
//   10月以降は従業員マスタの編集（適用開始月つき）で基本給を管理する。
// 返り値: その月に有効な { base, key }（履歴なし・該当なしは key=null でマスタ値）
function getEffectiveBaseSalaryEntry(emp, year, month) {
  const hist = BASE_SALARY_HISTORY[getBaseId(emp && emp.id)];
  if (!hist) return { base: emp.baseSalary, key: null };
  const ym = `${year}-${String(month).padStart(2,'0')}`;
  let best = null;
  for (const k of Object.keys(hist)) {
    if (k <= ym && (best === null || k > best)) best = k;
  }
  if (best === null) return { base: emp.baseSalary, key: null };
  return { base: hist[best] === null ? emp.baseSalary : hist[best], key: best };
}
// 【追加 R8.10.7】月給者の残業単価の月別履歴（基本給履歴と同じキー・同じ探し方）。
//   ～2026年9月支給分：¥1,097（実際の支払単価）／
//   2026年10月～：¥1,151（200,000÷173.8）。ここに無いスタッフ・月は 基本給÷173.8 で算出。
const OT_RATE_HISTORY = {
  1:  { '2000-01': 1097, '2026-10': null }, // 青木
  2:  { '2000-01': 1097, '2026-10': null }, // 原
  3:  { '2000-01': 1097, '2026-10': null }, // 小沼
  25: { '2000-01': 1097, '2026-10': null }, // 圷
};
// 【修正 R8.10.9】null の月は 基本給÷173.8（円未満四捨五入）。200,000 → ¥1,151。
function getEffectiveOTRate(emp, year, month) {
  const hist = OT_RATE_HISTORY[getBaseId(emp && emp.id)];
  if (!hist) return null;
  const ym = `${year}-${String(month).padStart(2,'0')}`;
  let best = null;
  for (const k of Object.keys(hist)) {
    if (k <= ym && (best === null || k > best)) best = k;
  }
  return best === null ? null : hist[best];
}
function getEffectiveBaseSalary(emp, year, month) {
  return getEffectiveBaseSalaryEntry(emp, year, month).base;
}

// 【追加 R8.10】固定残業代の下限保証を、目標総支給の履歴がある月にも適用する開始月。
//   従来は月別targetGrossHistoryがある月に fixedOTHours を0に上書きしており、
//   労働条件通知書に「固定残業代40時間分」と記載があるのに、実残業が40h未満の月は
//   実績分しか残業代が計上されていなかった。過去月は実際の支払いどおりに再現する
//   必要があるため（賃金台帳・明細の整合）、修正はこの月以降のみに適用する。
//   過去月の不足分は未払賃金として別途精算する（社労士確認中）。
const FIXED_OT_GUARANTEE_FIX_YM = 202610;
function isShortfallTarget(emp) {
  const baseId = getBaseId(emp && emp.id); // 両店の _enya/_marco も本体IDに正規化
  return SHORTFALL_TARGET_IDS.includes(baseId);
}

// 精算月か？（3月・9月支給）
function isSettlementMonth(month) { return month === 3 || month === 9; }

// 精算月(year,month)が対象とする期間 [{y,m}...] を返す（Sを含む）
function settlementPeriod(year, month) {
  const out = [];
  let startY, startM, endY = year, endM = month;
  if (month === 9) { startY = year;     startM = 4;  }   // 4月〜9月
  else if (month === 3) { startY = year - 1; startM = 10; } // 前年10月〜3月
  else return out;
  let y = startY, m = startM;
  while (y < endY || (y === endY && m <= endM)) {
    const ym = y * 100 + m;
    if (ym >= SHORTFALL_START_YM) out.push({ y, m }); // 新モード開始前は差額なし＝除外
    m++; if (m > 12) { m = 1; y++; }
  }
  return out;
}

// 指定(emp,year,month)のその月単体の差額を返す（精算上乗せを含めない生の差額）
// 精算月は同じ月を複数回プローブするため、簡易メモ化して重い勤怠集計の反復を避ける。
// キャッシュは勤怠・目標総支給・給与調整が変わると無効化する必要があるため、
// invalidateShortfallCache() を Firebase 更新購読から呼ぶ。
//
// 【重要】手動の給与調整（salaryAdj: basePay/otPay/交通費等の上書き）は
//   差額の計算根拠に影響する。probe（calcSalary）は調整を適用しないため、
//   ここで調整を反映した実効値から差額を再計算する。
//   差額 = 目標総支給 − 調整後(基本給＋残業＋深夜＋法定休日) − 調整後交通費
let _shortfallCache = {};
function invalidateShortfallCache() { _shortfallCache = {}; }
function calcMonthShortfall(emp, year, month) {
  emp = resolveEmpForMonth(emp, year, month); // 【追加 R8.10.9】
  const key = `${emp.id}|${year}-${month}`;
  if (_shortfallCache[key] !== undefined) return _shortfallCache[key];

  // 対象スタッフ以外は差額精算なし
  if (!isShortfallTarget(emp)) { _shortfallCache[key] = 0; return 0; }

  // その月に目標総支給が設定された月給者でのみ差額が発生する
  const _ym = `${year}-${String(month).padStart(2,'0')}`;
  const monthlyTG = (targetGrossHistory[String(emp.id)] || {})[_ym];
  const targetGross = (monthlyTG !== undefined) ? monthlyTG : (emp.targetGross || 0);
  if (emp.payType !== '月給' || targetGross <= 0) { _shortfallCache[key] = 0; return 0; }

  // probe＝精算上乗せを含まない当月計算（交通費は実費のまま）
  const s = calcSalary(emp, year, month, { _shortfallProbe: true });

  // 手動調整を反映（差額に影響する支給項目のみ）
  const adj = getAdj(year, month, emp.id) || {};
  const basePay  = adj.basePay        !== undefined ? adj.basePay        : s.basePay;
  const otPay    = adj.otPay          !== undefined ? adj.otPay          : s.otPay;
  const midPay   = adj.midnightPay    !== undefined ? adj.midnightPay    : s.midnightPay;
  const holPay   = adj.holidayLegalPay!== undefined ? adj.holidayLegalPay: s.holidayLegalPay;
  const commute  = adj.commute        !== undefined ? adj.commute        : s.commute;

  const v = Math.max(0, targetGross - basePay - otPay - midPay - holPay - commute);
  _shortfallCache[key] = v;
  return v;
}

// 精算月(year,month)で支払うべき差額合計を返す
function calcSettlementPay(emp, year, month) {
  if (!isSettlementMonth(month)) return { total: 0, breakdown: [] };
  const period = settlementPeriod(year, month);
  let total = 0;
  const breakdown = [];
  for (const { y, m } of period) {
    const sf = calcMonthShortfall(emp, y, m);
    if (sf > 0) { total += sf; breakdown.push({ y, m, amount: sf }); }
  }
  return { total, breakdown };
}

// 【追加 R8.8-賞与】精算差額を「賞与」として支払うための金額・内訳を返す。
//   ・両店スタッフは目標総支給調整が _enya 側にあるため _enya の実効empで計算する
//   ・月給者のみ対象（役員報酬・業務委託・時給者は対象外）
//   ・9月精算＝当年4〜9月／3月精算＝前年10〜3月（開始2026年8月支給）
//   戻り値: { amount, breakdown:[{y,m,amount}] }
function calcSettlementBonus(emp, year, month) {
  if (!isSettlementMonth(month)) return { amount: 0, breakdown: [] };
  if (emp.payType !== '月給') return { amount: 0, breakdown: [] };
  if (!isShortfallTarget(emp)) return { amount: 0, breakdown: [] };
  const target = (emp.store === '両店')
    ? { ...emp, id: `${emp.id}_enya` }   // 目標総支給調整は本店側に乗る
    : emp;
  const st = calcSettlementPay(target, year, month);
  return { amount: st.total, breakdown: st.breakdown };
}

// 給与計算本体
// opts._shortfallProbe: true のとき、精算月の差額上乗せをスキップする
//   （精算額を求めるために各月を再計算する際の無限再帰防止）
function calcSalary(emp, year, month, opts) {
  opts = opts || {};
  emp = resolveEmpForMonth(emp, year, month); // 【追加 R8.10.9】その月のマスタ内容で計算

  // 月別targetGrossHistory を参照（マスタのtargetGrossより優先）
  const _ym = `${year}-${String(month).padStart(2,'0')}`;
  const _monthlyTG = (targetGrossHistory[String(emp.id)] || {})[_ym];
  if (_monthlyTG !== undefined) {
    // 【修正 R8.10】FIXED_OT_GUARANTEE_FIX_YM 以降は fixedOTHours を残す（固定残業代の下限保証を効かせる）。
    //   それより前の月は実際の支払いを再現するため従来どおり0に上書き。
    const _keepFixedOT = (year * 100 + month) >= FIXED_OT_GUARANTEE_FIX_YM;
    emp = Object.assign({}, emp, _keepFixedOT
      ? { targetGross: _monthlyTG }
      : { targetGross: _monthlyTG, fixedOTHours: 0 });
  }

  // 【追加 R8.10】その月に有効な基本給を適用（BASE_SALARY_HISTORY）。
  //   以降の基本給・残業単価・固定残業代・交通費調整・社保判定はすべてこの値を使う。
  //   【修正 R8.10】月給者でもマスタに hourlyWage（旧基本給ベースの残業単価、例 ¥1,097）が
  //   入っていると残業単価がそちらで固定され、基本給を上げても固定残業代が旧額のままになる。
  //   改定後の履歴（'2000-01' 以外）が効く月は、残業単価を新基本給÷月平均時間（円未満四捨五入）で
  //   計算し直す。'2000-01'（改定前）の月は従来の単価のまま＝過去の支払いを再現。
  //   【修正 R8.10.7】改定前（'2000-01'）の月もマスタの hourlyWage を使わず、その月の基本給から
  //   残業単価を算出する。マスタを新基本給（200,000）・新単価（¥1,151）に更新すると、過去月が
  //   基本給190,000のまま単価だけ¥1,151で計算されていた（正：190,000÷173.8＝¥1,093）。
  const _effEntry = getEffectiveBaseSalaryEntry(emp, year, month);
  if (_effEntry.key !== null && emp.payType === '月給') {
    //   【修正 R8.10.7】単価は OT_RATE_HISTORY を優先（9月以前¥1,097／10月～¥1,151）。
    const _rate = getEffectiveOTRate(emp, year, month);
    emp = Object.assign({}, emp, {
      baseSalary: _effEntry.base,
      hourlyWage: _rate !== null ? _rate : Math.round(_effEntry.base / (emp.monthlyHours || 173.8)),
    });
  }

  // fixedOTHours は targetGross を変えない（手動設定優先）
  // 残業代の下限保証として使用：実績残業代 < 固定残業代 の場合は固定残業代を保証
  // ※ 実際の下限保証はotPay計算後に適用（下記参照）

  // ── 役員：固定総支給のみ ──────────────────────────
  if (emp.payType === '役員報酬') {
    const grossTotal = emp.targetGross || 0;
    let kenpo = 0, kosei = 0, shienkin = 0;
    if (emp.shakai === '加入') {
      const s = calcShakai(grossTotal, emp.birthDate, emp.hyojunHoshu || 0, year, month);
      kenpo = s.kenpo; kosei = s.kosei; shienkin = s.shienkin;
    }
    ({ kenpo, kosei, shienkin } = applyFixedDeductions(emp, { kenpo, kosei, shienkin, koyoHoken: 0 }));
    const _fixTax = fixedIncomeTax(emp);
    const incomeTax      = _fixTax !== null ? _fixTax
      : calcIncomeTax(grossTotal - kenpo - kosei - shienkin, emp.dependents, emp.tax, year, month);
    const juminzei       = emp.juminzei || 0;
    const totalDeduction = kenpo + kosei + shienkin + incomeTax + juminzei;
    const netPay         = Math.round(grossTotal - totalDeduction);
    return {
      basePay: grossTotal, skillPay: 0, skillPayNote: '役員報酬（固定）',
      positionAllowancePay: 0, otPay: 0, midnightPay: 0,
      midnightOnlyPay: 0, midnightOTPay: 0,
      holidayLegalPay: 0, holidayNonLegalPay: 0, holidayPay: 0,
      commute: 0, commuteNote: '', grossTotal, kenpo, kosei, shienkin, koyoHoken: 0,
      incomeTax, juminzei, totalDeduction, netPay,
      kaigo: isKaigoTarget(emp.birthDate, year, month),
      _fixed: fixedDeductionFlags(emp),
      monthOT:0, monthDailyOT:0, monthWeekOT:0,
      monthMidnight:0, monthMidnightOT:0,
      monthHolidayLegal:0, monthHolidayNonLegal:0, monthHoliday:0,
      totalActual:0, workDays:0, paidDays:0, absentDays:0,
      hourlyBase:0, ot60under:0, ot60over:0,
    };
  }

  const summary = getMonthSummary(emp.id, year, month);
  const {
    monthOT, monthDailyOT, monthWeekOT,
    monthMidnight, monthMidnightOT,
    monthHolidayLegal, monthHolidayNonLegal,
    totalActual, workDays, paidDays, absentDays
  } = summary;

  // ── 両店スタッフの場合の特別処理 ──────────────────────
  // _enya側：両店合算のactual・残業を使い、残業代も全額計上する
  // _marco側：その店での実労働時間分の基本給のみ。残業代はゼロ（_enya側で計上済み）
  const isMarcoSide = String(emp.id).includes('_marco');
  const isEnyaSide  = String(emp.id).includes('_enya');

  // _marco側の「純粋な本人の労働時間」（合算前）を取得する
  // getExtendedDailyListはマージ済みのactualを返すので、
  // _marco自身のFirebaseデータから実際の労働時間を直接合算する
  let marcoOnlyActual = 0;
  let marcoOnlyWorkDays = 0;
  if (isMarcoSide) {
    const baseId = getBaseId(emp.id);
    const prev = month === 1 ? [year-1, 12] : [year, month-1];
    const next = month === 12 ? [year+1, 1] : [year, month+1];
    const { startDate, endDate } = getPayPeriod(year, month);
    for (const [y,m] of [prev, [year, month], next]) {
      const ym = getYM(y,m);
      // _marco新キーのデータのみ集計（旧キー＝数値IDのデータは本店側に計上するため除外）
      const marcoData = (attendance[ym] && attendance[ym][emp.id]) || {};
      for (const [date, rec] of Object.entries(marcoData)) {
        if (date < startDate || date > endDate) continue;
        const r = recomputeRec(rec, date);
        marcoOnlyActual += r.actual || 0;
        if (r.actual > 0) marcoOnlyWorkDays++;
      }
    }
  }

  let basePay = 0, hourlyBase = 0, baseHours = 0;

  if (emp.payType === '月給') {
    const MONTHLY_HOURS = emp.monthlyHours || 173.8;
    // 残業計算用時給：hourlyWageが設定されていればそれを優先、なければbaseSalary÷月平均時間
    hourlyBase = emp.hourlyWage > 0 ? emp.hourlyWage : emp.baseSalary / MONTHLY_HOURS;
    basePay = emp.baseSalary - absentDays * 8 * hourlyBase;
  } else {
    hourlyBase = emp.hourlyWage;
    if (isMarcoSide) {
      // _marco側：マルコでの実労働時間分のみ基本給計上（残業は_enya側で全額計上）
      baseHours = marcoOnlyActual;
      basePay = baseHours * hourlyBase;
    } else {
      // 通常 or _enya側：基本給＝所定内時間（実働−法定残業）×時給
      // 【修正 R8.7.12】従来は実働全時間×時給を基本給とし、さらに残業手当で
      // 125%/150%を全額支給していたため、残業時間に225%を支払う二重計上だった。
      // 残業時間分の100%＋割増は残業手当側で全額支給するため、基本給から除外する。
      // ※法定休日（木曜）の時間はmonthOTに含まれない＝100%分は基本給に残り、
      //   +35%を法定休日手当で別途支給（合計135%）。深夜は+25%を深夜手当で加算。
      baseHours = Math.max(0, totalActual - monthOT);
      basePay = baseHours * hourlyBase;
    }
  }

  const h = hourlyBase;

  // 役職手当
  const positionAllowancePay = emp.positionAllowance || 0;

  // ── 通勤手当 ──────────────────────────────────────────
  // 【追加 R8.7.14】距離計算方式（commuteType='distance'）
  //   支給額 = 片道km × 2（往復） × 10円/km × 出勤日数
  //   住所に「大洗町」を含むスタッフは原則不支給（例外は給与調整で個別対応）
  //   ※片道2km未満は税法上全額課税だが、大洗町ルールにより実質発生しない想定。
  //     2km以上の実費相当額（10円/km）は非課税限度額の範囲内。
  const baseWorkDays = isMarcoSide ? marcoOnlyWorkDays : workDays;
  let actualCommute, commuteNoteText;
  if (emp.commuteType === 'distance') {
    const isOaraiResident = String(emp.address || '').includes('大洗町');
    const km = emp.commuteKm || 0;
    if (isMarcoSide) {
      actualCommute = 0; commuteNoteText = '（本店側で計上）';
    } else if (isOaraiResident) {
      actualCommute = 0; commuteNoteText = '大洗町在住のため不支給';
    } else {
      actualCommute = Math.round(km * 2 * COMMUTE_YEN_PER_KM * baseWorkDays);
      commuteNoteText = `${km}km×往復×${COMMUTE_YEN_PER_KM}円×${baseWorkDays}日`;
    }
  } else if (emp.commuteType === 'daily') {
    actualCommute = (emp.commutePerDay || 0) * baseWorkDays;
    commuteNoteText = `${(emp.commutePerDay||0).toLocaleString()}円×${baseWorkDays}日`;
  } else {
    actualCommute = isMarcoSide ? 0 : (emp.commute || 0); // _marco側は通勤手当なし（_enya側で計上）
    commuteNoteText = isMarcoSide ? '（本店側で計上）' : '月額固定';
  }

  // 残業手当（_marco側はゼロ：_enya側で両店合算済み残業代を全額計上）
  const effectiveMonthOT      = isMarcoSide ? 0 : monthOT;
  const effectiveMonthMidnight   = isMarcoSide ? 0 : monthMidnight;
  const effectiveMonthMidnightOT = isMarcoSide ? 0 : monthMidnightOT;
  const effectiveHolidayLegal    = isMarcoSide ? 0 : monthHolidayLegal;

  const ot60under = Math.min(effectiveMonthOT, 60);
  const ot60over  = Math.max(0, effectiveMonthOT - 60);
  let otPay       = ot60under * h * 1.25 + ot60over * h * 1.50;

  // 固定残業代の下限保証：実績残業代 < 固定残業代 の場合は固定残業代を支給
  // （実績が上回った場合は実績通り追加支給）
  if (emp.payType === '月給' && (emp.fixedOTHours || 0) > 0 && !isMarcoSide) {
    const fixedOTPay = Math.round(emp.fixedOTHours * h * 1.25);
    if (otPay < fixedOTPay) otPay = fixedOTPay;
  }

  // 残業内訳（明細表示用）
  // 日8h超・週40h超を60h枠に按分して計算
  const effectiveDailyOT = isMarcoSide ? 0 : monthDailyOT;
  const effectiveWeekOT  = isMarcoSide ? 0 : monthWeekOT;
  const dailyOT60under = Math.min(effectiveDailyOT, ot60under);
  const weekOT60under  = Math.min(effectiveWeekOT, Math.max(0, ot60under - dailyOT60under));
  const dailyOTPay  = Math.round(dailyOT60under * h * 1.25);
  const weekOTPay   = Math.round(weekOT60under  * h * 1.25);
  const ot60overPay = Math.round(ot60over * h * 1.50);

  const midnightOnly    = effectiveMonthMidnight - effectiveMonthMidnightOT;
  const midnightOnlyPay = midnightOnly * h * 0.25;
  const midnightOT60u   = Math.min(effectiveMonthMidnightOT, 60);
  const midnightOT60o   = Math.max(0, effectiveMonthMidnightOT - 60);
  const midnightOTPay   = midnightOT60u * h * 0.25 + midnightOT60o * h * 0.25;
  const midnightPay     = midnightOnlyPay + midnightOTPay;

  // 【修正 R8.10.9】月給者は基本給に法定休日の労働分（100%）が含まれないため135%を支給する。
  //   時給者は基本給（実働−残業）に100%分が入っているので+35%のみ。
  const _holRate = (emp.payType === '月給' && legalFixOn(year, month)) ? 1.35 : 0.35;
  const holidayLegalPay = effectiveHolidayLegal * h * _holRate;

  // ── 交通費（調整給）の計算 ─────────────────────────────
  // 役職手当廃止。月給スタッフかつ targetGross 設定あり:
  //   交通費 = targetGross - 基本給 - 残業代等
  //   残業代が targetGross を超えた場合は交通費=0（追払い発生）
  const skillPay = 0; // 職能給廃止
  const positionAllowanceAdj = 0; // 役職手当廃止

  // 【修正 R8.7.20】丸めの流儀を「各行を丸めてから合計」に全経路で統一。
  // 従来は素の計算＝実数合計後に丸め／調整適用後＝丸めた各行の合計、と流儀が
  // 混在しており、端数の重なりで支給合計が目標総支給から1円ずれることがあった。
  const otPayR       = Math.round(otPay);
  const midnightPayR = Math.round(midnightPay);
  const holidayPayR  = Math.round(holidayLegalPay);
  const basePayR     = Math.round(basePay);

  // 【変更 R8.8】2026年8月支給分から、交通費での目標総支給調整を廃止。
  //   ~2026年7月支給分: 従来どおり 交通費=targetGross-基本給-残業代等 で調整。
  //   2026年8月支給分~ : 交通費は実費のまま。目標総支給までの差額は
  //     targetShortfall として明細に表示（総支給には含めない）。差額は9月・3月に支払う。
  const _payYM = year * 100 + month;
  // 新モード（交通費調整廃止＋差額を賞与精算）は対象スタッフのみ。
  // 対象外スタッフは2026年8月以降も従来どおり交通費で目標総支給まで調整する。
  const _newCommuteMode = (_payYM >= 202608) && isShortfallTarget(emp);
  let targetShortfall = 0;
  let targetShortfallNote = '';

  // 【修正 R8.8】交通費ブロックは月別targetGrossHistoryを優先（他経路と流儀を統一）。
  //   マスタのemp.targetGrossは対象4名で0のため、これを直参照すると門番・調整が壊れる。
  const _ymCommute = `${year}-${String(month).padStart(2,'0')}`;
  const _monthlyTGc = (targetGrossHistory[String(emp.id)] || {})[_ymCommute]
    ?? (targetGrossHistory[String(getBaseId(emp.id))] || {})[_ymCommute];
  const _effTargetGross = (_monthlyTGc !== undefined) ? _monthlyTGc : (emp.targetGross || 0);

  let commuteAdj = actualCommute;
  if (emp.payType === '月給' && _effTargetGross > 0 && !isMarcoSide) {
    const otTotal = otPayR + midnightPayR + holidayPayR;
    if (_newCommuteMode) {
      // 交通費は実費のまま。差額は表示のみ（9月・3月に支払）
      targetShortfall = Math.max(0, _effTargetGross - basePayR - otTotal - actualCommute);
      if (targetShortfall > 0) {
        targetShortfallNote = '目標総支給（¥' + _effTargetGross.toLocaleString()
          + '）までの差額。9月・3月に賞与としてまとめて支払います。';
      }
    } else {
      commuteAdj = Math.max(0, _effTargetGross - emp.baseSalary - otTotal);
      // 注釈も調整の実態に合わせる（距離式のままだと金額と説明が食い違う）
      commuteNoteText = '目標総支給（¥' + _effTargetGross.toLocaleString() + '）による調整';
    }
  }

  let grossTotal = basePayR + positionAllowanceAdj + otPayR + midnightPayR + holidayPayR + commuteAdj;

  // ── 目標総支給 差額の精算 ─────────────────────────────────
  //   【変更 R8.8-賞与】差額は月給に上乗せせず、9月・3月に「賞与」として支払う
  //   （賞与の社保料率・賞与源泉税で計算。住民税は賞与に課さない）。
  //   月給側は上乗せしない＝ここでは総支給を変えない。精算額の算定・表示は
  //   calcSettlementPay / 賞与画面（bonus.js）が担当する。
  const settlementPay = 0;         // 月給側には計上しない（賞与で支払う）
  const settlementBreakdown = [];  // 互換のため空で保持

  // 社会保険
  // 【修正 R8.9】標準報酬月額は定時決定／随時改定で年1回決まる固定値であり、
  //   各月の残業込み総支給(grossTotal)で毎月再判定してはならない。従来はここで
  //   grossTotalを渡していたため、残業の多い月に等級が跳ね上がり社会保険料が
  //   過大になっていた（小沼氏の是正精算で判明）。判定基準は app.js ダッシュボード
  //   と同一の安定値に統一する：① 標準報酬月額(決定通知書) ② 目標総支給 ③ 基本給
  //   （時給者は hourlyWage×173h、いずれも無い場合のみ従来どおり総支給）。
  //   ※雇用保険は実際の賃金（残業込み総支給）に課すため grossTotal のままで正しい。
  let kenpo = 0, kosei = 0, shienkin = 0;
  if (emp.shakai === '加入') {
    const shakaiBase = emp.hyojunHoshu > 0 ? emp.hyojunHoshu
      : (emp.payType === '月給' && emp.targetGross > 0 ? emp.targetGross
        : (emp.payType === '月給' ? emp.baseSalary
          : (emp.hourlyWage > 0 ? emp.hourlyWage * 173 : grossTotal)));
    const s = calcShakai(shakaiBase, emp.birthDate, emp.hyojunHoshu || 0, year, month);
    kenpo = s.kenpo; kosei = s.kosei; shienkin = s.shienkin;
  }

  // 雇用保険（実際の賃金＝残業込み総支給に課す。社保と異なり毎月変動して正しい）
  let koyoHoken = 0;
  if (emp.koyo === '加入') koyoHoken = calcKoyoHoken(grossTotal);
  // 【追加 R8.10.16】マスタで控除額を固定している項目は固定値を使う
  ({ kenpo, kosei, shienkin, koyoHoken } = applyFixedDeductions(emp, { kenpo, kosei, shienkin, koyoHoken }));

  // 所得税
  // ※業務委託は原則、給与の源泉徴収税額表の対象外（所得税0）
  // 【追加 R8.7.19】業務委託でも所得税区分が「乙」のスタッフは乙欄で自動源泉し、
  //   同額を交通費欄に補填として自動計上する（手取り＝時給×実働を維持する運用）。
  //   月額課税支給88,000円未満の乙欄税額＝課税支給額×3.063%（1円未満切捨て）。
  //   ※88,000円以上は月額表乙欄の階段税額への置き換えが必要（要税理士確認）。
  const taxable = grossTotal - commuteAdj - kenpo - kosei - shienkin - koyoHoken;
  let incomeTax;
  if (emp.type === '業務委託') {
    if (emp.tax === '乙') {
      incomeTax = Math.floor(Math.max(0, taxable) * 0.03063);
      if (incomeTax > 0) {
        commuteAdj += incomeTax;                       // 源泉税相当を交通費で補填
        grossTotal = Math.round(grossTotal + incomeTax);
        commuteNoteText = (actualCommute > 0 ? commuteNoteText + '＋' : '') + '源泉税相当補填 ¥' + incomeTax.toLocaleString();
      }
    } else {
      incomeTax = 0;
    }
  } else {
    const _fixTax = fixedIncomeTax(emp);
    incomeTax = _fixTax !== null ? _fixTax : calcIncomeTax(taxable, emp.dependents, emp.tax, year, month);
  }

  const juminzei        = emp.juminzei || 0;
  // 【修正 R8.7.14】中退共掛金は中小企業退職金共済法により全額事業主負担。
  // 賃金からの控除は本人同意があっても不可（労基法24条 全額払い原則にも抵触）。
  // 従来は控除合計に算入していた＝違法控除。金額は参考情報として保持するが控除しない。
  const chutaikyoAmount = (emp.chutaikyo === '加入') ? (emp.chutaikyoAmount || 0) : 0;
  const totalDeduction  = kenpo + kosei + shienkin + koyoHoken + incomeTax + juminzei;
  const netPay          = Math.round(grossTotal - totalDeduction);

  return {
    basePay:             basePayR,
    baseHours,           // 時給者の基本給対象時間（h）明細の内訳表示用。月給者は0
    skillPay, skillPayNote: '',
    positionAllowancePay: positionAllowanceAdj,
    otPay:               otPayR,
    midnightPay:         midnightPayR,
    midnightOnlyPay:     Math.round(midnightOnlyPay),
    midnightOTPay:       Math.round(midnightOTPay),
    holidayLegalPay:     holidayPayR,
    holidayNonLegalPay:  0,
    holidayPay:          holidayPayR,
    commute:    commuteAdj,
    commuteNote: commuteNoteText,
    targetShortfall,          // 当月の目標総支給までの差額（表示のみ・9月/3月に支払）
    targetShortfallNote,
    settlementPay,            // 精算月に上乗せ支払した差額合計（9月/3月のみ>0）
    settlementBreakdown,      // 精算の内訳 [{y,m,amount}]
    kaigo: isKaigoTarget(emp.birthDate, year, month),
    _fixed: fixedDeductionFlags(emp),
    grossTotal, kenpo, kosei, shienkin, koyoHoken, incomeTax, juminzei, chutaikyoAmount,
    totalDeduction:      Math.round(totalDeduction),
    netPay,
    monthOT:        effectiveMonthOT,
    monthDailyOT:   isMarcoSide ? 0 : monthDailyOT,
    monthWeekOT:    isMarcoSide ? 0 : monthWeekOT,
    monthMidnight:  effectiveMonthMidnight,
    monthMidnightOT: effectiveMonthMidnightOT,
    monthHolidayLegal:    effectiveHolidayLegal,
    monthHolidayNonLegal: isMarcoSide ? 0 : monthHolidayNonLegal,
    monthHoliday:   isMarcoSide ? 0 : (monthHolidayLegal + monthHolidayNonLegal),
    totalActual: isMarcoSide ? marcoOnlyActual : totalActual,
    workDays: baseWorkDays,
    paidDays, absentDays,
    hourlyBase:  Math.round(h),
    ot60under, ot60over,
    dailyOTPay, weekOTPay, ot60overPay,
    _bothStoreSide: isEnyaSide ? 'enya' : isMarcoSide ? 'marco' : null,
  };
}

// 給与計算期間内の所定労働日数（前月21日〜当月20日、土日除く簡易版）
function getMonthWorkingDays(year, month) {
  const { startDate, endDate } = getPayPeriod(year, month);
  const start = new Date(startDate);
  const end   = new Date(endDate);
  let count = 0;
  for (let dt = new Date(start); dt <= end; dt.setDate(dt.getDate()+1)) {
    const dow = dt.getDay();
    if (dow !== 0 && dow !== 6) count++;
  }
  return count;
}

// ============================================================
// 有給付与計算（労基法39条・就業規則第16条準拠）
// ------------------------------------------------------------
// 【R8.8 改修】従来はフルタイム(週5日)一律付与だったため、パートの
//   比例付与に未対応だった。以下を反映：
//   ① 週所定労働日数による比例付与（就業規則第16条の表）
//   ② 出勤率8割判定（判定期間の出勤日数÷所定労働日数＜80%なら付与0）
//   ③ 週所定日数の区分は、契約が不明確なため判定期間の実績
//      （年間出勤日数）から推定
// ============================================================

// 継続勤務月数 → 付与テーブルのインデックス（6,18,30,42,54,66,78ヶ月）
const PL_MILESTONES = [6, 18, 30, 42, 54, 66, 78];

// 斉一的付与の基準日（月/日）。就業規則第16条3項：毎年10月1日に統一。
const PL_BASE_MONTH = 10, PL_BASE_DAY = 1;

// 比例付与表 [区分] = [6ヶ月,1年6,2年6,3年6,4年6,5年6,6年6以上]
const PL_GRANT_TABLE = {
  full: [10, 11, 12, 14, 16, 18, 20], // 週5日以上/週30h以上=正社員同様
  d4:   [7,  8,  9,  10, 12, 13, 15], // 週4日 (年169〜216日)
  d3:   [5,  6,  6,  8,  9,  10, 11], // 週3日 (年121〜168日)
  d2:   [3,  4,  4,  5,  6,  6,  7],  // 週2日 (年73〜120日)
  d1:   [1,  2,  2,  2,  3,  3,  3],  // 週1日 (年48〜72日)
};

// 年間所定労働日数（実績）→ 区分キー
function plCategoryByAnnualDays(annualDays) {
  if (annualDays >= 217) return 'full';
  if (annualDays >= 169) return 'd4';
  if (annualDays >= 121) return 'd3';
  if (annualDays >= 73)  return 'd2';
  if (annualDays >= 48)  return 'd1';
  return null; // 48日未満は比例付与対象外
}

// 指定期間[start,end]（Date）の実出勤日数・欠勤日数を、給与月サマリを積み上げて集計。
// 給与期間は前月21日〜当月20日。期間に重なる給与月をすべて合算する。
// 出勤率8割判定の所定労働日数は「出勤日数＋欠勤日数」で近似する（契約所定が不明確なため）。
function plAggregateWorkDays(empId, start, end) {
  let workDays = 0, absentDays = 0, monthsCounted = 0;
  const cur = new Date(start.getFullYear(), start.getMonth(), 1);
  const stop = new Date(end.getFullYear(), end.getMonth(), 1);
  while (cur <= stop) {
    const y = cur.getFullYear(), m = cur.getMonth() + 1;
    try {
      const s = getMonthSummary(empId, y, m);
      workDays   += (s.workDays || 0) + (s.paidDays || 0); // 有給取得日も出勤扱い
      absentDays += (s.absentDays || 0);
      monthsCounted++;
    } catch (e) { /* データ無い月はスキップ */ }
    cur.setMonth(cur.getMonth() + 1);
  }
  return { workDays, absentDays, monthsCounted };
}

// 継続勤務月数から、斉一的付与での付与日を返す。
// 雇入れ日＋継続勤務月数が到来した「直後の基準日(10/1)」に付与する。
// ただし初回(6ヶ月)は、雇入れから6ヶ月経過日以降で最初に来る基準日。
function plUnifiedGrantDate(hire, months) {
  const legal = new Date(hire);
  legal.setMonth(legal.getMonth() + months);
  // legal以降で最初の 10/1
  let y = legal.getFullYear();
  let cand = new Date(y, PL_BASE_MONTH - 1, PL_BASE_DAY);
  if (cand < legal) cand = new Date(y + 1, PL_BASE_MONTH - 1, PL_BASE_DAY);
  return cand;
}

/**
 * 有給付与スケジュールを計算する（斉一的付与・比例付与・8割判定）。
 * @param {object|string} empArg - 従業員オブジェクト（推奨）。文字列(hireDate)も可だが
 *   その場合は実績参照不可のため full 区分・8割判定なしで計算。
 * @returns {Array} [{date, days, months, category, rate, judged, skipped}]
 */
function calcPaidLeaveGrant(empArg) {
  const emp = (typeof empArg === 'string') ? { hireDate: empArg, id: null } : (empArg || {});
  if (!emp.hireDate) return [];
  const hire = new Date(emp.hireDate);
  const today = new Date();
  const canJudge = emp.id != null;

  const grants = [];
  let prevDate = null;
  // 6年6ヶ月(78ヶ月)以降は毎年、最終ブラケット(index 6)で付与し続ける。
  let i = 0;
  let months = PL_MILESTONES[0];
  while (true) {
    const bracketIdx = Math.min(i, PL_GRANT_TABLE.full.length - 1);
    const grantDate = plUnifiedGrantDate(hire, months);
    if (grantDate > today) break;
    const gStr = grantDate.toISOString().slice(0,10);
    if (prevDate === gStr) {
      i++;
      months = (i < PL_MILESTONES.length) ? PL_MILESTONES[i] : months + 12;
      continue;
    }
    prevDate = gStr;

    // 判定期間：付与日の直前1年（初回は雇入れ〜付与日で最長1年）
    const periodEnd = new Date(grantDate);
    const periodStart = new Date(grantDate);
    periodStart.setFullYear(periodStart.getFullYear() - 1);
    const effStart = (i === 0 && hire > periodStart) ? new Date(hire) : periodStart;
    const periodMonths = Math.max(1, Math.round((periodEnd - effStart) / (1000*60*60*24*30.44)));

    let category = 'full';
    let rate = 1;
    let judged = false;

    if (canJudge) {
      const agg = plAggregateWorkDays(emp.id, effStart, periodEnd);
      // 判定期間に実出勤が全く無い場合は、勤怠データ欠損の可能性が高い。
      // 実績で区分を決めると誤って週1日になるため「判定不能」とし、
      // この付与は自動生成しない（未判定フラグを立て手動確認に回す）。
      if (agg.workDays <= 0) {
        grants.push({ date: gStr, days: 0, months, category: null,
          rate: null, judged: false, skipped: true, nodata: true });
        i++;
        months = (i < PL_MILESTONES.length) ? PL_MILESTONES[i] : months + 12;
        if (i > 60) break;
        continue;
      }
      judged = true;
      // 区分：判定期間の出勤日数を年換算して所定日数区分を推定
      const annualDays = Math.round(agg.workDays / periodMonths * 12);
      category = plCategoryByAnnualDays(annualDays) || 'd1';
      // 8割判定：出勤率 = 出勤日数 ÷（出勤日数＋欠勤日数）
      const denom = agg.workDays + agg.absentDays;
      rate = denom > 0 ? agg.workDays / denom : 1;
    }

    if (judged && rate < 0.8) {
      grants.push({ date: gStr, days: 0, months, category,
        rate: Math.round(rate*1000)/10, judged, skipped: true });
    } else {
      grants.push({ date: gStr, days: PL_GRANT_TABLE[category][bracketIdx], months, category,
        rate: judged ? Math.round(rate*1000)/10 : null, judged });
    }

    i++;
    months = (i < PL_MILESTONES.length) ? PL_MILESTONES[i] : months + 12;
    if (i > 60) break; // 安全弁
  }
  return grants;
}

// 区分キー→表示ラベル
function plCategoryLabel(cat) {
  return { full:'週5日相当', d4:'週4日', d3:'週3日', d2:'週2日', d1:'週1日' }[cat] || cat;
}

// 有給残日数取得
// 有給残日数の計算（労基法39条：付与から2年で時効消滅）
// ------------------------------------------------------------
// 【R8.8 修正】従来は全付与の単純合計から全取得を引くだけで、時効消滅を
//   適用していなかったため、長期勤続者で残日数が異常累積（101日等）し、
//   取得超過でマイナス残（-3日）も発生していた。
//   正しくは：①各付与は付与日から2年で失効 ②取得は古い付与から先に消化(FIFO)
//   ③基準日(通常は今日)時点で有効な付与の残合計を返す。
function getPaidLeaveBalance(empId, asOf) {
  const pl = paidLeave[empId];
  if (!pl) return { balance: 0, grants: [], used: [], activeGrants: [], expired: 0 };
  const base = asOf ? new Date(asOf) : new Date();

  // 付与を日付順に並べ、各付与に「残枠」を持たせる
  const grants = (pl.grants || []).slice().sort((a,b)=> (a.date<b.date?-1:1));
  const used   = (pl.used   || []).slice().sort((a,b)=> (a.date<b.date?-1:1));

  // 各付与の失効日 = 付与日 + 2年
  const buckets = grants.map(g => {
    const exp = new Date(g.date); exp.setFullYear(exp.getFullYear() + 2);
    return { date: g.date, days: g.days, remaining: g.days, expire: exp, category: g.category, rate: g.rate };
  });

  // 取得をFIFOで消化：取得日時点で有効な最古の付与から引く
  for (const u of used) {
    let need = u.days;
    const uDate = new Date(u.date);
    for (const b of buckets) {
      if (need <= 0) break;
      if (new Date(b.date) > uDate) continue;      // まだ付与されていない
      if (b.expire <= uDate) continue;             // 取得時点で既に失効
      const take = Math.min(b.remaining, need);
      b.remaining -= take; need -= take;
    }
    // need>0 の残りは付与外取得（欠勤/特別休暇等）。残枠は減らさない。
  }

  // 基準日時点で有効（未失効）な付与の残合計
  let balance = 0, expired = 0;
  const activeGrants = [];
  for (const b of buckets) {
    if (b.expire <= base) { expired += b.remaining; continue; } // 失効分
    if (new Date(b.date) > base) continue;                      // 未到来
    balance += b.remaining;
    if (b.remaining > 0) activeGrants.push({ date: b.date, days: b.days, remaining: b.remaining, expire: b.expire.toISOString().slice(0,10) });
  }
  return { balance, grants: pl.grants || [], used: pl.used || [], activeGrants, expired };
}

// ３６協定チェック（月80h / 年720h）
function check36(empId, year, month) {
  const ym = getYM(year, month);
  // 当月残業
  const summary = getMonthSummary(empId, year, month);
  const monthlyOT = summary.monthOT;

  // 年間集計
  let yearlyOT = 0;
  for (let m = 1; m <= 12; m++) {
    const s = getMonthSummary(empId, year, m);
    yearlyOT += s.monthOT;
  }

  const a36 = article36[year] || { limit36: 45, specialLimit: 80, yearLimit: 720 };

  const alerts = [];
  if (monthlyOT > a36.specialLimit) alerts.push({ level:'danger', msg:`月残業${monthlyOT.toFixed(1)}h → 特別条項上限${a36.specialLimit}h 超過` });
  else if (monthlyOT > a36.limit36) alerts.push({ level:'warn', msg:`月残業${monthlyOT.toFixed(1)}h → 一般条項上限${a36.limit36}h 超 ／ 特別条項を適用` });
  if (yearlyOT > a36.yearLimit) alerts.push({ level:'danger', msg:`年間残業${yearlyOT.toFixed(1)}h → 年間上限${a36.yearLimit}h 超過` });

  return { monthlyOT, yearlyOT, alerts };
}

// ============================================================
// 賞与（インセンティブ）計算
// ============================================================

// 賞与に対する源泉徴収税額の算出率の表（令和8年分・国税庁）
// 【修正 R8.10.9】従来の表は区分・税率とも誤り（例：扶養0人・前月社保控除後給与25万円で
//   正しくは4.084%のところ10.21%を適用し、源泉税が約2.5倍になっていた）。
//   また乙欄の列番号ずれ（扶養6人の値を%のまま乗じていた）も修正。
//   各行＝税率(%)、各列＝扶養0〜7人以上の「前月の社会保険料等控除後の給与等の金額」の下限（千円・以上）
const BONUS_RATES_R8 = [0, 2.042, 4.084, 6.126, 8.168, 10.210, 12.252, 14.294, 16.336, 18.378,
  20.420, 22.462, 24.504, 26.546, 28.588, 30.630, 32.672, 35.735, 38.798, 41.861, 45.945];
const BONUS_LOWER_R8 = [ // [扶養人数][税率行] 下限（千円）
  [0, 82, 94,260,309,342,372,402,433,520,605,684,715,752,795, 854, 922,1318,1521,2621,3495],
  [0,107,250,289,346,373,401,430,463,520,621,705,739,778,821, 882, 952,1342,1526,2645,3527],
  [0,143,276,321,377,400,426,457,492,525,636,728,764,804,848, 910, 983,1367,1526,2669,3559],
  [0,181,300,354,405,424,452,484,517,550,651,751,788,830,876, 938,1013,1391,1538,2693,3590],
  [0,218,300,387,431,452,477,509,540,577,666,774,813,856,903, 966,1044,1416,1555,2716,3622],
  [0,251,304,412,457,479,503,531,564,604,681,798,838,881,930, 994,1074,1440,1555,2740,3654],
  [0,284,343,438,483,505,527,553,589,630,697,821,862,907,957,1022,1104,1464,1555,2764,3685],
  [0,317,383,463,508,529,552,578,614,657,708,845,887,933,985,1051,1135,1489,1583,2788,3717],
];
// 乙欄：[下限(千円), 税率%]
const BONUS_OTU_R8 = [[0,10.210],[224,20.420],[295,30.630],[527,38.798],[1118,45.945]];

function bonusTaxRate(prevNet, dependents, taxType) {
  const k = prevNet / 1000;
  if (taxType === '乙') {
    let r = BONUS_OTU_R8[0][1];
    for (const [lo, rate] of BONUS_OTU_R8) if (k >= lo) r = rate;
    return r / 100;
  }
  const dep = Math.min(Math.max(parseInt(dependents) || 0, 0), 7);
  const lows = BONUS_LOWER_R8[dep];
  let idx = 0;
  for (let i = 0; i < lows.length; i++) if (k >= lows[i]) idx = i;
  return BONUS_RATES_R8[idx] / 100;
}

// 【旧】R8.10.9以前に使っていた賞与算出率表（誤りあり）。2026年9月支給以前の再表示用にのみ残す。
// [前月社保控除後給与の下限, 上限, 扶養0人率, 1人率, 2人率, 3人率, 4人率, 5人率, 6人率, 乙欄率]
const BONUS_TAX_TABLE_LEGACY = [
  [0,      68000,  0,      0,      0,      0,      0,      0,      0,      0.03063],
  [68000,  79000,  2.042,  0,      0,      0,      0,      0,      0,      0.04084],
  [79000,  252000, 10.21,  2.042,  0,      0,      0,      0,      0,      0.07635],
  [252000, 300000, 10.21,  10.21,  2.042,  0,      0,      0,      0,      0.07635],
  [300000, 334000, 20.42,  10.21,  10.21,  2.042,  0,      0,      0,      0.10210],
  [334000, 363000, 20.42,  20.42,  10.21,  10.21,  2.042,  0,      0,      0.10210],
  [363000, 394000, 20.42,  20.42,  20.42,  10.21,  10.21,  2.042,  0,      0.10210],
  [394000, 425000, 20.42,  20.42,  20.42,  20.42,  10.21,  10.21,  2.042,  0.10210],
  [425000, 520000, 30.63,  20.42,  20.42,  20.42,  20.42,  10.21,  10.21,  0.15315],
  [520000, 617000, 30.63,  30.63,  20.42,  20.42,  20.42,  20.42,  10.21,  0.15315],
  [617000, 714000, 30.63,  30.63,  30.63,  20.42,  20.42,  20.42,  20.42,  0.15315],
  [714000, 834000, 40.84,  30.63,  30.63,  30.63,  20.42,  20.42,  20.42,  0.20420],
  [834000, 1000000,40.84,  40.84,  30.63,  30.63,  30.63,  20.42,  20.42,  0.20420],
  [1000000,1167000,40.84,  40.84,  40.84,  30.63,  30.63,  30.63,  20.42,  0.20420],
  [1167000,1334000,40.84,  40.84,  40.84,  40.84,  30.63,  30.63,  30.63,  0.20420],
  [1334000,1500000,50.420, 40.84,  40.84,  40.84,  40.84,  30.63,  30.63,  0.30630],
  [1500000,Infinity,50.420,50.420, 40.84,  40.84,  40.84,  40.84,  30.63,  0.30630],
];
function calcBonusTaxLegacy(bonusAmount, prevMonthNetShakai, dependents = 0, taxType = '甲') {
  if (bonusAmount <= 0) return 0;
  const dep = Math.min(Math.max(parseInt(dependents) || 0, 0), 6);
  let rate = 0;
  for (const row of BONUS_TAX_TABLE_LEGACY) {
    if (prevMonthNetShakai >= row[0] && prevMonthNetShakai < row[1]) {
      rate = (taxType === '乙') ? row[8] : row[2 + dep] / 100;
      break;
    }
  }
  if (prevMonthNetShakai === 0) {
    const monthly = bonusAmount / 6;
    if (monthly <= 0) return 0;
    return Math.round(calcIncomeTax(monthly, dependents, taxType, 2026, 9) * 6);
  }
  return Math.round(bonusAmount * rate);
}

/**
 * 賞与源泉徴収税額を計算する
 * @param {number} bonusAmount - 社会保険料等控除後の賞与額
 * @param {number} prevMonthNetShakai - 前月の社会保険料等控除後の給与等の金額
 * 【修正 R8.10.9】前月給与が無い場合、または賞与が前月給与の10倍を超える場合は
 *   月額表を使う特例：（前月給与＋賞与÷6）の月額表税額 − 前月給与の月額表税額 を6倍。
 *   税額は1円未満切捨て。
 */
function calcBonusTax(bonusAmount, prevMonthNetShakai, dependents = 0, taxType = '甲') {
  if (bonusAmount <= 0) return 0;
  const prev = Math.max(0, prevMonthNetShakai || 0);
  if (prev === 0 || bonusAmount > prev * 10) {
    const t1 = calcIncomeTax(prev + Math.floor(bonusAmount / 6), dependents, taxType);
    const t0 = prev > 0 ? calcIncomeTax(prev, dependents, taxType) : 0;
    return Math.max(0, (t1 - t0) * 6);
  }
  return Math.floor(bonusAmount * bonusTaxRate(prev, dependents, taxType));
}

/**
 * 賞与の全控除を計算して返す
 * @param {object} emp - 従業員オブジェクト
 * @param {number} bonusAmount - 賞与支給額（入力値）
 * @param {number} prevMonthGross - 前月総支給額（社保計算用）
 * @param {number} prevMonthNetShakai - 前月社保控除後給与（税率参照用）
 * @returns {object} 計算結果
 */
function calcBonusDeductions(emp, bonusAmount, prevMonthGross = 0, prevMonthNetShakai = 0, year, month) {
  if (bonusAmount <= 0) return { kenpo:0, kosei:0, shienkin:0, koyoHoken:0, incomeTax:0, totalDeduction:0, netPay:0 };

  // 社会保険（賞与は「標準賞与額＝賞与額の千円未満切捨て」に料率を直接乗じる）
  // ※月額用の標準報酬等級表(getHyojunKenpo/calcShakai)は通さない。
  //   通すと標準賞与額が月額等級に丸め上げられ、社保が過大になる（旧バグ）。
  //   例）標準賞与額76,000→等級表で78,000に化けていた／124,000→126,000。
  //   料率は令和8年度・協会けんぽ茨城支部：
  //     健保9.52%（本人4.76%）／介護込11.14%（本人5.57%）／
  //     子育て支援金0.23%（本人0.115%）／厚年18.30%（本人9.15%）
  let kenpo = 0, kosei = 0, shienkin = 0;
  if (emp.shakai === '加入') {
    const hyojun = Math.floor(bonusAmount / 1000) * 1000; // 標準賞与額（千円未満切捨て）
    // 【修正 R8.10.9】賞与は支給月の保険料（徴収ずれなし）で介護判定。端数は50銭以下切捨て。
    //   厚年の標準賞与額は1回150万円が上限。
    const kaigo  = isKaigoTarget(emp.birthDate, year, month, 0); // 40〜64歳のみ介護保険上乗せ
    const rd = legalFixOn(year, month) ? roundDeduction : Math.round;
    kenpo    = rd(hyojun * (kaigo ? KENPO_KAIGO_RATE : KENPO_RATE));
    kosei    = rd((legalFixOn(year, month) ? Math.min(hyojun, 1500000) : hyojun) * KOSEI_RATE);
    shienkin = rd(hyojun * SHIENKIN_RATE);
  }

  // 雇用保険（賞与額そのものに料率。標準賞与額ではない）
  let koyoHoken = 0;
  if (emp.koyo === '加入') koyoHoken = calcKoyoHoken(bonusAmount);

  // 賞与所得税（社保控除後の賞与額に税率を乗じる）
  const bonusAfterShakai = bonusAmount - kenpo - kosei - shienkin - koyoHoken;
  // 【修正 R8.10.9】LEGAL_FIX_YM（2026年10月）以降は令和8年分の正しい算出率表。それより前は支払時の計算を再現。
  const incomeTax = legalFixOn(year, month)
    ? calcBonusTax(bonusAfterShakai, prevMonthNetShakai, emp.dependents, emp.tax)
    : calcBonusTaxLegacy(bonusAfterShakai, prevMonthNetShakai, emp.dependents, emp.tax);

  const totalDeduction = kenpo + kosei + shienkin + koyoHoken + incomeTax;
  const netPay = bonusAmount - totalDeduction;

  return { kenpo, kosei, shienkin, koyoHoken, incomeTax, totalDeduction, netPay };
}

/**
 * 前月の給与データから社保控除後給与を取得する
 */
function getPrevMonthNetShakai(empId, year, month) {
  const prevMonth = month === 1 ? 12 : month - 1;
  const prevYear  = month === 1 ? year - 1 : year;
  try {
    // empIdはID（数値/文字列）でもempオブジェクトでも受け付ける
    const emp = (empId && typeof empId === 'object') ? empId
      : employees.find(e => String(e.id) === String(empId));
    if (!emp) return 0;
    // 【修正 R8.7.14】両店スタッフは勤怠が _enya/_marco 側にあるため合算版で計算する
    // （従来は素のIDで計算 → 勤怠ゼロ扱い → 前月手取り0円で賞与税率が狂っていた）
    const sal = (emp.store === '両店')
      ? calcSalaryWithAdjBoth(emp, prevYear, prevMonth)
      : calcSalaryWithAdj(emp, prevYear, prevMonth);
    if (!sal) return 0;
    // 社保控除後 = 課税総支給 - 社会保険料等（通勤費除いた支給額から）
    // 【修正 R8.10.9】「社会保険料等」には雇用保険料も含む（従来は引いておらず、税率区分が上振れしうる）
    return Math.max(0, sal.grossTotal - (sal.commute||0) - (sal.kenpo||0) - (sal.kosei||0)
      - (sal.shienkin||0) - (legalFixOn(year, month) ? (sal.koyoHoken||0) : 0));
  } catch(e) {
    return 0;
  }
}

// ============================================================
// 月別目標総支給 API
// ============================================================
function setMonthlyTargetGross(empId, year, month, value) {
  const ym = `${year}-${String(month).padStart(2,'0')}`;
  const key = String(empId);
  if (!targetGrossHistory[key]) targetGrossHistory[key] = {};
  if (value === null || value === 0) {
    delete targetGrossHistory[key][ym];
    db.ref(`payroll/targetGrossHistory/${key}/${ym}`).remove();
  } else {
    targetGrossHistory[key][ym] = value;
    db.ref(`payroll/targetGrossHistory/${key}/${ym}`).set(value);
  }
}

function getMonthlyTargetGross(empId, year, month) {
  const ym = `${year}-${String(month).padStart(2,'0')}`;
  return (targetGrossHistory[String(empId)] || {})[ym];
}
