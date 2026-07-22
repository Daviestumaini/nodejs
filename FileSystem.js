const fs = require('fs');

// 1. Create welcome.txt containing "Hello Node"
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) {
    console.error('Error writing welcome.txt:', err);
    return;
  }
  console.log('welcome.txt created successfully!');
});

// 2. Read and console.log data from hello.txt
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading hello.txt:', err);
    return;
  }
  console.log(data);
});