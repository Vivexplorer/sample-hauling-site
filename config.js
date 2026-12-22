// Everything a client changes lives here. Colors are in style.css, on the :root line.
// One truck is 252 squares. If yours holds 15 cubic yards, one square is about 1.6 cubic feet.
// Item: [id, name, width, height, how many at start]
const ITEMS=[
["sofa","Sofa",6,4,1],["fridge","Fridge",3,7,1],["mattress","Mattress",2,8,1],["desk","Desk",5,3,1],["washer","Washer",3,3,0],
["chair","Armchair",4,3,0],["tv","TV",3,2,0],["table","Table",5,2,0],["bags","4 bags",4,2,0],["boxes","6 boxes",4,3,1]];
// Price for 1/8 of a truck, 2/8, 3/8 ... up to a full truck
const PRICES=[110,180,245,305,360,410,455,495];
const FROM=false;                           // true writes "from $245"
const CLOSED=[0];                           // days off: 0 Sunday to 6 Saturday
const HOLIDAYS=['12-25','1-1'];             // month-day
const EMAIL='';                             // requests go here by email. Leave both empty for the sample message
const PHONE='';                             // or by text, like '+15555550100'. Works with or without EMAIL
