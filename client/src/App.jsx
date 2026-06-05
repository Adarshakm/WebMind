import { useState, useEffect } from 'react';

function App() {
  // Topics array holding all 20 essential JavaScript topics for MERN
  const topics = [
    {
      id: 1,
      title: "Variables",
      duration: "4 mins",
      description: "Learn how to store data using modern let and const declarations, and understand variable scoping.",
      content: (
        <>
          <p>Variables are containers for storing data. In modern JavaScript, we declare variables using <code>let</code> and <code>const</code>.</p>
          <h2>let vs const</h2>
          <ul>
            <li><code>const</code>: Declares a block-scoped variable whose value <strong>cannot</strong> be reassigned. Use this by default.</li>
            <li><code>let</code>: Declares a block-scoped variable whose value <strong>can</strong> be reassigned.</li>
          </ul>
          <div className="code-container">
            <div className="code-header"><span className="code-lang">javascript</span></div>
            <pre className="code-block">
              <span className="token-keyword">const</span> name = <span className="token-string">"Adarsh"</span>; <span className="token-comment">// Cannot be changed</span>{"\n"}
              <span className="token-keyword">let</span> score = <span className="token-number">10</span>;{"\n"}
              score = <span className="token-number">15</span>; <span className="token-comment">// Valid</span>
            </pre>
          </div>
        </>
      ),
      defaultCode: `const username = "Adarsh";
let loginAttempts = 3;
loginAttempts = 4;

console.log("User:", username);
console.log("Attempts:", loginAttempts);`,
      quiz: {
        question: "Which keyword is used to declare a variable that cannot be reassigned?",
        options: ["var", "let", "const", "declare"],
        answerIndex: 2,
        explanation: "Variables declared with 'const' create a read-only reference. They cannot be reassigned later in the program."
      }
    },
    {
      id: 2,
      title: "Data Types",
      duration: "5 mins",
      description: "Explore the standard primitive types and object types in JavaScript.",
      content: (
        <>
          <p>JavaScript variables can hold different data types. They are divided into two main categories: Primitives and Objects.</p>
          <h2>Primitives</h2>
          <ul>
            <li><strong>String:</strong> Textual data, e.g., <code>"Hello"</code></li>
            <li><strong>Number:</strong> Integers or decimals, e.g., <code>42</code> or <code>3.14</code></li>
            <li><strong>Boolean:</strong> <code>true</code> or <code>false</code></li>
            <li><strong>Undefined:</strong> Declared variables without assigned values.</li>
            <li><strong>Null:</strong> Intentional representation of an empty value.</li>
          </ul>
          <h2>Objects</h2>
          <p>Collections of related key-value properties or arrays of values.</p>
        </>
      ),
      defaultCode: `const title = "MERN Course";
const price = 49.99;
const isFree = false;
const tags = ["React", "Node"];

console.log(typeof title);  // string
console.log(typeof price);  // number
console.log(typeof isFree); // boolean`,
      quiz: {
        question: "What does the expression 'typeof null' evaluate to in JavaScript?",
        options: ["'null'", "'undefined'", "'object'", "'string'"],
        answerIndex: 2,
        explanation: "Due to a historical bug in JavaScript, 'typeof null' evaluates to 'object'. This behavior remains for backward compatibility."
      }
    },
    {
      id: 3,
      title: "Operators",
      duration: "4 mins",
      description: "Learn about arithmetic, assignment, comparison, and logical operators.",
      content: (
        <>
          <p>Operators perform calculations or logic checks. Key operators include:</p>
          <h2>Comparison Operators</h2>
          <ul>
            <li><code>===</code>: Strict equality (checks value and type). Always use this.</li>
            <li><code>!==</code>: Strict inequality.</li>
          </ul>
          <h2>Logical Operators</h2>
          <ul>
            <li><code>&&</code> (Logical AND): True if both sides are true.</li>
            <li><code>||</code> (Logical OR): True if at least one side is true.</li>
            <li><code>!</code> (Logical NOT): Inverts boolean state.</li>
          </ul>
        </>
      ),
      defaultCode: `const points = 80;
const isMember = true;

const approved = points >= 75 && isMember;
console.log("Membership approved:", approved);`,
      quiz: {
        question: "Which operator checks both value and type for strict equality?",
        options: ["=", "==", "===", "!=="],
        answerIndex: 2,
        explanation: "The triple equals (===) compares both the value and the datatype. It does not perform implicit type conversion."
      }
    },
    {
      id: 4,
      title: "Conditions",
      duration: "5 mins",
      description: "Control program flow using if-else blocks, ternary operators, and switch statements.",
      content: (
        <>
          <p>Conditional statements control code execution based on decisions.</p>
          <h2>If / Else Statements</h2>
          <p>Allows routing code based on boolean checks.</p>
          <h2>Ternary Operator (Shorthand)</h2>
          <p>A concise alternative to if-else statements: <code>condition ? ifTrue : ifFalse</code>.</p>
          <div className="code-container">
            <div className="code-header"><span className="code-lang">javascript</span></div>
            <pre className="code-block">
              <span className="token-keyword">const</span> age = <span className="token-number">20</span>;{"\n"}
              <span className="token-keyword">const</span> status = age &gt;= <span className="token-number">18</span> ? <span className="token-string">"Adult"</span> : <span className="token-string">"Minor"</span>;
            </pre>
          </div>
        </>
      ),
      defaultCode: `const points = 92;
let grade = "";

if (points >= 90) {
  grade = "A";
} else if (points >= 80) {
  grade = "B";
} else {
  grade = "C";
}

console.log("Grade:", grade);

// Ternary shorthand:
const result = points >= 50 ? "Pass" : "Fail";
console.log("Status:", result);`,
      quiz: {
        question: "What is the ternary shorthand syntax for conditional assignment?",
        options: [
          "if (cond) { value1 } else { value2 }",
          "cond ? value1 : value2",
          "cond ?? value1 : value2",
          "switch(cond) { case value1: ... }"
        ],
        answerIndex: 1,
        explanation: "The ternary operator is written as: condition ? expressionIfTrue : expressionIfFalse."
      }
    },
    {
      id: 5,
      title: "Loops",
      duration: "5 mins",
      description: "Execute code blocks repeatedly using for and while loops.",
      content: (
        <>
          <p>Loops allow you to execute a block of code multiple times.</p>
          <h2>For Loops</h2>
          <p>Ideal when you know how many times the loop should run in advance.</p>
          <h2>While Loops</h2>
          <p>Runs as long as a specified condition remains true.</p>
          <div className="code-container">
            <div className="code-header"><span className="code-lang">javascript</span></div>
            <pre className="code-block">
              <span className="token-keyword">for</span> (<span className="token-keyword">let</span> i = <span className="token-number">0</span>; i &lt; <span className="token-number">5</span>; i++) {"{"}{"\n"}
              {"  "}<span className="token-function">console.log</span>(i);{"\n"}
              {"}"}
            </pre>
          </div>
        </>
      ),
      defaultCode: `console.log("For loop values:");
for (let i = 1; i <= 3; i++) {
  console.log("Count:", i);
}

console.log("While loop values:");
let count = 3;
while (count > 0) {
  console.log("Countdown:", count);
  count--;
}`,
      quiz: {
        question: "Which block-scoped variable is commonly initialized within a for loop header?",
        options: ["var", "const", "let", "def"],
        answerIndex: 2,
        explanation: "The 'let' keyword is used since the loop counter variable needs to increment or decrement (change value) on each iteration."
      }
    },
    {
      id: 6,
      title: "Functions",
      duration: "6 mins",
      description: "Declare reusable procedures, pass parameters, return values, and use arrow syntax.",
      content: (
        <>
          <p>Functions are building blocks that bundle reusable code tasks.</p>
          <h2>Declaring vs Calling</h2>
          <p>A function is defined with parameters, and executed by calling it with arguments.</p>
          <h2>Arrow Functions (Modern ES6)</h2>
          <p>Shorter syntax frequently used in React and Node.js callback handlers.</p>
          <div className="code-container">
            <div className="code-header"><span className="code-lang">javascript</span></div>
            <pre className="code-block">
              <span className="token-comment">// Standard declaration</span>{"\n"}
              <span className="token-keyword">function</span> <span className="token-function">greet</span>(name) {"{"}{"\n"}
              {"  "}<span className="token-keyword">return</span> <span className="token-string">`Hello, \${name}`</span>;{"\n"}
              {"}"}{"\n\n"}
              <span className="token-comment">// ES6 Arrow function</span>{"\n"}
              <span className="token-keyword">const</span> <span className="token-function">add</span> = (a, b) =&gt; a + b;
            </pre>
          </div>
        </>
      ),
      defaultCode: `// Declaring functions
const doubleValue = (num) => {
  return num * 2;
};

const value = doubleValue(10);
console.log("Result:", value);`,
      quiz: {
        question: "What is the ES6 arrow function equivalent of: function square(x) { return x * x; }?",
        options: [
          "const square = x => x * x;",
          "const square = x => { x * x };",
          "const square(x) = x * x;",
          "function square = x => x * x;"
        ],
        answerIndex: 0,
        explanation: "Arrow functions with single arguments and single-line return statements omit parentheses and curly braces: 'const square = x => x * x;'."
      }
    },
    {
      id: 7,
      title: "Arrays",
      duration: "4 mins",
      description: "Create index-based list variables and learn basic array index access rules.",
      content: (
        <>
          <p>An Array is an ordered list of values. Indexes start at <code>0</code>.</p>
          <h2>Accessing Elements</h2>
          <p>Read or edit array values using square brackets containing the index.</p>
          <div className="code-container">
            <div className="code-header"><span className="code-lang">javascript</span></div>
            <pre className="code-block">
              <span className="token-keyword">const</span> list = [<span className="token-string">"Apple"</span>, <span className="token-string">"Banana"</span>];{"\n"}
              <span className="token-function">console.log</span>(list[<span className="token-number">0</span>]); <span className="token-comment">// "Apple"</span>{"\n"}
              <span className="token-function">console.log</span>(list.length); <span className="token-comment">// 2</span>
            </pre>
          </div>
        </>
      ),
      defaultCode: `const items = ["React", "Express", "Node"];
console.log("Array length:", items.length);
console.log("First element:", items[0]);

// Overwriting values
items[1] = "MongoDB";
console.log("Modified list:", items);`,
      quiz: {
        question: "What is the index of the first element in any JavaScript array?",
        options: ["-1", "0", "1", "null"],
        answerIndex: 1,
        explanation: "JavaScript arrays are zero-indexed, meaning the first item is accessed at index 0."
      }
    },
    {
      id: 8,
      title: "Objects",
      duration: "5 mins",
      description: "Group variables as key-value pairs and access values via dot and bracket notation.",
      content: (
        <>
          <p>Objects let you store collections of structured data in key-value format.</p>
          <h2>Access Methods</h2>
          <ul>
            <li><strong>Dot Notation:</strong> <code>object.key</code> (Standard way).</li>
            <li><strong>Bracket Notation:</strong> <code>object["key"]</code> (Required if key contains spaces or is a variable).</li>
          </ul>
        </>
      ),
      defaultCode: `const profile = {
  username: "Adarsh",
  followers: 500,
  skills: ["MERN", "DevOps"]
};

console.log("Username:", profile.username);
console.log("First Skill:", profile.skills[0]);

// Modifying object properties
profile.followers = 501;
console.log("Updated followers:", profile.followers);`,
      quiz: {
        question: "Which notation is used to access an object property when the key is stored inside a variable?",
        options: ["Dot notation (object.key)", "Bracket notation (object[key])", "Colon notation (object:key)", "Arrow notation (object->key)"],
        answerIndex: 1,
        explanation: "Bracket notation resolves expressions or variable values to query the property key: object[variableName]."
      }
    },
    {
      id: 9,
      title: "String Methods",
      duration: "4 mins",
      description: "Manipulate text data using helper methods like slice, replace, and case converters.",
      content: (
        <>
          <p>Strings have built-in functions for matching, querying, or slicing text contents.</p>
          <h2>Common Methods</h2>
          <ul>
            <li><code>.toUpperCase()</code> / <code>.toLowerCase()</code>: Changes capitalization.</li>
            <li><code>.slice(start, end)</code>: Extracts a portion of a string.</li>
            <li><code>.includes(searchTerm)</code>: Checks if a string contains another string.</li>
          </ul>
        </>
      ),
      defaultCode: `const phrase = "Learning MERN stack! ";

console.log(phrase.trim()); // Removes outer spaces
console.log(phrase.toUpperCase());
console.log(phrase.includes("MERN")); // true
console.log(phrase.replace("MERN", "Fullstack"));`,
      quiz: {
        question: "Which string method checks if a substring exists inside another string, returning a boolean?",
        options: [".indexOf()", ".slice()", ".includes()", ".search()"],
        answerIndex: 2,
        explanation: "The '.includes()' method returns true or false if the query string is found within the parent string."
      }
    },
    {
      id: 10,
      title: "Array Methods",
      duration: "6 mins",
      description: "Unlock advanced collection helpers like map, filter, and reduce.",
      content: (
        <>
          <p>Array methods allow you to loop through, transform, or calculate collection lists in a single expression.</p>
          <h2>Core Iteration Helpers</h2>
          <ul>
            <li><code>.map()</code>: Creates a new array by applying a function to each item. Very common in React.</li>
            <li><code>.filter()</code>: Creates a new array containing only items that match a conditional check.</li>
            <li><code>.forEach()</code>: Executes a function for each item in the array without returning a new one.</li>
          </ul>
        </>
      ),
      defaultCode: `const numbers = [1, 2, 3, 4, 5];

// Multiply all numbers by 2
const doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);

// Keep only values greater than 3
const filtered = numbers.filter(num => num > 3);
console.log("Filtered:", filtered);`,
      quiz: {
        question: "Which array method returns a new array with transformed elements?",
        options: [".filter()", ".forEach()", ".map()", ".reduce()"],
        answerIndex: 2,
        explanation: "The '.map()' method loops through each item, modifies it using a callback function, and returns a new array with the same length."
      }
    },
    {
      id: 11,
      title: "DOM",
      duration: "5 mins",
      description: "Understand the Document Object Model tree structure, and select/edit elements.",
      content: (
        <>
          <p>The Document Object Model (DOM) is the browser's representation of your HTML page. JavaScript uses it to select and change HTML elements dynamically.</p>
          <h2>DOM Queries</h2>
          <ul>
            <li><code>document.querySelector(selector)</code>: Selects the first matching HTML element.</li>
            <li><code>document.querySelectorAll(selector)</code>: Selects all matching HTML elements as a NodeList.</li>
          </ul>
        </>
      ),
      defaultCode: `// Simulation of standard DOM element properties
const mockElement = {
  id: "header",
  textContent: "Old Title",
  style: { color: "black" }
};

console.log("Original text:", mockElement.textContent);

// Editing properties
mockElement.textContent = "New React Title";
mockElement.style.color = "blue";

console.log("Modified text:", mockElement.textContent);
console.log("Modified color:", mockElement.style.color);`,
      quiz: {
        question: "Which document method returns the first element matching a CSS selector?",
        options: ["getElementById", "querySelector", "querySelectorAll", "getElementsByClassName"],
        answerIndex: 1,
        explanation: "The querySelector() method takes any CSS-style selector and returns the first element it matches."
      }
    },
    {
      id: 12,
      title: "Events",
      duration: "5 mins",
      description: "Listen to user mouse clicks, keyboard presses, and form updates.",
      content: (
        <>
          <p>Events represent actions on a page (like a user clicking a button). We register triggers using event listeners.</p>
          <h2>Event Listeners</h2>
          <p><code>element.addEventListener(eventName, callback)</code> is used to bind an action to a trigger.</p>
        </>
      ),
      defaultCode: `// Simulation of click events
const button = {
  clickHandlers: [],
  addEventListener(event, callback) {
    if (event === "click") this.clickHandlers.push(callback);
  },
  triggerClick() {
    console.log("User clicked the button!");
    this.clickHandlers.forEach(handler => handler({ target: this }));
  }
};

button.addEventListener("click", (e) => {
  console.log("Success: Event callback executed!");
});

button.triggerClick();`,
      quiz: {
        question: "What method is standard for binding an event handler to an HTML element?",
        options: ["addEventListener()", "bindEvent()", "attachHandler()", "onClick()"],
        answerIndex: 0,
        explanation: "The addEventListener() method registers the specified listener on the Target element."
      }
    },
    {
      id: 13,
      title: "ES6 Features",
      duration: "6 mins",
      description: "Write clean code using Destructuring, Template Literals, and the Spread/Rest operator.",
      content: (
        <>
          <p>ES6 (ECMAScript 2015) introduced syntax enhancements that make modern JavaScript clean and readable.</p>
          <h2>Key Syntaxes</h2>
          <ul>
            <li><strong>Destructuring:</strong> Extract values from arrays or objects easily.</li>
            <li><strong>Template Literals:</strong> Embed variables inside strings using backticks: <code>`Hello ${name}`</code>.</li>
            <li><strong>Spread Operator:</strong> Copy arrays/objects using <code>...</code>.</li>
          </ul>
        </>
      ),
      defaultCode: `// Destructuring
const user = { name: "Adarsh", role: "Dev" };
const { name, role } = user;
console.log("Destructured name:", name);

// Template Literals
console.log(\`User: \${name} | Role: \${role}\`);

// Spread Operator
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log("Copied Array:", arr2);`,
      quiz: {
        question: "Which operator is used to spread or copy elements from an array or object in ES6?",
        options: ["..", "...", "->", "::"],
        answerIndex: 1,
        explanation: "The spread operator (...) expands an array or object, useful for copying properties or copying items into new lists."
      }
    },
    {
      id: 14,
      title: "Fetch API",
      duration: "6 mins",
      description: "Send HTTP network requests to servers to retrieve database contents or save inputs.",
      content: (
        <>
          <p>The Fetch API allows you to send GET, POST, or other requests to an API to get or save data.</p>
          <h2>Basic Syntax</h2>
          <p>Fetch returns a promise that resolves into a response object.</p>
          <div className="code-container">
            <div className="code-header"><span className="code-lang">javascript</span></div>
            <pre className="code-block">
              <span className="token-function">fetch</span>(<span className="token-string">"https://api.example.com/data"</span>){"\n"}
              {"  "}.<span className="token-function">then</span>(response =&gt; response.<span className="token-function">json</span>()){"\n"}
              {"  "}.<span className="token-function">then</span>(data =&gt; <span className="token-function">console.log</span>(data));
            </pre>
          </div>
        </>
      ),
      defaultCode: `// Simulating a Fetch Response
const mockFetch = (url) => {
  return Promise.resolve({
    json: () => Promise.resolve({ success: true, payload: "Hello from database" })
  });
};

mockFetch("https://api.webmind.cloud/data")
  .then(res => res.json())
  .then(data => console.log("Received data:", data.payload));`,
      quiz: {
        question: "What object does the fetch() method return?",
        options: ["JSON", "Text", "Promise", "HTML"],
        answerIndex: 2,
        explanation: "The fetch() method is asynchronous and returns a Promise that resolves into a Response object."
      }
    },
    {
      id: 15,
      title: "Async/Await",
      duration: "5 mins",
      description: "Write clean, readable asynchronous scripts that handle tasks sequentially.",
      content: (
        <>
          <p>Async/Await is a syntax wrapper built on top of Promises. It allows you to write asynchronous code that reads like synchronous code.</p>
          <h2>Rules</h2>
          <ul>
            <li>Use the <code>async</code> keyword before the function declaration.</li>
            <li>Use the <code>await</code> keyword inside that function before expressions that return promises.</li>
          </ul>
        </>
      ),
      defaultCode: `const sleep = (ms) => new Promise(res => setTimeout(res, ms));

async function getStats() {
  console.log("Loading stats...");
  await sleep(600); // Waits 600ms
  console.log("Stats successfully fetched!");
}

getStats();`,
      quiz: {
        question: "Can the 'await' keyword be used outside of an 'async' function inside standard modules?",
        options: ["Yes, always", "No, it must be inside an async function", "Only in comparison checks", "Only for object queries"],
        answerIndex: 1,
        explanation: "Normally, 'await' can only be used inside functions marked with the 'async' keyword (except in Top-level await environments)."
      }
    },
    {
      id: 16,
      title: "Promises",
      duration: "5 mins",
      description: "Learn how Promises handle pending states, resolution success, and error rejections.",
      content: (
        <>
          <p>A Promise is an object representing the completion or failure of an asynchronous task.</p>
          <h2>Three States</h2>
          <ul>
            <li><strong>Pending:</strong> Initial state, neither fulfilled nor rejected.</li>
            <li><strong>Fulfilled:</strong> Operation completed successfully. Calls <code>.then()</code>.</li>
            <li><strong>Rejected:</strong> Operation failed. Calls <code>.catch()</code>.</li>
          </ul>
        </>
      ),
      defaultCode: `const verifyUser = (username) => {
  return new Promise((resolve, reject) => {
    if (username === "Adarsh") {
      resolve("Valid User Account");
    } else {
      reject("Access Denied");
    }
  });
};

verifyUser("Adarsh")
  .then(msg => console.log("Success:", msg))
  .catch(err => console.log("Failed:", err));`,
      quiz: {
        question: "Which Promise method is executed if the promise is rejected?",
        options: [".then()", ".catch()", ".finally()", ".resolve()"],
        answerIndex: 1,
        explanation: "The '.catch()' handler is called to catch any errors thrown during a Promise resolution or rejection."
      }
    },
    {
      id: 17,
      title: "Modules",
      duration: "4 mins",
      description: "Import and export variables, functions, and objects across multiple JS files.",
      content: (
        <>
          <p>Modules let you split your codebase into separate, manageable files. This is heavily used in React and Node.js.</p>
          <h2>Syntax</h2>
          <ul>
            <li><strong>ES Modules (Vite/React default):</strong> Use <code>import</code> and <code>export</code>.</li>
            <li><strong>CommonJS (Node.js default):</strong> Use <code>require()</code> and <code>module.exports</code>.</li>
          </ul>
        </>
      ),
      defaultCode: `// Simulation of export/import module statements
const mathModule = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b
};

// Simulated Import:
const { add, subtract } = mathModule;
console.log("2 + 3 =", add(2, 3));`,
      quiz: {
        question: "Which keywords are standard for importing and exporting modules in ES Modules?",
        options: [
          "require and module.exports",
          "import and export",
          "fetch and send",
          "include and define"
        ],
        answerIndex: 1,
        explanation: "ES Modules use 'import' to access dependencies and 'export' to make functions/variables accessible to other files."
      }
    },
    {
      id: 18,
      title: "JSON",
      duration: "4 mins",
      description: "Parse and stringify JSON strings for API transactions.",
      content: (
        <>
          <p>JSON (JavaScript Object Notation) is a lightweight text format for storing and exchanging data.</p>
          <h2>Key functions</h2>
          <ul>
            <li><code>JSON.stringify(object)</code>: Converts a JS object into a JSON string.</li>
            <li><code>JSON.parse(string)</code>: Converts a JSON string back into a JS object.</li>
          </ul>
        </>
      ),
      defaultCode: `const item = { product: "Laptop", price: 800 };

// Convert object to JSON String
const jsonString = JSON.stringify(item);
console.log("JSON String:", jsonString);
console.log("Type:", typeof jsonString); // string

// Convert back to Object
const parsedObject = JSON.parse(jsonString);
console.log("Parsed Name:", parsedObject.product);`,
      quiz: {
        question: "Which method converts a JavaScript object into a JSON-formatted string?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.toString()", "JSON.toObject()"],
        answerIndex: 1,
        explanation: "JSON.stringify() accepts an object and turns it into a valid JSON string structure for transit."
      }
    },
    {
      id: 19,
      title: "Local Storage",
      duration: "5 mins",
      description: "Persist values directly inside the user's browser across page sessions.",
      content: (
        <>
          <p>Local Storage allows you to store key-value data in the user's browser. It persists even when the page is reloaded or closed.</p>
          <h2>Key Actions</h2>
          <ul>
            <li><code>localStorage.setItem(key, value)</code>: Save data.</li>
            <li><code>localStorage.getItem(key)</code>: Retrieve data.</li>
            <li><code>localStorage.removeItem(key)</code>: Delete data.</li>
          </ul>
        </>
      ),
      defaultCode: `// Local Storage simulation (persisted on browser)
const mockStorage = {
  data: {},
  setItem(k, v) { this.data[k] = String(v); },
  getItem(k) { return this.data[k] || null; }
};

mockStorage.setItem("theme", "dark");
console.log("Theme setting:", mockStorage.getItem("theme"));`,
      quiz: {
        question: "What is the correct method to save an item to Local Storage?",
        options: ["saveItem()", "setItem()", "getItem()", "storeItem()"],
        answerIndex: 1,
        explanation: "The standard method is localStorage.setItem(key, value)."
      }
    },
    {
      id: 20,
      title: "Error Handling",
      duration: "5 mins",
      description: "Prevent application crashes by handling exceptions safely with try-catch blocks.",
      content: (
        <>
          <p>Error handling prevents your application from crashing when an unexpected error occurs (such as a failed network request).</p>
          <h2>Try / Catch Block</h2>
          <p>Any code in the <code>try</code> block will execute, and if an error occurs, control shifts immediately to the <code>catch</code> block.</p>
          <div className="code-container">
            <div className="code-header"><span className="code-lang">javascript</span></div>
            <pre className="code-block">
              <span className="token-keyword">try</span> {"{"}{"\n"}
              {"  "}<span className="token-comment">// Code that might fail</span>{"\n"}
              {"  "}<span className="token-keyword">const</span> data = <span className="token-function">parse</span>(invalidData);{"\n"}
              {"}"} <span className="token-keyword">catch</span> (error) {"{"}{"\n"}
              {"  "}<span className="token-function">console.error</span>(<span className="token-string">"Error caught:"</span>, error.message);{"\n"}
              {"}"}
            </pre>
          </div>
        </>
      ),
      defaultCode: `function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero error!");
  }
  return a / b;
}

try {
  console.log("Attempting division...");
  const result = divide(10, 0);
  console.log("Result:", result);
} catch (error) {
  console.log("Caught Exception:", error.message);
} finally {
  console.log("Division attempt finished.");
}`,
      quiz: {
        question: "Which block in a try-catch structure always executes, regardless of whether an error was thrown or caught?",
        options: ["catch", "try", "finally", "throw"],
        answerIndex: 2,
        explanation: "The 'finally' block is guaranteed to run after the try and catch blocks finish executing."
      }
    }
  ];

  // Load completed topics from local storage on mount
  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      const saved = localStorage.getItem('completed_js_topics');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentTopicId, setCurrentTopicId] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizFeedback, setQuizFeedback] = useState({ text: '', type: '' });
  const [sandboxCode, setSandboxCode] = useState('');
  const [sandboxOutput, setSandboxOutput] = useState('// Press "Run Code" to view console outputs here...');

  const currentTopic = topics.find(t => t.id === currentTopicId) || topics[0];

  // Sync completed topics to local storage
  useEffect(() => {
    localStorage.setItem('completed_js_topics', JSON.stringify(completedTopics));
  }, [completedTopics]);

  // Load new topic values into sandbox and reset quiz states when lesson changes
  useEffect(() => {
    setSandboxCode(currentTopic.defaultCode || '');
    setSandboxOutput('// Press "Run Code" to view console outputs here...');
    setSelectedOption(null);
    setQuizSubmitted(false);
    setQuizFeedback({ text: '', type: '' });
  }, [currentTopicId]);

  // Code Sandbox runner
  const runCode = () => {
    let logs = [];
    const originalLog = console.log;
    
    // Intercept console.log to print output inside our UI console screen
    console.log = (...args) => {
      logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
    };

    try {
      const execute = new Function(sandboxCode);
      const result = execute();
      
      if (result !== undefined) {
        logs.push(`=> ${result}`);
      }
      if (logs.length === 0) {
        logs.push("// Code executed successfully with no output.");
      }
      setSandboxOutput(logs.join('\n'));
    } catch (error) {
      setSandboxOutput(`Error: ${error.message}`);
    } finally {
      console.log = originalLog;
    }
  };

  // Submit Quiz answer
  const submitQuiz = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === currentTopic.quiz.answerIndex;
    setQuizSubmitted(true);

    if (isCorrect) {
      setQuizFeedback({
        text: `Correct! ${currentTopic.quiz.explanation}`,
        type: 'success'
      });
      // Add topic to completed list if not there
      if (!completedTopics.includes(currentTopic.id)) {
        setCompletedTopics(prev => [...prev, currentTopic.id]);
      }
    } else {
      setQuizFeedback({
        text: `Incorrect. Hint: ${currentTopic.quiz.options[currentTopic.quiz.answerIndex]} is the correct option. Try again!`,
        type: 'error'
      });
    }
  };

  // Reset all topics learning progress
  const resetProgress = () => {
    if (window.confirm("Are you sure you want to reset all your progress?")) {
      setCompletedTopics([]);
      setCurrentTopicId(1);
    }
  };

  const progressPercentage = Math.round((completedTopics.length / topics.length) * 100);
  const isGraduated = completedTopics.length === topics.length;

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo" onClick={() => setCurrentTopicId(1)}>WebMind</div>
        <div className="navbar-links">
          <a href="#dashboard" className="active">JS Prep</a>
          <a href="#about" onClick={() => alert("WebMind MERN Prep dashboard is completely free and open source to master JavaScript fundamentals.")}>About</a>
        </div>
        <div className="navbar-actions">
          <span className="btn-premium-badge">🚀 100% FREE LEARNING</span>
        </div>
      </nav>

      {/* Main Dashboard Layout */}
      <main className="dashboard-container" id="dashboard">
        {/* Left Sidebar */}
        <aside className="sidebar">
          {/* Header of Sidebar */}
          <div className="sidebar-header">
            <h3 className="sidebar-title-h3">JavaScript Topics to Master Before MERN</h3>
            
            {/* Progress widget */}
            <div className="progress-widget">
              <div className="progress-header">
                <span className="progress-title">Mastery Progress</span>
                <span className="progress-percentage">{progressPercentage}%</span>
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar-fill" style={{ width: `${progressPercentage}%` }}></div>
              </div>
            </div>
          </div>

          {/* List of 20 Topics */}
          <div className="lesson-list-scrollable">
            {topics.map((topic, index) => {
              const isActive = topic.id === currentTopicId;
              const isCompleted = completedTopics.includes(topic.id);
              const formattedNumber = String(index + 1).padStart(2, '0');
              
              return (
                <button
                  key={topic.id}
                  className={`lesson-item ${isActive ? 'active' : ''}`}
                  onClick={() => setCurrentTopicId(topic.id)}
                >
                  <div className="lesson-item-meta">
                    <span className="lesson-number-badge">{formattedNumber}</span>
                    <div className={`checkbox-circle ${isCompleted ? 'completed' : ''}`}></div>
                    <span className="lesson-title-text">{topic.title}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sidebar Footer (MERN Readiness Banner) */}
          <div className="sidebar-footer">
            <div className="readiness-card">
              <p className="readiness-text">
                After mastering these <strong>20 topics</strong>, you'll be ready to learn <strong>React, Node.js, Express, and MongoDB</strong> more effectively.
              </p>
            </div>
          </div>
        </aside>

        {/* Right Scrollable Content Panel */}
        <section className="content-area-wrapper">
          <div className="content-area">
            {/* Graduation Celebration Banner (If 100% completed) */}
            {isGraduated && (
              <div className="graduation-card">
                <span className="graduation-emoji">🎓🏆🎉</span>
                <h2 className="graduation-title">Congratulations! You've Completed all 20 Topics!</h2>
                <p className="graduation-desc">
                  You have successfully built a strong foundation in JavaScript variables, operations, closures, asynchronous code streams, DOM methods, API integration, and memory storages.
                  <br />
                  <strong>You are fully prepared to dive into React, Node.js, Express, and MongoDB!</strong>
                </p>
                <button className="btn-reset-learning" onClick={resetProgress}>
                  Reset Progress & Learn Again
                </button>
              </div>
            )}

            {/* Topic Header details */}
            <div className="lesson-header">
              <span className="lesson-pretitle">Topic {currentTopic.id} of 20</span>
              <h1 className="lesson-title-h1">{currentTopic.title}</h1>
              <div className="lesson-meta-details">
                <span className="lesson-duration">⏱️ {currentTopic.duration} read</span>
                <span className="badge-topic-free">Free Lesson</span>
              </div>
            </div>

            {/* Lesson body text */}
            <div className="lesson-body">
              <p>{currentTopic.description}</p>
              {currentTopic.content}
            </div>

            {/* Interactive Code Playground (Sandbox) */}
            <div className="sandbox-section">
              <div className="sandbox-topbar">
                <div className="sandbox-title-container">
                  <div className="sandbox-dots">
                    <span className="sandbox-dot red"></span>
                    <span className="sandbox-dot yellow"></span>
                    <span className="sandbox-dot green"></span>
                  </div>
                  <span className="sandbox-title">sandbox_playground.js</span>
                </div>
              </div>
              <div className="sandbox-grid">
                <div className="sandbox-editor-wrapper">
                  <textarea
                    className="sandbox-textarea"
                    value={sandboxCode}
                    onChange={(e) => setSandboxCode(e.target.value)}
                    spellCheck="false"
                  />
                  <button className="sandbox-btn-run" onClick={runCode}>
                    ⚡ Run Code
                  </button>
                </div>
                <div className="sandbox-console">
                  <span className="sandbox-console-header">Console Output</span>
                  <pre className="sandbox-console-output">{sandboxOutput}</pre>
                </div>
              </div>
            </div>

            {/* Interactive Multiple Choice Quiz */}
            <div className="quiz-section">
              <div className="quiz-header">
                <span>📝</span> Test Your Knowledge
              </div>
              <p className="quiz-question">{currentTopic.quiz.question}</p>
              
              <div className="quiz-options">
                {currentTopic.quiz.options.map((option, idx) => {
                  let optionClass = '';
                  if (selectedOption === idx) {
                    optionClass = 'selected';
                  }
                  if (quizSubmitted) {
                    if (idx === currentTopic.quiz.answerIndex) {
                      optionClass = 'correct';
                    } else if (selectedOption === idx) {
                      optionClass = 'incorrect';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      className={`quiz-option-btn ${optionClass}`}
                      disabled={quizSubmitted}
                      onClick={() => setSelectedOption(idx)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              <div className="quiz-action-bar">
                {quizSubmitted ? (
                  <div className={`quiz-feedback ${selectedOption === currentTopic.quiz.answerIndex ? 'success' : 'error'}`}>
                    {selectedOption === currentTopic.quiz.answerIndex ? '🎉' : '❌'} {quizFeedback.text}
                  </div>
                ) : (
                  <button
                    className="btn-quiz-submit"
                    onClick={submitQuiz}
                    disabled={selectedOption === null}
                  >
                    Submit Answer
                  </button>
                )}
                {quizSubmitted && (
                  <button
                    className="btn-quiz-submit"
                    onClick={() => {
                      setSelectedOption(null);
                      setQuizSubmitted(false);
                      setQuizFeedback({ text: '', type: '' });
                    }}
                  >
                    Reset Quiz
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
