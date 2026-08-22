function finddublicate(arr){
    let result= new Set();

    for(let num of arr){
        if(result.has(num)){
            return num;
        }
        return result.add(num);
    }
}
console.log(finddublicate([1,2,2,3,4,5,6,7,8,9,10,1]));