// Activity 5: The "Chat Room" Broadcaster

const events = require('events');
const chatEmitter = new events.EventEmitter();

let isServerOnline = true;

const logToFile = () => {
    console.log("Writing Message to history log")
};

const alertUsers = () => {
    console.log("Sending notification to all online users")
};

chatEmitter.on('messageReceived', logToFile);
chatEmitter.on('messageReceived', alertUsers);

if (isServerOnline) {
    chatEmitter.emit('messageReceived');
};