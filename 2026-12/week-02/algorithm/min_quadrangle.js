function solution(sizes) {
    
    let width=-Infinity;
    let height=-Infinity;

    for(let i=0;i<sizes.length;i++){
        const max = Math.max(sizes[i][0], sizes[i][1]);
        const min = Math.min(sizes[i][0], sizes[i][1]); 
        // 긴 변과 짧은 변 모두 최댓값을 구해야함.
        width=Math.max(max,width);
        height=Math.max(min,height);

    }
    return width*height;
}