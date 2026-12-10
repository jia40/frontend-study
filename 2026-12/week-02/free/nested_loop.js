// const arr1 = [1, 2, 3];
// const arr2 = [4, 5];

// for(let i=0;i<arr1.length;i++){
//     for(let j=0;j<arr2.length;i++){
//         console.log(arr1[i],arr2[j]);
//     }
// }

// const arr1 = [1, 2, 3];
// const arr2 = [2, 3, 4];

// let count=0;

// for(let i=0;i<arr1.length;i++){
//     for(let j=0;j<arr2.length;i++){
//         if(arr1[i]+arr2[j]===5){
//             count=count+1;
//         }
//     }
// }

// console.log(count);

const arr = [-3, 5, -2, 8, 4];

let max=-Infinity;

for(let i=0;i<arr.length;i++){
    const wprhq=arr[i]*arr[i];
    max=Math.max(max,wprhq);
}
console.log(max);