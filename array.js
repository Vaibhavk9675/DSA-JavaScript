let prompt = require('prompt-sync')();

// calculate max element from array 
// let arr = [12, 58, 63, 89, 15]
// let max = arr[0];
// for (i = 0; i < arr.length; i++) {
//     if (max < arr[i]) {
//         max = arr[i];
//     }
// }
// console.log(max);


// calculate min element from array
// let arr = [12, 58, 63, 89, 10]
// let min = arr[0];
// for (i = 0; i < arr.length; i++) {
//     if (min > arr[i]) {
//         min = arr[i];
//     }
// }
// console.log(min);

//calculate sum of all elements in array
// let arr = [12, 58, 63, 89, 10]
// let sum = 0;
// for (i = 0; i < arr.length; i++) {
//     sum = sum + arr[i]
// }
// console.log(sum);


// let arr = new Array(5);

// for (let i = 0; i < arr.length; i++){
//     arr[i] = Number(prompt('Enter a number: '))
// }

// console.log(arr);


// Finding max element from array 

// let arr = [12, 58, 63, 89, 15]
// max = arr[0];
// for(i=1;i<arr.length;i++){
//     if(max<arr[i]){
//         max=arr[i];
//     }
// }
// console.log(max);

// Finding min element from array  

// let arr = [12, 58, 63, 89, 15]
// min = arr[0];
// for(i=1;i<arr.length;i++){
//     if(min>arr[i]){
//         min=arr[i];
//     }
// }
// console.log(min);

// Finding second max element from array 

// let arr=[56,72,69,32,16,72,69]
// let max=Math.max(arr[0],arr[1]);
// let sMax=Math.min(arr[0],arr[1]);

// for(i=2;i<arr.length;i++){
//     if(arr[i]>max){
//         sMax=max;
//         max=arr[i];
//     }else if(arr[i]>sMax && arr[i]!=max){
//         sMax=arr[i];
//     }
// }
// console.log(sMax)

// Finding second max element from array 

// let arr=[56,72,69,32,16,72,69]
// let min=Math.min(arr[0],arr[1]);
// let sMin=Math.max(arr[0],arr[1]);

// for(i=2;i<arr.length;i++){
//     if(arr[i]<min){
//         sMin=min;
//         min=arr[i];
//     }else if(arr[i]<sMin && arr[i]!=min){
//         sMin=arr[i];
//     }
// }
// console.log(sMin)

// Reverse an array 

let arr=[10,20,30,40,50]
temp=new Array(arr.length)

let j=0;
for(let i=arr.length-1;i>=0;i--){
    temp[j]=arr[i];
    j++
}
console.log(temp);

// Reversing array (efficient way)



