
// Filters odd numbers from an array and calculates their average
function oddAverage(numbers){
    let odd = [];
    for (const number of numbers){ 
        
        if (number % 2 === 1){
            odd.push(number);
        }
        else{
            console.log('ami asholei pagol')
        }
    }
    
    let sum = 0;
    for(const number of odd){
        sum = sum + number;
    }
     const count = odd.length;
     console.log(sum, count);
     const avg = sum / count;
     return avg;
}
const numbers = [15, 14, 41, 74, 78, 35, 67];
const avg = oddAverage(numbers);
console.log(avg);
