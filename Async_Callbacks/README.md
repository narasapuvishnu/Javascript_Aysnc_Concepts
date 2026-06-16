# Synchronous File Reading

Reading data from a file synchronously consumes time and is not efficient when the file contains a large amount of data.

```js
const fs = require('fs');

console.log("First Line");

const data = fs.readFileSync('f1.txt');
console.log(`The file data is: ${data}`);

console.log("Last Line");
```

### Output

```text
First Line
Welcome to Know about Asynchronous Programming
Last Line
```

If the file contains a huge amount of data, it takes more time to execute. During this time, the execution of the remaining code is blocked, and the lines after `readFileSync()` are executed only after the file reading operation is completed.

`readFileSync()` is an `fs` module method used to read data from a file synchronously.

---

# Using Callbacks to Achieve Asynchronous Behavior

To overcome the problems of synchronous execution, JavaScript uses callbacks to achieve asynchronous behavior.

Asynchronous programming allows multiple requests to be sent to a server without blocking the execution of the remaining code, even though JavaScript runs on a single thread.

```js
const fs = require('fs');

console.log("First Line");

fs.readFile('f1.txt', cb1);

function cb1(err, data) {
    if (err) {
        console.log(err);
    } else {
        console.log(`File1 data is: ${data}`);
    }
}

fs.readFile('f2.txt', cb2);

function cb2(err, data) {
    if (err) {
        console.log(err);
    } else {
        console.log(`File2 data is: ${data}`);
    }
}

console.log("Last Line");
```

### Output

```text
First Line

Last Line

File1 data is: Welcome to Know about Asynchronous Programming

File2 data is: Do you Know About Async Programming before
```

`readFile()` is an `fs` module method used to read data from a file asynchronously by making use of callbacks.

`cb1` and `cb2` are callback functions.

A callback is a function that is passed to another function and is executed at a later stage when the operation is completed.

---

# How Callbacks Work Internally

Callbacks internally work with the following components:

1. Call Stack
2. Node APIs (similar to Web APIs in browsers)
3. Callback Queue
4. Event Loop

### Step 1: Call Stack

Any code we write is first pushed into the Call Stack and executed line by line.

### Step 2: Encountering an Asynchronous Method

When the Call Stack encounters an asynchronous method such as `fs.readFile()`, it does not execute the operation directly.

Instead, it delegates the operation to the Node APIs.

Synchronous methods are executed directly by the Call Stack without being sent to the Node APIs.

### Step 3: Node APIs

Node APIs are not a stack or a queue.

They are runtime-provided services where asynchronous operations such as file reading, timers, and network requests are handled.

While the operation is being processed, the callback waits for completion.

### Step 4: Callback Queue

Once the asynchronous operation is completed, its callback function is moved to the Callback Queue.

The order of callbacks entering the queue depends on when the asynchronous operations finish.

### Step 5: Event Loop

The Event Loop acts as a bridge between the Callback Queue and the Call Stack.

Its responsibility is to continuously check whether the Call Stack is empty.

* If the Call Stack is not empty, the Event Loop waits.
* If the Call Stack becomes empty, the Event Loop takes a callback from the Callback Queue and pushes it into the Call Stack for execution.

### Simple Definition

The Event Loop continuously checks whether the Call Stack is empty and moves callbacks from the Callback Queue to the Call Stack when it is safe to execute them.

---

# Conclusion

JavaScript runs on a single thread.

Even though it is single-threaded, it can achieve asynchronous programming by using:

* Call Stack
* Node APIs (or Web APIs in browsers)
* Callback Queue
* Event Loop

These components work together to ensure that long-running operations do not block the execution of the remaining code.
