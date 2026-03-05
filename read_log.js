import fs from 'fs';
let content = fs.readFileSync('build.log');
try {
    content = content.toString('utf16le');
} catch (e) { }
let errIndex = content.lastIndexOf('Error:');
console.log(content.substring(errIndex, errIndex + 1000));
