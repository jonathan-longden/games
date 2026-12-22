/* ============================== CASE 8: THE NIGHT FERRY ==============================
   Sold in the shop. Free while the shop is switched off (see shop.js). */
CASES.push({
  id:"ferry", ref:"HX/80/1018", title:"The Night Ferry", level:"Chief Inspector", mins:"50 to 65 min", paid:"case_ferry",
  place:"MV Lady Cecily, North Sea", date:"Saturday 18 October 1980",
  blurb:"An overnight ferry to Rotterdam. A woman goes out on deck for some air after midnight and is never seen alive again. Seasick, slipped at the rail, the inquest said. Except she wasn't the slipping sort.",
  brief:[
    "On the night of 18 October 1980, <b>Pamela Vance, 38</b>, was a passenger on the overnight ferry <b>MV Lady Cecily</b> from Hullmouth to Rotterdam, on a weekend away with her husband and her best friend.",
    "At 02:30 her husband reported her missing. The ship was searched. Three days later her body was recovered off the Dutch coast. The inquest returned an <b>open verdict</b>: probably seasick at the rail in rough weather, and fell.",
    "Pamela was an officer with HM Customs at Hullmouth docks. In 2022 her family asked us to look again.",
    "<b>Your job:</b> work out who killed Pamela, why, and how."
  ],
  budget:11,
  suspects:[
    {id:"graham", name:"Graham Vance", facts:"41 · Pamela's husband · Sales rep", note:"Took out a £50,000 life policy on Pamela in July 1980. Reported her missing."},
    {id:"valerie", name:"Valerie Price", facts:"36 · Pamela's best friend", note:"Travelling with the couple. Owed Pamela £600."},
    {id:"mullen", name:"Ray Mullen", facts:"50 · Lorry driver", note:"Hullmouth haulier. Booked on as a freight driver with his trailer on the vehicle deck."},
    {id:"dekker", name:"Karl Dekker", facts:"45 · Bosun, MV Lady Cecily", note:"Dutch crew. Was seen speaking sharply to Pamela at dinner about a closed door."},
    {id:"norris", name:"Owen Norris", facts:"29 · Barman, Starlight Lounge", note:"Pamela complained to the purser about him short-changing her."}
  ],
  leads:[
    {id:"report", cat:"Scene", title:"Ship's search report", sub:"Master's report to Hullmouth police.", type:"Scene report", ref:"HX/80/1018/1", date:"19 Oct 1980",
     body:`<p>Mrs Vance was last seen by her husband at about <b>00:15</b>, when she left their cabin, 214, saying she wanted some air on deck.</p>
<p>Weather: wind force 6, heavy rain from about <b>00:20</b>. Passenger decks open. <b>Vehicle decks closed to passengers at sea</b>, by law.</p>
<p>The ship was searched from 02:40. Nothing was found except a lady's <b>green silk headscarf</b>, caught on a lashing chain on the lower vehicle deck, which nobody connected to her at the time.</p>`},
    {id:"pm", cat:"Forensics", title:"Post-mortem, Rotterdam", sub:"Translated in 2022.", type:"Medical report", ref:"HX/22/0019/L1", date:"23 Oct 1980",
     body:`<p>Drowning in sea water. But before she went into the water she had a <b>depressed fracture to the back of the skull</b>, from a single blow with a heavy, narrow metal object. The Dutch pathologist wrote that this "would have caused unconsciousness".</p>
<p>Under the fingernails of both hands: <b>thick black grease</b> and grains of road grit.</p>
<p>The English inquest was told only "head injury consistent with a fall".</p>`},
    {id:"grease", cat:"Forensics", title:"The grease, 2022", sub:"The Dutch samples, still in a lab freezer in Rotterdam.", requires:"pm", type:"Laboratory report", ref:"HX/22/0019/L2", date:"2022",
     body:`<p>"A heavy lithium grease of the type used in 1980 on <b>lorry trailer coupling plates and lashing chains</b>. Nobody gets this under their nails on a passenger deck. She had been on a vehicle deck, touching a trailer or its chains, shortly before she died."</p>`},
    {id:"scarf", cat:"Records", title:"Vehicle deck plan", sub:"Freight stowage, lower vehicle deck.", requires:"report", type:"Ship's record", ref:"HX/80/1018/E3", date:"18 Oct 1980",
     body:`<p>The deck plan shows where every trailer was lashed down.</p>
<div class="tw"><table class="rec"><tr><th>Bay</th><th>Trailer</th><th>Driver</th></tr>
<tr><td>15</td><td>Refrigerated, fish</td><td>J. Barrow</td></tr>
<tr><td>16</td><td>Machine parts</td><td>A. Kemp</td></tr>
<tr><td><b>17</b></td><td>"Agricultural equipment"</td><td><b>R. Mullen</b></td></tr>
<tr><td>18</td><td>Empty, return</td><td>P. Singh</td></tr></table></div>
<p>The scarf was found on the lashing chain at <b>bay 17</b>. Graham Vance identified it in 2022: "She was wearing it when she left the cabin."</p>`},
    {id:"graham_st", cat:"Witnesses", title:"Graham Vance's statement", sub:"The husband, 1980.", type:"Witness statement", ref:"HX/80/1018/4", date:"19 Oct 1980",
     body:`<p>"At dinner Pam went quiet and kept looking at a man on the drivers' table. Later she said, 'That's Ray Mullen. We've had our eye on him for two years. He's carrying something, I'd put money on it. I'm going to have a quiet look, then tell the purser in the morning.'</p>
<p>I told her not to be daft. She went out about quarter past twelve. I was sick as a dog, I went down to the ship's nurse. When I got back at two she still wasn't there."</p>`},
    {id:"sickbay", cat:"Records", title:"Ship's sick bay log", sub:"Nurse on duty: Sister M. de Groot.", requires:"graham_st", type:"Medical log", ref:"HX/80/1018/E5", date:"18 to 19 Oct 1980",
     body:`<div class="tw"><table class="rec"><tr><th>Time</th><th>Entry</th></tr>
<tr><td>00:28</td><td>Mr G. Vance, cabin 214. Severe seasickness. Injection given. To lie down here.</td></tr>
<tr><td>01:00</td><td>Mr Vance asleep on couch.</td></tr>
<tr><td>01:50</td><td>Mr Vance woke, steadier. Discharged 02:05.</td></tr></table></div>
<p>Sister de Groot, 2022: "He was in no state to stand up, let alone carry anyone. He never left my room."</p>`},
    {id:"policy", cat:"Records", title:"Life policy on Pamela", sub:"Prudential, July 1980.", type:"Insurer's file", ref:"HX/22/0019/E6", date:"Jul 1980",
     body:`<p>A joint life policy: £50,000 on each of them, paid to the survivor. Taken out when they bought their house. Both signed. <b>The same policy was on Graham's life too.</b></p>
<p>Graham Vance never claimed. A note on the file: "Husband declined to proceed while the verdict was open."</p>`},
    {id:"mullen_int", cat:"Interviews", title:"Ray Mullen, 1980", sub:"The lorry driver.", type:"Interview record", ref:"HX/80/1018/7", date:"20 Oct 1980",
     body:`<p class="q">Q. Did you know Mrs Vance?</p>
<p>"Never seen her before. She was staring at me at dinner, I'll give you that."</p>
<p class="q">Q. Where were you after midnight?</p>
<p>"In my bunk in the drivers' cabin from about eleven. I was asleep before twelve. Drivers have to rest."</p>
<p class="q">Q. Did you go down to the vehicle deck?</p>
<p>"Not allowed at sea. Never."</p>`},
    {id:"steward", cat:"Witnesses", title:"The drivers' steward, 2022", sub:"Mr Peter Hales, now 68.", requires:"mullen_int", type:"Witness statement", ref:"HX/22/0019/8", date:"14 Jun 2022",
     body:`<p>"The drivers' cabins were my corridor. Ray Mullen's bunk was empty when I did my round at quarter to twelve, and still empty at half past twelve.</p>
<p>About ten to one he rang for a pot of tea. When I took it in he was <b>wet through</b>, hair and shoulders, like he'd been out on the open deck in the rain. His hands were black. He gave me a fiver and said 'You never saw me.' Nobody ever asked me."</p>`},
    {id:"pamela", cat:"Records", title:"Pamela's customs notebook", sub:"HM Customs, Hullmouth. Released 2022.", type:"Exhibit", ref:"HX/22/0019/E9", date:"1978 to 1980",
     body:`<p>Pamela kept a working notebook on suspected smugglers through Hullmouth.</p>
<p class="hand">"MULLEN, R. Haulier. 'Agricultural' loads to Rotterdam, back empty. Twice stopped, nothing found. Trailer floor sits high. False floor? Need a look at sea when he can't move it. 1980."</p>`},
    {id:"seizure", cat:"Records", title:"Dutch customs seizure", sub:"Rotterdam Europoort, April 1981.", requires:"pamela", type:"Customs record", ref:"NL/81/0442", date:"Apr 1981",
     body:`<p>Six months after Pamela died, Dutch customs searched an "agricultural equipment" trailer at Europoort and found a <b>false floor</b> holding 40 kg of cannabis resin.</p>
<p>Trailer registration: the same trailer listed in <b>bay 17</b> on the Lady Cecily on 18 October 1980. The driver, Ray Mullen, served four years in the Netherlands.</p>`},
    {id:"bar", cat:"Witnesses", title:"Owen Norris, 2022", sub:"The barman, now 71.", type:"Witness statement", ref:"HX/22/0019/11", date:"20 Jun 2022",
     body:`<p>"She complained I'd short-changed her. I probably had. I was a bit of a spiv in those days. But I was behind the bar of the Starlight Lounge from eight till two, every night of that run. Sixty people saw me."</p>
<p>The purser's bar takings sheet is signed by Norris at <b>23:30, 00:30 and 01:30</b>, each time with the duty officer.</p>`},
    {id:"valerie_int", cat:"Interviews", title:"Valerie Price, 2022", sub:"Pamela's best friend, now 78.", type:"Interview record", ref:"HX/22/0019/12", date:"27 Jun 2022",
     body:`<p>"I owed her six hundred pounds and she'd told me not to worry. She was like that.</p>
<p>I was in the disco in the Starlight Lounge till they shut. They had a dance competition at one o'clock and I won a bottle of Babycham. There's a photo somewhere."</p>`},
    {id:"photo", cat:"Records", title:"The ship's photographer", sub:"Starlight Lounge, 19 October, about 01:05.", requires:"valerie_int", type:"Photograph and log", ref:"HX/22/0019/E13", date:"19 Oct 1980",
     body:`<p>The ship's photographer took prints for sale. His log: "Roll 3, frames 1 to 12, Starlight dance contest, 00:45 to 01:10."</p>
<p>Frame 9 shows <b>Valerie Price</b> being handed a bottle of Babycham by the cruise director. The lounge clock behind them reads <b>five past one</b>.</p>`},
    {id:"bridge", cat:"Records", title:"Bridge watch log", sub:"Middle watch, 00:00 to 04:00.", type:"Ship's record", ref:"HX/80/1018/E14", date:"18 to 19 Oct 1980",
     body:`<p>The middle watch: Second Officer Vos, Bosun K. Dekker, Seaman Bakker. All three signed the log on the bridge each half hour from 00:00 to 04:00.</p>
<p class="hand">00:40. Deck patrol reports aft door to lower vehicle deck found open, rain getting in. Shut and dogged by Bakker. Bosun on bridge.</p>
<p>At dinner, Dekker says he told Mrs Vance off for trying to open that same door: "I told her it is closed at sea. She said she was customs. I said, not on my ship."</p>`}
  ],
  killer:"mullen",
  motives:[
    {id:"a", t:"Pamela, a customs officer, had found the false floor in his trailer", ok:true},
    {id:"b", t:"The £50,000 life policy"},
    {id:"c", t:"A £600 debt"},
    {id:"d", t:"She had complained about him to the purser"}
  ],
  howQ:"How did Pamela die?",
  hows:[
    {id:"a", t:"Struck on the head on the vehicle deck, then carried up and put over the aft rail", ok:true},
    {id:"b", t:"Seasick at the rail in the storm, slipped and went over"},
    {id:"c", t:"Pushed over the rail on the passenger deck during an argument"},
    {id:"d", t:"Fell down the steep ladder to the vehicle deck"}
  ],
  solution:[
    "<b>Ray Mullen killed Pamela Vance.</b> Pamela had suspected him of smuggling for two years and recognised him at dinner. She told her husband she would have a quiet look at his trailer at sea, when he could not move it, and tell the purser in the morning.",
    "At about 00:20 she got down to the lower vehicle deck by the aft door the bosun had warned her about, and found the false floor at bay 17. Mullen, not in his bunk, found her there. He hit her once on the back of the head with a heavy metal bar, the narrow fracture the Dutch pathologist described. Her scarf caught on his lashing chain and she had trailer grease under her nails.",
    "He carried her up through the aft door into the rain and put her over the rail, leaving the door open, where the deck patrol found it at 00:40. At ten to one he was back in his cabin, soaked and black-handed, bribing the steward to forget him. Six months later the Dutch found the same false floor.",
    "Graham was in the sick bay from 00:28. Norris was signing bar sheets with the duty officer. Valerie was winning a dance contest at 01:05. Dekker was on the bridge for the whole middle watch."
  ],
  victims:[{k:"v_ferry",name:"Pamela Vance",sub:"38 · HM Customs officer"}],
  links:[
   {a:["report"],b:["pm"],t:"Not a fall: struck on the head before she went in"},
   {a:["pm"],b:["grease"],t:"Trailer grease: she had been on the vehicle deck"},
   {a:["report"],b:["scarf","s:mullen"],t:"Her scarf was on the chain at Mullen's bay 17"},
   {a:["graham_st"],b:["pamela","s:mullen"],t:"She was investigating him and meant to look at sea"},
   {a:["pamela"],b:["seizure"],t:"The false floor was real"},
   {a:["mullen_int"],b:["steward"],t:"Not in his bunk, back at 00:50 soaked and black-handed"},
   {a:["bridge"],b:["report"],t:"The vehicle deck door was found open at 00:40"},
   {a:["graham_st","s:graham"],b:["sickbay"],t:"In the sick bay from 00:28",clears:"graham"},
   {a:["s:graham"],b:["policy"],t:"A joint policy, and he never claimed"},
   {a:["s:norris"],b:["bar"],t:"Signing the bar sheets all night",clears:"norris"},
   {a:["valerie_int","s:valerie"],b:["photo"],t:"Winning the dance contest at 01:05",clears:"valerie"},
   {a:["s:dekker"],b:["bridge"],t:"On the bridge for the whole watch",clears:"dekker"}
  ],
  map:{name:"MV Lady Cecily",seed:80,scale:"20 metres",
   water:[{d:"M-10 60 C120 50 280 70 410 56",w:5,label:"North Sea",lx:200,ly:40,rot:0},{d:"M-10 470 C120 460 280 480 410 466",w:5,label:"",lx:0,ly:0,rot:0}],
   woods:[],
   roads:[{d:"M40 260 C140 256 260 264 370 260",c:"a"},{d:"M80 180 C160 178 260 182 340 180",c:"b"},{d:"M80 340 C160 342 260 338 340 340",c:"b"},{d:"M120 180 C122 220 122 300 120 340",c:"m"},{d:"M300 180 C302 220 302 300 300 340",c:"m"}],
   rail:[],
   built:[[200,200,18],[120,300,10],[300,300,10],[330,180,6]],
   labels:[{t:"BOW",x:370,y:240,c:"rd"},{t:"STERN",x:40,y:240,c:"rd"},{t:"Passenger decks",x:200,y:165,c:"rd"},{t:"Lower vehicle deck",x:200,y:360,c:"rd"}],
   pins:[
    {id:"drivers",x:300,y:200,name:"Drivers' cabins",note:"Freight drivers' corridor, deck 5."},
    {id:"aftdoor",x:80,y:262,name:"Aft deck door",note:"Steel door from the open aft deck down to the vehicle decks. Closed at sea."},
    {id:"bay17",x:120,y:338,name:"Bay 17",note:"Lower vehicle deck. Lashing chains on every trailer."},
    {id:"rail",x:56,y:200,name:"Aft rail",note:"Open deck at the stern, deck 6. Rain from 00:20."},
    {id:"cabin",x:200,y:190,name:"Cabin 214",note:"The Vances' cabin."},
    {id:"lounge",x:250,y:220,name:"Starlight Lounge",note:"Bar and disco."},
    {id:"sickbay",x:330,y:300,name:"Sick bay",note:"Ship's nurse, deck 4."}
   ],
   route:{q:"String the killer's movements after midnight, in order.",order:["drivers","aftdoor","bay17","rail"],
    notes:["Before 23:45. Leaves his bunk; it is empty on the steward's round.","Down through the aft door to the vehicle deck.","About 00:20. Finds Pamela at his trailer and strikes her.","Carries her up into the rain and over the rail. Back in his cabin by 00:50."]}}
});

Object.assign(PEOPLE,{
 v_ferry:{n:"Pamela Vance",s:"#e8c4a8",h:"#6a3a22",st:"bob",top:"#2a5a4a",e:"94"},
 graham:{s:"#e2b898",h:"#5a4a3a",st:"short",top:"#3a3a40",tie:1,mo:1,e:"94"},
 valerie:{s:"#e6c2a6",h:"#c89a58",st:"curly",top:"#8a3a5a",e:"94"},
 mullen:{s:"#d8a888",h:"#4a3a2a",st:"balding",top:"#2a2a24",e:"94"},
 dekker:{s:"#e0b898",h:"#d8c898",st:"short",top:"#1e2a44",e:"94"},
 norris:{s:"#dcae8c",h:"#1a1816",st:"short",top:"#e8e8e0",mo:1,e:"94"}
});
["v_ferry","graham","valerie","mullen","dekker","norris"].forEach(k=>PHOTOS.add(k));

EXTRA.ferry={
  report:{photo:{src:"scene_ferry.jpg",cap:"Lower vehicle deck, MV Lady Cecily, 03:10, 19 Oct 80. Lashing chains at bay 17."}},
  bar:{rc:[{head:"MV LADY CECILY  PURSER",lines:["STARLIGHT LOUNGE","18-19/10/80","--------------------",["23:30 TAKINGS","£212.40"],["00:30 TAKINGS","£164.10"],["01:30 TAKINGS","£98.70"],"SIGNED O NORRIS","WITNESS 3RD OFF."]}]},
  sickbay:{rc:[{kind:"ticket",head:"SHIP'S SICK BAY",lines:[["PATIENT","G. VANCE"],["CABIN","214"],["IN","00:28"],["OUT","02:05"]]}]},
  seizure:{news:[{paper:"Hullmouth Daily Mail",date:"Friday 24 April 1981",head:"Hullmouth lorry man held over Dutch drugs haul",body:"A Hullmouth haulier was arrested at Rotterdam's Europoort this week after customs officers found 40 kilos of cannabis hidden beneath a false floor in his trailer. Raymond Mullen, 50, faces trial in the Netherlands."}]}
};
