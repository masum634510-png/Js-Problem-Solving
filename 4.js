// Calculates the average value of numbers in an array//
let numbers = [45, 14, 47, 78, 95, 54, 443, 76];
function maxNumber(numbers){
      let max = numbers[0]
       for (let num of numbers){
         if (num > max){
            max = num;
         }
       }
    return max;  
}
const max = maxNumber(numbers);
console.log(max);
 

// Calculates the total shopping cost for T-shirts, Pants, and Shoes//

function smartShope (tshirt, Pant, Shoe){

    const perTshirtPrice = 500;
    const perPantPrice = 700;
    const perShoePrice = 1200;

    const totalTshirtPrice = perTshirtPrice * tshirt;
    const totalPantPrice = perPantPrice * Pant;
    const totalShoePrice = perShoePrice * Shoe;
    const totalMoney = totalTshirtPrice + totalPantPrice + totalShoePrice;
    return totalMoney;
}
const totalpace = smartShope(20,0,0);
console.log("total price hoyca : ", totalpace);

//const total = smartShope(0,15,20);
//console.log(total);

