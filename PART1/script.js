// let n = 5;

// for(let i = 1; i <= n; i++) {
//     console.log("Helo", i);
// }
// console.log("Bye");

// let argv = process.argv;
// for(let i = 2;i<argv.length;i++){
//     console.log(argv[i]);
// }

// const math = require("./math.js");

// console.log(math);
// console.log(math.sum(5,6));
// console.log(math.mul(5,6));
// console.log(math.PI);



// ** export in the Directory
// const info = require("./Fruits");
// console.log(info);
// console.log(info[0].name);
// console.log(info[1].color);  
// console.log(info[2].name);



// ** using import keyword instead of module.export and require()

import {sum,PI} from "./math.js";
import { generate } from "random-words";

console.log(sum(5,7));
console.log(PI);

console.log(generate());