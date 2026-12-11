// const sizes = [
//     [10, 7],
//     [12, 3],
//     [8, 15],
//     [14, 7],
//     [5, 15]
// ];

// function solution(sizes) {
//     let width=-Infinity; //큰값, 가로
//     let height=-Infinity; // 작은값, 세로


//     for(let i=0;i<sizes.length;i++){
//         const max=Math.max(sizes[i][0],sizes[i][1]);
//         const min=Math.min(sizes[i][0],sizes[i][1]);
//         width=Math.max(max,width);
//         height=Math.max(min,height);
//     }
//     const result=width*height;
//     return result;
// }



// console.log(solution([[60,50],[30,70],[60,30],[80,40]]));
// // 4000

// console.log(solution([[10,7],[12,3],[8,15],[14,7],[5,15]]));
// // 120

// console.log(solution([[14,4],[19,6],[6,16],[18,7],[7,11]]));
// // 133
const sizes = [
    [10, 7],
    [12, 3],
    [8, 15],
    [14, 7],
    [5, 15]
];

function solution(sizes) {

    let width=-Infinity;
    let height=-Infinity;
    // 문제 해결 과정 설계
    for(let i=0;i<sizes.length;i++){
        const min=Math.min(sizes[i][0],sizes[i][1]);
        const max=Math.max(sizes[i][0],sizes[i][1]);
        width=Math.max(width,max);
        height=Math.max(height,min);
    }

    // 직접 구현
    const result=width*height;
    return result;

}

console.log(solution([[60,50],[30,70],[60,30],[80,40]]));
// 4000

console.log(solution([[10,7],[12,3],[8,15],[14,7],[5,15]]));
// 120

console.log(solution([[14,4],[19,6],[6,16],[18,7],[7,11]]));
// 133