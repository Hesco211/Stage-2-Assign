//ASSIGNMENT 1: Flatten an Array
const input = [[21, 22, 23], [24, 25, 26], [27, 28, 29, 30]];

function theFlattendArray(arr) {
    const result = [];
    
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[i].length; j++) {
            result.push(arr[i][j]);
        }
    }
    
    return result;
}

console.log(theFlattendArray(input)); 


//ASSIGNMENT 2: Shared Components within Arrays
const array1 = [1, 2, 3, 8, 4, 5];
const array2 = [3, 4, 5, 6, 7, 8];
const array3 = [3, 8, 5, 6, 9];

function sharedComponents(arr1, arr2, arr3) {
    const shared = [];
    
    for (let i = 0; i < arr1.length; i++) {
        const element = arr1[i];
        
        if (arr2.includes(element) && arr3.includes(element)) {
            if (!shared.includes(element)) {
                shared.push(element);
            }
        }
    }
    return shared;
}
const result = sharedComponents(array1, array2, array3);
console.log(result);


//ASSIGNMENT 3: Unique Elements in an Array
const array = [1, 2, 3, 4, 5, 2, 3, 9, 6, 7, 4, 8, 5];

function uniqueElements(arr) {
    const unique = [];
    for (let i = 0; i < arr.length; i++) {
        if (!unique.includes(arr[i])) {
            unique.push(arr[i]);
        }
    }
    return unique.sort((elementA, elementB) => elementA - elementB);
}
console.log(uniqueElements(array)); 


//ASSIGNMENT 4: Common Elements in Two Arrays
const theKebabString = "hello-there";

function camelCase(str) {
    const words = str.split('-');
    let camelCaseStr = words[0]; 

    for (let i = 1; i < words.length; i++) {
        camelCaseStr += words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    
    return camelCaseStr;
}
const result = camelCase(theKebabString);
console.log(result); 
