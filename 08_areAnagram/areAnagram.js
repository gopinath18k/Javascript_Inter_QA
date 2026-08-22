function areAnagram(str1,str2){
    str1 = str1.replace(/\s+/g,'').toLowerCase();
    str2 = str2.replace(/\s+/g,'').toLowerCase();

    if (str1.length !== str2.length){
        return false;
    }

    const areAnagramstr1={};
    const areAnagramstr2={};


    for (const char of str1){
            if(areAnagramstr1[char]){
                areAnagramstr1[char]+=1;
            }else{
                areAnagramstr1[char]=1
            }
    }
    for (const char of str2){
            if(areAnagramstr2[char]){
                areAnagramstr2[char]+=1;
            }else{
                areAnagramstr2[char]=1
            }
    }

    for(const char in areAnagramstr1){
        if(areAnagramstr1[char] !==areAnagramstr2[char]){
            return false;
        }return true;
    }

}

console.log(areAnagram("listen","silent"));