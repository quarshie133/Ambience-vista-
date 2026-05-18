const fs = require('fs');
const htmlPath = 'C:/Users/BLUEWAVE COMP/Documents/projects/Ambiance-vista-/ambience_vista-3.html';
const cssPath = 'C:/Users/BLUEWAVE COMP/Documents/projects/Ambiance-vista-/src/styles/globals.css';

const html = fs.readFileSync(htmlPath, 'utf8');
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/i);

if (styleMatch && styleMatch[1]) {
  const cssHeader = `
/* -----------------------------------------------------
   INJECTED CSS FROM REFERENCE HTML (ambience_vista-3.html)
   ----------------------------------------------------- */
`;
  // append the css match to the existing globals.css
  fs.appendFileSync(cssPath, cssHeader + styleMatch[1]);
  console.log("Successfully appended custom CSS to globals.css");
} else {
  console.error("Could not find <style> block in HTML");
}
