// Checks if a number is even and returns a boolean value//
function even(Number){
    if (Number % 2 === 0){
        return true;
    }
    else{
        return false;
    }
              
}
const Total = 59;
console.log(even(Total)); 

// Converts miles to kilometers and formats the result to 2 decimal places//

function mailesToKilometer(miles){
    const kilo = miles * 1.60934;
    return kilo;
}
const totalkilometer = (mailesToKilometer(5));
console.log(totalkilometer.toFixed(2));


