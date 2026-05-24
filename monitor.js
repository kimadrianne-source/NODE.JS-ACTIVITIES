//Activity 4: The "Sytem Health" Monitor

const events = require('events');
const os = require('os');

const healthCheck = new events.EventEmitter();

let count = 0;

healthCheck.on('check', function(){
    const freeMemory = os.freemem();
 console.log(`Free Memory: ${freeMemory}`);

 count++;

    if(count === 5){
        clearInterval(monitor);

        console.log('Monitor Session Ended');
    }
});

const monitor = setInterval(() => {
    healthCheck.emit('check');
}, 2000);