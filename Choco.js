//Choco's Video/Audio Repository!
//Inreractive serverside V1.0.6a
//MADE FOR NODE.JS

try{
const express = require('express'); //Garbage collection dumps this after we check. This constant is re-defined later.
}
catch{
console.log("\n Error 4041-1 \n Can't Find Express.js. \n Please run 'npm install express' in the same directory as this program. \n");
process.exit(4041);	
}

const express = require('express'); //This instance defines the constant globally.
const readline = require ('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout});
const app = express();
const hostname = '127.0.0.1'; // IP adress to host website on. HOME is 127.0.0.1
const port = 3000; // Port to listen on. HOME is 3000
const path = require('path');

try{
app.use(express.static(path.join(__dirname, 'public'))); //Initializes website derictory
}
catch{
console.log("\n Error 4042 \n Can't Initalize Website Directory. \n Check if 'public' folder exists. \n");
process.exit(4042);	
}

try{
app.listen(port, hostname, () => { //Start sending index.html to requests on http://hostname:port/
//FIXME: Website uses HTTP not HTTPS. Not safe for an actual website.
	console.clear();
	console.log(`Server running at http://${hostname}:${port}/`);
	inface();
});
}
catch{
console.log("\n Error 4043 \n Cant listen on that Adress/Port \n Check 'hostname' or 'port' \n");
process.exit(4043);	
}

function inface(){
	rl.question("\n Input Options: \n |s|hutdown : 1 \n\n  [ServerIn]>>>", input => {
	const cmd = input.trim().toUpperCase(); if (cmd === 'S' || cmd === 'SHUTDOWN' || cmd === '1'){
	process.exit(0);
	}
	else{
	console.clear();
	console.log(`Server running at http://${hostname}:${port}/`);
	inface();
	}
	});
}
