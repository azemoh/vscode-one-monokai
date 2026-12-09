import _, { every, foo } from 'lodash';

// Modern imports demonstration
// Dynamic import example
const loadModule = async () => {
  const fs = await import('fs/promises');
  return fs;
};

var allTrue = every([
  10 === 3,
  1 === '1',
  false
])

let someTrue = _.some([
  true,
  typeof 2 == 'string'
])

// Nullish coalescing and optional chaining
const user = { 
  profile: { name: 'John' } 
};
const username = user?.profile?.name ?? 'Anonymous';
const settings = user?.settings ?? { theme: 'dark' };

// Modern Class features.
class Dog extends Animal {
  // Private fields
  #age = 1;
  static #counter = 0;
  
  // Public fields
  breed = 'Unknown';
  
  constructor() {
    super();
    Dog.#counter++;
  }
  
  bark() {
    console.log('Woof!')
  }
  
  // Class getters/setters
  get dogAge() {
    return this.#age;
  }
  
  set dogAge(value) {
    if (value > 0) this.#age = value;
  }
}

export default Dog;

export function greet(name) {
  let message = `Hello ${name}`;
	console.log(message);
}

// Modern function features: Rest and default parameters
export function logItems(first, second, ...rest) {
  console.log({ first, second, rest });
}

// Arrow function with parameter destructuring
const formatUser = ({ name, id, email = 'no-email' }) => {
  return `User: ${name} (ID: ${id}, Email: ${email})`;
}

greet('Foo');

const https = require('https');

/**
 * Make request
 *
 * @param String URL
 */
const makeRequest = (url) => {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      res.setEncoding('utf8');
      let body = '';

      res.on('data', data => {
        body += data;
      });

      res.on('end', () => {
        resolve(JSON.parse(body));
      });

    }).on('error', reject);
  });
}

async function getUser(id) {
  let user = await makeRequest(`https://api.github.com/users/${id}`);
  return user
}

getUser(4);

// Modern numeric features
const bigNumber = 1234567890123456789012345678901234567890n; // BigInt
const readableNumber = 1_000_000; // Numeric separator
const hexColor = 0xFF00FF;

// If/else.
if (condition) {
	//
} else if (condition2) {
	//
} else {
	//
}

// For loop
for(let i = 0; i < 5; i++) {
  // loop
}

// Modern loop patterns
const items = [1, 2, 3];
for (const item of items) {
  // iteration
}

const userMap = new Map([
  ['id', 1],
  ['name', 'John']
]);

for (const [key, value] of userMap) {
  console.log(`${key}: ${value}`);
}

// Modern array methods
const doubled = items.map(x => x * 2);
const filtered = items.filter(x => x > 1);
const sum = items.reduce((total, current) => total + current, 0);

// Object spread and rest
const defaultSettings = { theme: 'dark', fontSize: 14 };
const userSettings = { fontSize: 16 };
const mergedSettings = { ...defaultSettings, ...userSettings };
const { theme, ...otherSettings } = mergedSettings;

const validFormat = /\d[a-z]\.*\d{4}/i;
// Named capture groups in regex
const dateRegex = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;
