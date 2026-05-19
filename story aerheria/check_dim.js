const fs = require('fs');

function getDimensions(file) {
  const buffer = fs.readFileSync(file);
  // Very simple check for PNG dimensions
  if (buffer.toString('ascii', 1, 4) === 'PNG') {
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    console.log(file + ' -> ' + width + 'x' + height);
  }
}

getDimensions('story pages/story_image_1.png');
getDimensions('story_page1.png');
