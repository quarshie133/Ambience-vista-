const fs = require('fs');
const htmlPath = 'C:/Users/BLUEWAVE COMP/Documents/projects/Ambiance-vista-/ambience_vista-3.html';
const strippedPath = 'C:/Users/BLUEWAVE COMP/Documents/projects/Ambiance-vista-/stripped_reference.html';

let html = fs.readFileSync(htmlPath, 'utf8');

// Replace all src="data:image/..." with src="[base64_image]"
html = html.replace(/src="data:image\/[^;]+;base64,[^"]+"/g, 'src="[base64_image]"');

// Also remove style to make it smaller as we already extracted it
html = html.replace(/<style>[\s\S]*?<\/style>/i, '<style>/* Extracted */</style>');

fs.writeFileSync(strippedPath, html);
console.log("Successfully created stripped HTML");
