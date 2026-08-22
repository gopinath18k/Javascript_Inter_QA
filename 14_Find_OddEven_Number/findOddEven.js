function findOddEven(arr){
    let oddNumber = [];
    let evenNumber = [];
     
    for(let i =0; i<arr.length; i++){
        if(arr[i]%2===0){
            evenNumber.push(arr[i]);
        }else{
            oddNumber.push(arr[i]);
        }
    }return {oddNumber, evenNumber};
}
console.log(findOddEven([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));