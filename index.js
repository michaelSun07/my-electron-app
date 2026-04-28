const EventEmitter = require('node:events');
const ee = new EventEmitter();
ee.on('something', async (value) => {
    throw new Error('kaboom');
});
console.log('jixu', process.platform, process.versions, process.version);
console.log(__dirname, __filename);
console.log(process.env.CERTIFICATE_PASSWORD);

