import { EventEmitter } from 'events';

const myEmitter = new EventEmitter();

function helloHandler(name) {
    console.log('Hello ' + name);
}

function goodbyeHandler(name) {
    console.log('Goodbye ' + name);
}

// Event listeners registration
myEmitter.on('greet', helloHandler);
myEmitter.on('goodbye', goodbyeHandler);

// Emit events
myEmitter.emit('greet', 'Anne');
myEmitter.emit('goodbye', 'Anne');

// Error handling
myEmitter.on('error', (err) => {
    console.log('An error occured:', err)
});

// Error simulation
myEmitter.emit('error', new Error('Something went wrong'));