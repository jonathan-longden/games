/* ============================== CASE 7: THE FINAL WHISTLE ==============================
   Sold in the shop. Free while the shop is switched off (see shop.js). */
CASES.push({
  id:"ground", ref:"FB/85/0508", title:"The Final Whistle", level:"Inspector", mins:"45 to 60 min", paid:"case_ground",
  place:"Brook Lane, Fenbridge", date:"Tuesday 7 May 1985",
  blurb:"The last home game of a bad season. The next morning the chairman is found dead in the boardroom, the safe open and the gate money gone. A burglary, everyone said. Nobody was ever charged.",
  brief:[
    "At 06:40 on Wednesday 8 May 1985, the groundsman at Fenbridge Town FC found the club chairman, <b>Harold Webb, 61</b>, dead on the boardroom floor at Brook Lane.",
    "He had been struck once on the back of the head. The boardroom window was smashed, the safe stood open, and <b>£4,200 in gate money</b> from the night's match was gone.",
    "Police treated it as a burglary that went wrong. Nobody was ever charged. In 2023 the club's old filing cabinets were cleared out ahead of the ground being sold for housing, and boxes of papers came to us.",
    "<b>Your job:</b> work out who killed Harold, why, and how."
  ],
  budget:10,
  suspects:[
    {id:"finch", name:"Gerald Finch", facts:"49 · Club treasurer", note:"Kept the club's books for twelve years. Counted the gate money with Harold that night."},
    {id:"rourke", name:"Mick Rourke", facts:"35 · Team manager", note:"Fenbridge were relegated that night. Harold told the dressing room Mick would be gone by Friday."},
    {id:"dawn", name:"Dawn Webb", facts:"28 · Club secretary · Harold's daughter", note:"Inherited her father's majority shareholding in the club."},
    {id:"clegg", name:"Sid Clegg", facts:"66 · Groundsman · Found the body", note:"Lives in the cottage by the main gate. Has keys to everything. Served two years for burglary in 1961."},
    {id:"platt", name:"Dean Platt", facts:"22 · Striker", note:"Harold refused his transfer to a bigger club in April. Dean called him 'a dinosaur' in the local paper."}
  ],
  leads:[
    {id:"scene", cat:"Scene", title:"The boardroom", sub:"Fenbridge CID report, 8 May 1985.", type:"Scene report", ref:"FB/85/0508/1", date:"8 May 1985",
     body:`<p>Harold was face down by the boardroom table. Beside him lay the club's brass <b>Player of the Year</b> statuette, wiped clean, with his blood on the base.</p>
<p>The window beside the door to the main stand terrace was smashed. The safe in the corner was <b>open, not forced</b>, its key still in the lock. The cash bags were gone.</p>
<p>Harold's own safe key was on the chain in his waistcoat pocket. The officer's note: "Burglar got in through the window, panicked when the old man walked in."</p>`},
    {id:"glass", cat:"Forensics", title:"The broken window, 2023", sub:"The 1985 scene photographs, re-examined.", requires:"scene", type:"Laboratory report", ref:"FB/23/0071/L1", date:"2023",
     body:`<p>The 1985 photographs show both sides of the broken window.</p>
<p>"Nearly all of the glass is lying <b>outside</b>, on the terrace. Very little fell into the boardroom. A pane broken from outside sprays glass into the room. This window was broken <b>from inside the boardroom</b>, to make it look like a way in."</p>`},
    {id:"keys", cat:"Records", title:"Who held a safe key", sub:"The club's key register.", type:"Exhibit", ref:"FB/23/0071/E2", date:"Kept 1979 to 1985",
     body:`<p>The safe had two keys. The register, in Dawn Webb's handwriting:</p>
<div class="tw"><table class="rec"><tr><th>Key</th><th>Held by</th></tr>
<tr><td>Safe, No. 1</td><td>Chairman, H. Webb</td></tr>
<tr><td>Safe, No. 2</td><td>Treasurer, G. Finch</td></tr></table></div>
<p>The groundsman's ring held keys to the gates, stands and dressing rooms only. Harold's key was on him. The key in the open safe was <b>No. 2</b>.</p>`},
    {id:"pm", cat:"Forensics", title:"Post-mortem", sub:"Cause and time of death.", type:"Medical report", ref:"FB/85/0508/3", date:"9 May 1985",
     body:`<p>One heavy blow to the back of the head, from behind, with a squared edge that matches the base of the statuette. No defence wounds. He did not see it coming, or he was not afraid of the person behind him.</p>
<p>Time of death, from the stomach contents and the body temperature: between <b>22:30 and 23:30</b> on 7 May.</p>`},
    {id:"finch_int", cat:"Interviews", title:"Gerald Finch, 1985 interview", sub:"The treasurer.", type:"Interview record", ref:"FB/85/0508/5", date:"9 May 1985",
     body:`<p>"Harold and I counted the gate together in the boardroom after the match. Four thousand two hundred. I put it in the safe at ten and locked it.</p>
<p>I left at quarter past ten, by the players' gate, and drove straight home. Harold was alive and sat at the table with a whisky. He said he'd lock up.</p>
<p>My key? It's on my ring at home. I must have left it in the safe. No, I can't explain that."</p>`},
    {id:"bar", cat:"Records", title:"Supporters' bar till roll", sub:"The club bar under the main stand.", requires:"finch_int", type:"Exhibit", ref:"FB/23/0071/E6", date:"7 May 1985",
     body:`<p>The till took an operator number and, for committee members, the name on the tab.</p>
<div class="tw"><table class="rec"><tr><th>Time</th><th>Sale</th></tr>
<tr><td>22:31</td><td>2 bitter. Cash</td></tr>
<tr><td><b>22:40</b></td><td>Large whisky, bitter. Tab: <b>G. FINCH</b></td></tr>
<tr><td>22:52</td><td>Bar closed</td></tr></table></div>
<p>The barmaid, 2023: "Mr Finch came in late on his own, white as a sheet. He had a double and went back up the stairs towards the boardroom."</p>`},
    {id:"audit", cat:"Records", title:"Letter from the auditors", sub:"Found in Harold's desk drawer.", type:"Exhibit", ref:"FB/23/0071/E7", date:"2 May 1985",
     body:`<p>From Hendry and Cole, chartered accountants, to H. Webb, marked <b>Private</b>:</p>
<p>"Further to your telephone call, we will attend Brook Lane on <b>Thursday 9 May</b> to examine the club's accounts in full, as you request, without notice to other officers."</p>
<p>On Harold's desk blotter, in pencil: <span class="hand">"Gerald: where is the Castleford transfer money? £11,600. Ask him Tues night."</span></p>`},
    {id:"books", cat:"Forensics", title:"The club accounts, 2023", sub:"A forensic accountant reads the ledgers.", requires:"audit", type:"Expert report", ref:"FB/23/0071/L8", date:"2023",
     body:`<p>"Between 1983 and 1985, <b>£11,600</b> from transfer fees and sponsorship never reached the club's bank. Every entry that hides it is in the treasurer's hand.</p>
<p>After Mr Webb's death the auditors' visit was cancelled. The missing money was written off as 'gate losses, burglary 7 May', which made the hole look much smaller than it was."</p>`},
    {id:"bsoc", cat:"Records", title:"Fenbridge Building Society", sub:"Account of G. Finch, 1985.", requires:"books", type:"Bank record", ref:"FB/23/0071/E9", date:"1985",
     body:`<div class="tw"><table class="rec"><tr><th>Date</th><th>Paid in</th></tr>
<tr><td>3 Jun 1985</td><td>Cash, £1,000</td></tr>
<tr><td>17 Jun 1985</td><td>Cash, £1,000</td></tr>
<tr><td>1 Jul 1985</td><td>Cash, £1,200</td></tr>
<tr><td>15 Jul 1985</td><td>Cash, £1,000</td></tr></table></div>
<p>Total: <b>£4,200</b>, in cash, in the eight weeks after the "burglary". Mr Finch's salary was paid into a different bank, by cheque.</p>`},
    {id:"rourke_int", cat:"Interviews", title:"Mick Rourke, 2023", sub:"The manager, now 73.", type:"Interview record", ref:"FB/23/0071/10", date:"14 Mar 2023",
     body:`<p>"Harold sacked me in front of the lads. I said things I'm not proud of. I'd have liked to swing for him, but I didn't.</p>
<p>After the game I went straight to Radio Fenland in town to do the phone-in. Relegation night. I took a pasting from the fans for an hour on air."</p>`},
    {id:"radio", cat:"Records", title:"Radio Fenland running order", sub:"Tuesday Sports Phone-in.", requires:"rourke_int", type:"Broadcast log", ref:"FB/23/0071/E11", date:"7 May 1985",
     body:`<div class="tw"><table class="rec"><tr><th>Time</th><th>Item</th></tr>
<tr><td>22:30</td><td>Phone-in opens. Guest in studio: Mick Rourke, Fenbridge Town</td></tr>
<tr><td>23:00</td><td>News</td></tr>
<tr><td>23:05</td><td>Phone-in continues, Rourke still in studio</td></tr>
<tr><td>23:35</td><td>Close</td></tr></table></div>
<p>The station is in the Market Place, two miles from Brook Lane. The tape of the programme still exists.</p>`},
    {id:"dawn_int", cat:"Interviews", title:"Dawn Webb, 2023", sub:"Harold's daughter, now 66.", type:"Interview record", ref:"FB/23/0071/12", date:"21 Mar 2023",
     body:`<p>"Yes, I got Dad's shares. I sold them for a pound to a supporters' trust in 1987. That's what I thought of the money.</p>
<p>That night my little boy fell down the stairs at home and broke his arm. I was at the General with him from before ten until gone one in the morning."</p>`},
    {id:"aande", cat:"Records", title:"Fenbridge General, casualty book", sub:"7 to 8 May 1985.", requires:"dawn_int", type:"Hospital record", ref:"FB/23/0071/E13", date:"7 May 1985",
     body:`<p class="hand">21:48. Webb, Lee, aged 4. Fall at home. Brought in by mother, Miss D. Webb. X-ray 22:30. Plaster 00:15. Mother present throughout. Discharged 00:55.</p>`},
    {id:"clegg_st", cat:"Witnesses", title:"Sid Clegg's statement", sub:"The groundsman who found Harold.", type:"Witness statement", ref:"FB/85/0508/2", date:"8 May 1985",
     body:`<p>"I'll say it before you do: I did two years for burglary when I was a lad. I've been straight since. Mr Webb gave me this job knowing.</p>
<p>Tuesday night I was at the Fenbridge Arms for the darts league from half nine. Got back to the cottage after midnight and went to bed. I found him at twenty to seven when I went to open up.</p>
<p>The players' gate was on the latch when I came back. Only the committee use that gate."</p>`},
    {id:"darts", cat:"Records", title:"Darts league match card", sub:"Fenbridge Arms v The Plough.", requires:"clegg_st", type:"Exhibit", ref:"FB/23/0071/E15", date:"7 May 1985",
     body:`<p>The card is signed by both captains and the marker after every leg, with the time.</p>
<p class="hand">Singles: S. Clegg v R. Dunn. Leg 1, 22:20. Leg 2, 22:38. Leg 3, 22:59. Pairs: Clegg and Nuttall, 23:20. Final leg 23:41.</p>
<p>The Fenbridge Arms is a mile and a half from Brook Lane. Sid Clegg doesn't drive.</p>`},
    {id:"platt_st", cat:"Witnesses", title:"Dean Platt, 2023", sub:"The striker, now 60.", type:"Witness statement", ref:"FB/23/0071/16", date:"28 Mar 2023",
     body:`<p>"I did call him a dinosaur. He was one. But I got my move in the summer anyway.</p>
<p>After the game I got straight in the car and drove to my girlfriend's in Coventry. I got pulled for speeding on the way, which is the only reason I can tell you exactly where I was."</p>
<p>Warwickshire Police fixed penalty: <b>22:52, M6 southbound, junction 2</b>. That is 95 miles from Fenbridge.</p>`}
  ],
  killer:"finch",
  motives:[
    {id:"a", t:"Harold had found the missing £11,600 and called in the auditors for Thursday", ok:true},
    {id:"b", t:"To take over the club from Harold"},
    {id:"c", t:"Revenge for being sacked after relegation"},
    {id:"d", t:"A burglar after the gate money"}
  ],
  howQ:"How did Harold die?",
  hows:[
    {id:"a", t:"Hit from behind with the statuette by someone he trusted, then the window broken from inside", ok:true},
    {id:"b", t:"Disturbed a burglar who climbed in through the window"},
    {id:"c", t:"Fell and struck his head on the boardroom table"},
    {id:"d", t:"Struck on the terrace and dragged into the boardroom"}
  ],
  solution:[
    "<b>Gerald Finch killed Harold Webb.</b> For two years Finch had been taking transfer and sponsorship money, £11,600 of it. Harold noticed, booked the auditors for Thursday without telling him, and meant to have it out with him after the match.",
    "Finch did not leave at quarter past ten. He was in the supporters' bar at 22:40, white as a sheet, and went back up to the boardroom. Harold was sat at the table with his back to him. One blow with the statuette, which Finch wiped. He opened the safe with his own key, No. 2, and left it in the lock in his hurry.",
    "Then he smashed the window from the inside to invent a burglar, and left by the players' gate, which Sid Clegg found on the latch. The 'stolen' £4,200 was paid into his building society in cash over the summer, and the burglary was used to bury the much bigger hole in the books.",
    "Rourke was live on Radio Fenland from 22:30. Dawn was at casualty with her son all night. Clegg was throwing darts a mile and a half away until 23:41. Platt was booked for speeding on the M6 at 22:52."
  ],
  victims:[{k:"v_ground",name:"Harold Webb",sub:"61 · Club chairman"}],
  links:[
   {a:["scene"],b:["glass"],t:"The window was broken from inside: no burglar"},
   {a:["scene"],b:["keys","s:finch"],t:"The safe was opened with Finch's key, No. 2"},
   {a:["finch_int"],b:["bar"],t:"Still at the ground at 22:40, not home"},
   {a:["bar"],b:["pm"],t:"Back up to the boardroom inside the time of death"},
   {a:["audit"],b:["books","s:finch"],t:"Harold was about to expose £11,600 missing"},
   {a:["books"],b:["bsoc"],t:"£4,200 in cash paid in after the 'burglary'"},
   {a:["clegg_st"],b:["finch_int"],t:"The committee's players' gate was left on the latch"},
   {a:["rourke_int","s:rourke"],b:["radio"],t:"Live on air from 22:30 to 23:35",clears:"rourke"},
   {a:["dawn_int","s:dawn"],b:["aande"],t:"At casualty with her son all night",clears:"dawn"},
   {a:["clegg_st","s:clegg"],b:["darts"],t:"Playing darts a mile and a half away",clears:"clegg"},
   {a:["s:platt"],b:["platt_st"],t:"Booked on the M6 at 22:52",clears:"platt"}
  ],
  map:{name:"Fenbridge",seed:85,scale:"½ mile",
   water:[{d:"M-10 330 C80 320 160 345 240 330 S360 310 410 318",w:4,label:"River Fen",lx:120,ly:318,rot:-2}],
   woods:["M300 60 q40 -24 70 4 q8 38 -30 46 q-44 0 -40 -50z"],
   roads:[{d:"M-10 200 C100 196 220 204 410 198",c:"a"},{d:"M180 -10 C184 100 190 200 196 300 S204 420 210 510",c:"b"},{d:"M196 260 C240 262 280 270 330 280",c:"m"},{d:"M196 150 C150 146 110 140 70 136",c:"m"},{d:"M196 400 C240 404 280 410 320 420",c:"m"}],
   rail:["M-10 470 C120 460 260 476 410 464"],
   built:[[300,120,12],[196,200,16],[90,140,9],[320,420,8],[120,260,7]],
   labels:[{t:"FENBRIDGE",x:240,y:180,c:"town"},{t:"Brook Lane",x:290,y:260,c:"rd"},{t:"Market Place",x:120,y:190,c:"rd"},{t:"to the M6",x:300,y:495,c:"rd"}],
   pins:[
    {id:"bar",x:318,y:286,name:"Supporters' bar",note:"Under the main stand at Brook Lane."},
    {id:"board",x:334,y:270,name:"Boardroom",note:"Top of the main stand, door onto the terrace."},
    {id:"gate",x:350,y:296,name:"Players' gate",note:"Side gate. Committee keys only."},
    {id:"radio",x:196,y:200,name:"Radio Fenland",note:"Studio in the Market Place."},
    {id:"arms",x:90,y:140,name:"Fenbridge Arms",note:"Pub. Darts league on Tuesdays."},
    {id:"bsoc",x:220,y:212,name:"Building society",note:"Fenbridge Building Society, High Street."}
   ],
   route:{q:"String the killer's movements from the night of 7 May, in order.",order:["bar","board","gate","bsoc"],
    notes:["22:40. A double whisky in the bar, after he says he went home.","About 22:50. Back up to the boardroom. One blow, the safe, the window.","Out by the players' gate, left on the latch.","June to July. Pays the £4,200 in, a thousand at a time."]}}
});

Object.assign(PEOPLE,{
 v_ground:{n:"Harold Webb",s:"#e0b898",h:"#c8c8c2",st:"balding",top:"#2a2e3a",tie:1,old:1,e:"94"},
 finch:{s:"#e2b898",h:"#6a5a48",st:"short",top:"#3a3a30",tie:1,gl:1,e:"94"},
 rourke:{s:"#dcae8c",h:"#2a1e16",st:"short",top:"#1e2a44",mo:1,e:"94"},
 dawn:{s:"#e8c4a8",h:"#5a3a22",st:"long",top:"#7a3a4a",e:"94"},
 clegg:{s:"#d8a888",h:"#9a9a92",st:"balding",top:"#4a5a3a",old:1,e:"94"},
 platt:{s:"#c8946c",h:"#1a1816",st:"short",top:"#8a1e1e",e:"94"}
});
["v_ground","finch","rourke","dawn","clegg","platt"].forEach(k=>PHOTOS.add(k));

EXTRA.ground={
  scene:{photo:{src:"scene_ground.jpg",cap:"Boardroom, Brook Lane, 08:15, 8 May 85. The safe open, the window behind."}},
  bar:{rc:[{head:"FENBRIDGE TOWN FC  BAR",lines:["07/05/85","TILL 1","--------------------",["22:31 BITTER x2","1.30"],["22:40 LGE WHISKY","1.10"],["22:40 BITTER","0.65"],"TAB  G. FINCH","--------------------","BAR CLOSED 22:52"]}]},
  platt_st:{rc:[{kind:"ticket",head:"WARWICKSHIRE POLICE",lines:[["FIXED PENALTY","SPEEDING"],["M6 S/B J2","22:52"],["07 MAY 85","88 MPH"],["DRIVER","D. PLATT"]]}]},
  rourke_int:{news:[{paper:"Fenbridge Echo",date:"Wednesday 8 May 1985",head:"Rourke faces the fans live on air as Town go down",body:"Mick Rourke took to the airwaves last night within half an hour of the final whistle, facing an hour of angry callers on Radio Fenland's phone-in. 'I'll hold my hands up,' he said."}]}
};
