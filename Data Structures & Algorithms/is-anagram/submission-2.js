class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        
        if(s.length === t.length){
            const sSorted = s.split("").sort().join("");
            const tSorted = t.split("").sort().join("");

            console.log(sSorted, tSorted)

            if(sSorted === tSorted){
                return true;
            }
            else{
                return false;
            }
            
        }
        else{
            return false;
        }

        return false

        // return(equal(sArr, tArr));
    }
}
