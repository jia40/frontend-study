let a = 10;

console.log("변경 전:", a);

if (true) {
    let a = 20;
    console.log("블록 내부:", a);
}

console.log("블록 외부:", a);