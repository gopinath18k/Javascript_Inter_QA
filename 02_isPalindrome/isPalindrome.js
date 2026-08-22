function isPalindrome(str){
    function reverseString(s){
        let result="";
        for(let i=str.length-1;i>=0;i--){
            result=result+str[i]
        }
        return result;
    }
    const originalString=str.toLowerCase();
    return originalString===reverseString(originalString)
}

console.log(isPalindrome("mam"));

