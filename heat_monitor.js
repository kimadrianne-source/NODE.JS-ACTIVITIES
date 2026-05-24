//Activity 13: The "Server Heat Monitor"

const events = require('events');
const fs = require('fs') //file systmem

const fileEmitter = new events.EventEmitter();

let count = 0;

fileEmitter.on('tempLog', (data)=> {

    if (!fs.existsSync(data.folder)) {
        fs.mkdirSync(data.folder)

        console.log(`Created folder: ${data.folder}`)
    }

    const filePath = `${data.folder}/${data.filename}`

    fs.appendFileSync(filePath, data.message + '\n')

    console.log(data.message);
});

const monitor = setInterval(() => {
    const currentTemp = Math.floor(Math.random() * 100);
    
    const status = currentTemp >= 75 ? "OVERHEAT" : "COOL";

    const message = `Temperature: ${currentTemp} - Status: ${status}`;

    fileEmitter.emit('tempLog', {
        folder: 'server_stats',
        filename: 'log.txt',
        message: message
    });

    count++;

    if (count === 4) {

        clearInterval(monitor)

        console.log("Heat monitor stopped")
    };
}, 3000);