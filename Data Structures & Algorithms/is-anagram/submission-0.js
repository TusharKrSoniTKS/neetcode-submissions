class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let sArr = s.split('');
        sArr.sort((a,b) => a.localeCompare(b));
        let tArr = t.split('');
        tArr.sort((a,b) => a.localeCompare(b));

// const equal = (a,b) => a.length === b.length && a.every((k,i) => k === b[i]);


// console.log(sArr, tArr)
    if(JSON.stringify(sArr) === JSON.stringify(tArr)){
        return true;
    }
    else{
        return false;
    }

        // return(equal(sArr, tArr));
    }
}
