// Compares two marks and returns the higher one
 function higherNumber (marks1, marks2){
    if (marks1 > marks2){
         return marks1;
    }
    else{
        return marks2;
    }
    
}
const number = higherNumber(80, 90);
console.log("higher number :", number); 

// Finds the oldest person among three different ages//
function maxAge (age1, age2, age3){
     if (age1 > age2 && age1 > age3){
        return age1;
     }
     else if (age2 > age1 && age2 > age3){
        return age2;
     }
     else{
        return age3;
     }
}
const max = maxAge(98, 250, 198);
console.log("tomar max age holo :", max); 

