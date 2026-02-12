//Remove Duplicates : Input: [1, 2, 2, 3, 4, 4, 5] → Output: [1, 2, 3, 4, 5].
function Duplicates(arr){
    return arr.reduce((unique, item)=>{
        return unique.includes(item)? unique : [...unique, item];
    }, []);
}
let array = [1, 2, 2, 3, 4, 4, 5]
Duplicates(array);