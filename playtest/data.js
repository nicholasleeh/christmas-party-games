// PLAYTEST data: all made up, so practising does not spoil the real questions, items, cars or actions.
{
const pic=(e,bg)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="24" fill="${bg}"/><text x="100" y="135" font-size="110" text-anchor="middle">${e}</text></svg>`);
const TRIVIA=[
 {q:"How many legs does a spider have?",o:["6","8","10","12"],a:1},
 {q:"What is the largest planet in our solar system?",o:["Saturn","Earth","Jupiter","Neptune"],a:2},
 {q:"Which ocean is the largest?",o:["Atlantic","Indian","Arctic","Pacific"],a:3},
 {q:"What color do you get by mixing blue and yellow?",o:["Green","Purple","Orange","Brown"],a:0},
 {q:"How many minutes are in two hours?",o:["100","120","140","160"],a:1},
 {q:"Which animal is known as the 'king of the jungle'?",o:["Tiger","Elephant","Lion","Gorilla"],a:2},
 {q:"What is frozen water called?",o:["Steam","Ice","Fog","Dew"],a:1},
 {q:"How many sides does a hexagon have?",o:["5","6","7","8"],a:1},
 {q:"Which fruit is famous for keeping the doctor away?",o:["Banana","Orange","Apple","Grape"],a:2},
 {q:"What do bees make?",o:["Milk","Silk","Wax paper","Honey"],a:3},
 {q:"Name the three primary colors of paint.",open:"Red, yellow and blue",tb:1},
 {q:"What are the four seasons, in order starting with spring?",open:"Spring, summer, fall, winter",tb:1}
];
const ITEMS=[
 ["Practice Rubber Duck, 3 pack",3.49,pic("🦆","#fff6c8")],
 ["Practice Box of Crayons, 24 count",2.79,pic("🖍️","#e6f0ff")],
 ["Practice Yo-Yo Deluxe",7.99,pic("🪀","#ffe3e3")],
 ["Practice Bag of Marbles, 50 count",5.59,pic("🔮","#efe6ff")],
 ["Practice Jumbo Bubble Wand",9.25,pic("🫧","#e3fff2")]];
const ITEMS2=[
 ["Practice Teddy Bear, small",6.49,pic("🧸","#fdebd3")],
 ["Practice Kite with String",11.99,pic("🪁","#e3f4ff")],
 ["Practice Jigsaw Puzzle, 100 pieces",8.75,pic("🧩","#e8ffe3")],
 ["Practice Bouncy Ball, 2 pack",1.89,pic("⚽","#f2f2f2")],
 ["Practice Toy Drum",14.50,pic("🥁","#ffe9f0")]];
const CARS=[
 {who:"Pat",nick:"Pat's practice hatchback",car:"Pretend Zoomer LX (made up)",act:18250,art:"prius",col:"#c0392b",sh:"#7d241b",cname:"red"},
 {who:"Sam",nick:"Sam's practice SUV",car:"Pretend Trailblazer (made up)",act:4380,art:"suv",col:"#2e8b57",sh:"#1c5636",cname:"green"},
 {who:"Alex",nick:"Alex's practice van",car:"Pretend Family Hauler (made up)",act:27640,art:"van",col:"#e0a526",sh:"#8a6514",cname:"yellow"},
 {who:"Jo",nick:"Jo's practice cube",car:"Pretend Boxster Mini (made up)",act:12905,art:"box",col:"#7d5ba6",sh:"#4c3766",cname:"purple"},
 {who:"Chris",nick:"Chris's practice truck",car:"Pretend Haul-It 2500 (made up)",act:41510,art:"truck",col:"#3b6fb6",sh:"#244470",cname:"blue"}
];
const ACTS=[["👏","Clap twice"],["🙌","Hands up"],["🦶","Stand on one foot"],["🐧","Penguin waddle"],["🤸","Touch your toes"],["💃","Shimmy!"]];
window.GAME_DATA={TRIVIA,ITEMS,ITEMS2,CARS,ACTS};
}
