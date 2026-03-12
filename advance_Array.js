//left rotation by 1 element

// let arr=[1,2,3,4,5]

// let copy = arr[0];
// for(let i=0;i<arr.length;i++){
//     arr[i]=arr[i+1]
// }
// arr[arr.length-1] = copy
// console.log(arr);


//right rotation by one

let arr = [1,2,3,4,5];

copy = arr[arr.length-1];
for(i=arr.length-1;i>0;i--){
    arr[i] = arr[i-1]
}
arr[0] = copy;
console.log(arr);




