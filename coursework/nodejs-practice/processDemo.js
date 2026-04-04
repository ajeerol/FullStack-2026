// argv
console.log(process.argv);
console.log(process.argv[2]);

// process.env (system variables)
console.log(process.env.USERNAME);

// pid - node process id
console.log(process.pid);

// cwd - current working directory
console.log(process.cwd());

// title of the process
console.log(process.title);

// memoryUsage()
console.log(process.memoryUsage());

// uptime()
console.log(process.uptime());

process.on('exit', (code) => {
    console.log(`About to exit with code: ${code}`);
});

// exit the process
process.exit(0);

console.log('This will not show in the console');