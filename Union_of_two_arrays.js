// Find union of two arrays in sorted order Geeks for Geeks problem

findUnion(a, b) {
        // code here
        let ans = new Set(a);
        
        for(let num of b){
            ans.add(num)
        }
        
        return [...ans].sort((a,b) => a-b);
    }
