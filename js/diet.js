/* =========================================================
   WEEKLY DIET & WATER PLAN
   ========================================================= */
(function(){
  const DAYS=[
    {id:1,short:'Mon',name:'Monday',focus:'Chest, Shoulders & Triceps'},
    {id:2,short:'Tue',name:'Tuesday',focus:'Back & Biceps'},
    {id:3,short:'Wed',name:'Wednesday',focus:'Legs & Core'},
    {id:4,short:'Thu',name:'Thursday',focus:'HIIT & Conditioning'},
    {id:5,short:'Fri',name:'Friday',focus:'Upper Body Strength'},
    {id:6,short:'Sat',name:'Saturday',focus:'Full Body & Mobility'},
    {id:0,short:'Sun',name:'Sunday',focus:'Active Recovery (Rest Day)'}
  ];

  const GOALS=[
    {id:'cut',label:'Fat Loss',waterMl:3500,waterSlots:[
      ['06:30 AM · On waking','500 ml lukewarm water'],
      ['09:30 AM · Mid-morning','500 ml plain water'],
      ['12:45 PM · Before lunch','500 ml (30 min prior)'],
      ['04:30 PM · Pre-workout','400 ml plain water'],
      ['05:30 PM · During workout','600 ml steady sips'],
      ['07:30 PM · Evening recovery','600 ml plain water'],
      ['09:45 PM · Before sleep','400 ml light sips']
    ]},
    {id:'maintain',label:'Maintain',waterMl:3500,waterSlots:[
      ['06:30 AM · On waking','500 ml lukewarm water'],
      ['09:30 AM · Mid-morning','500 ml plain water'],
      ['12:45 PM · Before lunch','500 ml (30 min prior)'],
      ['04:30 PM · Pre-workout','400 ml plain water'],
      ['05:30 PM · During workout','600 ml steady sips'],
      ['07:30 PM · Evening recovery','600 ml plain water'],
      ['09:45 PM · Before sleep','400 ml light sips']
    ]},
    {id:'bulk',label:'Muscle Gain',waterMl:4000,waterSlots:[
      ['06:30 AM · On waking','500 ml lukewarm water'],
      ['09:30 AM · Mid-morning','600 ml plain water'],
      ['12:45 PM · Before lunch','500 ml (30 min prior)'],
      ['04:30 PM · Pre-workout','500 ml plain water'],
      ['05:30 PM · During workout','750 ml steady sips'],
      ['07:30 PM · Evening recovery','750 ml plain water'],
      ['09:45 PM · Before sleep','400 ml light sips']
    ]}
  ];

  // Meal builder helper: items = [[name, [cut, maintain, bulk]], ...], macros = [[kcal,p,c,f], ...]
  const m=(slot,time,water,items,macros)=>({slot,time,water,items,macros});

  const PLAN={
    veg:{
      1:[
        m('Early Morning','06:30 AM','500 ml lukewarm water',[['Soaked almonds',['5 pcs','7 pcs','9 pcs']],['Walnut halves',['2 pcs','3 pcs','4 pcs']],['Soaked chia seeds',['1 tsp (5g)','1 tsp (5g)','2 tsp (10g)']]],[[70,2,2,6],[95,3,3,8],[135,4,5,11]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Rolled oats',['40g','60g','80g']],['Low-fat / toned milk',['200 ml','250 ml','300 ml']],['Whey or roasted sattu',['20g','25g','30g']],['Banana',['½ medium','1 medium','1 large']]],[[350,24,46,7],[470,30,66,9],[590,36,85,11]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Roasted chana',['30g','40g','50g']],['Fresh guava or apple',['1 medium (150g)','1 medium (150g)','1 large (200g)']]],[[195,8,35,2],[230,10,41,3],[295,13,54,4]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Whole wheat rotis',['2 pcs (60g atta)','3 pcs (90g atta)','3 pcs (90g atta)']],['Low-fat paneer bhurji',['100g','125g','150g']],['Yellow moong dal',['1 bowl (150g)','1 bowl (180g)','1.5 bowls (220g)']],['Cucumber-tomato salad',['100g','100g','120g']]],[[495,30,56,16],[620,37,77,19],[700,43,84,22]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Black coffee / green tea',['1 cup (no sugar)','1 cup (no sugar)','1 cup (no sugar)']],['Boiled sweet potato',['100g','150g','200g']],['Hung curd / Greek curd',['100g','130g','160g']]],[[195,11,28,4],[265,14,41,5],[335,17,53,6]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Soya chunks stir-fry (dry wt)',['40g','50g','60g']],['Sautéed broccoli & peppers',['150g','150g','180g']],['Cooked brown rice',['100g','150g','200g']]],[[315,26,38,5],[405,32,52,6],[495,38,67,7]])
      ],
      2:[
        m('Early Morning','06:30 AM','500 ml lemon water',[['Soaked almonds',['5 pcs','7 pcs','9 pcs']],['Pumpkin seeds',['1 tbsp (10g)','1 tbsp (12g)','1.5 tbsp (18g)']]],[[95,4,2,8],[115,5,2,9],[160,7,3,13]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Moong dal chilla',['2 medium (120g)','3 medium (180g)','3 medium (180g)']],['Paneer stuffing',['50g','70g','100g']],['Mint coriander chutney',['1 tbsp','2 tbsp','2 tbsp']]],[[330,22,34,11],[465,31,49,15],[535,37,49,20]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Buttermilk (chaas, lightly salted)',['250 ml','300 ml','300 ml']],['Papaya cubes',['150g','180g','220g']]],[[135,6,21,3],[160,7,25,3],[185,7,30,4]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Cooked rajma curry',['1 bowl (160g)','1.5 bowls (220g)','1.5 bowls (250g)']],['Steamed jeera rice',['120g','170g','230g']],['Plain curd',['100g','120g','150g']],['Kachumber salad',['100g','100g','100g']]],[[445,20,70,8],[590,26,95,10],[710,30,117,12]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Banana',['1 small (90g)','1 medium (110g)','1 large (135g)']],['Roasted peanut butter',['1 tsp (8g)','1 tbsp (15g)','1.5 tbsp (22g)']],['Whey / plant protein scoop',['1 scoop (25g)','1 scoop (28g)','1.2 scoops (35g)']]],[[230,21,25,5],[300,25,31,9],[390,31,39,13]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Grilled tofu or low-fat paneer',['120g','140g','170g']],['Whole wheat roti',['1 pc (30g atta)','2 pcs (60g atta)','2 pcs (60g atta)']],['Palak / green beans sabzi',['150g','150g','180g']]],[[355,25,28,15],[480,31,48,18],[550,37,51,21]])
      ],
      3:[
        m('Early Morning','06:30 AM','500 ml lukewarm water',[['Soaked raisins',['8 pcs','10 pcs','12 pcs']],['Soaked almonds',['5 pcs','7 pcs','9 pcs']]],[[65,2,6,4],[85,3,8,5],[105,3,10,6]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Kanda poha with peas',['150g cooked','200g cooked','250g cooked']],['Sprouted moong',['50g','70g','90g']],['Roasted peanuts',['10g','15g','20g']]],[[310,12,48,7],[415,16,64,10],[515,21,79,13]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Low-fat paneer cubes (tossed in pepper)',['70g','90g','120g']],['Pomegranate or orange',['100g','130g','150g']]],[[215,14,16,10],[275,18,21,13],[345,24,24,17]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Jowar or bajra bhakri / rotis',['2 pcs (60g)','2 pcs (75g)','3 pcs (100g)']],['Chana dal / toor dal',['1 bowl (160g)','1.5 bowls (200g)','1.5 bowls (220g)']],['Bhindi or tinda sabzi',['150g','150g','180g']],['Curd',['100g','120g','150g']]],[[480,21,74,10],[575,25,90,12],[705,30,113,14]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Boiled chickpeas (kala chana)',['60g cooked','90g cooked','120g cooked']],['Whey / soy isolate shake in water',['1 scoop (25g)','1 scoop (30g)','1.2 scoops (35g)']]],[[200,26,18,2],[265,32,26,3],[325,38,34,4]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Soya & vegetable pulao',['180g cooked','240g cooked','300g cooked']],['Cucumber raita',['100g','120g','150g']]],[[335,23,46,6],[435,30,61,8],[535,37,75,10]])
      ],
      4:[
        m('Early Morning','06:30 AM','500 ml jeera water',[['Walnut halves',['2 pcs','3 pcs','4 pcs']],['Flaxseed powder (with water)',['1 tsp (5g)','1 tbsp (10g)','1 tbsp (10g)']]],[[70,2,2,6],[115,3,3,10],[140,4,4,13]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Besan chilla with veggies',['2 medium (130g)','3 medium (190g)','3 medium (210g)']],['Low-fat curd',['100g','150g','180g']]],[[315,19,34,11],[455,27,50,16],[510,31,55,18]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Apple or pear',['1 medium (150g)','1 large (190g)','1 large (190g)']],['Roasted makhana',['20g','30g','40g']]],[[155,4,33,1],[215,5,45,1],[250,6,52,2]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Moong dal vegetable khichdi',['220g cooked','280g cooked','340g cooked']],['Gujarati kadhi or plain curd',['150 ml','180 ml','200 ml']],['Grilled paneer cubes',['60g','80g','100g']]],[[455,26,56,14],[575,33,71,18],[685,40,85,21]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Dates',['2 pcs (16g)','3 pcs (24g)','4 pcs (32g)']],['Whey / roasted sattu drink',['25g in 250 ml water','30g in 250 ml water','35g in 300 ml water']]],[[145,20,14,1],[185,24,20,1],[225,28,26,2]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Mixed veg soup',['250 ml','250 ml','300 ml']],['Paneer tikka (air-fried/grilled)',['110g','130g','160g']],['Multigrain roti',['1 pc (30g)','2 pcs (60g)','2 pcs (60g)']]],[[385,25,31,17],[495,30,48,20],[565,36,51,24]])
      ],
      5:[
        m('Early Morning','06:30 AM','500 ml lukewarm water',[['Soaked almonds',['6 pcs','7 pcs','9 pcs']],['Chia seeds',['1 tsp (5g)','1 tsp (5g)','2 tsp (10g)']]],[[65,2,2,5],[75,3,2,6],[110,4,4,9]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Daliya (broken wheat) upma',['160g cooked','210g cooked','260g cooked']],['Low-fat paneer / tofu cubes',['60g','80g','100g']],['Toned milk',['150 ml','200 ml','250 ml']]],[[365,20,44,12],[475,26,58,15],[585,32,71,19]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Sprouts chaat (moong + matki)',['80g','110g','140g']],['Lemon & cucumber',['50g','50g','50g']]],[[115,9,18,1],[150,12,24,1],[185,15,30,1]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Kabuli chana (chole, light oil)',['1 bowl (150g)','1.5 bowls (200g)','1.5 bowls (220g)']],['Brown or steamed rice',['120g cooked','160g cooked','220g cooked']],['Cucumber-onion raita',['100g','120g','150g']]],[[445,19,70,9],[570,24,91,11],[690,28,113,13]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Whole wheat toast',['1 slice (30g)','2 slices (60g)','2 slices (60g)']],['Peanut butter',['1 tbsp (15g)','1 tbsp (15g)','1.5 tbsp (22g)']],['Banana',['½ medium','1 medium','1 large']]],[[215,7,28,9],[345,11,50,10],[410,13,56,14]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Soya keema / bhuna soya',['45g dry wt','55g dry wt','65g dry wt']],['Whole wheat rotis',['2 pcs (60g atta)','2 pcs (60g atta)','3 pcs (90g atta)']],['Green salad',['100g','100g','100g']]],[[360,29,48,4],[395,34,51,5],[510,41,72,6]])
      ],
      6:[
        m('Early Morning','06:30 AM','500 ml lukewarm water',[['Soaked almonds',['5 pcs','7 pcs','9 pcs']],['Soaked walnuts',['2 pcs','2 pcs','3 pcs']]],[[65,2,2,6],[80,2,2,7],[105,3,3,10]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Overnight oats + chia',['45g oats','60g oats','80g oats']],['Toned milk + curd',['200 ml','250 ml','300 ml']],['Mixed fruit (apple/berries)',['80g','100g','120g']],['Whey / plant protein',['20g','25g','30g']]],[[360,24,48,7],[460,30,61,9],[575,36,77,11]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Tender coconut water',['200 ml','250 ml','300 ml']],['Roasted peanuts or chana',['25g','35g','45g']]],[[160,6,21,5],[210,8,27,7],[265,10,33,9]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Whole wheat rotis',['2 pcs (60g atta)','3 pcs (90g atta)','3 pcs (90g atta)']],['Matar paneer (low-oil)',['140g','170g','200g']],['Masoor or toor dal',['1 bowl (140g)','1 bowl (160g)','1.5 bowls (200g)']]],[[505,27,59,17],[635,33,79,20],[720,39,87,23]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Boiled potato / sweet potato',['100g','140g','180g']],['Hung curd',['100g','120g','150g']]],[[185,10,27,4],[240,12,36,5],[300,15,46,6]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Vegetable & soya khichdi',['220g cooked','280g cooked','350g cooked']],['Plain curd',['100g','120g','150g']]],[[330,23,44,6],[415,29,56,7],[515,36,70,9]])
      ],
      0:[
        m('Early Morning','07:30 AM','500 ml lukewarm lemon water',[['Soaked almonds',['5 pcs','6 pcs','8 pcs']],['Soaked figs (anjeer)',['1 pc','2 pcs','2 pcs']]],[[65,2,7,3],[95,2,13,4],[110,3,13,5]]),
        m('Breakfast','09:00 AM','250 ml (30 min after)',[['Suji / rava idli or upma',['3 idlis (150g)','4 idlis (200g)','4 idlis + 1 tbsp peanuts']],['Sambar + coconut chutney',['150 ml + 1 tbsp','200 ml + 1 tbsp','220 ml + 2 tbsp']]],[[310,10,54,6],[405,13,70,8],[495,16,74,14]]),
        m('Mid-Morning','11:30 AM','400 ml plain water',[['Seasonal fruit bowl (papaya/melon)',['180g','220g','250g']],['Roasted pumpkin & sunflower seeds',['1 tbsp (10g)','1.5 tbsp (15g)','2 tbsp (20g)']]],[[130,4,19,4],[170,5,24,6],[210,7,28,8]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Steamed rice or rotis',['150g rice / 2 rotis','200g rice / 3 rotis','250g rice / 3 rotis']],['Toor dal tadka (1 tsp ghee)',['1 bowl (180g)','1.5 bowls (220g)','1.5 bowls (250g)']],['Palak paneer / bhindi + paneer',['120g','150g','180g']],['Green salad',['120g','120g','120g']]],[[475,23,62,14],[605,28,83,17],[700,33,96,20]]),
        m('Evening Snack','05:00 PM','500 ml water + green tea',[['Green tea / masala chai (low sugar)',['1 cup','1 cup','1 cup']],['Roasted makhana or sprout bowl',['30g / 80g','40g / 100g','50g / 120g']]],[[130,6,22,2],[165,8,28,2],[200,10,34,3]]),
        m('Dinner','08:15 PM','400 ml before bed',[['Clear vegetable + soya/tofu soup',['300 ml + 80g tofu','350 ml + 100g tofu','350 ml + 130g tofu']],['Multigrain toast or 1 roti',['1 pc (30g)','2 pcs (60g)','2 pcs (60g)']]],[[265,18,26,9],[365,22,42,11],[415,27,43,14]])
      ]
    },
    nonveg:{
      1:[
        m('Early Morning','06:30 AM','500 ml lukewarm water',[['Soaked almonds',['5 pcs','7 pcs','9 pcs']],['Walnut halves',['2 pcs','3 pcs','4 pcs']]],[[65,2,2,6],[90,3,2,8],[115,3,3,10]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Whole eggs + egg whites',['2 whole + 3 whites','2 whole + 4 whites','3 whole + 4 whites']],['Whole wheat toast',['2 slices (60g)','2 slices (60g)','3 slices (90g)']],['Banana',['½ medium','1 medium','1 large']]],[[375,29,40,11],[435,34,51,12],[590,41,72,17]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Apple or guava',['1 medium (150g)','1 medium (150g)','1 large (200g)']],['Roasted chana',['25g','35g','45g']]],[[175,7,32,2],[210,9,38,2],[275,12,50,3]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Grilled chicken breast (measured cooked)',['130g','160g','190g']],['Cooked brown/white rice',['130g','180g','230g']],['Mixed steamed veggies',['120g','140g','150g']],['Plain curd',['100g','120g','150g']]],[[450,47,42,9],[565,57,57,11],[680,67,72,13]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Black coffee',['1 cup (no sugar)','1 cup (no sugar)','1 cup (no sugar)']],['Boiled sweet potato',['100g','140g','180g']],['Whey protein in water',['1 scoop (25g)','1 scoop (28g)','1.2 scoops (35g)']]],[[190,22,22,1],[235,25,30,1],[295,31,39,2]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Egg bhurji or grilled fish fillet',['3 whites + 1 whole / 130g fish','4 whites + 1 whole / 160g fish','4 whites + 2 whole / 190g fish']],['Whole wheat rotis',['1 pc (30g)','2 pcs (60g)','2 pcs (60g)']],['Cucumber-tomato salad',['100g','100g','100g']]],[[280,28,19,9],[400,33,38,11],[475,40,39,16]])
      ],
      2:[
        m('Early Morning','06:30 AM','500 ml lemon water',[['Soaked almonds',['5 pcs','7 pcs','9 pcs']],['Chia seeds',['1 tsp (5g)','1 tsp (5g)','2 tsp (10g)']]],[[55,2,2,5],[70,2,2,6],[105,4,4,9]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Rolled oats',['40g','60g','80g']],['Toned milk',['200 ml','250 ml','300 ml']],['Boiled egg whites (side)',['3 whites','4 whites','5 whites']]],[[315,21,41,7],[415,27,57,9],[515,33,73,10]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Buttermilk (chaas)',['250 ml','300 ml','300 ml']],['Papaya or orange',['150g','180g','220g']]],[[135,6,21,3],[160,7,25,3],[185,7,30,4]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Home-style chicken curry (low oil)',['140g meat','170g meat','200g meat']],['Whole wheat rotis',['2 pcs (60g)','3 pcs (90g)','3 pcs (90g)']],['Green salad',['120g','120g','120g']]],[[445,42,40,12],[575,51,59,14],[630,59,60,16]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Banana',['1 small (90g)','1 medium (110g)','1 large (135g)']],['Peanut butter',['1 tsp (8g)','1 tbsp (15g)','1.5 tbsp (22g)']],['Boiled egg whites',['4 whites','5 whites','6 whites']]],[[195,18,22,4],[265,22,28,8],[350,27,36,12]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Pan-seared fish or chicken breast',['140g','170g','200g']],['Cooked brown rice',['100g','150g','200g']],['Sautéed beans & carrots',['140g','150g','180g']]],[[340,36,30,8],[435,43,43,9],[535,51,56,11]])
      ],
      3:[
        m('Early Morning','06:30 AM','500 ml lukewarm water',[['Soaked raisins',['8 pcs','10 pcs','12 pcs']],['Walnut halves',['2 pcs','3 pcs','3 pcs']]],[[75,2,6,5],[105,2,8,7],[115,3,10,7]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Masala egg omelette',['2 whole + 2 whites','2 whole + 3 whites','3 whole + 3 whites']],['Poha with peas',['100g cooked','150g cooked','200g cooked']]],[[345,23,28,15],[435,28,40,17],[565,35,52,23]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Plain curd / Greek curd',['120g','150g','180g']],['Pomegranate seeds',['80g','100g','120g']]],[[155,9,18,5],[195,12,23,6],[230,14,27,7]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Chicken keema / stir-fry (lean)',['140g','170g','200g']],['Jowar rotis',['2 pcs (60g)','2 pcs (75g)','3 pcs (100g)']],['Moong dal',['100g','130g','150g']],['Kachumber salad',['100g','100g','100g']]],[[490,46,48,11],[590,55,60,13],[715,64,77,15]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Boiled sweet potato',['100g','140g','180g']],['Whey protein shake in water',['1 scoop (25g)','1 scoop (28g)','1.2 scoops (35g)']]],[[185,22,22,1],[230,25,30,1],[290,31,39,2]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Boiled eggs (sliced with pepper)',['1 whole + 4 whites','2 whole + 4 whites','2 whole + 5 whites']],['Steamed rice',['100g','140g','180g']],['Stir-fried spinach & mushrooms',['150g','150g','180g']]],[[305,26,28,9],[425,33,39,14],[505,38,50,15]])
      ],
      4:[
        m('Early Morning','06:30 AM','500 ml jeera water',[['Soaked almonds',['5 pcs','7 pcs','9 pcs']],['Flaxseeds',['1 tsp (5g)','1 tbsp (10g)','1 tbsp (10g)']]],[[60,2,2,5],[95,3,3,8],[110,4,3,9]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Besan chilla',['2 medium (120g)','2 medium (130g)','3 medium (190g)']],['Boiled eggs',['1 whole + 2 whites','2 whole + 2 whites','2 whole + 3 whites']]],[[325,22,30,13],[405,29,33,18],[525,36,47,21]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Guava or pear',['1 medium (150g)','1 large (190g)','1 large (190g)']],['Roasted makhana',['20g','25g','35g']]],[[150,4,32,1],[195,5,41,1],[230,6,48,1]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Lemon-garlic chicken breast',['130g','160g','190g']],['Moong dal khichdi',['180g cooked','240g cooked','300g cooked']],['Plain curd',['100g','120g','150g']]],[[455,46,38,11],[565,55,50,14],[675,65,62,16]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Dates',['2 pcs (16g)','3 pcs (24g)','4 pcs (32g)']],['Black coffee + whey isolate',['25g in water','28g in water','35g in water']]],[[145,21,14,1],[180,24,20,1],[225,30,26,1]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Chicken or fish clear soup + chunks',['130g meat + 250 ml broth','160g meat + 250 ml broth','190g meat + 300 ml broth']],['Whole wheat roti',['1 pc (30g)','2 pcs (60g)','2 pcs (60g)']]],[[295,34,21,7],[420,42,40,9],[470,49,42,10]])
      ],
      5:[
        m('Early Morning','06:30 AM','500 ml lukewarm water',[['Soaked almonds',['6 pcs','7 pcs','9 pcs']],['Pumpkin seeds',['1 tbsp (10g)','1 tbsp (12g)','1.5 tbsp (18g)']]],[[100,4,2,8],[115,5,2,9],[160,7,3,13]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Egg bhurji (minimal oil)',['2 whole + 3 whites','2 whole + 4 whites','3 whole + 4 whites']],['Whole wheat rotis',['2 pcs (60g)','2 pcs (60g)','3 pcs (90g)']]],[[375,27,36,13],[400,31,37,13],[560,39,55,19]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Sprouted moong salad',['80g','100g','130g']],['Orange or apple',['1 medium','1 medium','1 large']]],[[160,9,29,1],[180,11,33,1],[235,14,44,1]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Tandoori / air-fried chicken thigh or breast',['140g','170g','200g']],['Steamed jeera rice',['120g','170g','220g']],['Cucumber-mint raita',['100g','120g','150g']]],[[445,42,38,13],[555,50,53,15],[665,59,68,17]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Whole wheat bread',['1 slice (30g)','2 slices (60g)','2 slices (60g)']],['Peanut butter',['1 tbsp (15g)','1 tbsp (15g)','1.5 tbsp (22g)']],['Boiled egg whites',['3 whites','4 whites','5 whites']]],[[220,17,17,9],[310,22,31,10],[370,26,32,14]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Grilled fish or chicken breast',['140g','170g','200g']],['Sautéed broccoli, beans & zucchini',['180g','200g','220g']],['Boiled potato',['100g','150g','200g']]],[[320,35,25,8],[405,43,36,9],[495,51,47,11]])
      ],
      6:[
        m('Early Morning','06:30 AM','500 ml lukewarm water',[['Soaked almonds',['5 pcs','7 pcs','9 pcs']],['Walnuts',['2 pcs','2 pcs','3 pcs']]],[[65,2,2,6],[80,2,2,7],[105,3,3,10]]),
        m('Breakfast','08:00 AM','250 ml (30 min after)',[['Oats banana pancake / bowl',['40g oats + 1 banana','60g oats + 1 banana','80g oats + 1 banana']],['Egg whites (scrambled or boiled)',['4 whites','5 whites','6 whites']]],[[330,22,50,4],[425,27,65,6],[520,33,80,7]]),
        m('Mid-Morning','11:00 AM','350 ml plain water',[['Tender coconut water',['200 ml','250 ml','300 ml']],['Roasted peanuts',['15g','25g','35g']]],[[130,5,13,7],[195,8,17,12],[260,11,21,17]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Chicken & egg fried brown rice (1 tsp oil)',['120g chicken + 140g rice','150g chicken + 180g rice','180g chicken + 230g rice']],['1 whole egg scrambled in',['1 pc','1 pc','2 pcs']],['Cucumber salad',['100g','100g','100g']]],[[465,45,42,12],[575,54,54,14],[745,67,70,21]]),
        m('Pre / Post-Workout','05:00 PM','400 ml pre + 600 ml intra',[['Whey protein shake',['1 scoop (25g)','1 scoop (28g)','1.2 scoops (35g)']],['Roasted makhana',['20g','30g','40g']]],[[170,22,16,1],[215,25,24,1],[280,32,32,2]]),
        m('Dinner','08:30 PM','400 ml before bed',[['Tandoori chicken or grilled fish',['140g','170g','200g']],['Whole wheat roti',['1 pc (30g)','2 pcs (60g)','2 pcs (60g)']],['Mixed green salad',['120g','120g','140g']]],[[315,36,20,9],[445,44,39,11],[495,51,41,13]])
      ],
      0:[
        m('Early Morning','07:30 AM','500 ml lukewarm lemon water',[['Soaked almonds',['5 pcs','6 pcs','8 pcs']],['Soaked figs (anjeer)',['1 pc','2 pcs','2 pcs']]],[[65,2,7,3],[95,2,13,4],[110,3,13,5]]),
        m('Breakfast','09:00 AM','250 ml (30 min after)',[['Boiled or poached eggs',['2 whole + 2 whites','2 whole + 3 whites','3 whole + 3 whites']],['Idli or whole wheat toast',['2 idlis / 2 toasts','3 idlis / 2 toasts','3 idlis / 3 toasts']]],[[340,22,33,12],[420,26,46,13],[515,33,50,19]]),
        m('Mid-Morning','11:30 AM','400 ml plain water',[['Seasonal fruit bowl',['180g','220g','250g']],['Pumpkin seeds',['1 tbsp (10g)','1.5 tbsp (15g)','2 tbsp (20g)']]],[[130,4,19,4],[170,5,24,6],[210,7,28,8]]),
        m('Lunch','01:30 PM','500 ml (30 min prior)',[['Home-style fish or chicken curry',['130g meat','160g meat','190g meat']],['Steamed rice',['140g cooked','190g cooked','240g cooked']],['Dal or veg sabzi',['100g','120g','150g']],['Green salad',['100g','100g','100g']]],[[445,38,48,11],[575,47,65,13],[695,55,81,15]]),
        m('Evening Snack','05:00 PM','500 ml water + green tea',[['Green tea (no sugar)',['1 cup','1 cup','1 cup']],['Boiled egg whites (chana chaat)',['3 whites + 40g sprouts','4 whites + 60g sprouts','5 whites + 80g sprouts']]],[[105,15,9,1],[145,20,14,1],[185,25,18,1]]),
        m('Dinner','08:15 PM','400 ml before bed',[['Clear chicken/veg soup',['120g chicken + 250 ml','150g chicken + 250 ml','180g chicken + 300 ml']],['Multigrain roti',['1 pc (30g)','2 pcs (60g)','2 pcs (60g)']]],[[270,32,20,6],[395,40,39,8],[445,47,40,9]])
      ]
    }
  };

  const todayId=new Date().getDay();
  const state={day:todayId,goal:'maintain',pref:'veg'};
  const WKEY='rf_water_'+new Date().toISOString().slice(0,10);
  let loggedWater=Math.max(0,parseInt(localStorage.getItem(WKEY)||'0',10)||0);

  const gi=()=>GOALS.findIndex(g=>g.id===state.goal);

  function renderControls(){
    $('#dietDays').innerHTML=DAYS.map(d=>{
      const on=d.id===state.day,td=d.id===todayId;
      return`<button type="button" class="fchip ${on?'on':''}" data-day="${d.id}">${d.short}${td?' · Today':''}</button>`;
    }).join('');
    $('#dietGoals').innerHTML=GOALS.map(g=>`<button type="button" class="fchip ${g.id===state.goal?'on':''}" data-goal="${g.id}">${g.label}</button>`).join('');
    $('#dietPrefs').innerHTML=[['veg','Vegetarian'],['nonveg','Egg & Non-Veg']].map(([id,lbl])=>`<button type="button" class="fchip ${id===state.pref?'on':''}" data-pref="${id}">${lbl}</button>`).join('');
  }

  function renderPlan(){
    const idx=gi(),goal=GOALS[idx],dayObj=DAYS.find(d=>d.id===state.day);
    const meals=PLAN[state.pref][state.day];
    const totals=meals.reduce((a,item)=>{
      const mc=item.macros[idx];
      return[a[0]+mc[0],a[1]+mc[1],a[2]+mc[2],a[3]+mc[3]];
    },[0,0,0,0]);
    const pct=Math.min(100,Math.round((loggedWater/goal.waterMl)*100));

    $('#dietSide').innerHTML=`
      <div class="diet-dayhead">
        <div>
          <span class="diet-focus">${dayObj.focus}</span>
          <h3>${dayObj.name}${dayObj.id===todayId?' <span class="chip sm">Today</span>':''}</h3>
        </div>
        <span class="diet-pref-tag">${state.pref==='veg'?'Veg':'Egg & Non-Veg'} · ${goal.label}</span>
      </div>

      <div class="diet-macros">
        <div><b>${totals[0]}</b><span>kcal / day</span></div>
        <div><b>${totals[1]}g</b><span>Protein</span></div>
        <div><b>${totals[2]}g</b><span>Carbs</span></div>
        <div><b>${totals[3]}g</b><span>Fats</span></div>
      </div>

      <div class="water-box">
        <div class="water-top">
          <div class="water-title">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0013 0C18.5 10 12 2.5 12 2.5z"/></svg>
            <div><b>${(goal.waterMl/1000).toFixed(1)} L Daily Water</b><small>${loggedWater} / ${goal.waterMl} ml logged today (${pct}%)</small></div>
          </div>
          <div class="water-ctl">
            <button type="button" class="wbtn" data-w="-250" aria-label="Remove 250 ml">−250</button>
            <button type="button" class="wbtn add" data-w="250" aria-label="Add 250 ml">+250 ml</button>
            <button type="button" class="wbtn rst" data-w="0" aria-label="Reset water">Reset</button>
          </div>
        </div>
        <div class="water-bar"><i style="width:${pct}%"></i></div>
        <ul class="water-sched">
          ${goal.waterSlots.map(([t,q])=>`<li><span>${t}</span><b>${q}</b></li>`).join('')}
        </ul>
        <p class="note" style="margin-top:12px">Sip evenly through the day. Drink 30 min before/after meals instead of gulping large amounts during meals.</p>
      </div>
    `;

    $('#dietMeals').innerHTML=meals.map(ml=>{
      const mc=ml.macros[idx];
      return`<article class="card meal-card">
        <div class="meal-head">
          <div><span class="meal-time">${ml.time}</span><h4>${ml.slot}</h4></div>
          <span class="meal-kcal">${mc[0]} kcal</span>
        </div>
        <ul class="meal-items">
          ${ml.items.map(([name,qtys])=>`<li><span>${name}</span><b>${qtys[idx]}</b></li>`).join('')}
        </ul>
        <div class="meal-foot">
          <span class="meal-water"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0013 0C18.5 10 12 2.5 12 2.5z"/></svg>${ml.water}</span>
          <span class="meal-mac">${mc[1]}g P · ${mc[2]}g C · ${mc[3]}g F</span>
        </div>
      </article>`;
    }).join('');
  }

  $('#dietDays').onclick=e=>{const b=e.target.closest('button[data-day]');if(!b)return;state.day=+b.dataset.day;renderControls();renderPlan()};
  $('#dietGoals').onclick=e=>{const b=e.target.closest('button[data-goal]');if(!b)return;state.goal=b.dataset.goal;renderControls();renderPlan()};
  $('#dietPrefs').onclick=e=>{const b=e.target.closest('button[data-pref]');if(!b)return;state.pref=b.dataset.pref;renderControls();renderPlan()};
  $('#dietSide').onclick=e=>{
    const b=e.target.closest('button[data-w]');if(!b)return;
    const d=+b.dataset.w;
    loggedWater=d===0?0:Math.max(0,Math.min(6000,loggedWater+d));
    try{localStorage.setItem(WKEY,String(loggedWater))}catch(err){}
    renderPlan();
    if(d>0&&loggedWater>=GOALS[gi()].waterMl)toast('Daily water target reached!');
  };

  renderControls();
  renderPlan();
})();
