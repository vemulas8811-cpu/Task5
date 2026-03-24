// Task 1
// Merge two arrays [10,20] and [30,40] using spread and add 50 at the end.
function task1() {
  let arr1 = [10, 20];
  let arr2 = [30, 40];
  let result = [...arr1, ...arr2, 50];
  console.log(result);
}
task1();

// Task 2
// Clone an array [1,2,3] and modify the clone without affecting the original.
function task2() {
  let original = [1, 2, 3];
  let clone = [...original];
  clone.push(4);
  console.log("Original:", original);
  console.log("Clone:", clone);
}
task2();

// Task 3
// Merge two objects where both have a salary key — observe which value overrides.
function task3() {
  let obj1 = { name: "Suresh", salary: 20000 };
  let obj2 = { salary: 30000, city: "Hyderabad" };
  let result = { ...obj1, ...obj2 };
  console.log(result);
}
task3();

// Task 4
// Create a function that accepts unlimited numbers using rest and returns their sum.
function task4(...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  console.log(sum);
}
task4(10, 20, 30, 40);

// Task 5
// Create a function that takes first two parameters separately and rest as an array — print only rest values.
function task5(a, b, ...rest) {
  console.log(rest);
}
task5(1, 2, 3, 4, 5);

// Task 6
// Extract first and last value from [5,10,15,20] using destructuring.
function task6() {
  let arr = [5, 10, 15, 20];
  let [first, , , last] = arr;
  console.log("First:", first);
  console.log("Last:", last);
}
task6();

// Task 7
// Swap two variables using destructuring.
function task7() {
  let a = 10;
  let b = 20;
  [a, b] = [b, a];
  console.log("a:", a);
  console.log("b:", b);
}
task7();

// Task 8
// From nested array [1,[2,[3,[4]]]], extract value 4.
function task8() {
  let arr = [1, [2, [3, [4]]]];
  let [, [, [, [value]]]] = arr;
  console.log(value);
}
task8();

// Task 9
// Destructure object {name:"John", age:25} and rename variables (name → userName).
function task9() {
  let obj = { name: "John", age: 25 };
  let { name: userName, age } = obj;
  console.log(userName);
  console.log(age);
}
task9();

// Task 10
// Set default value while destructuring when property is missing.
function task10() {
  let obj = { name: "John" };
  let { name, age = 18 } = obj;
  console.log(name);
  console.log(age);
}
task10();

// Task 11
// Add values [6,7] to [1,2,3,4,5] using push().
function task11() {
  let arr = [1, 2, 3, 4, 5];
  arr.push(6, 7);
  console.log(arr);
}
task11();

// Task 12
// Remove last element and store it in a variable.
function task12() {
  let arr = [1, 2, 3, 4, 5];
  let removed = arr.pop();
  console.log("Removed:", removed);
  console.log("Array:", arr);
}
task12();

// Task 13
// Remove first element and log remaining array.
function task13() {
  let arr = [1, 2, 3, 4, 5];
  arr.shift();
  console.log(arr);
}
task13();

// Task 14
// Add element at beginning using unshift.
function task14() {
  let arr = [2, 3, 4, 5];
  arr.unshift(1);
  console.log(arr);
}
task14();

// Task 15
// Use splice() to remove middle elements from [1,2,3,4,5,6].
function task15() {
  let arr = [1, 2, 3, 4, 5, 6];
  arr.splice(2, 2);
  console.log(arr);
}
task15();

// Task 16
// Extract [4000,5000,6000] using slice().
function task16() {
  let arr = [1000, 2000, 3000, 4000, 5000, 6000];
  let result = arr.slice(3, 6);
  console.log(result);
}
task16();

// Task 17
// Replace 2 elements in an array using splice().
function task17() {
  let arr = [1, 2, 3, 4, 5];
  arr.splice(1, 2, 10, 20);
  console.log(arr);
}
task17();

// Task 18
// Flatten [1,[2,[3,[4]]]] completely.
function task18() {
  let arr = [1, [2, [3, [4]]]];
  let result = arr.flat(Infinity);
  console.log(result);
}
task18();

// Task 19
// Flatten only one level of nested array.
function task19() {
  let arr = [1, [2, [3, [4]]]];
  let result = arr.flat(1);
  console.log(result);
}
task19();

// Task 20
// Insert values without deleting using splice().
function task20() {
  let arr = [1, 2, 5, 6];
  arr.splice(2, 0, 3, 4);
  console.log(arr);
}
task20();

// Task 21
// Check if value 100 exists in an array.
function task21() {
  let arr = [10, 20, 30, 100, 50];
  let result = arr.includes(100);
  console.log(result);
}
task21();

// Task 22
// Find index of value 3 starting from index 2.
function task22() {
  let arr = [1, 2, 3, 4, 3, 5];
  let index = arr.indexOf(3, 2);
  console.log(index);
}
task22();

// Task 23
// Find last occurrence of 5 in [1,5,3,5,2].
function task23() {
  let arr = [1, 5, 3, 5, 2];
  let index = arr.lastIndexOf(5);
  console.log(index);
}
task23();

// Task 24
// Check if all values are positive using every().
function task24() {
  let arr = [10, 20, 30, 40];
  let result = arr.every(function (num) {
    return num > 0;
  });
  console.log(result);
}
task24();

// Task 25
// Check if any value is greater than 50 using some().
function task25() {
  let arr = [10, 20, 30, 60];
  let result = arr.some(function (num) {
    return num > 50;
  });
  console.log(result);
}
task25();

// Task 26
// Sort [10,5,100,1] in ascending order correctly.
function task26() {
  let arr = [10, 5, 100, 1];
  arr.sort(function (a, b) {
    return a - b;
  });
  console.log(arr);
}
task26();

// Task 27
// Sort array of numbers in descending order.
function task27() {
  let arr = [10, 5, 100, 1];
  arr.sort(function (a, b) {
    return b - a;
  });
  console.log(arr);
}
task27();

// Task 28
// Sort array of objects by salary.
function task28() {
  let employees = [
    { name: "Suresh", salary: 30000 },
    { name: "Ravi", salary: 20000 },
    { name: "Kiran", salary: 40000 },
  ];
  employees.sort(function (a, b) {
    return a.salary - b.salary;
  });
  console.log(employees);
}
task28();

// Task 29
// Reverse a sorted array.
function task29() {
  let arr = [1, 2, 3, 4, 5];
  arr.reverse();
  console.log(arr);
}
task29();

// Task 30
// Identify why default sort() fails for numbers.
function task30() {
  let arr = [10, 5, 100, 1];
  arr.sort();
  console.log(arr);
}
task30();

// Task 31
// Print all elements of an array using forEach().
function task31() {
  let arr = [10, 20, 30, 40, 50];
  arr.forEach(function (value) {
    console.log(value);
  });
}
task31();

// Task 32
// Try returning value from forEach() — observe result.
function task32() {
  let arr = [1, 2, 3, 4];
  let result = arr.forEach(function (value) {
    return value * 2;
  });
  console.log(result);
}
task32();

// Task 33
// Convert [1,2,3] into [2,4,6].
function task33() {
  let arr = [1, 2, 3];
  let result = arr.map(function (num) {
    return num * 2;
  });
  console.log(result);
}
task33();

// Task 34
// Convert array of names to uppercase.
function task34() {
  let names = ["suresh", "ravi", "kiran"];
  let result = names.map(function (name) {
    return name.toUpperCase();
  });
  console.log(result);
}
task34();

// Task 35
// Extract only salary from employee objects.
function task35() {
  let employees = [
    { name: "Suresh", salary: 30000 },
    { name: "Ravi", salary: 20000 },
    { name: "Kiran", salary: 40000 },
  ];
  let result = employees.map(function (emp) {
    return emp.salary;
  });
  console.log(result);
}
task35();

// Task 36
// Filter employees with salary > 300000.
function task36() {
  let employees = [
    { name: "Suresh", salary: 200000 },
    { name: "Ravi", salary: 350000 },
    { name: "Kiran", salary: 400000 },
  ];
  let result = employees.filter(function (emp) {
    return emp.salary > 300000;
  });
  console.log(result);
}
task36();

// Task 37
// Get even numbers from an array.
function task37() {
  let arr = [1, 2, 3, 4, 5, 6];
  let result = arr.filter(function (num) {
    return num % 2 === 0;
  });
  console.log(result);
}
task37();

// Task 38
// Filter strings with length > 5.
function task38() {
  let words = ["apple", "banana", "kiwi", "orange", "grapes"];
  let result = words.filter(function (word) {
    return word.length > 5;
  });
  console.log(result);
}
task38();

// Task 39
// Find first number greater than 50.
function task39() {
  let arr = [10, 20, 30, 60, 40];
  let result = arr.find(function (num) {
    return num > 50;
  });
  console.log(result);
}
task39();

// Task 40
// Find first employee with salary < 200000.
function task40() {
  let employees = [
    { name: "Suresh", salary: 300000 },
    { name: "Ravi", salary: 150000 },
    { name: "Kiran", salary: 250000 },
  ];
  let result = employees.find(function (emp) {
    return emp.salary < 200000;
  });
  console.log(result);
}
task40();

// Task 41
// Find total sum of [10,20,30].
function task41() {
  let arr = [10, 20, 30];
  let result = arr.reduce(function (acc, curr) {
    return acc + curr;
  }, 0);
  console.log(result);
}
task41();

// Task 42
// Find maximum number using reduce.
function task42() {
  let arr = [10, 50, 30, 80, 20];
  let result = arr.reduce(function (max, curr) {
    return curr > max ? curr : max;
  });
  console.log(result);
}
task42();

// Task 43
// Count total number of elements.
function task43() {
  let arr = [1, 2, 3, 4, 5];
  let count = arr.reduce(function (acc) {
    return acc + 1;
  }, 0);
  console.log(count);
}
task43();

// Task 44
// Convert array into object using reduce.
function task44() {
  let arr = ["a", "b", "c"];
  let result = arr.reduce(function (acc, curr) {
    acc[curr] = curr.toUpperCase();
    return acc;
  }, {});
  console.log(result);
}
task44();

// Task 45
// Calculate total salary of employees.
function task45() {
  let employees = [
    { name: "Suresh", salary: 30000 },
    { name: "Ravi", salary: 20000 },
    { name: "Kiran", salary: 40000 },
  ];
  let total = employees.reduce(function (acc, emp) {
    return acc + emp.salary;
  }, 0);
  console.log(total);
}
task45();

// Task 46
// Convert array [1,2,3] into string using toString().
function task46() {
  let arr = [1, 2, 3];
  let result = arr.toString();
  console.log(result);
}
task46();

// Task 47
// Join array with " - " separator.
function task47() {
  let arr = [1, 2, 3];
  let result = arr.join(" - ");
  console.log(result);
}
task47();

// Task 48
// Convert string "1,2,3" into array.
function task48() {
  let str = "1,2,3";
  let result = str.split(",");
  console.log(result);
}
task48();

// Task 49
// Convert nested array into flat string.
function task49() {
  let arr = [1, [2, [3, 4]]];
  let result = arr.flat(Infinity).join(",");
  console.log(result);
}
task49();

// Task 50
// Combine map + join to create sentence from words.
function task50() {
  let words = ["hello", "world", "javascript"];
  let result = words
    .map(function (word) {
      return word;
    })
    .join(" ");
  console.log(result);
}
task50();

// Task 51
// Build a mini cart total calculator using reduce().
function task51() {
  let cart = [
    { item: "Shirt", price: 500 },
    { item: "Shoes", price: 1500 },
    { item: "Cap", price: 300 },
  ];

  let total = cart.reduce(function (acc, product) {
    return acc + product.price;
  }, 0);

  console.log("Total Cart Value:", total);
}
task51();

// Task 52
// Filter products under ₹500.
function task52() {
  let products = [
    { name: "Pen", price: 50 },
    { name: "Bag", price: 800 },
    { name: "Book", price: 300 },
  ];

  let result = products.filter(function (product) {
    return product.price < 500;
  });

  console.log(result);
}
task52();

// Task 53
// Create search functionality using filter().
function task53() {
  let products = ["laptop", "mobile", "tablet", "charger"];
  let search = "mo";

  let result = products.filter(function (item) {
    return item.includes(search);
  });

  console.log(result);
}
task53();

// Task 54
// Remove duplicates from array.
function task54() {
  let arr = [1, 2, 3, 2, 4, 1, 5];

  let result = arr.reduce(function (acc, curr) {
    if (!acc.includes(curr)) {
      acc.push(curr);
    }
    return acc;
  }, []);

  console.log(result);
}
task54();

// Task 55
// Group employees by salary range.
function task55() {
  let employees = [
    { name: "Suresh", salary: 20000 },
    { name: "Ravi", salary: 40000 },
    { name: "Kiran", salary: 60000 },
  ];

  let result = employees.reduce(function (acc, emp) {
    let key;

    if (emp.salary < 30000) {
      key = "Low";
    } else if (emp.salary < 50000) {
      key = "Medium";
    } else {
      key = "High";
    }

    if (!acc[key]) {
      acc[key] = [];
    }

    acc[key].push(emp);
    return acc;
  }, {});

  console.log(result);
}
task55();
