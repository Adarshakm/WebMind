import { useState } from 'react';

// ==========================================================================
// 20 Programming Hints for Variables (Declared outside component for static initialization)
// ==========================================================================
const hints = [
  {
    id: 1,
    title: "Store a name (String)",
    hintText: "Use 'let' or 'const' followed by the variable name, and assign a text string inside quotation marks (like 'Adarsh'). Print using console.log(name).",
    defaultCode: `// Hint 1: Store a name
let name = "Adarsh";
console.log(name);`,
    expectedVars: { name: "Adarsh" },
    expectedLogs: ["Adarsh"]
  },
  {
    id: 2,
    title: "Store an age (Number)",
    hintText: "Numbers do not require quotation marks. Assign a number value (like 25) to your variable and output it using console.log.",
    defaultCode: `// Hint 2: Store an age
let age = 25;
console.log(age);`,
    expectedVars: { age: 25 },
    expectedLogs: ["25"]
  },
  {
    id: 3,
    title: "Store a boolean value",
    hintText: "Booleans represent logic states and can only be true or false. Do not wrap them in quotation marks.",
    defaultCode: `// Hint 3: Store a boolean
let isStudent = true;
console.log(isStudent);`,
    expectedVars: { isStudent: true },
    expectedLogs: ["true"]
  },
  {
    id: 4,
    title: "Modify variable values (Mutation)",
    hintText: "Variables declared with let can be reassigned. Use the '=' assignment operator without using 'let' again to overwrite its value.",
    defaultCode: `// Hint 4: Modify variable value
let score = 10;
score = 20;
console.log(score);`,
    expectedVars: { score: 20 },
    expectedLogs: ["20"]
  },
  {
    id: 5,
    title: "Declare a Constant",
    hintText: "Constants declared with 'const' cannot be updated or reassigned later. Attempting to do so will result in a TypeError.",
    defaultCode: `// Hint 5: Declare a constant
const PI = 3.14;
console.log(PI);`,
    expectedVars: { PI: 3.14 },
    expectedLogs: ["3.14"]
  },
  {
    id: 6,
    title: "Basic Operations (Addition)",
    hintText: "Perform mathematical calculations directly in your declarations. Add two variables using the '+' operator.",
    defaultCode: `// Hint 6: Add variables
let a = 10;
let b = 20;
let sum = a + b;
console.log(sum);`,
    expectedVars: { a: 10, b: 20, sum: 30 },
    expectedLogs: ["30"]
  },
  {
    id: 7,
    title: "String Concatenation",
    hintText: "Use the '+' operator to join text strings. Combining 'Java' and 'Script' results in the single word 'JavaScript'.",
    defaultCode: `// Hint 7: Concatenate strings
let first = "Java";
let second = "Script";
let language = first + second;
console.log(language);`,
    expectedVars: { first: "Java", second: "Script", language: "JavaScript" },
    expectedLogs: ["JavaScript"]
  },
  {
    id: 8,
    title: "Template Literals",
    hintText: "Template literals use backticks (\`) instead of double quotes, allowing you to interpolate variables directly using \${variableName}.",
    defaultCode: `// Hint 8: Template literals
let name = "Adarsh";
let greeting = \`Hello, \${name}\`;
console.log(greeting);`,
    expectedVars: { name: "Adarsh", greeting: "Hello, Adarsh" },
    expectedLogs: ["Hello, Adarsh"]
  },
  {
    id: 9,
    title: "Null and Undefined",
    hintText: "Null represents the intentional absence of a value. Undefined represents a variable that has been declared but not assigned any value.",
    defaultCode: `// Hint 9: Null and Undefined
let emptyValue = null;
let notDefined;
console.log(emptyValue, notDefined);`,
    expectedVars: { emptyValue: null, notDefined: undefined },
    expectedLogs: ["null undefined"]
  },
  {
    id: 10,
    title: "Dynamic Typing",
    hintText: "JavaScript is dynamically typed. The same variable can change data types from storing a text string to storing a number.",
    defaultCode: `// Hint 10: Dynamic typing
let val = "text";
val = 100;
console.log(val);`,
    expectedVars: { val: 100 },
    expectedLogs: ["100"]
  },
  {
    id: 11,
    title: "Subtraction Operation",
    hintText: "Subtract one variable from another using the '-' minus operator to find the difference between values.",
    defaultCode: `// Hint 11: Subtract variables
let x = 50;
let y = 15;
let difference = x - y;
console.log(difference);`,
    expectedVars: { x: 50, y: 15, difference: 35 },
    expectedLogs: ["35"]
  },
  {
    id: 12,
    title: "Multiplication Operation",
    hintText: "Calculate products using the '*' asterisk multiplication operator on variables and numbers.",
    defaultCode: `// Hint 12: Multiply variables
let p = 6;
let q = 8;
let product = p * q;
console.log(product);`,
    expectedVars: { p: 6, q: 8, product: 48 },
    expectedLogs: ["48"]
  },
  {
    id: 13,
    title: "Division Operation",
    hintText: "Divide numbers using the '/' forward-slash division operator to get quotients.",
    defaultCode: `// Hint 13: Divide variables
let dividend = 100;
let divisor = 4;
let quotient = dividend / divisor;
console.log(quotient);`,
    expectedVars: { dividend: 100, divisor: 4, quotient: 25 },
    expectedLogs: ["25"]
  },
  {
    id: 14,
    title: "Modulo (Remainder) Operator",
    hintText: "The '%' modulo operator computes the remainder of an integer division.",
    defaultCode: `// Hint 14: Modulo check
let num = 17;
let divisor = 5;
let remainder = num % divisor;
console.log(remainder);`,
    expectedVars: { num: 17, divisor: 5, remainder: 2 },
    expectedLogs: ["2"]
  },
  {
    id: 15,
    title: "Exponentiation (Power)",
    hintText: "Compute mathematical powers using the '**' exponentiation operator (e.g. 2 ** 3 calculations).",
    defaultCode: `// Hint 15: Exponent calculation
let base = 2;
let exponent = 3;
let power = base ** exponent;
console.log(power);`,
    expectedVars: { base: 2, exponent: 3, power: 8 },
    expectedLogs: ["8"]
  },
  {
    id: 16,
    title: "Increment Operator (++)",
    hintText: "The '++' increment operator increases the numeric value stored in a variable by exactly 1.",
    defaultCode: `// Hint 16: Increment value
let count = 5;
count++;
console.log(count);`,
    expectedVars: { count: 6 },
    expectedLogs: ["6"]
  },
  {
    id: 17,
    title: "Decrement Operator (--)",
    hintText: "The '--' decrement operator decreases the numeric value stored in a variable by exactly 1.",
    defaultCode: `// Hint 17: Decrement value
let lives = 3;
lives--;
console.log(lives);`,
    expectedVars: { lives: 2 },
    expectedLogs: ["2"]
  },
  {
    id: 18,
    title: "Compound Addition (+=)",
    hintText: "The '+=' compound assignment operator adds a value to a variable and reassigns the sum back to the variable.",
    defaultCode: `// Hint 18: Shorthand addition
let balance = 100;
balance += 50;
console.log(balance);`,
    expectedVars: { balance: 150 },
    expectedLogs: ["150"]
  },
  {
    id: 19,
    title: "Compound Multiplication (*=)",
    hintText: "The '*=' compound assignment operator multiplies a variable's value and reassigns the product.",
    defaultCode: `// Hint 19: Shorthand multiplication
let factor = 5;
factor *= 4;
console.log(factor);`,
    expectedVars: { factor: 20 },
    expectedLogs: ["20"]
  },
  {
    id: 20,
    title: "Checking Types (typeof)",
    hintText: "Use the 'typeof' keyword to inspect the current data type (like 'string', 'number', or 'boolean') of a variable.",
    defaultCode: `// Hint 20: Check data type
let text = "WebMind";
let type = typeof text;
console.log(type);`,
    expectedVars: { text: "WebMind", type: "string" },
    expectedLogs: ["string"]
  }
];

// ==========================================================================
// 20 New Coding Challenges (Name Only list with correct solution code & test parameters)
// ==========================================================================
const challenges = [
  {
    id: 1,
    title: "Store a country name",
    task: "Declare a variable named 'country' with the string value 'India', and print it using console.log.",
    correctCode: `// Solution Code
let country = "India";
console.log(country);`,
    expectedVars: { country: "India" },
    expectedLogs: ["India"]
  },
  {
    id: 2,
    title: "Store a user email",
    task: "Declare a variable named 'email' with the string value 'user@example.com', and print it using console.log.",
    correctCode: `// Solution Code
let email = "user@example.com";
console.log(email);`,
    expectedVars: { email: "user@example.com" },
    expectedLogs: ["user@example.com"]
  },
  {
    id: 3,
    title: "Store a phone number",
    task: "Declare a variable named 'phone' with the string value '1234567890', and print it using console.log.",
    correctCode: `// Solution Code
let phone = "1234567890";
console.log(phone);`,
    expectedVars: { phone: "1234567890" },
    expectedLogs: ["1234567890"]
  },
  {
    id: 4,
    title: "Store login status",
    task: "Declare a variable named 'isLoggedIn' with the boolean value true, and print it using console.log.",
    correctCode: `// Solution Code
let isLoggedIn = true;
console.log(isLoggedIn);`,
    expectedVars: { isLoggedIn: true },
    expectedLogs: ["true"]
  },
  {
    id: 5,
    title: "Store price of an item",
    task: "Declare a variable named 'price' with the number value 99.99, and print it using console.log.",
    correctCode: `// Solution Code
let price = 99.99;
console.log(price);`,
    expectedVars: { price: 99.99 },
    expectedLogs: ["99.99"]
  },
  {
    id: 6,
    title: "Store user score",
    task: "Declare a variable named 'score' with the number value 0, and print it using console.log.",
    correctCode: `// Solution Code
let score = 0;
console.log(score);`,
    expectedVars: { score: 0 },
    expectedLogs: ["0"]
  },
  {
    id: 7,
    title: "Calculate area of square",
    task: "Declare 'side' = 5. Calculate area by multiplying side by side into a variable named 'area', and print it.",
    correctCode: `// Solution Code
let side = 5;
let area = side * side;
console.log(area);`,
    expectedVars: { side: 5, area: 25 },
    expectedLogs: ["25"]
  },
  {
    id: 8,
    title: "Convert celsius to fahrenheit",
    task: "Declare 'celsius' = 30. Calculate 'fahrenheit' using formula (celsius * 9/5) + 32, and print 'fahrenheit'.",
    correctCode: `// Solution Code
let celsius = 30;
let fahrenheit = (celsius * 9/5) + 32;
console.log(fahrenheit);`,
    expectedVars: { celsius: 30, fahrenheit: 86 },
    expectedLogs: ["86"]
  },
  {
    id: 9,
    title: "Calculate rectangle perimeter",
    task: "Declare 'length' = 10 and 'width' = 5. Store perimeter as 2 * (length + width) in a variable named 'perimeter', and print it.",
    correctCode: `// Solution Code
let length = 10;
let width = 5;
let perimeter = 2 * (length + width);
console.log(perimeter);`,
    expectedVars: { length: 10, width: 5, perimeter: 30 },
    expectedLogs: ["30"]
  },
  {
    id: 10,
    title: "Store product discount",
    task: "Declare a variable named 'discount' with the number value 0.15, and print it using console.log.",
    correctCode: `// Solution Code
let discount = 0.15;
console.log(discount);`,
    expectedVars: { discount: 0.15 },
    expectedLogs: ["0.15"]
  },
  {
    id: 11,
    title: "Calculate compound interest",
    task: "Declare 'principal' = 1000, 'rate' = 0.05, 'time' = 2. Store interest as principal * rate * time in 'interest', and log it.",
    correctCode: `// Solution Code
let principal = 1000;
let rate = 0.05;
let time = 2;
let interest = principal * rate * time;
console.log(interest);`,
    expectedVars: { principal: 1000, rate: 0.05, time: 2, interest: 100 },
    expectedLogs: ["100"]
  },
  {
    id: 12,
    title: "Store a user display name",
    task: "Declare a variable named 'displayName' with the string value 'Adarsh K M', and print it using console.log.",
    correctCode: `// Solution Code
let displayName = "Adarsh K M";
console.log(displayName);`,
    expectedVars: { displayName: "Adarsh K M" },
    expectedLogs: ["Adarsh K M"]
  },
  {
    id: 13,
    title: "Store registration year",
    task: "Declare a constant named 'year' with the number value 2026, and print it using console.log.",
    correctCode: `// Solution Code
const year = 2026;
console.log(year);`,
    expectedVars: { year: 2026 },
    expectedLogs: ["2026"]
  },
  {
    id: 14,
    title: "Combine first and last name",
    task: "Declare 'firstName' = 'Adarsh', 'lastName' = 'KM'. Concatenate with a space in 'fullName', and print it.",
    correctCode: `// Solution Code
let firstName = "Adarsh";
let lastName = "KM";
let fullName = firstName + " " + lastName;
console.log(fullName);`,
    expectedVars: { firstName: "Adarsh", lastName: "KM", fullName: "Adarsh KM" },
    expectedLogs: ["Adarsh KM"]
  },
  {
    id: 15,
    title: "Check account balance after debit",
    task: "Declare 'balance' = 500, then subtract 100 using compound subtraction (-=). Print the final balance.",
    correctCode: `// Solution Code
let balance = 500;
balance -= 100;
console.log(balance);`,
    expectedVars: { balance: 400 },
    expectedLogs: ["400"]
  },
  {
    id: 16,
    title: "Store user age in days",
    task: "Declare 'ageYears' = 25. Store 'ageDays' as ageYears * 365, and print 'ageDays'.",
    correctCode: `// Solution Code
let ageYears = 25;
let ageDays = ageYears * 365;
console.log(ageDays);`,
    expectedVars: { ageYears: 25, ageDays: 9125 },
    expectedLogs: ["9125"]
  },
  {
    id: 17,
    title: "Calculate price with tax",
    task: "Declare 'basePrice' = 200, 'tax' = basePrice * 0.18. Store 'totalPrice' = basePrice + tax, and print it.",
    correctCode: `// Solution Code
let basePrice = 200;
let tax = basePrice * 0.18;
let totalPrice = basePrice + tax;
console.log(totalPrice);`,
    expectedVars: { basePrice: 200, tax: 36, totalPrice: 236 },
    expectedLogs: ["236"]
  },
  {
    id: 18,
    title: "Store average of three numbers",
    task: "Declare 'num1'=10, 'num2'=20, 'num3'=30. Compute average in 'average', and print 'average'.",
    correctCode: `// Solution Code
let num1 = 10;
let num2 = 20;
let num3 = 30;
let average = (num1 + num2 + num3) / 3;
console.log(average);`,
    expectedVars: { num1: 10, num2: 20, num3: 30, average: 20 },
    expectedLogs: ["20"]
  },
  {
    id: 19,
    title: "Store remainder of division",
    task: "Declare 'left' = 23, 'right' = 4. Calculate division remainder using % in a variable named 'remainder', and log it.",
    correctCode: `// Solution Code
let left = 23;
let right = 4;
let remainder = left % right;
console.log(remainder);`,
    expectedVars: { left: 23, right: 4, remainder: 3 },
    expectedLogs: ["3"]
  },
  {
    id: 20,
    title: "Convert kilometers to meters",
    task: "Declare 'km' = 5. Calculate 'meters' as km * 1000, and print 'meters'.",
    correctCode: `// Solution Code
let km = 5;
let meters = km * 1000;
console.log(meters);`,
    expectedVars: { km: 5, meters: 5000 },
    expectedLogs: ["5000"]
  }
];

function App() {
  // ==========================================================================
  // Interactive Intro Playground state
  // ==========================================================================
  const [consoleCode, setConsoleCode] = useState(`let name = "Adarsh";
console.log("Hello " + name);`);
  const [consoleOutput, setConsoleOutput] = useState('// Click "Run Code" to view output');

  const executeIntroCode = () => {
    let logs = [];
    const originalLog = console.log;
    console.log = (...args) => {
      logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
    };
    try {
      const exec = new Function(consoleCode);
      exec();
      if (logs.length === 0) {
        logs.push("// Code executed successfully with no print output.");
      }
      setConsoleOutput(logs.join('\n'));
    } catch (err) {
      setConsoleOutput(`Error: ${err.message}`);
    } finally {
      console.log = originalLog;
    }
  };

  // ==========================================================================
  // Synchronous State Initializations using static hints data
  // ==========================================================================
  const [activeHintId, setActiveHintId] = useState(1);

  const [sandboxCodes, setSandboxCodes] = useState(() => {
    const codes = {};
    hints.forEach(h => {
      codes[h.id] = h.defaultCode;
    });
    return codes;
  });

  const [sandboxOutputs, setSandboxOutputs] = useState(() => {
    const outputs = {};
    hints.forEach(h => {
      outputs[h.id] = '// Press "Run Code" or "Verify Solution"...';
    });
    return outputs;
  });

  const [feedbacks, setFeedbacks] = useState({});

  const activeHint = hints.find(h => h.id === activeHintId) || hints[0];

  const handleCodeChange = (id, val) => {
    setSandboxCodes(prev => ({ ...prev, [id]: val }));
  };

  // Run practice code
  const runPracticeCode = (id) => {
    const code = sandboxCodes[id] || '';
    let logs = [];
    const originalLog = console.log;
    console.log = (...args) => {
      logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
    };
    try {
      const exec = new Function(code);
      const result = exec();
      if (result !== undefined) {
        logs.push(`=> ${result}`);
      }
      if (logs.length === 0) {
        logs.push("// Code executed successfully with no print output.");
      }
      setSandboxOutputs(prev => ({ ...prev, [id]: logs.join('\n') }));
    } catch (err) {
      setSandboxOutputs(prev => ({ ...prev, [id]: `Error: ${err.message}` }));
    } finally {
      console.log = originalLog;
    }
  };

  // Verify practice solution
  const verifyPracticeSolution = (id) => {
    const code = sandboxCodes[id] || '';
    const currentHint = hints.find(h => h.id === id);
    let logs = [];
    const originalLog = console.log;
    console.log = (...args) => {
      logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
    };
    try {
      const varNames = Object.keys(currentHint.expectedVars || {});
      let codeToRun = code;

      // Append return statements of local variables to evaluate them
      if (varNames.length > 0) {
        codeToRun += `\n; return { ${varNames.map(v => `${v}: typeof ${v} !== 'undefined' ? ${v} : undefined`).join(', ')} };`;
      }

      const execFn = new Function(codeToRun);
      const returnedVars = execFn();

      // 1. Verify variable values
      for (const [varName, expectedVal] of Object.entries(currentHint.expectedVars || {})) {
        if (returnedVars === undefined || !(varName in returnedVars)) {
          throw new Error(`Variable '${varName}' is not declared!`);
        }
        const actualVal = returnedVars[varName];
        if (actualVal === undefined && expectedVal !== undefined) {
          throw new Error(`Variable '${varName}' is declared but undefined!`);
        }
        if (actualVal !== expectedVal) {
          throw new Error(`Variable '${varName}' does not have the expected value. Expected: ${expectedVal}, Got: ${actualVal}`);
        }
      }

      // 2. Verify prints
      for (const expectedLog of currentHint.expectedLogs) {
        if (!logs.includes(expectedLog)) {
          throw new Error(`Console output missing print message: "${expectedLog}"`);
        }
      }

      setFeedbacks(prev => ({ ...prev, [id]: { success: true, message: "Excellent! All checks passed. Hint solved! 🎉" } }));
      setSandboxOutputs(prev => ({ ...prev, [id]: logs.join('\n') + "\n\n// Verification checks completed with 100% success." }));
    } catch (error) {
      setFeedbacks(prev => ({ ...prev, [id]: { success: false, message: `Verification Failed: ${error.message}` } }));
      setSandboxOutputs(prev => ({ ...prev, [id]: `Verification Error logs:\n${error.message}` }));
    } finally {
      console.log = originalLog;
    }
  };

  // ==========================================================================
  // 20 New Variables Challenges Playground States & Actions
  // ==========================================================================
  const [activeChallengeId, setActiveChallengeId] = useState(1);
  const [challengeCode, setChallengeCode] = useState('// Write your solution here...\n');
  const [challengeOutput, setChallengeOutput] = useState('// Press "Run Code" or "Verify Solution"...');
  const [challengeFeedback, setChallengeFeedback] = useState(null);
  const [showChallengeSolution, setShowChallengeSolution] = useState(false);

  const activeChallenge = challenges.find(c => c.id === activeChallengeId) || challenges[0];

  const handleSelectChallenge = (id) => {
    setActiveChallengeId(id);
    setChallengeCode('// Write your solution here...\n');
    setChallengeOutput('// Press "Run Code" or "Verify Solution"...');
    setChallengeFeedback(null);
    setShowChallengeSolution(false);
  };

  const runChallengeCode = () => {
    let logs = [];
    const originalLog = console.log;
    console.log = (...args) => {
      logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
    };
    try {
      const exec = new Function(challengeCode);
      const result = exec();
      if (result !== undefined) {
        logs.push(`=> ${result}`);
      }
      if (logs.length === 0) {
        logs.push("// Code executed successfully with no print output.");
      }
      setChallengeOutput(logs.join('\n'));
    } catch (err) {
      setChallengeOutput(`Error: ${err.message}`);
    } finally {
      console.log = originalLog;
    }
  };

  const verifyChallengeSolution = () => {
    let logs = [];
    const originalLog = console.log;
    console.log = (...args) => {
      logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
    };
    try {
      const varNames = Object.keys(activeChallenge.expectedVars || {});
      let codeToRun = challengeCode;

      if (varNames.length > 0) {
        codeToRun += `\n; return { ${varNames.map(v => `${v}: typeof ${v} !== 'undefined' ? ${v} : undefined`).join(', ')} };`;
      }

      const execFn = new Function(codeToRun);
      const returnedVars = execFn();

      // 1. Verify variable values
      for (const [varName, expectedVal] of Object.entries(activeChallenge.expectedVars || {})) {
        if (returnedVars === undefined || !(varName in returnedVars)) {
          throw new Error(`Variable '${varName}' is not declared!`);
        }
        const actualVal = returnedVars[varName];
        if (actualVal === undefined && expectedVal !== undefined) {
          throw new Error(`Variable '${varName}' is declared but undefined!`);
        }
        if (actualVal !== expectedVal) {
          throw new Error(`Variable '${varName}' does not have the expected value. Expected: ${expectedVal}, Got: ${actualVal}`);
        }
      }

      // 2. Verify prints
      for (const expectedLog of activeChallenge.expectedLogs) {
        if (!logs.includes(expectedLog)) {
          throw new Error(`Console output missing print message: "${expectedLog}"`);
        }
      }

      setChallengeFeedback({ success: true, message: "Correct! Outstanding coding work. 🌟" });
      setChallengeOutput(logs.join('\n') + "\n\n// Checks passed with 100% success.");
      setShowChallengeSolution(true); // Automatically reveal solution code on success
    } catch (error) {
      setChallengeFeedback({ success: false, message: `Incorrect: ${error.message}` });
      setChallengeOutput(`Verification Failed:\n${error.message}`);
    } finally {
      console.log = originalLog;
    }
  };

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">WebMind</div>
        <div className="navbar-links">
          <a href="#about" className="active">Introduction</a>
          <a href="#mern">MERN Stack</a>
          <a href="#why-js">Why JavaScript?</a>
        </div>
        <div className="navbar-actions">
          <button className="btn-navbar" onClick={() => {
            document.getElementById('challenges-section')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Start Learning
          </button>
        </div>
      </nav>

      {/* Main Single Page content */}
      <main className="content" id="about">
        {/* Header Hero */}
        <header className="intro-header">
          <span className="intro-badge">Beginner Prep Course</span>
          <h1 className="intro-title-h1">JavaScript & MERN Stack Fundamentals</h1>
          <p className="intro-desc-lead">
            Learn why JavaScript powers modern interactive websites and is the ultimate technology stack choice for developer jobs.
          </p>
        </header>

        {/* Section 1: What is JavaScript? & Sandbox */}
        <section className="info-section-grid">
          <div>
            <h2 className="section-title-h2">What is JavaScript?</h2>
            <p className="section-text-p">
              JavaScript (JS) is a lightweight, compiled programming language used to make websites interactive, dynamic, and alive.
            </p>
            <p className="section-text-p">
              Without JavaScript, a webpage is mostly static containing only text, images, and basic layout structure. 
              JavaScript adds capabilities that react to user inputs, communicate with servers, and update page elements in real-time.
            </p>
            
            <div className="interactive-points-grid">
              <div className="point-item"><span className="point-icon">✓</span> Button click actions</div>
              <div className="point-item"><span className="point-icon">✓</span> Form validation</div>
              <div className="point-item"><span className="point-icon">✓</span> Image sliders</div>
              <div className="point-item"><span className="point-icon">✓</span> Popups and alerts</div>
              <div className="point-item"><span className="point-icon">✓</span> Interactive calculators</div>
              <div className="point-item"><span className="point-icon">✓</span> Browser games</div>
              <div className="point-item"><span className="point-icon">✓</span> Chat applications</div>
              <div className="point-item"><span className="point-icon">✓</span> Real-time content updates</div>
            </div>
          </div>

          {/* Interactive Playground Card */}
          <div className="playground-card">
            <div className="playground-topbar">
              <div className="playground-dots">
                <span className="playground-dot red"></span>
                <span className="playground-dot yellow"></span>
                <span className="playground-dot green"></span>
              </div>
              <span className="playground-title">example_variables.js</span>
            </div>
            
            <div className="playground-editor">
              <textarea
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  color: '#cbd5e1',
                  fontFamily: '"Fira Code", monospace',
                  fontSize: '0.88rem',
                  lineHeight: '1.5',
                  outline: 'none',
                  resize: 'none',
                  minHeight: '60px'
                }}
                value={consoleCode}
                onChange={(e) => setConsoleCode(e.target.value)}
                spellCheck="false"
              />
            </div>

            <div className="playground-actions">
              <button className="btn-playground-run" onClick={executeIntroCode}>
                ⚡ Run Code
              </button>
            </div>

            <div className="playground-console">
              <span className="playground-console-header">Console Output</span>
              <pre className="playground-console-output">{consoleOutput}</pre>
            </div>

            <div className="playground-explanation">
              <span className="playground-explanation-title">Code breakdown</span>
              <div className="explanation-list">
                <div className="explanation-item"><code>let</code> creates a mutable variable.</div>
                <div className="explanation-item"><code>name</code> stores and labels string data.</div>
                <div className="explanation-item"><code>console.log()</code> outputs information to the terminal.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Why Learn JavaScript? */}
        <section style={{ marginBottom: '60px' }}>
          <h2 className="section-title-h2">Why Learn JavaScript?</h2>
          <p className="section-text-p" style={{ marginBottom: '24px' }}>
            JavaScript is one of the most popular programming languages globally due to its vast scope of deployment:
          </p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-card-icon">🌐</div>
              <h4 className="feature-card-title">Runs In Every Browser</h4>
              <p className="section-text-p" style={{ fontSize: '0.82rem', margin: 0 }}>
                Every modern web browser has JavaScript built-in. No compilers are needed to start coding.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon">💻</div>
              <h4 className="feature-card-title">Frontend Engineering</h4>
              <p className="section-text-p" style={{ fontSize: '0.82rem', margin: 0 }}>
                Powers premium visual interfaces and client-side page reactivity.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon">⚙️</div>
              <h4 className="feature-card-title">Backend Architecture</h4>
              <p className="section-text-p" style={{ fontSize: '0.82rem', margin: 0 }}>
                Allows engineers to write server-side APIs and run logic using Node.js.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon">📱</div>
              <h4 className="feature-card-title">Cross-Platform Apps</h4>
              <p className="section-text-p" style={{ fontSize: '0.82rem', margin: 0 }}>
                Used to compile Android, iOS, and macOS/Windows applications with frameworks.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: What is MERN Stack? */}
        <section className="table-card" id="mern">
          <div className="table-title-container">
            <h2 className="section-title-h2" style={{ borderLeft: 'none', margin: 0 }}>What is MERN Stack?</h2>
          </div>
          <table className="mern-table">
            <thead>
              <tr>
                <th>Letter</th>
                <th>Technology</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="mern-letter-cell">M</td>
                <td className="mern-tech-cell">MongoDB</td>
                <td>NoSQL document database optimized for modern scalable applications.</td>
              </tr>
              <tr>
                <td className="mern-letter-cell">E</td>
                <td className="mern-tech-cell">Express.js</td>
                <td>Minimalist backend framework for routing REST APIs in Node.js.</td>
              </tr>
              <tr>
                <td className="mern-letter-cell">R</td>
                <td className="mern-tech-cell">React</td>
                <td>Declarative frontend JavaScript library for building component-based interfaces.</td>
              </tr>
              <tr>
                <td className="mern-letter-cell">N</td>
                <td className="mern-tech-cell">Node.js</td>
                <td>Asynchronous event-driven JavaScript runtime engine built on Chrome's V8.</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Section 4: Why JavaScript in MERN Stack? */}
        <section id="why-js" style={{ marginBottom: '40px' }}>
          <h2 className="section-title-h2">Why JavaScript in the MERN Stack?</h2>
          <div className="syntax-grid-wrapper">
            <div className="single-language-adv">
              The primary benefit of the MERN stack is that **JavaScript is used across the entire system**. 
              Developers only need to master one programming language to control frontend interactions, server requests, and database records.
            </div>

            <div className="syntax-cards-container">
              <div className="syntax-card">
                <div className="syntax-card-header">frontend_component.jsx (React)</div>
                <div className="syntax-card-body">
                  <pre className="syntax-code">
{`function App() {
  return (
    <h1>Hello World</h1>
  );
}`}
                  </pre>
                </div>
              </div>

              <div className="syntax-card">
                <div className="syntax-card-header">server.js (Node & Express)</div>
                <div className="syntax-card-body">
                  <pre className="syntax-code">
{`app.get("/", (req, res) => {
  res.send("Hello World");
});`}
                  </pre>
                </div>
              </div>

              <div className="syntax-card">
                <div className="syntax-card-header">database_record.json (MongoDB)</div>
                <div className="syntax-card-body">
                  <pre className="syntax-code">
{`{
  "name": "Adarsh",
  "age": 25
}`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Immersive Full-Width Section Start for Phase 1 (Covers Entire Screen Width) */}
      <section className="immersive-phase-start" style={{ minHeight: '90vh', padding: '100px 40px' }}>
        <div className="immersive-phase-container" style={{ width: '95%', maxWidth: '1400px', textAlign: 'left', alignItems: 'stretch' }}>
          <div className="responsive-curriculum-intro-grid">
            {/* Left side: Heading & Intro */}
            <div>
              <span className="immersive-badge" style={{
                background: 'linear-gradient(135deg, #4f46e5, #9333ea)',
                display: 'inline-block',
                marginBottom: '28px'
              }}>
                Phase 1: JavaScript Fundamentals
              </span>
              <h2 className="immersive-title" style={{ fontSize: '3.6rem', lineHeight: '1.1', fontWeight: '950', marginBottom: '24px' }}>
                Mastering <span style={{ background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Variables</span>
              </h2>
              <p style={{ fontSize: '1.25rem', color: '#94a3b8', lineHeight: '1.7', marginBottom: '36px', maxWidth: '640px' }}>
                Begin your journey by mastering how variables store data dynamically in computer memory. A variable acts as a labeled container pointing to a cell in system memory.
              </p>
              
              <div style={{
                display: 'flex',
                gap: '24px',
                alignItems: 'center'
              }}>
                <div style={{
                  background: 'rgba(79, 70, 229, 0.1)',
                  border: '1px solid rgba(79, 70, 229, 0.25)',
                  borderRadius: '16px',
                  width: '64px',
                  height: '64px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#818cf8',
                  fontSize: '1.8rem',
                  fontWeight: '800'
                }}>
                  1
                </div>
                <div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#ffffff', margin: '0 0 4px 0' }}>Variables</h4>
                  <p style={{ fontSize: '0.95rem', color: '#94a3b8', margin: 0 }}>Labeled container to store data in memory.</p>
                </div>
              </div>
            </div>

            {/* Right side: Glowing Memory Cells Simulator */}
            <div style={{
              background: 'radial-gradient(circle at center, rgba(15, 23, 42, 0.8) 0%, rgba(7, 10, 19, 0.95) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '28px',
              padding: '40px',
              boxShadow: '0 40px 80px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              position: 'relative'
            }}>
              {/* Card Topbar decoration */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></span>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308' }}></span>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e' }}></span>
                </div>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'monospace' }}>SYSTEM RAM (VOLATILE)</span>
              </div>

              <h4 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.1rem', fontWeight: '800', color: '#ffffff', marginBottom: '20px' }}>
                Hardware Memory Map Visualizer
              </h4>

              {/* Memory Address Stack */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Cell 1 */}
                <div className="memory-cell-glow" style={{
                  background: 'rgba(59, 130, 246, 0.04)',
                  border: '1px solid rgba(59, 130, 246, 0.15)',
                  borderRadius: '16px',
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#3b82f6', background: 'rgba(59, 130, 246, 0.1)', padding: '4px 8px', borderRadius: '6px' }}>
                      0x00D4
                    </span>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#ffffff' }}>let name</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Variable Identifier</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#60a5fa', fontFamily: 'monospace' }}>"Adarsh"</div>
                    <div style={{ fontSize: '0.75rem', color: '#3b82f6', fontWeight: '700', textTransform: 'uppercase' }}>String</div>
                  </div>
                </div>

                {/* Cell 2 */}
                <div className="memory-cell-glow" style={{
                  background: 'rgba(167, 139, 250, 0.04)',
                  border: '1px solid rgba(167, 139, 250, 0.15)',
                  borderRadius: '16px',
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#a78bfa', background: 'rgba(167, 139, 250, 0.1)', padding: '4px 8px', borderRadius: '6px' }}>
                      0x00D8
                    </span>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#ffffff' }}>let age</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Variable Identifier</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#c084fc', fontFamily: 'monospace' }}>25</div>
                    <div style={{ fontSize: '0.75rem', color: '#a78bfa', fontWeight: '700', textTransform: 'uppercase' }}>Number</div>
                  </div>
                </div>

                {/* Cell 3 */}
                <div className="memory-cell-glow" style={{
                  background: 'rgba(16, 185, 129, 0.04)',
                  border: '1px solid rgba(16, 185, 129, 0.15)',
                  borderRadius: '16px',
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '4px 8px', borderRadius: '6px' }}>
                      0x00DC
                    </span>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#ffffff' }}>let isStudent</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Variable Identifier</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#34d399', fontFamily: 'monospace' }}>true</div>
                    <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: '700', textTransform: 'uppercase' }}>Boolean</div>
                  </div>
                </div>

                {/* Cell 4 */}
                <div className="memory-cell-glow" style={{
                  background: 'rgba(255, 255, 255, 0.01)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '16px',
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#64748b', background: 'rgba(255, 255, 255, 0.03)', padding: '4px 8px', borderRadius: '6px' }}>
                      0x00E0
                    </span>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#475569' }}>[Empty Slot]</div>
                      <div style={{ fontSize: '0.75rem', color: '#475569' }}>Unallocated address space</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#475569', fontFamily: 'monospace' }}>undefined</div>
                    <div style={{ fontSize: '0.75rem', color: '#475569', fontWeight: '700', textTransform: 'uppercase' }}>None</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Immersive Variables Practice Hints & Sandboxes Section (Expanded and fit to screen size) */}
      <section id="hints-section" className="immersive-phase-start" style={{
        backgroundColor: '#0a0f1d',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
        <div className="immersive-phase-container" style={{ width: '95%', maxWidth: '1650px', margin: '0 auto' }}>
          <span className="immersive-badge" style={{ background: 'linear-gradient(135deg, var(--secondary), var(--primary))' }}>
            Coding Playground
          </span>
          <h2 className="immersive-title" style={{ fontSize: '2.8rem', marginBottom: '16px' }}>
            Variables Programming Hints
          </h2>
          <p className="immersive-lead" style={{ fontSize: '1.1rem', color: '#94a3b8', marginBottom: '60px' }}>
            Select a programming hint below to view its explanation and write code in its own custom sandbox.
          </p>

          <div className="responsive-workspace-grid">
            {/* Left Column: 20 Hints Tabs */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              maxHeight: '620px',
              overflowY: 'auto',
              paddingRight: '15px'
            }}>
              {hints.map(h => {
                const isActive = h.id === activeHintId;
                return (
                  <div
                    key={h.id}
                    onClick={() => setActiveHintId(h.id)}
                    style={{
                      background: isActive ? 'rgba(79, 70, 229, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                      border: isActive ? '1px solid #4f46e5' : '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '14px',
                      padding: '16px 20px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '18px'
                    }}
                  >
                    <span style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: '1.2rem',
                      fontWeight: '800',
                      color: isActive ? '#4f46e5' : '#475569',
                      background: isActive ? 'rgba(79, 70, 229, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {h.id}
                    </span>
                    <div>
                      <h4 style={{
                        fontSize: '0.92rem',
                        fontWeight: '700',
                        color: isActive ? '#ffffff' : '#cbd5e1',
                        margin: '0 0 3px 0'
                      }}>
                        {h.title}
                      </h4>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Active Hint Sandbox (Expanded Screen Space) */}
            <div style={{
              background: '#0f172a',
              borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '40px',
              display: 'flex',
              flexDirection: 'column',
              gap: '30px',
              boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4)'
            }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: '#9333ea', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Hint {activeHint.id} of 20
                </span>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.8rem', fontWeight: '800', margin: '8px 0 12px 0', color: '#ffffff' }}>
                  {activeHint.title}
                </h3>
                <p style={{ fontSize: '0.98rem', color: '#94a3b8', lineHeight: '1.6', margin: 0 }}>
                  {activeHint.hintText}
                </p>
              </div>

              {/* Sandbox Editor Widget (Expanded Dimensions) */}
              <div className="sandbox-section" style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div className="sandbox-topbar" style={{ backgroundColor: '#1e293b', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <div className="sandbox-dots">
                    <span className="sandbox-dot red"></span>
                    <span className="sandbox-dot yellow"></span>
                    <span className="sandbox-dot green"></span>
                  </div>
                  <span className="sandbox-title" style={{ color: '#94a3b8' }}>practice_sandbox.js</span>
                </div>
                <div className="sandbox-grid" style={{ minHeight: '340px', backgroundColor: '#0b0f19' }}>
                  <div className="sandbox-editor-wrapper" style={{ borderRight: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <textarea
                      className="sandbox-textarea"
                      value={sandboxCodes[activeHint.id] || ''}
                      onChange={(e) => handleCodeChange(activeHint.id, e.target.value)}
                      style={{ minHeight: '230px', color: '#cbd5e1', fontSize: '0.95rem' }}
                      spellCheck="false"
                    />
                    <div className="sandbox-actions-row" style={{ padding: '14px 20px' }}>
                      <button className="sandbox-btn-run" style={{ fontSize: '0.85rem', padding: '10px 18px' }} onClick={() => runPracticeCode(activeHint.id)}>⚡ Run Code</button>
                      <button className="sandbox-btn-verify" style={{ fontSize: '0.85rem', padding: '10px 18px' }} onClick={() => verifyPracticeSolution(activeHint.id)}>🚀 Verify Solution</button>
                    </div>
                  </div>
                  <div className="sandbox-console" style={{ maxHeight: '340px', minHeight: '340px', backgroundColor: '#070a13' }}>
                    <span className="sandbox-console-header" style={{ color: '#94a3b8', fontSize: '0.78rem' }}>Console Output</span>
                    <pre className="sandbox-console-output" style={{ color: '#cbd5e1', fontSize: '0.95rem', padding: '15px' }}>{sandboxOutputs[activeHint.id] || '// Press "Run Code" or "Verify Solution"...'}</pre>
                  </div>
                </div>
              </div>

              {/* Feedback Overlay */}
              {feedbacks[activeHint.id] && (
                <div className={`verification-result ${feedbacks[activeHint.id].success ? 'success' : 'error'}`} style={{ padding: '14px 18px', fontSize: '0.9rem' }}>
                  {feedbacks[activeHint.id].success ? '✓' : '✗'} {feedbacks[activeHint.id].message}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Immersive 20 New Variable Coding Practices Section (Expanded and fit to screen size) */}
      <section id="challenges-section" className="immersive-phase-start" style={{
        backgroundColor: '#070a14',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
        <div className="immersive-phase-container" style={{ width: '95%', maxWidth: '1650px', margin: '0 auto' }}>
          <span className="immersive-badge" style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
            Coding Challenges
          </span>
          <h2 className="immersive-title" style={{ fontSize: '2.8rem', marginBottom: '16px' }}>
            20 New Variables Challenges
          </h2>
          <p className="immersive-lead" style={{ fontSize: '1.1rem', color: '#94a3b8', marginBottom: '60px' }}>
            Select an assignment on the left, write your code in the free blank editor on the right, and verify your answer.
          </p>

          <div className="responsive-workspace-grid">
            {/* Left Column: 20 Challenges Names Only */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              maxHeight: '620px',
              overflowY: 'auto',
              paddingRight: '15px'
            }}>
              {challenges.map(c => {
                const isActive = c.id === activeChallengeId;
                return (
                  <div
                    key={c.id}
                    onClick={() => handleSelectChallenge(c.id)}
                    style={{
                      background: isActive ? 'rgba(59, 130, 246, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                      border: isActive ? '1px solid #3b82f6' : '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '14px',
                      padding: '16px 20px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '18px'
                    }}
                  >
                    <span style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: '1.2rem',
                      fontWeight: '800',
                      color: isActive ? '#3b82f6' : '#475569',
                      background: isActive ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {c.id}
                    </span>
                    <div>
                      <h4 style={{
                        fontSize: '0.92rem',
                        fontWeight: '700',
                        color: isActive ? '#ffffff' : '#cbd5e1',
                        margin: 0
                      }}>
                        {c.title}
                      </h4>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Free Blank practice_sandbox.js & Solution code viewer (Expanded Screen Space) */}
            <div style={{
              background: '#0f172a',
              borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '40px',
              display: 'flex',
              flexDirection: 'column',
              gap: '30px',
              boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4)'
            }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: '#60a5fa', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Challenge {activeChallenge.id} of 20
                </span>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.8rem', fontWeight: '800', margin: '8px 0 12px 0', color: '#ffffff' }}>
                  {activeChallenge.title}
                </h3>
                <p style={{ fontSize: '0.98rem', color: '#94a3b8', lineHeight: '1.6', margin: 0 }}>
                  {activeChallenge.task}
                </p>
              </div>

              {/* Free Blank practice_sandbox.js (Expanded Dimensions) */}
              <div className="sandbox-section" style={{ border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div className="sandbox-topbar" style={{ backgroundColor: '#1e293b', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <div className="sandbox-dots">
                    <span className="sandbox-dot red"></span>
                    <span className="sandbox-dot yellow"></span>
                    <span className="sandbox-dot green"></span>
                  </div>
                  <span className="sandbox-title" style={{ color: '#94a3b8' }}>practice_sandbox.js</span>
                </div>
                <div className="sandbox-grid" style={{ minHeight: '340px', backgroundColor: '#0b0f19' }}>
                  <div className="sandbox-editor-wrapper" style={{ borderRight: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <textarea
                      className="sandbox-textarea"
                      value={challengeCode}
                      onChange={(e) => setChallengeCode(e.target.value)}
                      placeholder="// Write your code from scratch..."
                      style={{ minHeight: '230px', color: '#cbd5e1', fontSize: '0.95rem' }}
                      spellCheck="false"
                    />
                    <div className="sandbox-actions-row" style={{ padding: '14px 20px' }}>
                      <button className="sandbox-btn-run" style={{ fontSize: '0.85rem', padding: '10px 18px' }} onClick={runChallengeCode}>⚡ Run Code</button>
                      <button className="sandbox-btn-verify" style={{ fontSize: '0.85rem', padding: '10px 18px' }} onClick={verifyChallengeSolution}>🚀 Verify Solution</button>
                    </div>
                  </div>
                  <div className="sandbox-console" style={{ maxHeight: '340px', minHeight: '340px', backgroundColor: '#070a13' }}>
                    <span className="sandbox-console-header" style={{ color: '#94a3b8', fontSize: '0.78rem' }}>Console Output</span>
                    <pre className="sandbox-console-output" style={{ color: '#cbd5e1', fontSize: '0.95rem', padding: '15px' }}>{challengeOutput}</pre>
                  </div>
                </div>
              </div>

              {/* Verification feedbacks */}
              {challengeFeedback && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <div className={`verification-result ${challengeFeedback.success ? 'success' : 'error'}`} style={{ padding: '14px 18px', fontSize: '0.9rem' }}>
                    {challengeFeedback.success ? '✓' : '✗'} {challengeFeedback.message}
                  </div>
                </div>
              )}

              {/* Reveal Solution Code Button & Panel */}
              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '20px' }}>
                <button
                  onClick={() => setShowChallengeSolution(!showChallengeSolution)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#ffffff',
                    padding: '10px 18px',
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  {showChallengeSolution ? 'Hide Solution Code' : '💡 Reveal Solution Code'}
                </button>

                {showChallengeSolution && (
                  <div style={{
                    marginTop: '15px',
                    backgroundColor: '#070a13',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    padding: '20px'
                  }}>
                    <span style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Correct Programming Code:</span>
                    <pre style={{
                      margin: '10px 0 0 0',
                      fontFamily: '"Fira Code", monospace',
                      fontSize: '0.92rem',
                      color: '#34d399',
                      overflowX: 'auto',
                      lineHeight: '1.4'
                    }}>
                      {activeChallenge.correctCode}
                    </pre>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
