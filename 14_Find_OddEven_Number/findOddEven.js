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


function twoSum(nums, target) {
  const map = new Map();

  for(let i=0; i<nums.length;i++){

    const complement = target - nums[i];

    if(map.has(complement)){
        return [map.get(complement),i];
    }
    map.set(nums[i],i)

}return [];
}

console.log(twoSum([2, 7, 11, 15], 26)); 