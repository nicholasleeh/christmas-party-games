// Real party data. The playtest copy in playtest/data.js has made-up questions, items, cars and actions.
{
const TRIVIA=[
 {q:"How many gifts are given in total across all twelve days of 'The Twelve Days of Christmas'?",o:["78","144","364","12"],a:2},
 {q:"In 'Home Alone,' the McCallister family home is in a suburb of which U.S. city?",o:["New York","Boston","Chicago","Denver"],a:2},
 {q:"In Japan, which fast-food chain's meal is a popular Christmas tradition?",o:["McDonald's","KFC","Burger King","Subway"],a:1},
 {q:"In what language was 'Silent Night' originally written?",o:["Latin","English","German","French"],a:2},
 {q:"In which town was Jesus born, according to the Gospels of Matthew and Luke?",o:["Nazareth","Jerusalem","Bethlehem","Capernaum"],a:2},
 {q:"Rudolph the Red-Nosed Reindeer was created in 1939 as a promotion for which company?",o:["Macy's","Montgomery Ward","Sears","Coca-Cola"],a:1},
 {q:"The poinsettia, a classic Christmas plant, is native to which country?",o:["Brazil","Spain","Mexico","India"],a:2},
 {q:"Which country is credited with starting the modern Christmas tree tradition?",o:["Germany","Sweden","United States","Italy"],a:0},
 {q:"Which of these was NOT one of the three gifts the Magi brought?",o:["Gold","Frankincense","Silver","Myrrh"],a:2},
 {q:"Who wrote 'How the Grinch Stole Christmas!'?",o:["Roald Dahl","Dr. Seuss","Shel Silverstein","Maurice Sendak"],a:1},
 {q:"In How the Grinch Stole Christmas, the Grinch was described with three words. What are they?",open:"Stink, stank, stunk",tb:1},
 {q:"According to the song, what did my true love give to me on the eighth day of Christmas?",open:"Eight maids a-milking",tb:1}
];
const ITEMS=[ // names, prices and photos from ShopRite (store 3000), checked 4 Dec 2026; photos saved in images/
 ["Brach's Bobs Peppermint Candy Canes, 12 count",1.99,"images/candy-canes.jpg"],
 ["Swiss Miss Milk Chocolate Hot Cocoa Mix, 16 count",4.99,"images/hot-cocoa.jpg"],
 ["Create A Treat E-Z Build Gingerbread House Cookie Kit",12.99,"images/gingerbread-house.jpg"],
 ["Pillsbury Santa Shape Sugar Cookie Dough, 20 count",4.29,"images/sugar-cookies.jpg"],
 ["Bowl & Basket Whole Milk, one gallon",4.69,"images/milk.jpg"]];
const ITEMS2=[ // subround 2: Orlando holiday trip. Hotel and rental car are estimates for Christmas week (7 nights at about $250, 7 days at about $80).
 // 4th field "photo" fills the tile instead of fitting a product shot on white. Photo credits: images/CREDITS.md
 ["Roundtrip tickets Newark to Orlando (Christmas time)",632.00,"images/orl-flight.jpg","photo"],
 ["2-Day Walt Disney World tickets (Christmas time)",395.76,"images/orl-disney.jpg","photo"],
 ["3-Day Ticket Universal Orlando (Christmas time)",504.99,"images/orl-universal.jpg","photo"],
 ["1 week stay in Orlando hotel (average, Christmas time)",1750.00,"images/orl-hotel.jpg","photo"],
 ["1 week rental car in Orlando (average, Christmas time)",560.00,"images/orl-car.jpg","photo"]];
const CARS=[
 {who:"Sadie",nick:"Sadie's prius",car:"2017 Toyota Prius Base",act:23475,art:"prius",col:"#9a9fa5",sh:"#5f6469",cname:"grey",img:"images/car-prius.jpg",credit:""},
 {who:"Marcelo",nick:"Marcelo's ancient buggy",car:"2006 Chevy Equinox Base (current value)",act:1095,art:"suv",col:"#8a5a32",sh:"#5a3a1e",cname:"bronze",img:"images/car-equinox.jpg",credit:""},
 {who:"Jon Kim",nick:"Jon Kim's van",car:"2016 Honda Odyssey EX",act:32700,art:"van",col:"#1f2f5c",sh:"#121c3a",cname:"navy blue",img:"images/car-odyssey.jpg",credit:""},
 {who:"Maria",nick:"Maria's cube car",car:"2016 Kia Soul Base",act:17400,art:"box",col:"#f8f8f6",sh:"#8f979e",cname:"white",img:"images/car-soul.jpg",credit:""},
 {who:"Nick",nick:"Nick's truck",car:"2016 Toyota Tundra TSS",act:38020,art:"truck",col:"#f8f8f6",sh:"#8f979e",cname:"white",img:"images/car-tundra.jpg",credit:""}
];
const ACTS=[["🏋️","Squat"],["🔄","Spin around"],["⭐","1 jumping jack"],["⬅️","Slide to the left!"],["➡️","Slide to the right!"],["❌","Criss-cross!"]];
window.GAME_DATA={TRIVIA,ITEMS,ITEMS2,CARS,ACTS};
}
