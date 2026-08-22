function balancedParantheses(str){
    let stack=[];

    for(let char of str){
        if(char=="("){
            stack.push(char)
        }
        else if(char==")"){
            if(stack.length==0){
                return false;
            }
            stack.pop(char)
        }
    }
    return stack.length===0;
}

console.log(balancedParantheses(")"));
