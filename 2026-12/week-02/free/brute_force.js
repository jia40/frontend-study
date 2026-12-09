// const arr = [2, 5, 3, 7];

// let max=0;

// for(let i=0;i<arr.length;i++){
//     for(let j=i+1;j<arr.length;j++){
//             max=Math.max(max,arr[i]*arr[j])
//     }
// }
// console.log(max);

// const arr = [8, 3, 5, 2, 7];

// let min=1111110;

// for(let i=0;i<arr.length;i++){
//     for(let j=i+1;j<arr.length;j++){
//         min=Math.min(min,arr[i]+arr[j]);
//     }
// }
// console.log(min);

const arr = [3, 8, 2, 10, 5];

let max=-Infinity;

for(let i=0;i<arr.length;i++){
    for(let j=i+1;j<arr.length;j++){
        const abs=Math.abs(arr[i]-arr[j])
        max=Math.max(max,abs);
    }
}

console.log(max);