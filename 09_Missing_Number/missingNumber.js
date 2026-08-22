function missingNumber(arr){
    const n = arr.length+1;

    const totalSum= (n*(n+1))/2;

    const totalSumArray=arr.reduce((acc,num)=>acc+num,0);

    return totalSum - totalSumArray;
}

console.log(missingNumber([1,2,3,4,6]));