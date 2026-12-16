# Rust from zero: beginner lesson path (v1)

Dec 16, 2026 · @Val Plastun

## Who this is for

This path takes a learner from an empty computer to a small working Rust program in 10 modules plus a final project (34 lessons, about 48 hours, or 10 to 12 weeks at 4 to 5 hours a week).

- **Starting point (confirmed by Val):** the learner has never programmed before. Module 1 therefore teaches what a program, a terminal and a compiler are. Modules 1 to 3 stay full length.
- **Tools:** the official installer `rustup`, the build tool `cargo`, and a free editor (VS Code with the rust-analyzer extension). The [Rust Playground](https://play.rust-lang.org) works in a browser when installing is not possible.
- **Style:** every lesson is short reading, a few runnable examples, and one exercise the learner types themselves. Compiler errors are treated as teachers, not failures.
- **Main companion reading:** [The Rust Programming Language](https://doc.rust-lang.org/book/) ("the Book") and [Rustlings](https://github.com/rust-lang/rustlings) for extra drills.

## Course map

Modules run in order; each one uses everything before it.

| # | Module | Lessons | Learner can now... | Est. hours |
| --- | --- | --- | --- | --- |
| 1 | Getting set up | 3 | Install Rust, run Hello World, use cargo | 3 |
| 2 | First programs | 4 | Use variables, types, functions, comments | 5 |
| 3 | Making decisions and repeating | 3 | Write if/else, loops, match on numbers | 4 |
| 4 | Ownership | 3 | Explain who owns a value and when it is dropped | 5 |
| 5 | Borrowing and slices | 3 | Pass references without moving values | 4 |
| 6 | Structs | 3 | Model data and add methods | 4 |
| 7 | Enums and pattern matching | 3 | Model choices, use Option and match | 4 |
| 8 | Collections | 3 | Use Vec, String and HashMap | 4 |
| 9 | Error handling | 3 | Use Result, the ? operator, avoid panics | 4 |
| 10 | Traits and generics | 3 | Share behaviour across types | 5 |
| 11 | Final project | 3 parts | Build a command-line to-do app | 6 |

## Lessons

Each lesson lists its goal, the key concepts, and one hands-on exercise.

### Module 1: Getting set up

**1.1 What is a program?**

- Goal: understand that a program is instructions a computer follows, and that Rust code is turned into a program by a compiler.
- Key concepts: source code, compiler, executable, the terminal.
- Exercise: open a terminal and run `pwd`, `ls` (or `dir`) and `cd` to move into a new folder called `rust-learning`.

**1.2 Installing Rust**

- Goal: install Rust and check it works.
- Key concepts: `rustup`, `rustc`, `cargo`, versions.
- Exercise: install with rustup, then run `rustc --version` and `cargo --version` and write down both numbers.

**1.3 Hello, world with cargo**

- Goal: create, build and run a project.
- Key concepts: `cargo new`, `cargo run`, `src/main.rs`, `fn main`, `println!`.
- Exercise: make a project that prints your name and your favourite food on two lines.

### Module 2: First programs

**2.1 Variables and mutability**

- Goal: store values and change them only when allowed.
- Key concepts: `let`, `mut`, immutability by default, shadowing.
- Exercise: store your age, try to change it without `mut`, read the compiler error, then fix it.

**2.2 Basic types**

- Goal: know the everyday data types.
- Key concepts: integers (`i32`, `u32`), floats (`f64`), `bool`, `char`, type annotations.
- Exercise: convert a temperature from Celsius to Fahrenheit and print both.

**2.3 Functions**

- Goal: split code into named, reusable pieces.
- Key concepts: parameters, return types, expressions vs statements, the missing semicolon.
- Exercise: write `fn area(width: f64, height: f64) -> f64` and call it three times.

**2.4 Reading input and comments**

- Goal: talk to the user and leave notes in code.
- Key concepts: `std::io::stdin`, `String`, `.trim()`, `.parse()`, `//` comments.
- Exercise: ask for two numbers and print their sum.

### Module 3: Making decisions and repeating

**3.1 if and else**

- Goal: make the program choose.
- Key concepts: conditions, comparison operators, `if` as an expression.
- Exercise: read a number and print whether it is even or odd.

**3.2 Loops**

- Goal: repeat work.
- Key concepts: `loop`, `while`, `for` over a range, `break`, `continue`.
- Exercise: print the multiplication table for any number from 1 to 10.

**3.3 A first game**

- Goal: combine input, decisions and loops.
- Key concepts: the `rand` crate, `Cargo.toml` dependencies, simple `match` on `Ordering`.
- Exercise: build a number-guessing game that says "too high" or "too low" (the Book's chapter 2 game).

### Module 4: Ownership

**4.1 Stack and heap, in plain words**

- Goal: picture where values live.
- Key concepts: fixed-size vs growable data, `String` vs string literals.
- Exercise: draw (on paper) what happens in memory for `let a = 5;` and `let s = String::from("hi");`.

**4.2 The three ownership rules**

- Goal: know who owns a value and when it is freed.
- Key concepts: one owner, moves, scope, `drop`.
- Exercise: move a `String` into a second variable, use the first one, read the error, and explain it in one sentence.

**4.3 Clone and Copy**

- Goal: know when values are copied and when they are moved.
- Key concepts: `.clone()`, `Copy` types like integers, cost of cloning.
- Exercise: write a function that takes a `String`, then call it twice with the same value using `.clone()`.

### Module 5: Borrowing and slices

**5.1 References**

- Goal: let a function use a value without taking it.
- Key concepts: `&T`, borrowing, the value stays with its owner.
- Exercise: write `fn count_letters(s: &String) -> usize` and keep using the string after calling it.

**5.2 Mutable references**

- Goal: change a borrowed value safely.
- Key concepts: `&mut T`, one mutable borrow at a time, why this stops bugs.
- Exercise: write a function that appends "!" to a string, then trigger and fix a double-borrow error.

**5.3 Slices**

- Goal: point at part of a string or array.
- Key concepts: `&str`, `&[T]`, ranges `[0..3]`.
- Exercise: write `fn first_word(s: &str) -> &str`.

### Module 6: Structs

**6.1 Defining structs**

- Goal: group related data under one name.
- Key concepts: `struct`, fields, creating instances, field init shorthand.
- Exercise: define a `Book` with title, author and pages, and print one.

**6.2 Methods**

- Goal: attach behaviour to data.
- Key concepts: `impl`, `&self`, `&mut self`, associated functions like `new`.
- Exercise: add `fn is_long(&self) -> bool` (over 300 pages) and `Book::new`.

**6.3 Printing and debugging structs**

- Goal: see what is inside a value.
- Key concepts: `#[derive(Debug)]`, `{:?}`, `{:#?}`, `dbg!`.
- Exercise: build a `Rectangle` with `area` and `can_hold(&other)` methods, and debug-print it.

### Module 7: Enums and pattern matching

**7.1 Enums**

- Goal: describe a value that is one of several kinds.
- Key concepts: variants, variants with data.
- Exercise: define `enum Shape { Circle(f64), Square(f64) }` and compute each area.

**7.2 match**

- Goal: handle every case, checked by the compiler.
- Key concepts: `match` arms, exhaustiveness, `_`, binding values in patterns.
- Exercise: a traffic light enum with a `next()` method that returns the following colour.

**7.3 Option instead of null**

- Goal: handle "maybe there is no value" safely.
- Key concepts: `Option<T>`, `Some`, `None`, `if let`, `unwrap_or`.
- Exercise: write `fn find_index(list: &[i32], target: i32) -> Option<usize>`.

### Module 8: Collections

**8.1 Vectors**

- Goal: store a growable list.
- Key concepts: `Vec<T>`, `push`, indexing vs `.get()`, iterating with `for`.
- Exercise: read 5 scores and print the highest, lowest and average.

**8.2 Strings in depth**

- Goal: work with text confidently.
- Key concepts: `String` vs `&str`, `push_str`, `format!`, UTF-8 and why indexing a string is not allowed.
- Exercise: turn "hello world" into "Hello World".

**8.3 HashMaps**

- Goal: look values up by key.
- Key concepts: `HashMap`, `insert`, `get`, the `entry` API.
- Exercise: count how many times each word appears in a sentence.

### Module 9: Error handling

**9.1 panic! and when it is fine**

- Goal: know the difference between a bug and an expected failure.
- Key concepts: `panic!`, `unwrap`, `expect`, backtraces.
- Exercise: crash a program on purpose by indexing past the end of a Vec, then read the message.

**9.2 Result**

- Goal: return errors instead of crashing.
- Key concepts: `Result<T, E>`, `Ok`, `Err`, matching on results.
- Exercise: write `fn parse_age(s: &str) -> Result<u32, String>` that rejects text and ages over 150.

**9.3 The ? operator**

- Goal: pass errors up cleanly.
- Key concepts: `?`, `main` returning `Result`, reading a file with `std::fs`.
- Exercise: read a text file and print its line count, with a friendly message if the file is missing.

### Module 10: Traits and generics

**10.1 Traits**

- Goal: define shared behaviour.
- Key concepts: `trait`, `impl Trait for Type`, default methods.
- Exercise: a `Speak` trait implemented by `Dog` and `Cat`.

**10.2 Generics**

- Goal: write one function for many types.
- Key concepts: `<T>`, trait bounds, `impl Trait` in arguments.
- Exercise: write `fn largest<T: PartialOrd + Copy>(list: &[T]) -> T` and test it on numbers and chars.

**10.3 Useful standard traits**

- Goal: recognise traits used everywhere.
- Key concepts: `Display`, `Debug`, `Clone`, `PartialEq`, `derive`.
- Exercise: implement `Display` for `Book` so `println!("{}", book)` prints a nice line.

## Final project: a command-line to-do app

The final project is a to-do list app run from the terminal, e.g. `todo add "buy milk"`, `todo list`, `todo done 1`. It uses every module: structs and enums for tasks, Vec for the list, Result and ? for file and input errors, and a trait for display.

**Part 1: Model the data (Modules 6 to 8)**

- Goal: represent tasks in code.
- Exercise: a `Task` struct (id, text, status) with an enum `Status { Todo, Done }`, stored in a `Vec<Task>`, plus `add`, `list` and `mark_done` functions.

**Part 2: Read commands and handle errors (Modules 3 and 9)**

- Goal: turn what the user types into actions, without crashing.
- Exercise: read `std::env::args`, match on the command word, and return a clear error for an unknown command or a missing task id.

**Part 3: Save to a file and polish (Modules 9 and 10)**

- Goal: keep tasks between runs.
- Exercise: save tasks to `tasks.txt` (one per line) and load them at start; implement `Display` for `Task` so the list prints neatly.

Stretch goals: due dates, filtering by status, or using the `serde` and `clap` crates.

## Open questions for Val

- [ ] How many hours a week can a learner realistically give? The 48-hour estimate assumes 4 to 5.
- [ ] Should lessons run in the browser (Rust Playground style) in the web app, or should learners install Rust from day one?
- [ ] Is a to-do app a good final project, or would something else motivate you more (a small game, a weather CLI, a web server)?

## Sources

- [The Rust Programming Language (the Book)](https://doc.rust-lang.org/book/)
- [Rustlings exercises](https://github.com/rust-lang/rustlings)
- [Rust Playground](https://play.rust-lang.org)
