// src/data/languages.js
// Foundations course: 10 core topics x 6 languages. Each lesson = [note, code, output].

export const FOUNDATION_TOPICS = [
  { id: 'hello', title: 'Hello World', icon: 'sparkles-outline', blurb: 'Every language starts here: print a message on the screen and see your first program run.' },
  { id: 'variables', title: 'Variables & Data Types', icon: 'cube-outline', blurb: 'Variables are named boxes that store data. The data type says what kind of value fits in the box (number, text, true/false).' },
  { id: 'operators', title: 'Operators', icon: 'calculator-outline', blurb: 'Operators do work on values: arithmetic (+ - * / %), comparison (> < ==) and logic (and, or, not).' },
  { id: 'input', title: 'Input & Output', icon: 'keypad-outline', blurb: 'Programs become useful when they read input from the user and show results back.' },
  { id: 'conditions', title: 'If / Else', icon: 'git-branch-outline', blurb: 'Conditions let your program take decisions: run one block of code if something is true, another if not.' },
  { id: 'loops', title: 'Loops', icon: 'repeat-outline', blurb: 'Loops repeat a block of code. Use for when you know how many times, while when you repeat until a condition changes.' },
  { id: 'functions', title: 'Functions', icon: 'construct-outline', blurb: 'A function is a reusable block of code with a name. It takes inputs (parameters) and can return a result.' },
  { id: 'arrays', title: 'Arrays & Lists', icon: 'list-outline', blurb: 'Store many values in one variable and access each by its index, which starts at 0.' },
  { id: 'strings', title: 'Strings', icon: 'text-outline', blurb: 'A string is text. You can join, measure, change case and split strings.' },
  { id: 'oop', title: 'Classes & Objects', icon: 'layers-outline', blurb: 'Group related data and behaviour together. A class is the blueprint; an object is one thing built from it.' },
];

export const LANGS = [
  {
    key: 'c', name: 'C', logo: 'C', colors: ['#4F7DF3', '#1E3A8A'], tag: 'Fast, close to hardware',
    intro: 'C is the base of many languages. Learning it teaches how memory and programs really work.',
    lessons: {
      hello: [`Every C program starts at main(). printf (from stdio.h) prints text. \\n moves to a new line.`,
`#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`, `Hello, World!`],
      variables: [`C is statically typed: you must declare the type. %d, %f, %c and %s are format codes for printing.`,
`int age = 20;
float price = 99.5f;
char grade = 'A';
double pi = 3.14159;
printf("%d %.1f %c %.2f\\n", age, price, grade, pi);`, `20 99.5 A 3.14`],
      operators: [`Dividing two ints gives an int (decimals are dropped). % gives the remainder. Comparisons return 1 (true) or 0 (false).`,
`int a = 10, b = 3;
printf("%d %d %d\\n", a + b, a / b, a % b);
printf("%d\\n", a > b && b > 0);`, `13 3 1
1`],
      input: [`scanf reads input. The & gives scanf the address of the variable to fill.`,
`int n;
printf("Enter a number: ");
scanf("%d", &n);
printf("Square = %d\\n", n * n);`, `Enter a number: 5
Square = 25`],
      conditions: [`Use if, else if and else. Only the first true branch runs.`,
`int marks = 72;
if (marks >= 90) printf("A\\n");
else if (marks >= 60) printf("B\\n");
else printf("C\\n");`, `B`],
      loops: [`for has init, condition and update in one line. while checks the condition before each round.`,
`for (int i = 1; i <= 5; i++) printf("%d ", i);
printf("\\n");

int n = 3;
while (n > 0) {
    printf("%d ", n);
    n--;
}`, `1 2 3 4 5
3 2 1`],
      functions: [`Declare the return type, name and parameters. Functions must be defined before they are used.`,
`#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    printf("%d\\n", add(4, 5));
    return 0;
}`, `9`],
      arrays: [`A fixed-size block of same-type values. C does not check bounds, so stay within the size.`,
`int nums[5] = {10, 20, 30, 40, 50};
int sum = 0;
for (int i = 0; i < 5; i++) sum += nums[i];
printf("%d %d\\n", nums[0], sum);`, `10 150`],
      strings: [`A C string is a char array ending with a hidden '\\0'. Use string.h functions like strlen.`,
`#include <string.h>

char name[] = "Asha";
printf("%s has %zu letters\\n", name, strlen(name));`, `Asha has 4 letters`],
      oop: [`C has no classes. A struct groups related variables into one custom type.`,
`struct Student {
    char name[20];
    int age;
};

struct Student s = {"Asha", 21};
printf("%s %d\\n", s.name, s.age);`, `Asha 21`],
    },
  },
  {
    key: 'cpp', name: 'C++', logo: 'C++', colors: ['#7B61FF', '#3B2A9E'], tag: 'Power + speed, used in DSA',
    intro: 'C++ adds classes, STL containers and templates on top of C. The most popular language for DSA and contests.',
    lessons: {
      hello: [`cout prints to the console. endl ends the line. using namespace std lets you write cout instead of std::cout.`,
`#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`, `Hello, World!`],
      variables: [`Common types: int, double, char, bool and string (include <string>).`,
`int age = 20;
double price = 99.5;
char grade = 'A';
bool ok = true;
string name = "Asha";
cout << name << " " << age << " " << price << " " << grade << endl;`, `Asha 20 99.5 A`],
      operators: [`Integer division drops decimals. Use && (and), || (or), ! (not) for logic.`,
`int a = 10, b = 3;
cout << a + b << " " << a / b << " " << a % b << endl;
cout << (a > b && b > 0) << endl;`, `13 3 1
1`],
      input: [`cin >> reads input, cout << prints output. Use getline(cin, s) for a full line.`,
`int n;
cout << "Enter a number: ";
cin >> n;
cout << "Square = " << n * n << endl;`, `Enter a number: 5
Square = 25`],
      conditions: [`Same as C. Use braces for multiple statements in a branch.`,
`int marks = 72;
if (marks >= 90) cout << "A";
else if (marks >= 60) cout << "B";
else cout << "C";`, `B`],
      loops: [`Besides for and while, C++ has the range-based for loop to walk over a container.`,
`for (int i = 1; i <= 5; i++) cout << i << " ";
cout << endl;

vector<int> v = {7, 8, 9};
for (int x : v) cout << x << " ";`, `1 2 3 4 5
7 8 9`],
      functions: [`Same idea as C. You can also pass by reference (int &x) to change the original.`,
`int add(int a, int b) {
    return a + b;
}

int main() {
    cout << add(4, 5) << endl;
}`, `9`],
      arrays: [`Prefer vector: it grows automatically. push_back adds at the end, size() gives the count.`,
`vector<int> nums = {10, 20, 30};
nums.push_back(40);
int sum = 0;
for (int x : nums) sum += x;
cout << nums[0] << " " << nums.size() << " " << sum;`, `10 4 100`],
      strings: [`std::string is easy to use: + joins, length() counts, s[i] reads a character.`,
`string s = "Hello";
s += " World";
cout << s << " " << s.length() << endl;
cout << s[0] << endl;`, `Hello World 11
H`],
      oop: [`A class bundles data and functions. public members can be used from outside the class.`,
`class Student {
public:
    string name;
    int age;
    void show() { cout << name << " " << age << endl; }
};

Student s;
s.name = "Asha";
s.age = 21;
s.show();`, `Asha 21`],
    },
  },
  {
    key: 'java', name: 'Java', logo: 'Java', colors: ['#FF7A3D', '#B91C1C'], tag: 'Write once, run anywhere',
    intro: 'Java is fully object-oriented and used for Android, backend and enterprise apps.',
    lessons: {
      hello: [`Java code lives inside a class. The program starts at public static void main.`,
`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`, `Hello, World!`],
      variables: [`Primitive types: int, double, char, boolean. String is a class for text.`,
`int age = 20;
double price = 99.5;
char grade = 'A';
boolean ok = true;
String name = "Asha";
System.out.println(name + " " + age + " " + price + " " + grade);`, `Asha 20 99.5 A`],
      operators: [`int / int gives an int. && , || and ! are logical operators.`,
`int a = 10, b = 3;
System.out.println(a + b);
System.out.println(a / b);
System.out.println(a % b);
System.out.println(a > b && b > 0);`, `13
3
1
true`],
      input: [`Use the Scanner class from java.util to read input.`,
`import java.util.Scanner;

Scanner sc = new Scanner(System.in);
System.out.print("Enter a number: ");
int n = sc.nextInt();
System.out.println("Square = " + n * n);`, `Enter a number: 5
Square = 25`],
      conditions: [`Conditions must be boolean expressions (not numbers).`,
`int marks = 72;
if (marks >= 90) System.out.println("A");
else if (marks >= 60) System.out.println("B");
else System.out.println("C");`, `B`],
      loops: [`Java also has the enhanced for loop (for-each) to walk over arrays and collections.`,
`for (int i = 1; i <= 5; i++) System.out.print(i + " ");
System.out.println();

int[] a = {7, 8, 9};
for (int x : a) System.out.print(x + " ");`, `1 2 3 4 5
7 8 9`],
      functions: [`Functions are called methods and live inside classes. static means you can call it without creating an object.`,
`static int add(int a, int b) {
    return a + b;
}

public static void main(String[] args) {
    System.out.println(add(4, 5));
}`, `9`],
      arrays: [`Arrays have a fixed size (length). For a growing list use ArrayList.`,
`int[] nums = {10, 20, 30, 40};
int sum = 0;
for (int x : nums) sum += x;
System.out.println(nums[0] + " " + nums.length + " " + sum);`, `10 4 100`],
      strings: [`Strings are immutable: methods like toUpperCase() return a new string.`,
`String s = "Hello";
s = s + " World";
System.out.println(s + " " + s.length());
System.out.println(s.toUpperCase());`, `Hello World 11
HELLO WORLD`],
      oop: [`A constructor sets up a new object. Use new to create one.`,
`class Student {
    String name;
    int age;

    Student(String n, int a) { name = n; age = a; }
    void show() { System.out.println(name + " " + age); }
}

new Student("Asha", 21).show();`, `Asha 21`],
    },
  },
  {
    key: 'js', name: 'JavaScript', logo: 'JS', colors: ['#F7C325', '#CA8A04'], tag: 'The language of the web',
    intro: 'JavaScript runs in every browser and on servers with Node.js. It powers React and React Native.',
    lessons: {
      hello: [`console.log prints to the console. Semicolons are optional but recommended.`,
`console.log("Hello, World!");`, `Hello, World!`],
      variables: [`Use let for values that change and const for values that never change. Types are decided automatically.`,
`let age = 20;
const name = "Asha";
let price = 99.5;
let ok = true;
console.log(name, age, price, ok, typeof age);`, `Asha 20 99.5 true number`],
      operators: [`Use === (strict equal) instead of ==. / always gives a decimal result.`,
`let a = 10, b = 3;
console.log(a + b, a / b, a % b);
console.log(a > b && b > 0, a === 10);`, `13 3.3333333333333335 1
true true`],
      input: [`In Node.js use the readline module. In a browser you would use prompt() or an input box.`,
`const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question("Enter a number: ", (n) => {
  console.log("Square =", n * n);
  rl.close();
});`, `Enter a number: 5
Square = 25`],
      conditions: [`Same if / else if / else structure. JavaScript also treats 0, "" and null as false.`,
`let marks = 72;
if (marks >= 90) console.log("A");
else if (marks >= 60) console.log("B");
else console.log("C");`, `B`],
      loops: [`for, while, for...of for values and forEach for arrays.`,
`let out = [];
for (let i = 1; i <= 5; i++) out.push(i);
console.log(out.join(" "));

[7, 8, 9].forEach((x) => console.log(x * 2));`, `1 2 3 4 5
14
16
18`],
      functions: [`Functions can be declared with the function keyword or as short arrow functions.`,
`function add(a, b) {
  return a + b;
}
const mul = (a, b) => a * b;

console.log(add(4, 5), mul(4, 5));`, `9 20`],
      arrays: [`Arrays grow automatically. push adds an item, map creates a new array from an old one.`,
`const nums = [10, 20, 30];
nums.push(40);
console.log(nums[0], nums.length);
console.log(nums.map((x) => x * 2));`, `10 4
[ 20, 40, 60, 80 ]`],
      strings: [`Strings have many built-in methods: toUpperCase, split, includes, slice and more.`,
`let s = "Hello";
s += " World";
console.log(s, s.length);
console.log(s.toUpperCase(), s.split(" "));`, `Hello World 11
HELLO WORLD [ 'Hello', 'World' ]`],
      oop: [`The class keyword gives a clean syntax. The constructor runs when you use new.`,
`class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  show() {
    console.log(this.name + " " + this.age);
  }
}

new Student("Asha", 21).show();`, `Asha 21`],
    },
  },
  {
    key: 'python', name: 'Python', logo: 'Py', colors: ['#22D3B6', '#0F766E'], tag: 'Simple, readable, beginner friendly',
    intro: 'Python is the easiest language to start with. Used in AI, data science, automation and backend.',
    lessons: {
      hello: [`print() shows output. No semicolons or main function needed.`,
`print("Hello, World!")`, `Hello, World!`],
      variables: [`No type declaration needed; Python decides the type from the value. Use type() to check it.`,
`age = 20
name = "Asha"
price = 99.5
ok = True
print(name, age, price, ok, type(age))`, `Asha 20 99.5 True <class 'int'>`],
      operators: [`/ gives a decimal, // gives a whole number, ** is power. Logic uses the words and, or, not.`,
`a, b = 10, 3
print(a + b, a / b, a // b, a % b, a ** b)
print(a > b and b > 0)`, `13 3.3333333333333335 3 1 1000
True`],
      input: [`input() always returns text, so convert it with int() or float() when you need a number.`,
`n = int(input("Enter a number: "))
print("Square =", n * n)`, `Enter a number: 5
Square = 25`],
      conditions: [`Python uses indentation (4 spaces) instead of braces, and elif instead of else if.`,
`marks = 72
if marks >= 90:
    print("A")
elif marks >= 60:
    print("B")
else:
    print("C")`, `B`],
      loops: [`for loops over any sequence. range(1, 6) gives 1 to 5.`,
`for i in range(1, 6):
    print(i, end=" ")
print()

n = 3
while n > 0:
    print(n, end=" ")
    n -= 1`, `1 2 3 4 5
3 2 1`],
      functions: [`Define with def. Indentation marks the body. lambda makes a tiny one-line function.`,
`def add(a, b):
    return a + b

square = lambda x: x * x

print(add(4, 5))
print(square(6))`, `9
36`],
      arrays: [`Python arrays are called lists. They can grow, shrink and hold mixed types.`,
`nums = [10, 20, 30]
nums.append(40)
print(nums[0], len(nums), sum(nums))
print([x * 2 for x in nums])`, `10 4 100
[20, 40, 60, 80]`],
      strings: [`Strings support slicing, upper(), split() and f-strings for formatting.`,
`s = "Hello"
s += " World"
print(s, len(s))
print(s.upper(), s.split())`, `Hello World 11
HELLO WORLD ['Hello', 'World']`],
      oop: [`__init__ is the constructor and self refers to the current object.`,
`class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def show(self):
        print(self.name, self.age)

Student("Asha", 21).show()`, `Asha 21`],
    },
  },
  {
    key: 'csharp', name: 'C#', logo: 'C#', colors: ['#A78BFA', '#6D28D9'], tag: 'Modern language of .NET',
    intro: 'C# is used for ASP.NET web APIs, desktop apps and Unity games. Syntax is close to Java.',
    lessons: {
      hello: [`Console.WriteLine prints a line. The program starts at Main.`,
`using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, World!");
    }
}`, `Hello, World!`],
      variables: [`Types: int, double, char, bool, string. var lets the compiler infer the type.`,
`int age = 20;
double price = 99.5;
char grade = 'A';
bool ok = true;
string name = "Asha";
Console.WriteLine(name + " " + age + " " + price + " " + grade);`, `Asha 20 99.5 A`],
      operators: [`Same operators as Java. Integer division drops the decimals.`,
`int a = 10, b = 3;
Console.WriteLine(a + b);
Console.WriteLine(a / b);
Console.WriteLine(a % b);
Console.WriteLine(a > b && b > 0);`, `13
3
1
True`],
      input: [`Console.ReadLine() returns text; convert it with int.Parse.`,
`Console.Write("Enter a number: ");
int n = int.Parse(Console.ReadLine());
Console.WriteLine("Square = " + n * n);`, `Enter a number: 5
Square = 25`],
      conditions: [`Same if / else if / else structure as Java and C++.`,
`int marks = 72;
if (marks >= 90) Console.WriteLine("A");
else if (marks >= 60) Console.WriteLine("B");
else Console.WriteLine("C");`, `B`],
      loops: [`foreach is the cleanest way to walk through arrays and lists.`,
`for (int i = 1; i <= 5; i++) Console.Write(i + " ");
Console.WriteLine();

foreach (int x in new int[] { 7, 8, 9 })
    Console.Write(x + " ");`, `1 2 3 4 5
7 8 9`],
      functions: [`Methods have a return type, name and parameters. static methods belong to the class.`,
`static int Add(int a, int b) {
    return a + b;
}

Console.WriteLine(Add(4, 5));`, `9`],
      arrays: [`List<T> is the growable list (using System.Collections.Generic and System.Linq for Sum).`,
`List<int> nums = new List<int> { 10, 20, 30 };
nums.Add(40);
Console.WriteLine(nums[0] + " " + nums.Count + " " + nums.Sum());`, `10 4 100`],
      strings: [`Strings are immutable. Methods like ToUpper() return a new string.`,
`string s = "Hello";
s += " World";
Console.WriteLine(s + " " + s.Length);
Console.WriteLine(s.ToUpper());`, `Hello World 11
HELLO WORLD`],
      oop: [`Classes have fields, methods and constructors. Object initializers set values on creation.`,
`class Student {
    public string Name;
    public int Age;
    public void Show() {
        Console.WriteLine(Name + " " + Age);
    }
}

new Student { Name = "Asha", Age = 21 }.Show();`, `Asha 21`],
    },
  },
];

export const getLang = (key) => LANGS.find((l) => l.key === key);
export const TOTAL_LESSONS = LANGS.length * FOUNDATION_TOPICS.length;
