// const sizes = [
//     [60, 50],
//     [30, 70],
//     [60, 30],
//     [80, 40]
// ];



// for(let i=0;i<sizes.length;i++){
//     const max=Math.max(sizes[i][0],sizes[i][1]);
//     const min=Math.min(sizes[i][0],sizes[i][1]);
//     console.log(max,min);
// }
 
// const scores = [
//     [80, 90],
//     [70, 100],
//     [95, 85],
//     [60, 70]
// ];

// let maxavg=-Infinity;

// for(let i=0;i<scores.length;i++){
//     const avg=(scores[i][0]+scores[i][1])/2
//     maxavg=Math.max(maxavg,avg);
// }
// console.log(maxavg);

// const scores = [
//     [80, 90],
//     [70, 100],
//     [95, 85],
//     [60, 65]
// ];

// let min=Infinity;

// for(let i=0;i<scores.length;i++){
//     const minus=scores[i][0]-scores[i][1];
//     const absmin=Math.abs(minus);
//     min=Math.min(min,absmin);

// }
// console.log(min);

// const scores = [
//     [90, 70],
//     [60, 90],
//     [85, 80],
//     [70, 85]
// ];

// let max=-Infinity;
// let min=Infinity;

// for(let i=0;i<scores.length;i++){
//     const minus=scores[i][0]-scores[i][1];
//     const abs=Math.abs(minus);

//     max=Math.max(max,abs);
//     min=Math.min(min,abs);
// }
// console.log("최댓값: ",max);
// console.log("최솟값: ",min);

const prices = [
    [1000, 1500],
    [3000, 2000],
    [5000, 1000],
    [2000, 2500]
];

let max=-Infinity;
let min=Infinity;

for(let i=0;i<prices.length;i++){
    const minus=Math.abs(prices[i][0]-prices[i][1]);
    max=Math.max(max,minus);
    min=Math.min(min,minus);
}

console.log("최댓값: ",max);
console.log("최솟값: ",min);