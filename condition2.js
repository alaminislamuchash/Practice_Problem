//cpmparison operator
//greater then
var x = 10;
var y = 20;
var result = x > y;
console.log(result);

var a = 145;
var b = 54;
var alamin = a > b;
console.log(alamin);
//less den
var a = 45;
var b = 457;
var alamin = a < b;
console.log(alamin);
//shoman shoman(==)
var x = 10;
var y = 10;
var z = x == y;
console.log(z);
//>=(shoman othoba boro)
var x = 100;
var y = 200;
var z = x >= y;
console.log(z);
//<=(shoman othoba choto)
var x = 100;
var y = 200;
var z = x <= y;
console.log(z);
//!=(dote man shoman noy)
var x = 100;
var y = 200;
var z = x != y;
console.log(z);
//!==(man and datatype shoman noy)
var x = 100;
var y = "100";
var z = x !== y;
console.log(z);
//===(man and datatype shoman)
var x = 100;
var y = "100";
var z = x == y;
console.log(z);
//=operator er shate arithmetic operator add
//text er madhome alamin is a good boy output dekhano hiese
var text = "Alamin";
text += "is a good boy";
console.log(text);
//ekhon etike shonker madhome dekhano holo
//ekhane 100 er shate aro 5 jog kora hoiese er jonno output ashbe 105
var x = 100;
x += 5;
console.log(x);
//ekhane 100 theke 100 minus kora hoise er zonno output ashbe 0
var a = 100;
a -= 100;
console.log(a);
//ekhane 5 er shate 10 vag kora hoise er zonno output ashbe 2
var a = 10;
a /= 5;
console.log(a);
//ekhane 5 ke 10 diye vag kore tar modulus nirnoy korar kotha bola hoise er zonno output ashbe 0
var a = 10;
a %= 5;
console.log(a);
//++ mane increment(mane mangolo barbe)
var x = 100;
x++;
var y = x;
console.log(y);
//-- mane decrement(mane man golu kombe)
var x = 100;
x--;
var y = x;
console.log(y);
//++ mane increment(mane mangolu barbe)
var x = 200;
x++;
var y = x;
console.log(y);
//-- mane decrement(mane mangolo kombe)
var x = 10000;
x++;
var y = x;
console.log(y);
//+ = mane mangolo barbe
var a = 100;
a += 100;
console.log(a);
//erokom arekti example
var a = 100;
a += 100;
var b = a;
console.log(b);
//-= mane man golo kombe
var alamin = 12;
alamin -= 12;
console.log(alamin);
// /= mane vag korar zonno use kora hoy
var parvejsir = 12;
parvejsir /= 4;
console.log(parvejsir);
// %= mane modulus nirnoy korar zonno bebohar kora hoy
var javascript = 16;
javascript %= 4;
console.log(javascript);
// *= mane gon korar zonno use kora hoy
var gon = 4;
gon *= 3;
console.log(gon);
// **= mane power er man nirnoy korar jonno bebohar kora hoy
//Ex:5 ke 2bar gon korle hoy 25
var boy = 5;
boy **= 2;
console.log(boy);
//logical operator
// if else else if er vitor &(And)||(Or), operator use kore programm
// if else
var fullmark = 70;
var alamin = 60;
var sujon = 50;
if (alamin > sujon) {
  console.log("alamin ke poroshkar deo.karon or mark sujon er theke beshi");
} else {
  console.log("shojon ke shahosh deo.zate next step e aro vlo korte pare");
}
//
var fullmark = 60;
var alamin = 50;
var sujon = 20;
if (alamin > sujon) {
  console.log("tahole alamin ke poroshkreto koro");
} else if (alamin < sujon) {
  console.log("alamin ke shahosh deo");
} else {
  console.log("check koro kar number beshi");
}
var alaminyear = 20;
var parvejyear = 10;
if (alaminyear > parvejyear) {
  console.log("Alamin er zonno patro khozo");
} else if (alaminyear == parvejyear) {
  console.log("alamin and sujon er jonno patro khozo");
} else {
  console.log("parvej sir er zonno patro khozo");
}
//amount
var amount = 10000;

if (amount >= 10000) {
  var count = amount * 0.2;
  console.log(" count amount:  " + count); // 20% discount
  var totalamount = amount - count;
  console.log(totalamount);
} else if (amount <= 10000) {
  var count = amount * 0.1;
  console.log(" count amount:  " + count); // 10%
  var totalamount = amount - count;
  console.log(totalamount);
} else {
  console.log("error");
}
//||mane zekono ekti shotto holei hoise
var age = 40;
var height = 6;
if (age > 30 || height > 6) {
  console.log("alamin valo chele");
} else {
  console.log("bedob Chele");
}
//mane 2 tei shotto hote hobe
var age = 40;
var height = 8;
if (age > 30 && height > 6) {
  console.log("alamin valo chele");
} else {
  console.log("bedob Chele");
}
