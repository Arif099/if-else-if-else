// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const age = parseFloat(prompt('Age: '));

if (age < 13) {
  console.log('You are a child');
} else if (age < 18) {
  console.log('You are a teenager');
} else {
  console.log('You are an adult');
}
