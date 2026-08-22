function removeDuplicate(arr){
    let originalArr=[];

    for(let num of arr){
        if(!originalArr.includes(num)){
            originalArr.push(num);
        }
    }
    return originalArr;
}

console.log(removeDuplicate([1,2,3,2,3,3,4,4,5]));


function removeDuplicateArr(arr){
    return [...new Set(arr)];
}

console.log(removeDuplicateArr([1,2,3,2,3,3,4,4,5]));