const fs = require('fs');
const lines = fs.readFileSync('style.css', 'utf8').split('\n');
const prefix = lines.slice(0, 549); // lines 1 to 549
const suffix = lines.slice(974); // lines 975 to end
const newCss = fs.readFileSync('temp_new_css.txt', 'utf8');

const finalContent = prefix.join('\n') + '\n' + newCss + '\n' + suffix.join('\n');
fs.writeFileSync('style.css', finalContent);
console.log('CSS Replaced Successfully');
