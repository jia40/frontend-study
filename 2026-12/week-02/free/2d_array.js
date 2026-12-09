const sizes = [
    [60, 50],
    [30, 70],
    [60, 30],
    [80, 40]
];



for(let i=0;i<sizes.length;i++){
    const max=Math.max(sizes[i][0],sizes[i][1]);
    const min=Math.min(sizes[i][0],sizes[i][1]);
    console.log(max,min);
}
 