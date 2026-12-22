// delivery.js - მიტანის საფასურის გამოთვლა 
// Rules: უფასოა შეკვეთა ≥ 50 და მანძილი ≤ 3 კმ, ან წევრი 
//  სხვა შემთხვევაში: 5 + 1 ყოველი დამატებითი კმ-ზე 

// data
const orderTotal = 42;      // შეკვეთა (GEL) 
const distanceKm = 6;       // მანძილი (კმ)
const isMember = false;     // წევრობა

const BASE_FEE = 5;         // ბაზისური საფასური 
const FREE_MIN = 50;        // უფასო ზღვარი
const FREE_KM = 3;          // უფასო ზონა 
const EXTRA_PER_KM = 1;     // დამატებითი კმ-ზე 

// calculation
const extraKm = Math.max(0, distanceKm - FREE_KM);   // დამატებითი კმ 
const standardFee = BASE_FEE + extraKm * EXTRA_PER_KM; // სტანდარტული 
const isFree =
  (orderTotal >= FREE_MIN && distanceKm <= FREE_KM) || isMember === true; // უფასოა? 

// decision
let deliveryFee;            // საბოლოო საფასური 
if (isFree) {
  deliveryFee = 0;          // უფასო 
} else {
  deliveryFee = standardFee; // ფასიანი 
}

// result
console.log(
  `შეკვეთისთვის ${orderTotal} GEL (${distanceKm} კმ, ${isMember ? "წევრი" : "არაწევრი"}) მიტანის საფასურია ${deliveryFee} GEL — ${deliveryFee === 0 ? "უფასო მიტანა" : "ფასიანი მიტანა"}.`
);
