var number = 10;
var string = 10;

var result = number >= string;

console.log(result);

var apple_1kg = 450;
var orange_1kg = "450";

if (apple_1kg != orange_1kg) {
  console.log("apple kinbo");
} else {
  console.log("orange kinbo");
}
//terr mara<
//terr khao>
if (540 < 450) {
  console.log("apple kinbo");
} else {
  console.log("orange kinbo");
}

var age = 40;
var height = 66;
var salary = 25000;
//||duitar ekta holei hoise
if (age > 30 || height > 66) {
  console.log("su patro");
} else {
  console.log("onno patro");
}
//dutei shoman hote hobe
if ((age > 30 || height > 66) && salary >= 25000) {
  console.log("su patro");
} else {
  console.log("onno patro");
}

var amount = 5000;

if (amount >= 10000) {
  var discount = amount * 0.2;
  console.log(" discount amount:  " + discount); // 20% discount
  var realAmount = amount - discount;
  console.log(realAmount);
} else if (amount >= 5000) {
  var discount = amount * 0.1; // 10% discount
  console.log(" discount amount:  " + discount);
  var realAmount = amount - discount;
  console.log(realAmount);
} else if (amount >= 2000) {
  var discount = amount * 0.05; // 5% discount
  console.log(" discount amount:  " + discount);
  var realAmount = amount - discount;
  console.log(realAmount);
} else {
  var discount = 0; // No discount
  console.log(" discount amount:  " + discount);
  var realAmount = amount - discount;
  console.log(realAmount);
}
