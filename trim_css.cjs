const fs = require('fs');
const path = 'C:/Users/BLUEWAVE COMP/Documents/projects/Ambiance-vista-/src/styles/globals.css';
let content = fs.readFileSync(path, 'utf8');

// Remove everything starting from the injected block comment
const cutIndex = content.indexOf('/* -----------------------------------------------------\n   INJECTED CSS FROM REFERENCE HTML');
if (cutIndex !== -1) {
  content = content.substring(0, cutIndex).trimEnd() + '\n';
  fs.writeFileSync(path, content);
  console.log('Successfully removed injected CSS block. New length:', content.length);
} else {
  console.log('Injected block not found');
}
