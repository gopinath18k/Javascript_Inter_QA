function secondLongestNumber(arr){

    let LongestNumber= -Infinity;
    let secondLongestNumber = -Infinity;

    for(let num of arr){
        if(num>LongestNumber){
            secondLongestNumber=LongestNumber;
            LongestNumber=num;

        }else if(num>secondLongestNumber && num !==LongestNumber){
            secondLongestNumber=num;
        }
    }return secondLongestNumber;


}

console.log(secondLongestNumber([1, 22, 333, 4444, 55555]));

