// const commands = [
//     "attack",
//     "attack",
//     "heal",
//     "attack",
//     "heal"
// ];

// let hp = 100;

// // 직접 구현

// for(let i=0;i<commands.length;i++){
//     if(commands[i]==="attack"){
//         hp=hp-20;
//     }else if(commands[i]==="heal"){
//         hp=hp+10
//     }
// }
// console.log(hp);

// const commands = [
//     "heal",
//     "attack",
//     "attack",
//     "heal",
//     "attack",
//     "attack",
//     "attack",
//     "heal"
// ];

// let hp = 100;

// // 직접 구현

// for(let i=0;i<commands.length;i++){
//     if(commands[i]==="heal"){
//         hp=hp+20;
//     }else if(commands[i]==="attack"){
//         hp=hp-30;
//     }

//     if(hp>100){
//         hp=100;
//     }else if(hp<=0){
//         hp=0;
//         break;
//     }
// }
// console.log(hp);

for(let i = 0; i < 5; i++){
    console.log(i);
    if(i === 2){
        break;
    }
}