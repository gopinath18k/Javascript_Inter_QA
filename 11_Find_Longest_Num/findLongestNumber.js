// For Loop ///

function findLongestNumber(arr){
    let Longestresult = -Infinity;
    let secondLongestresult= -Infinity;

    for(let num of arr){
        if(num>Longestresult){
            secondLongestresult=Longestresult;
            Longestresult=num;
            
        }else if(num>secondLongestresult && num !==Longestresult){
            secondLongestresult=num;
        }
        
    }return secondLongestresult;
}

console.log(findLongestNumber([1, 22, 333, 4444, 55555]));






// For Loop ///

// function findLongestNumber(arr){
//     let result = [];

//     for(let i=0; i<arr.length; i++){
//         if(arr[i]>result){
//             result=arr[i];
//         }
//     }return result;
// }

// console.log(findLongestNumber([1, 22, 333, 4444, 55555]));



// For Of Loop ///

// function findLongestNumber(arr){
//     let result = [];

//     for(let num of arr){
//         if(num>result){
//             result=num;
//         }
//     }return result;
// }

// console.log(findLongestNumber([1, 22, 333, 4444, 55555]));


