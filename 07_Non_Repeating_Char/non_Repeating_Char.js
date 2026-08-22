// Non-Repeating Character in a String //


function findNonRepeatingChar(str){
    const charCount={}

    for(let char of str){
        if(charCount[char]){
            charCount[char]+=1;
        }else{
            charCount[char]=1;
        }
    }

    for(const char of str){
        if(charCount[char]==1){
            console.log(char);
        }
    }return null;

}
findNonRepeatingChar("swiss");

// First Non-Repeating Character in a String //

function findNonRepeatingChar(str){
    const charCount={}

    for(let char of str){
        if(charCount[char]){
            charCount[char]+=1;
        }else{
            charCount[char]=1;
        }
    }

    for(const char of str){
        if(charCount[char]==1){
            return char;
        }
    }return null;

}
console.log(findNonRepeatingChar("swiss"));

