**Objective:** Create a simple program that prompts the user for their age and categorizes users based on their age groups using an `if-else if-else` block.

## Steps

1. Prompt the user to enter their age and assign the input parsed as a float to a variable named `age`.
```javascript
const age = parseFloat(prompt('Enter your age:'));
```

2. Write an `if statement` checking if the value of `age` is less than `13`.
```javascript
if (age < 13) {
```

3. Inside the `if statement`, use `console.log` to output the message `'You are a child'`.
```javascript
  console.log('You are a child');
}
```

4. Create an `else if statement` for when the value of `age` is less than `18`.
```javascript
else if (age < 18) {
```

5. Inside the `else if statement`, use `console.log` to output the message `'You are a teenager'`.
```javascript
  console.log('You are a teenager');
}
```

6. Create an `else statement` for the remaining age values.
```javascript
else {
```

7. Inside the `else statement`, use `console.log` to output the message `'You are an adult'`.
```javascript
  console.log('You are an adult');
}
```

8.Now run the code and enter different age values to see the corresponding outputs.

Ouptut 1:
```
Enter your age: > 12
You are a child
```
Ouptut 2:
```
Enter your age: > 13
You are a teenager
```
Ouptut 3:
```
Enter your age: > 18
You are an adult
```
<details>
<summary>Full Code</summary>

```javascript
const age = parseFloat(prompt('Enter your age:'));

if (age < 13) {
  console.log('You are a child');
} else if (age < 18) {
  console.log('You are a teenager');
} else {
  console.log('You are an adult');
}
```

</details>