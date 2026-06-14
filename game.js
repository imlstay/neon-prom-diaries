const Game = {

/* ======================
 STATE SYSTEM
====================== */

state:{
scene:"start",
pop:0,
chaos:10,
mystery:20,

route:null,

love:{
blair:20,
jaden:20,
ethan:20,
raven:40
},

obsession:{
blair:0,
jaden:0,
ethan:0,
raven:0
},

flags:{
gossip:0,
lock:false
}
},

/* ======================
 SCENES
====================== */

scenes:{

start:{
text:`Westwood High doesn’t welcome you.
It remembers you instead.`,

choices:[
{text:"Enter",next:"hall"},
{text:"Stay silent",next:"hall"}
]
},

hall:{
text:`Hallway noise.
Someone already said your name wrong on purpose.`,

choices:[
{text:"Ignore everyone",next:"meet",effect:{mystery:2}},
{text:"Smile anyway",next:"meet",effect:{pop:2}}
]
},

meet:{
text:`A presence locks onto you.`,

choices:[
{text:"Look left",next:"blair"},
{text:"Look right",next:"jaden"}
]
},

blair:{
text:`💄 Blair Kensington:
"You look like trouble disguised as curiosity."`,

choices:[
{text:"I can say the same",next:"phone",effect:{blair:10}},
{text:"I’m new here",next:"phone",effect:{blair:5}}
]
},

jaden:{
text:`🎧 Jaden Rivers:
"If you stay long enough, this place rewrites you."`,

choices:[
{text:"Maybe I want that",next:"phone",effect:{jaden:10}},
{text:"Not happening",next:"phone",effect:{chaos:5}}
]
},

phone:{
text:`📱 UNKNOWN MESSAGE:
"I saw you today. That changes things."`,

choices:[
{text:"Reply",next:"cafeteria",effect:{mystery:5,gossip:1}},
{text:"Ignore",next:"cafeteria",effect:{chaos:5}}
]
},

cafeteria:{
text:`Cafeteria goes quiet when you enter.

Every table feels like a decision.`,

choices:[
{text:"Sit anywhere",next:"lock"},
{text:"Leave",next:"lock",effect:{mystery:3}}
]
},

lock:{
text:`⚠ ROUTE SYSTEM ACTIVATED`,

choices:[
{text:"Continue",next:"end"}
]
},

end:{
text:`Day 1 ends.

Someone likes you.
Someone studies you.
Someone is already jealous.`,

choices:[
{text:"Restart Day",next:"start"}
]
}

},

/* ======================
 START GAME
====================== */

start(){
document.getElementById("title").style.display="none";
document.getElementById("game").style.display="block";
this.render("start");
this.phone("SYSTEM: Westwood activated");
this.update();
},

/* ======================
 RENDER ENGINE
====================== */

render(id){
this.state.scene=id;
let s=this.scenes[id];

let scene=document.getElementById("scene");
scene.innerText=s.text;

let box=document.getElementById("choices");
box.innerHTML="";

s.choices.forEach(c=>{
let b=document.createElement("button");
b.innerText=c.text;

b.onclick=()=>{
this.apply(c.effect);
this.render(c.next);
this.update();
};

box.appendChild(b);
});
},

/* ======================
 APPLY SYSTEMS
====================== */

apply(e){
if(!e)return;

if(e.pop) this.state.pop+=e.pop;
if(e.chaos) this.state.chaos+=e.chaos;
if(e.mystery) this.state.mystery+=e.mystery;

if(e.blair) this.state.obsession.blair+=e.blair;
if(e.jaden) this.state.obsession.jaden+=e.jaden;

this.systemCheck();
},

/* ======================
 AI SYSTEM CORE
====================== */

systemCheck(){

this.state.flags.gossip =
this.state.chaos + this.state.mystery * 0.5;

/* ROUTE LOCK */
if(!this.state.flags.lock &&
(this.state.obsession.blair>50 ||
 this.state.obsession.jaden>50)){

this.state.flags.lock=true;
this.phone("💔 ROUTE LOCKED: emotional attachment detected");
}

/* JEALOUSY EVENT */
if(this.state.obsession.blair>40 &&
this.state.obsession.jaden>40){

this.phone("⚠ Rumor: multiple attention detected");
}

},

/* ======================
 UI UPDATE
====================== */

update(){

document.getElementById("stats").innerText=
`POP:${this.state.pop} CHAOS:${this.state.chaos} MYSTERY:${this.state.mystery}`;

document.getElementById("route").innerText=
`Route: ${this.state.route || "None"}`;

},

/* ======================
 PHONE SYSTEM
====================== */

phone(msg){
let d=document.createElement("div");
d.innerText=msg;
document.getElementById("msgs").prepend(d);
},

/* ======================
 SAVE / LOAD
====================== */

save(){
localStorage.setItem("npd",JSON.stringify(this.state));
this.phone("Game saved");
},

load(){
let s=localStorage.getItem("npd");
if(s){
this.state=JSON.parse(s);
this.start();
this.phone("Save loaded");
}
},

reset(){
localStorage.clear();
location.reload();
}

};