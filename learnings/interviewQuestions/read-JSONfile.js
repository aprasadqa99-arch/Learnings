//import fs from 'fs';
const fs = require('fs');

const data = JSON.parse(fs.readFileSync('./users.json', 'utf8'));

for (const user of data.users){
    console.log(user.username, user.password);
}