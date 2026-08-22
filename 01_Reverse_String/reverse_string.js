const originalString = [1,2,3,4,5,6,7,8,9,10]


function reverseString(arr){
    let result = [];
    for(let i=arr.length-1; i>=0 ;i--){
        result = result+arr[i]
    }
    return result;
}

const reversedString=reverseString(originalString);
console.log(reversedString);