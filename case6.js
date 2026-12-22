/* ============================== CASE 6: LAST NIGHT AT SUNNYSANDS ==============================
   Sold in the shop. Free while the shop is switched off (see shop.js). */
CASES.push({
  id:"camp", ref:"SB/76/0815", title:"Last Night at Sunnysands", level:"Detective", mins:"45 to 55 min", paid:"case_camp",
  place:"Sunnysands Holiday Camp, Saltby", date:"Saturday 14 August 1976",
  blurb:"The summer of the great drought. The camp's favourite Bluecoat is found floating in the swimming pool the morning after the talent show. Drunk, they said. Then a holiday cine film turned up at a car boot sale.",
  brief:[
    "At 06:50 on Sunday 15 August 1976, the pool attendant at Sunnysands Holiday Camp, Saltby, found <b>Ronnie Dale, 34</b>, the camp's Head Bluecoat, floating face down in the deep end of the outdoor pool.",
    "Ronnie had hosted the Saturday talent show and had been drinking. The inquest decided he climbed in for a drunken swim after the pool was shut, and drowned. <b>Accidental death.</b>",
    "In 2021 a reel of Super 8 holiday film, labelled <i>Sunnysands Aug 76 fireworks</i>, was bought at a car boot sale and handed to us. Something happens in the background of it.",
    "<b>Your job:</b> work out who killed Ronnie, why, and how."
  ],
  budget:10,
  suspects:[
    {id:"terry", name:"Terry Fox", facts:"27 · Bluecoat comedian", note:"Ronnie's number two. Told the jokes between acts. Known for his straw boater."},
    {id:"babs", name:"Babs Dale", facts:"31 · Bluecoat dancer · Ronnie's wife", note:"Married to Ronnie for nine years. Danced in the Midnight Revue every Saturday."},
    {id:"gant", name:"Cyril Gant", facts:"58 · Camp manager", note:"Ronnie had complained to head office about him twice that summer."},
    {id:"pinch", name:"Arthur Pinch", facts:"45 · Pool attendant", note:"Locked the pool every night. Held one of only three pool keys."},
    {id:"shaw", name:"Lenny Shaw", facts:"40 · Holidaymaker from Rotherham", note:"Came second in the talent show. Shouted at Ronnie on stage that it was fixed."}
  ],
  leads:[
    {id:"scene", cat:"Scene", title:"The swimming pool", sub:"Saltby police report, 15 August 1976.", type:"Scene report", ref:"SB/76/0815/1", date:"15 Aug 1976",
     body:`<p>Ronnie was in the deep end, face down, fully dressed in his blue blazer and white trousers. His shoes were on.</p>
<p>The pool gate was shut but <b>not locked</b>. The pool attendant insists he locked it at 23:00. Ronnie's own key ring, with his pool key on it, was in his blazer pocket.</p>
<p>A wooden <b>deckchair barrow</b>, the kind the staff use to wheel deckchairs about, was standing by the side of the pool. It is normally kept in the shed by the boating lake.</p>
<p>The officer's note: "Had a skinful after the show and fancied a dip. Very sad."</p>`},
    {id:"pm", cat:"Forensics", title:"Post-mortem and 2021 review", sub:"What was in his lungs.", type:"Medical report", ref:"SB/21/0033/L1", date:"1976 and 2021",
     body:`<p>1976: death by drowning. Blood alcohol about twice the drink-driving limit. Bruising to both upper arms, put down to "rough horseplay earlier in the evening".</p>
<p>2021: the original tissue slides were re-examined.</p>
<p>"His lungs are full of <b>freshwater diatoms</b> and green algae, the kind that bloom in still ponds in hot weather. A chlorinated swimming pool would have killed all of that. This man <b>did not drown in the pool</b>. He drowned in pond water and was put in the pool afterwards. The bruises on both arms are grip marks. Someone held him."</p>`},
    {id:"lake", cat:"Scene", title:"The boating lake", sub:"Groundsman's report, Sunday 15 August.", type:"Staff report", ref:"SB/76/0815/3", date:"15 Aug 1976",
     body:`<p>The groundsman's report, filed for "damage", never read by the police in 1976:</p>
<p class="hand">"Sunday a.m. Boating lake very low with the drought, about 2 ft. Mud churned up at the reeds by the shed end. Two long wheel tracks across the grass from the shed towards the pool. Deckchair barrow missing from the shed. Found a blue blazer button in the mud."</p>
<p>The boating lake is 150 yards from the swimming pool. Ronnie's blazer was <b>missing a button</b> from its left cuff.</p>`},
    {id:"cine", cat:"Forensics", title:"The car boot cine film", sub:"Super 8, 3 minutes 20 seconds, no sound.", type:"Laboratory report", ref:"SB/21/0033/L2", date:"2021",
     body:`<p>Filmed from a chalet balcony on the night of the talent show. The camera follows the fireworks. A family of four is on the balcony in the foreground.</p>
<p><b>At 1 minute 40 seconds</b>, a firework lights up the boating lake below. At the water's edge, by the shed, two men in the Bluecoats' <b>blue blazers</b> are struggling. One is pushing the other down into the water. The one on top is wearing a <b>straw boater</b>.</p>
<p><b>At 2 minutes 50 seconds</b>, in the last of the fireworks, one man in a boater is pushing a loaded barrow across the grass towards the pool.</p>
<p>The camp's diary shows the fireworks went up from <b>23:35 to 23:45</b>. No faces can be made out.</p>`},
    {id:"boater", cat:"Records", title:"Lost property book", sub:"Sunnysands reception, August 1976.", requires:"cine", type:"Exhibit", ref:"SB/76/0815/E5", date:"Aug 1976",
     body:`<p>The camp's lost property book was kept in the reception safe and later went to the Saltby museum.</p>
<p class="hand">Sun 15 Aug. Straw boater, wet, found in reeds at boating lake by groundsman. Name tape inside: T. FOX. Returned to owner Sun p.m.</p>
<p>The Bluecoats wore no hats as uniform. Terry Fox's boater was part of his comedy act. He was the only member of staff who wore one.</p>`},
    {id:"terry_int", cat:"Interviews", title:"Terry Fox, 2021 interview", sub:"Now 72, retired entertainer.", type:"Interview record", ref:"SB/21/0033/6", date:"2 Jun 2021",
     body:`<p class="q">Q. Where were you after the talent show?</p>
<p>"On stage in the Pig and Whistle. I did the late spot, cracking gags with the band, right through till gone midnight. Hundreds saw me."</p>
<p class="q">Q. How did you get on with Ronnie?</p>
<p>"Fine. He was the boss. We were mates."</p>
<p class="q">Q. And with Babs Dale?</p>
<p>"Ronnie's wife? Hardly knew her."</p>`},
    {id:"setlist", cat:"Records", title:"Band leader's set list", sub:"The Pig and Whistle bar, 14 August.", requires:"terry_int", type:"Exhibit", ref:"SB/21/0033/E7", date:"14 Aug 1976",
     body:`<p>Kept by the band leader, Mr Doug Hart, who still has his diaries.</p>
<div class="tw"><table class="rec"><tr><th>Time</th><th>Pig and Whistle, Saturday late</th></tr>
<tr><td>22:30</td><td>Terry, comedy spot</td></tr>
<tr><td>22:50</td><td>Band: dance set 1</td></tr>
<tr><td>23:35</td><td>Break for the fireworks</td></tr>
<tr><td>23:50</td><td>Band: dance set 2 to 00:30</td></tr></table></div>
<p>Mr Hart, 2021: "Terry did his twenty minutes and went. He never came back on that night. I remember because I wanted him for the raffle and couldn't find him."</p>`},
    {id:"babs_int", cat:"Interviews", title:"Babs Dale, 2021 interview", sub:"Ronnie's widow, now 76.", type:"Interview record", ref:"SB/21/0033/8", date:"9 Jun 2021",
     body:`<p>"I'll tell you now, because I'm old and I'm tired of it. Terry and I were seeing each other that summer. Ronnie found out on the Saturday. He found a note.</p>
<p>After the revue I went back to our chalet. About twenty past twelve Terry knocked. He was <b>soaked up to his waist</b> and covered in mud. He said he'd fallen in the boating lake larking about. He wanted to borrow a towel.</p>
<p>In the morning they found Ronnie. I never asked Terry. I didn't want to know."</p>`},
    {id:"note", cat:"Records", title:"Note in Ronnie's pocket", sub:"Property bag item 4. Filed in 1976 as 'personal'.", type:"Exhibit", ref:"SB/76/0815/E4", date:"Aug 1976",
     body:`<p>A folded note, damp, found in the inside pocket of Ronnie's blazer.</p>
<p class="hand">"T. Same place after the show, by the boats. Ronnie's on till late. B x"</p>
<p>On the back, in Ronnie's handwriting: <span class="hand">"Lake, 11.30. Sort this out man to man. Then it's head office on Monday and you're finished here."</span></p>`},
    {id:"revue", cat:"Records", title:"The Midnight Revue", sub:"Programme and the Saltby Mercury.", type:"Newspaper and programme", ref:"SB/21/0033/E9", date:"Aug 1976",
     body:`<p>The Saturday programme lists the <b>Sunnysands Midnight Revue</b> in the ballroom from 23:15 to 00:10, with the eight Bluecoat dancers.</p>
<p>The <i>Saltby Mercury</i> ran a photograph of the revue's high-kick finale "on the stroke of midnight, Saturday", with all eight dancers named. <b>Babs Dale</b> is third from the left.</p>`},
    {id:"gant_int", cat:"Interviews", title:"Cyril Gant, 1976 statement", sub:"The camp manager.", type:"Witness statement", ref:"SB/76/0815/9", date:"16 Aug 1976",
     body:`<p>"Ronnie and I didn't see eye to eye. He thought I ran the place on the cheap. He wrote to head office about me, twice. That's his right.</p>
<p>Saturday night I was in the office counting the takings with Mrs Wren, the cashier, from eleven till half past twelve. Then I drove the money to the bank night safe in town. I never went near the pool."</p>`},
    {id:"safe", cat:"Records", title:"Takings ledger and night safe slip", sub:"Sunnysands office and Saltby bank.", requires:"gant_int", type:"Exhibit", ref:"SB/76/0815/E10", date:"14 to 15 Aug 1976",
     body:`<p>The takings ledger for Saturday is signed twice, by C. Gant and E. Wren, at <b>23:02</b> when the count started and <b>00:27</b> when it ended.</p>
<p>Mrs Wren, 2021, aged 91: "He never left the office, love. You don't leave the cash. Not even for a wee."</p>
<p>The bank's night safe receipt is stamped <b>00:41</b>, Saltby High Street, two miles away.</p>`},
    {id:"pinch_st", cat:"Witnesses", title:"Arthur Pinch's statement", sub:"The pool attendant.", type:"Witness statement", ref:"SB/76/0815/2", date:"15 Aug 1976",
     body:`<p>"I locked that gate at eleven sharp like every night. I'll swear to it. There's three keys: mine, Mr Gant's, and Ronnie's.</p>
<p>Then I went to the staff bar. I'll be honest, I had a few. I don't remember getting home."</p>`},
    {id:"bar", cat:"Records", title:"Staff bar tab book", sub:"Sunnysands staff club.", requires:"pinch_st", type:"Exhibit", ref:"SB/76/0815/E11", date:"14 Aug 1976",
     body:`<p>Staff drinks went on a tab, written up by the barman with the time.</p>
<div class="tw"><table class="rec"><tr><th>Time</th><th>A. Pinch</th></tr>
<tr><td>23:10</td><td>Pint of mild</td></tr>
<tr><td>23:30</td><td>Pint of mild, whisky</td></tr>
<tr><td>23:55</td><td>Pint of mild</td></tr>
<tr><td>00:20</td><td>Whisky</td></tr>
<tr><td>01:40</td><td>"Carried home by security"</td></tr></table></div>
<p>The barman, 2021: "Arthur sat on his stool all night. He watched the fireworks through the window. He couldn't have walked to the pool, never mind carried anyone."</p>`},
    {id:"shaw_st", cat:"Witnesses", title:"Lenny Shaw, 2021", sub:"The runner-up, now 85.", type:"Witness statement", ref:"SB/21/0033/12", date:"30 Jun 2021",
     body:`<p>"Aye, I said it was fixed. It was. He gave it to the girl from Leeds because she was pretty. I'd had a few. I apologised to him at the bar after.</p>
<p>Then I went back to the chalet with our Jean and the kids for the fireworks. We filmed them. I've no idea what happened to that film. I think it went in a box when we moved."</p>
<p>Chalet records: the Shaws were in <b>Chalet 112, Row K</b>, which looks straight down on the boating lake.</p>`}
  ],
  killer:"terry",
  motives:[
    {id:"a", t:"Ronnie had found out about his affair with Babs and was going to have him sacked", ok:true},
    {id:"b", t:"Ronnie had fixed the talent show"},
    {id:"c", t:"To stop Ronnie complaining about the camp to head office"},
    {id:"d", t:"A drunken row over a game of darts"}
  ],
  howQ:"How did Ronnie die?",
  hows:[
    {id:"a", t:"Held under in the boating lake, then wheeled to the pool on the deckchair barrow", ok:true},
    {id:"b", t:"Climbed into the pool drunk after it was locked, and drowned"},
    {id:"c", t:"Hit his head diving into the shallow end"},
    {id:"d", t:"Pushed into the pool and held under there"}
  ],
  solution:[
    "<b>Terry Fox killed Ronnie Dale.</b> Terry was having an affair with Ronnie's wife Babs. On the Saturday Ronnie found her note and wrote on the back that he would meet Terry at the lake at half past eleven, then go to head office on Monday.",
    "Terry did his twenty minutes in the Pig and Whistle and left at ten to eleven. At the lake they fought. While the fireworks went up, Terry held Ronnie under in the shallow, weedy water until he stopped. The Shaws' cine film caught it from Chalet 112: two Bluecoats at the water's edge, and the one on top in a straw boater.",
    "Terry lost his boater in the reeds. He loaded Ronnie onto the deckchair barrow, wheeled him across the grass, opened the pool with Ronnie's own key, put it back in his pocket and tipped him in, so it would look like a drunk's late swim. Pond algae in the lungs, grip bruises on the arms and the groundsman's wheel tracks give it away. At twenty past twelve he was at Babs's door, soaked to the waist.",
    "Gant was counting cash with Mrs Wren until 00:27 and banked it at 00:41. Pinch was on a stool in the staff bar all night. Babs was high-kicking on stage at midnight. Lenny Shaw was on his own balcony, filming the very fireworks that caught Terry."
  ],
  victims:[{k:"v_camp",name:"Ronnie Dale",sub:"34 · Head Bluecoat"}],
  links:[
   {a:["scene"],b:["pm"],t:"Drowned, but not in pool water"},
   {a:["pm"],b:["lake"],t:"Pond algae in his lungs: he drowned in the boating lake"},
   {a:["lake"],b:["scene"],t:"The barrow went from the lake shed to the pool"},
   {a:["cine"],b:["lake"],t:"Two Bluecoats struggling at the lake at 23:40"},
   {a:["cine"],b:["boater","s:terry"],t:"The man in the boater was Terry Fox"},
   {a:["terry_int"],b:["setlist"],t:"Not on stage after 22:50"},
   {a:["note"],b:["babs_int","s:terry"],t:"The affair, and a meeting at the lake at 23:30"},
   {a:["babs_int"],b:["lake"],t:"Soaked to the waist at 00:20"},
   {a:["gant_int","s:gant"],b:["safe"],t:"Counting cash from 23:02 to 00:27",clears:"gant"},
   {a:["pinch_st","s:pinch"],b:["bar"],t:"On a bar stool all night",clears:"pinch"},
   {a:["s:babs"],b:["revue"],t:"On stage in the Midnight Revue",clears:"babs"},
   {a:["shaw_st","s:shaw"],b:["cine"],t:"On his own balcony, filming",clears:"shaw"}
  ],
  map:{name:"Sunnysands, Saltby",seed:76,scale:"200 yards",
   water:[{d:"M-10 470 C100 455 200 480 300 462 S380 450 410 455",w:6,label:"North Sea",lx:200,ly:492,rot:-2}],
   woods:["M20 60 q40 -24 70 4 q8 38 -30 46 q-44 0 -40 -50z","M320 330 q36 -20 64 6 q6 34 -26 40 q-40 0 -38 -46z"],
   roads:[{d:"M-10 120 C100 116 220 124 410 118",c:"a"},{d:"M200 118 C202 200 204 300 206 420",c:"b"},{d:"M206 250 C160 252 120 262 80 280",c:"m"},{d:"M206 200 C250 196 290 190 330 186",c:"m"},{d:"M206 330 C250 336 280 340 310 348",c:"m"}],
   rail:["M-10 30 C120 24 260 36 410 28"],
   built:[[120,190,10],[300,250,14],[150,330,9],[260,160,8]],
   labels:[{t:"SUNNYSANDS",x:250,y:420,c:"town"},{t:"to Saltby 2 miles",x:300,y:110,c:"rd"},{t:"Chalet rows",x:300,y:230,c:"rd"}],
   pins:[
    {id:"pig",x:120,y:190,name:"Pig and Whistle",note:"The camp bar and late-night stage."},
    {id:"lake",x:110,y:290,name:"Boating lake",note:"Shallow and weedy in the drought. The barrow shed is at the reed end."},
    {id:"pool",x:206,y:330,name:"Swimming pool",note:"Outdoor pool, fenced, locked at 23:00."},
    {id:"chalets",x:300,y:250,name:"Chalet Row K",note:"Balconies look down over the boating lake."},
    {id:"office",x:260,y:160,name:"Camp office",note:"Where the takings were counted."},
    {id:"ballroom",x:150,y:350,name:"Ballroom",note:"The Midnight Revue, 23:15 to 00:10."}
   ],
   route:{q:"String the killer's movements on the night of 14 August, in order.",order:["pig","lake","pool","chalets"],
    notes:["22:50. Comedy spot over. Leaves the Pig and Whistle.","23:30. Meets Ronnie at the boats. Holds him under during the fireworks.","About 23:45. Wheels him over on the barrow and tips him in the pool.","00:20. At Babs's chalet door, soaked to the waist."]}}
});

Object.assign(PEOPLE,{
 v_camp:{n:"Ronnie Dale",s:"#e0b090",h:"#3a2a1a",st:"short",top:"#2a4a9a",e:"94"},
 terry:{s:"#e2b898",h:"#5a3a22",st:"short",top:"#2a4a9a",e:"94"},
 babs:{s:"#e8c4a8",h:"#d8b060",st:"bob",top:"#2a4a9a",e:"94"},
 gant:{s:"#dcb090",h:"#9a9a92",st:"balding",top:"#3a3a30",tie:1,gl:1,old:1,e:"94"},
 pinch:{s:"#d8a888",h:"#4a3a2a",st:"short",top:"#e8e8e0",mo:1,e:"94"},
 shaw:{s:"#dcae8c",h:"#2a1e16",st:"short",top:"#7a5a3a",e:"94"}
});
["v_camp","terry","babs","gant","pinch","shaw"].forEach(k=>PHOTOS.add(k));

EXTRA.camp={
  scene:{photo:{src:"scene_camp.jpg",cap:"Sunnysands pool, 07:30, 15 Aug 76. The deckchair barrow by the deep end."}},
  bar:{rc:[{head:"SUNNYSANDS STAFF CLUB",lines:["14/08/76","TAB  A. PINCH","--------------------",["23:10 MILD","0.22"],["23:30 MILD+WHISKY","0.50"],["23:55 MILD","0.22"],["00:20 WHISKY","0.28"],"--------------------","PAID FRI"]}]},
  safe:{rc:[{head:"MIDLAND BANK  SALTBY",lines:["NIGHT SAFE","15/08/76   00:41","WALLET No 7","--------------------","SUNNYSANDS LTD","RECEIVED","--------------------","CUSTOMER COPY"]}]},
  revue:{news:[{paper:"Saltby Mercury",date:"Thursday 19 August 1976",head:"High kicks at midnight as camp says goodbye to summer",body:"The Sunnysands Bluecoat girls brought the house down in Saturday's Midnight Revue, kicking in line on the stroke of twelve. Sadly, the weekend ended in tragedy for the camp, with the death of popular Head Bluecoat Ronnie Dale."}]}
};
