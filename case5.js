/* ============================== CASE 5: THE LAST SHOWING ==============================
   The first case sold in the shop. Free while the shop is switched off (see shop.js). */
CASES.push({
  id:"cinema", ref:"OL/92/1212", title:"The Last Showing", level:"Inspector", mins:"45 to 60 min", paid:"case_cinema",
  place:"The Regal, Ollerby", date:"Saturday 12 December 1992",
  blurb:"A projectionist is found at the foot of an icy fire escape after the last film of the night. An accident, everyone agreed. Then a pirate video turned up with forty seconds of white screen on it.",
  brief:[
    "At 22:10 on Saturday 12 December 1992, <b>Walter Briggs, 63</b>, projectionist at the Regal cinema in Ollerby for thirty-one years, was found dead at the foot of the iron fire escape that runs down from the projection box.",
    "It had snowed. The coroner decided he slipped while carrying film cans to his car, and recorded an accident.",
    "In 2020 a box of seized pirate videotapes was catalogued before being destroyed. One of them, a copy of that winter's Christmas film, was recorded <b>from inside the Regal's projection box, on the night Walter died</b>.",
    "<b>Your job:</b> work out who killed Walter, why, and how."
  ],
  budget:10,
  suspects:[
    {id:"pell", name:"Gordon Pell", facts:"51 · Manager of the Regal", note:"Co-owner with Walter. Wanted to sell the building to a bingo company. Walter would not sign."},
    {id:"irene", name:"Irene Briggs", facts:"60 · Walter's wife", note:"Married thirty-eight years. Collected £20,000 from a life policy in 1993."},
    {id:"neil", name:"Neil Ashworth", facts:"29 · Former assistant projectionist", note:"Trained by Walter for three years. Sacked in August 1992. Walter never said why."},
    {id:"shirley", name:"Shirley Mott", facts:"42 · Usherette", note:"Borrowed £300 from Walter in the autumn and had not paid it back."},
    {id:"hale", name:"Martin Hale", facts:"38 · Northern Leisure plc", note:"The bingo company's buyer. Had told his bosses the Regal deal was 'as good as done'."}
  ],
  leads:[
    {id:"scene", cat:"Scene", title:"The fire escape", sub:"Police report, 13 December 1992.", type:"Scene report", ref:"OL/92/1212/1", date:"13 Dec 1992",
     body:`<p>Walter was lying on his back on the yard, at the foot of the iron fire escape that climbs to the projection box door. The door at the top was shut but not locked.</p>
<p>Two film cans were found <b>on the top landing</b>, side by side, lids on. Nothing was found in his hands or around him.</p>
<p>The steps had been salted that afternoon and had very little ice on them. Snow had settled <b>on top of</b> the body and coat. The yard beneath him was dry.</p>
<p>The officer's note: "Looks like he lost his footing on the way down. Sad. Thirty years in that box."</p>`},
    {id:"weather", cat:"Scene", title:"Weather that night", sub:"Ollerby sewage works rain and snow log.", type:"Record", ref:"OL/20/0077/3", date:"12 Dec 1992",
     body:`<div class="tw"><table class="rec"><tr><th>Time</th><th>Entry</th></tr>
<tr><td>18:00</td><td>Dry, hard frost.</td></tr>
<tr><td>21:00</td><td>Dry. Cloud coming in.</td></tr>
<tr><td>21:35</td><td>Snow starts, light.</td></tr>
<tr><td>22:00</td><td>Snow, moderate. About 1 cm lying.</td></tr></table></div>
<p>A body that is dry underneath and snowed on from above was lying there before about 21:35.</p>`},
    {id:"timeline", cat:"Scene", title:"Screen 1, last showing", sub:"Pieced together from the 2020 interviews.", type:"Case summary", ref:"OL/20/0077/1", date:"2020",
     body:`<p>The film was <i>Snowbound Express</i>, on six reels. A projectionist changes from one machine to the other at the end of every reel, about every eighteen minutes.</p>
<div class="tw"><table class="rec"><tr><th>Time</th><th>What the audience saw</th></tr>
<tr><td>20:00</td><td>Film starts. Full house.</td></tr>
<tr><td>20:18, 20:36, 20:54</td><td>Changeovers. Nobody notices, as it should be.</td></tr>
<tr><td><b>21:12</b></td><td>The screen goes <b>white for about forty seconds</b>. Slow handclap. Then reel 5 starts.</td></tr>
<tr><td>21:30</td><td>Changeover to reel 6. Perfect.</td></tr>
<tr><td>21:48</td><td>Film ends. House lights up.</td></tr></table></div>
<p>Mrs Mott, the usherette, stood at the back of the stalls with her torch all evening, except for a minute or two at 21:12 when she went up to the box.</p>`},
    {id:"log", cat:"Records", title:"Projection box log", sub:"Walter's own record of the night.", type:"Exhibit", ref:"OL/92/1212/E1", date:"12 Dec 1992",
     body:`<p>Walter logged every reel in pen, every night, for thirty-one years.</p>
<p class="hand">Sat 12th. SNOWBOUND EXP. Screen 1. 2000 R1 on. 2018 R2. 2036 R3. 2054 R4.</p>
<p>There are no entries for reels 5 and 6. Reels 5 and 6 were both shown.</p>
<p>When Mr Pell went up afterwards, reel 6 had been rewound and put back in its can, the way Walter always did it. Both projectors were switched off properly.</p>`},
    {id:"pm", cat:"Forensics", title:"Post-mortem and 2020 review", sub:"How he fell, read again.", type:"Medical report", ref:"OL/20/0077/L1", date:"1992 and 2020",
     body:`<p>1992: fractured skull at the <b>back</b> of the head. Bruising across the breastbone. "Consistent with a fall on steps."</p>
<p>2020 review by a Home Office pathologist:</p>
<p>"People who slip going down steps fall forwards, or sit down hard. They injure their hands, wrists, knees, the front of the head. Walter has none of that. He went over <b>backwards</b> from the top, with a broad bruise across the front of the chest. That is what a hard two-handed shove looks like."</p>`},
    {id:"pell_st", cat:"Witnesses", title:"Gordon Pell's statement", sub:"The manager, who found him.", type:"Witness statement", ref:"OL/20/0077/4", date:"14 Feb 2020",
     body:`<p>"I was on the kiosk in the foyer all night. Sweets, drinks, the lot. Saturday, full house, I never left it.</p>
<p>I can't run a projector. Never could. Walter wouldn't let me touch them. In thirty years only two people ever ran those machines: Walter, and young Neil when he was training.</p>
<p>When the film finished I went up the inside stairs. The box door was bolted on the inside, the way Walter kept it. I went round the back and up the fire escape and that's when I saw him.</p>
<p>Yes, I wanted to sell to the bingo people. We argued about it. I'd not have hurt him for it."</p>`},
    {id:"till", cat:"Records", title:"Kiosk till roll", sub:"The foyer till, 12 December.", requires:"pell_st", type:"Exhibit", ref:"OL/92/1212/E4", date:"12 Dec 1992",
     body:`<p>Till roll from the foyer kiosk. Operator 01 is Mr Pell. He was the only person on the kiosk that night.</p>
<div class="tw"><table class="rec"><tr><th>Time</th><th>Sales by operator 01</th></tr>
<tr><td>20:40 to 21:00</td><td>11 sales</td></tr>
<tr><td>21:00 to 21:20</td><td>9 sales</td></tr>
<tr><td>21:20 to 21:40</td><td>8 sales</td></tr></table></div>
<p>The longest gap between two sales after 20:40 is six minutes.</p>`},
    {id:"shirley_st", cat:"Witnesses", title:"Shirley Mott's statement", sub:"The usherette who went up at 21:12.", type:"Witness statement", ref:"OL/20/0077/5", date:"20 Feb 2020",
     body:`<p>"When the screen went white I ran up the inside stairs. The box door was bolted. I knocked and a man's voice shouted, 'Get back down, it's sorted.' Then the film came back on, so I went back down.</p>
<p>In 1992 I told them that was Walter. I've thought about it for twenty-eight years. Walter never in his life said 'sorted'. And he had a stammer on his S's, always had. Whoever that was said it clean, quick, young.</p>
<p>I owed Walter three hundred pounds. He'd told me not to worry about it till the new year."</p>`},
    {id:"irene_int", cat:"Interviews", title:"Irene Briggs, 2020 interview", sub:"Walter's widow.", type:"Interview record", ref:"OL/20/0077/6", date:"3 Mar 2020",
     body:`<p>"Saturday was my bingo night. Every Saturday for twenty years, at the Star in Kirkwood, eight miles away. I got the bus at half six with my sister.</p>
<p>The insurance paid twenty thousand. It paid off the house. That's what Walter took it out for.</p>
<p>He'd been worried for weeks. He said someone had been taking films out of the box at night and bringing them back before morning. He said he knew who."</p>`},
    {id:"bingo", cat:"Records", title:"Star Bingo caller's book", sub:"Kirkwood, 12 December 1992.", requires:"irene_int", type:"Exhibit", ref:"OL/92/1212/E6", date:"12 Dec 1992",
     body:`<p>The caller's book records each winning claim with the time, the seat and the name, checked by the floor manager.</p>
<p class="hand">Game 9. 21:05. Full house £120. Seat 112. Mrs I. Briggs, Ollerby. Checked K.R.</p>
<p>The <i>Kirkwood Advertiser</i> printed a photograph of her holding the cheque, taken in the hall at about 21:10.</p>`},
    {id:"sale", cat:"Records", title:"Northern Leisure offer", sub:"The bid for the Regal.", type:"Company file", ref:"OL/20/0077/8", date:"Nov 1992",
     body:`<p>Letter, 2 November 1992, M. Hale to W. Briggs and G. Pell: an offer of £180,000 for the Regal, "to reopen as a bingo and social club".</p>
<p>Mr Pell signed his acceptance on 9 November. Walter wrote across his copy in pencil: "Not while I'm breathing."</p>
<p>After Walter's death his half passed to Irene. She refused to sell. The Regal stayed a cinema until 2004. Northern Leisure never bought it.</p>`},
    {id:"hale_int", cat:"Interviews", title:"Martin Hale, 2020 interview", sub:"The bingo company's buyer.", type:"Interview record", ref:"OL/20/0077/9", date:"10 Mar 2020",
     body:`<p>"I wanted that building, I'll not pretend otherwise. But I never met Mr Briggs. We did it all by letter.</p>
<p>The night he died I was at our regional dinner in Leicester. Forty of us. I made a speech at nine and I was still at the bar at midnight. I signed for the room."</p>`},
    {id:"letter", cat:"Records", title:"Walter's unsent letter", sub:"Found in the box drawer in 1992. Filed unread.", type:"Exhibit", ref:"OL/92/1212/E9", date:"Dec 1992",
     body:`<p>Handwritten, in an envelope addressed to the Federation Against Copyright Theft, London. Stamped. Never posted.</p>
<p class="hand">"Dear Sirs, I wish to report that my former assistant, Neil Ashworth, has been taking film prints out of my box overnight and copying them for sale on the markets. I sacked him for it in August but I believe he still has a key. I have his name against every missing night in my ledger. I will post this on Monday and I will say all this to the police. W. Briggs."</p>
<p>A note on the back, in the same hand: "Told him Fri. Said I'd give him till Monday to own up."</p>`},
    {id:"neil_int", cat:"Interviews", title:"Neil Ashworth, 2020 interview", sub:"The trainee Walter sacked.", type:"Interview record", ref:"OL/20/0077/10", date:"17 Mar 2020",
     body:`<p class="q">Q. Why were you sacked?</p>
<p>"Walter and me fell out. He was old-fashioned."</p>
<p class="q">Q. Where were you on 12 December 1992?</p>
<p>"In the Crown, all night. Ask anyone. I was there from half seven till closing."</p>
<p class="q">Q. Had you been in the projection box since August?</p>
<p>"Never. Not once. I gave my key back."</p>
<p class="q">Q. Did you ever copy films?</p>
<p>"No comment."</p>`},
    {id:"crown", cat:"Witnesses", title:"The Crown landlady, 2020", sub:"Mrs Joan Fenn, now 79.", type:"Witness statement", ref:"OL/20/0077/11", date:"24 Mar 2020",
     body:`<p>"Neil was in from half seven, yes. He went out about quarter to nine, said he was getting chips. He came back near enough ten with snow on his shoulders and no chips.</p>
<p>When the police came round about Walter, Neil gave me a tenner and asked me to say he'd been in all night, because 'they'll try and pin it on me, after the sacking'. I said it. I've been ashamed of it ever since.</p>
<p>The Crown's five minutes' walk from the back of the Regal."</p>`},
    {id:"tape", cat:"Forensics", title:"Seized pirate videotape", sub:"Snowbound Express, taken off a market stall.", requires:"letter", type:"Laboratory report", ref:"OL/20/0077/L2", date:"2020",
     body:`<p>Seized by trading standards from Ollerby market, January 1993. Re-examined in 2020.</p>
<p>The picture is slightly tilted and framed by a dark border: it was filmed on a camcorder <b>through the glass port of a projection box</b>. The whirr of two projectors is on the soundtrack. The seating and the gold curtains match the Regal's Screen 1.</p>
<p>At 1 hour 12 minutes the picture goes <b>white for forty seconds</b>, an audience slow-handclaps, and reel 5 begins.</p>
<p>The film's distributor confirms the Regal reported one fault in its whole run: Saturday 12 December, last showing. <b>This tape was recorded in the box that night.</b></p>`},
    {id:"lockup", cat:"Forensics", title:"Mill Lane lock-up, searched 2019", sub:"A garage rented since 1990.", requires:"tape", type:"Search record", ref:"OL/19/0410/S1", date:"Nov 2019",
     body:`<p>Searched during an unrelated inquiry. Rented continuously since 1990 by N. Ashworth.</p>
<p>Recovered: four video recorders wired together, a Panasonic camcorder with a home-made bracket sized to fit a projection port, and 61 labelled master tapes.</p>
<p class="hand">Label on tape 44: "SNOW EXP — REGAL 12/12 — MASTER"</p>
<p>A Regal projection box key was on the hook by the door.</p>`}
  ],
  killer:"neil",
  motives:[
    {id:"a", t:"To stop Walter reporting his film copying to the police on Monday", ok:true},
    {id:"b", t:"To force the sale of the Regal to the bingo company"},
    {id:"c", t:"For the £20,000 life insurance"},
    {id:"d", t:"Over a £300 debt"}
  ],
  howQ:"How did Walter die?",
  hows:[
    {id:"a", t:"Shoved backwards off the top of the fire escape at the projection box door", ok:true},
    {id:"b", t:"Slipped on ice while carrying film cans down to his car"},
    {id:"c", t:"Struck from behind in the yard as he reached his car"},
    {id:"d", t:"Overcome by fumes from a projector lamp and fell"}
  ],
  solution:[
    "<b>Neil Ashworth killed Walter Briggs.</b> He had been taking prints out of the box at night and selling copies. Walter sacked him in August, wrote to the anti-piracy people, and on the Friday told Neil he would post the letter on Monday.",
    "On the Saturday Neil left the Crown at quarter to nine, let himself into the box with the key he said he had handed back, and set up his camcorder at the port. Walter logged reel 4 at 20:54, then stepped out on to the fire escape landing with two cans. Neil shoved him backwards over the rail of the top step. The cans were still on the landing; the pathologist found no sign of a slip.",
    "Then Neil did what only a trained projectionist could. He missed the 21:12 changeover by forty seconds, told Shirley to 'get back down, it's sorted', ran reels 5 and 6 perfectly, rewound and canned them the way Walter taught him, and bolted the door. His own camcorder recorded the white screen. He was back at the Crown by ten with snow on his shoulders.",
    "Pell was serving at the kiosk all night and could not run a projector. Irene was eight miles away winning at bingo at 21:05. Hale was at a dinner in Leicester. Shirley was the one who went up the stairs, and the voice that answered her was not Walter's."
  ],
  victims:[{k:"v_cinema",name:"Walter Briggs",sub:"63 · Projectionist"}],
  links:[
   {a:["log"],b:["timeline"],t:"His last entry was 20:54. The next change went wrong."},
   {a:["scene"],b:["weather"],t:"Dry underneath: down before the snow at 21:35"},
   {a:["scene"],b:["pm"],t:"Cans left at the top, and he went over backwards"},
   {a:["shirley_st"],b:["log","timeline"],t:"Someone else was running the box after 21:12"},
   {a:["pell_st"],b:["timeline","shirley_st"],t:"Only Walter or Neil could have finished the film"},
   {a:["letter"],b:["neil_int","s:neil"],t:"Walter was reporting him on Monday"},
   {a:["neil_int"],b:["crown"],t:"Not in the pub all night: out from 20:45 to 22:00"},
   {a:["tape"],b:["timeline"],t:"The pirate tape has the same forty seconds of white"},
   {a:["tape"],b:["lockup"],t:"The master tape was in his garage, with a box key"},
   {a:["pell_st","s:pell"],b:["till"],t:"Serving at the kiosk all through the film",clears:"pell"},
   {a:["irene_int","s:irene"],b:["bingo"],t:"Winning at bingo in Kirkwood at 21:05",clears:"irene"},
   {a:["sale"],b:["hale_int","s:hale"],t:"Never met him, and in Leicester all night",clears:"hale"},
   {a:["timeline"],b:["s:shirley"],t:"In the stalls with her torch all evening",clears:"shirley"}
  ],
  map:{name:"Ollerby",seed:37,scale:"¼ mile",
   water:[{d:"M-10 120 C80 140 150 110 230 130 S340 170 410 150",w:3,label:"Oller Beck",lx:150,ly:118,rot:-4}],
   woods:["M300 40 q40 -20 70 6 q8 36 -30 44 q-42 0 -40 -50z","M30 400 q40 -26 72 0 q10 40 -28 50 q-44 2 -44 -50z"],
   roads:[{d:"M-10 270 C90 262 180 280 250 272 S350 258 410 262",c:"a"},{d:"M200 -10 C205 80 210 180 214 270 S220 420 226 510",c:"b"},{d:"M214 300 C250 320 280 340 320 380",c:"m"},{d:"M214 230 C170 220 140 210 100 200",c:"m"},{d:"M250 272 C260 230 290 200 330 190",c:"m"}],
   rail:["M-10 470 C120 455 260 480 410 460"],
   built:[[214,272,30],[100,200,8],[322,382,9],[330,190,7],[150,330,6]],
   labels:[{t:"OLLERBY",x:270,y:300,c:"town"},{t:"to Kirkwood 8 miles",x:300,y:500,c:"rd"},{t:"High Street",x:130,y:258,c:"rd"},{t:"Mill Lane",x:280,y:352,c:"rd"}],
   pins:[
    {id:"regal",x:224,y:262,name:"The Regal",note:"Cinema. The fire escape runs down the back to the yard."},
    {id:"crown",x:150,y:328,name:"The Crown",note:"Pub. Five minutes' walk from the back of the Regal."},
    {id:"lockup",x:320,y:382,name:"Mill Lane garages",note:"Lock-up garages behind the old mill."},
    {id:"market",x:100,y:200,name:"Market square",note:"Saturday market. Pirate videos sold from a stall."},
    {id:"briggs",x:330,y:190,name:"Briggs house",note:"Walter and Irene's home on Beck Road."},
    {id:"bus",x:226,y:478,name:"Bus station",note:"The 18:30 bus to Kirkwood and the Star Bingo."}
   ],
   route:{q:"String the killer's movements on the night of 12 December, in order.",order:["crown","regal","lockup"],
    notes:["20:45. Leaves the bar, 'for chips'.","Up the fire escape with his key and camcorder. Walter is on the landing.","About 21:55. Camcorder and master tape locked away, then back to the bar by ten."]}}
});

Object.assign(PEOPLE,{
 v_cinema:{n:"Walter Briggs",s:"#e0b898",h:"#c8c8c2",st:"balding",top:"#3a3a40",gl:1,old:1,e:"92"},
 pell:{s:"#dcb090",h:"#4a3a2a",st:"balding",top:"#2a2e3a",tie:1,mo:1,e:"92"},
 irene:{s:"#e6c2a6",h:"#cfcfc8",st:"curly",top:"#6a4a6a",gl:1,old:1,e:"92"},
 neil:{s:"#dcae8c",h:"#2a1e16",st:"short",top:"#2b3b2a",e:"92"},
 shirley:{s:"#e8c4a8",h:"#8a3a22",st:"bob",top:"#7a1e26",e:"92"},
 hale:{s:"#d8a888",h:"#3a2a1e",st:"short",top:"#1e2a44",tie:1,e:"92"}
});
["v_cinema","pell","irene","neil","shirley","hale"].forEach(k=>PHOTOS.add(k));

EXTRA.cinema={
  scene:{photo:{src:"scene_cinema.jpg",cap:"Yard behind the Regal, 22:40, 12 Dec 92. Film cans on the top landing."}},
  till:{rc:[{head:"REGAL CINEMA  KIOSK",lines:["12/12/92","OP 01","--------------------",["21:08  KIA-ORA","0.45"],["21:11  REVELS","0.38"],["21:15  CORNETTO x2","1.60"],["21:19  POPCORN LGE","0.90"],"--------------------","...continues"]}]},
  hale_int:{rc:[{head:"GRANTHAM HOUSE HOTEL",lines:["LEICESTER","12/12/92","NORTHERN LEISURE DINNER","--------------------",["BAR  ROOM 31","23:52"],["4 x LAGER","5.60"],"SIGNED  M HALE","--------------------","THANK YOU"]}]},
  bingo:{news:[{paper:"Kirkwood Advertiser",date:"Thursday 17 December 1992",head:"Ollerby gran calls 'house' on £120",body:"Irene Briggs, 60, scooped the full house at the Star on Saturday night, minutes after nine. Sadly, Mrs Briggs returned home to the news that her husband had died in an accident at the Regal."}]}
};
