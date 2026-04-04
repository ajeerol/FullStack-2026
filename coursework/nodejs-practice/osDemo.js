import os from 'os';
/** 
 * Provides information about the system
*/

// userInfo() - current system user info 
console.log(os.userInfo());

// totalmem() - total memory in bytes
console.log(os.totalmem());

// freemem() - free memory in bytes
console.log(os.freemem());

// cpus() - info about cpu use, provides an array of objects
console.log(os.cpus());