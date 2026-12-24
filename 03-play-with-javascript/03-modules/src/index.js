// ESM entry ("type": "module" => .js files are strict ESM: no require/module.exports)

// esm
// import {hello,hi} from './greeting/en.js';
// import { hello as greetHello, hi as greetHi } from './greeting/en.js';
// import * as enGreet from './greeting/en.js';

import greet, { hello, hi } from './greeting/en.js';
import greetEs from './greeting/es.js';

// ESM -> CJS interop: default import = module.exports
import m1 from './pack1/m1.cjs';

// hello();
// hi();
greet();
greetEs();
m1();
