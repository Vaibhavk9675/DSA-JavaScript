let prompt = require('prompt-sync')();


// PATTERN 1:-
// let n = prompt('Enter a number: ');
// for(let i=1; i<=n; i++){

//     for (let j=n; j>=i; j--){
//         process.stdout.write("* ")
//     }
//     console.log();

// }

// PATTERN :-

// let n = prompt('Enter a number: ');
// for(let i=1; i<=n; i++){

//     for (let j=n-1; j>=i; j--){
//         process.stdout.write("  ")
//     }
//     for (let j=1; j<=i; j++){
//         process.stdout.write('* ')
//     }
//     console.log();

// }

// PATTERN:-
let n = prompt('Enter a number: ');
for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
        if (i == j || i+j == n+1) {
            process.stdout.write("* ")
        }
        else process.stdout.write("_ ") 
    }
    console.log();
}

