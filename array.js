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

// !! Finding second min element from array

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

// let arr=[10,20,30,40,50]
// temp=new Array(arr.length)

// let j=0;
// for(let i=arr.length-1;i>=0;i--){
//     temp[j]=arr[i];
//     j++
// }
// console.log(temp);

// Reversing array (efficient way)

// let arr=[
//   0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
//   20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
//   40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59,
//   60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79,
//   80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99
// ]


// let i=0 , j=arr.length-1;

// while(i<j){
//     let temp = arr[i];
//     arr[i]=arr[j];
//     arr[j]=temp;
//     i++
//     j--
// }
// console.log(arr);

// bring all zeros on left side

// let arr = [0,1,1,0,0,1,0,0,1,1,1]
// let i =0, j=0;
// while(i<arr.length){
//     if(arr[i]==0){
//         let temp = arr[i]; //0
//         arr[i]=arr[j]; //1
//         arr[j]=temp //0
//         j++
//     }
//     i++
// }
// console.log(arr);

// bring all negative elements to the left side 

let arr = [-2, 1, 2, -5, -6, 6, -3, -4, 4, 5, 3]
let i = 0, j = 0;
while (i < arr.length) {
    if (arr[i] < 0) {
        let temp = arr[i]; //0
        arr[i] = arr[j]; //1
        arr[j] = temp //0
        j++
    }
    i++
}
console.log(arr);

