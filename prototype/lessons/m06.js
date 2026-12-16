// Module 6: Structs
(window.LESSONS=window.LESSONS||[]).push(

{id:"structs",num:"6.1",title:"Defining structs",mins:14,
explain:`<p>So far each variable held one thing: a number, a word. Real things have several parts. A book has a title, an author and a number of pages. You could keep three separate variables, but they'd drift apart. A <b>struct</b> (short for structure) bundles them under one name.</p>
<pre class="rs">struct Book {
    title: String,
    author: String,
    pages: u32,
}</pre>
<p>This doesn't make a book yet. It describes what every book looks like: a template. Each line inside is a <b>field</b>, with a name and a type. Struct names start with a capital letter, by custom.</p>
<div class="note"><p><b>Think of a blank form.</b> The struct is the printed form with boxes labelled Title, Author and Pages. Each filled-in copy of the form is one <b>instance</b>: one actual book.</p></div>
<h3>Filling in the form</h3>
<p>To make an instance, write the struct's name and give every field a value. Then reach a field with a dot: <code>book.title</code>.</p>
<p>To change a field, the whole instance must be <code>mut</code>. Rust doesn't let you mark just one field as changeable.</p>
<h3>A shortcut</h3>
<p>When a variable has the same name as the field, you can write it once: <code>Book { title, author, pages }</code> instead of <code>Book { title: title, author: author, pages: pages }</code>. This is called <b>field init shorthand</b>, and you'll see it everywhere.</p>`,
code:String.raw`struct Book {
    title: String,
    author: String,
    pages: u32,
}

fn make_book(title: &str, author: &str, pages: u32) -> Book {
    Book {
        title: String::from(title),
        author: String::from(author),
        pages,   // shorthand for pages: pages
    }
}

fn main() {
    let mut book = Book {
        title: String::from("The Hobbit"),
        author: String::from("J. R. R. Tolkien"),
        pages: 310,
    };
    println!("{} by {}, {} pages", book.title, book.author, book.pages);

    book.pages = 320;   // allowed because book is mut
    println!("New edition: {} pages", book.pages);

    let other = make_book("Dune", "Frank Herbert", 412);
    println!("{} by {}", other.title, other.author);
}`,out:"The Hobbit by J. R. R. Tolkien, 310 pages  /  New edition: 320 pages  /  Dune by Frank Herbert",
task:`<p>Define your own <code>Book</code> struct and make an instance for a book you like. Print it in one line. Then add a fourth field, <code>year: u32</code>. Run it before filling in the year in your instance, and read how the compiler tells you a field is missing.</p>`,
quiz:{q:"How do you read the pages of book?",code:"",opts:["book[pages]","book.pages","pages(book)"],a:1,
why:"A dot followed by the field name reads that field: book.pages."},
fill:{q:"Make a Point instance.",code:String.raw`struct Point {
    x: i32,
    y: i32,
}

let p = ____ { x: 1, y: 2 };
println!("{} {}", p.x, p.y);`,a:["Point"],why:"Write the struct's name, then a value for every field."}},

{id:"methods",num:"6.2",title:"Methods",mins:15,
explain:`<p>A struct holds data. <b>Methods</b> are functions that belong to that data. If the struct is the noun (a book), its methods are the verbs: a book can tell you whether it's long, or get new pages added.</p>
<p>You write methods inside an <code>impl</code> block (short for implementation):</p>
<pre class="rs">impl Book {
    fn is_long(&amp;self) -&gt; bool {
        self.pages &gt; 300
    }
}</pre>
<p>The first parameter of a method is always some form of <code>self</code>: the instance the method was called on. You call it with a dot, <code>book.is_long()</code>, and Rust passes <code>book</code> in as <code>self</code> for you.</p>
<ul><li><code>&amp;self</code> borrows the instance to <b>read</b> it. Most methods are like this.</li>
<li><code>&amp;mut self</code> borrows it to <b>change</b> it. The instance must be <code>mut</code> to call such a method.</li></ul>
<p>These are the same <code>&amp;</code> and <code>&amp;mut</code> borrows from module 5, just with a special name.</p>
<h3>Associated functions</h3>
<p>A function inside <code>impl</code> without <code>self</code> isn't called on an instance. It belongs to the type as a whole, and you call it with <code>::</code>, as in <code>Book::new(...)</code>. The most common one is <code>new</code>, which builds an instance for you. You've used one already: <code>String::from</code>.</p>`,
code:String.raw`struct Book {
    title: String,
    pages: u32,
}

impl Book {
    // no self: called as Book::new(...)
    fn new(title: &str, pages: u32) -> Book {
        Book { title: String::from(title), pages }
    }

    // &self: reads the book
    fn is_long(&self) -> bool {
        self.pages > 300
    }

    // &mut self: changes the book
    fn add_pages(&mut self, extra: u32) {
        self.pages += extra;
    }
}

fn main() {
    let mut book = Book::new("Short Stories", 180);
    println!("{}: long? {}", book.title, book.is_long());

    book.add_pages(150);
    println!("{} now has {} pages. Long? {}", book.title, book.pages, book.is_long());
}`,out:"Short Stories: long? false  /  Short Stories now has 330 pages. Long? true",
task:`<p>Give your <code>Book</code> from lesson 6.1 a <code>Book::new</code> function and an <code>is_long</code> method (over 300 pages). Then add <code>fn reading_hours(&amp;self) -&gt; f64</code>, assuming you read 40 pages an hour. You'll need <code>as f64</code> to turn the pages into a decimal number.</p>`,
quiz:{q:"Which first parameter lets a method change the struct's fields?",code:"",opts:["&self","&mut self","no self at all"],a:1,
why:"&mut self borrows the instance with permission to change it. &self only reads."},
fill:{q:"Let add change the counter.",code:String.raw`struct Counter {
    count: u32,
}

impl Counter {
    fn add(____ self) {
        self.count += 1;
    }
}

let mut c = Counter { count: 0 };
c.add();
println!("{}", c.count);`,a:["&mut"],why:"&mut self is needed because add changes self.count."}},

{id:"debug-print",num:"6.3",title:"Printing and debugging structs",mins:12,
explain:`<p>Try <code>println!("{}", book)</code> with your <code>Book</code> and the compiler refuses: <i>Book doesn't implement std::fmt::Display</i>. Rust can print numbers and text, but it has no idea how <b>you</b> want a book to look. Title first? With the author? In a table?</p>
<p>While you're writing a program, you usually just want to <b>see what's inside</b>. For that, Rust can write the printing code for you. Put one line above the struct:</p>
<pre class="rs">#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}</pre>
<p><code>#[derive(Debug)]</code> asks the compiler to generate a standard "debug view" for this type. Now you can use <code>{:?}</code> in <code>println!</code> instead of <code>{}</code>:</p>
<ul><li><code>{:?}</code> prints everything on one line: <code>Rectangle { width: 10, height: 5 }</code></li>
<li><code>{:#?}</code> prints it spread out, one field per line. Easier to read for big structs.</li></ul>
<div class="note"><p><b>Debug is for you, the programmer.</b> It's like an X-ray of the value. A friendly view for the people using your program is called Display, and you'll write one in lesson 10.3.</p></div>
<h3>dbg!</h3>
<p><code>dbg!(something)</code> prints the file and line number, the code you wrote, and its value. Then it hands the value back, so you can wrap it round any part of a sum without changing what the program does. It prints to the "error" output, so in the Run box it shows up under Messages.</p>
<p>The example also shows a method that takes a second rectangle: <code>can_hold(&amp;self, other: &amp;Rectangle)</code> borrows both.</p>`,
code:String.raw`#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}

fn main() {
    let big = Rectangle { width: 30, height: 20 };
    let small = Rectangle { width: 10, height: 5 };

    println!("{:?}", small);
    println!("{:#?}", big);
    println!("area of big: {}", big.area());
    println!("big can hold small: {}", big.can_hold(&small));

    let doubled = dbg!(small.width * 2);   // shows the sum and its result
    println!("doubled = {}", doubled);
}`,out:"Rectangle { width: 10, height: 5 }  /  Rectangle {  /      width: 30,  /      height: 20,  /  }  /  area of big: 600  /  big can hold small: true  /  doubled = 20",
task:`<p>Add an associated function <code>Rectangle::square(size: u32)</code> that returns a rectangle with equal sides, and a method <code>perimeter(&amp;self)</code>. Make a square, print it with <code>{:#?}</code>, and wrap <code>dbg!</code> round the call to <code>perimeter</code>.</p>`,
quiz:{q:"What do you add so that println!(\"{:?}\", rect) works?",code:"",opts:["#[derive(Debug)] above the struct","A method called print","Nothing, every struct can be printed"],a:0,
why:"derive(Debug) makes the compiler write a debug view, which {:?} uses."},
fill:{q:"Print p in debug form.",code:String.raw`#[derive(Debug)]
struct Point {
    x: i32,
    y: i32,
}

let p = Point { x: 1, y: 2 };
println!("{____}", p);`,a:[":?",":#?"],why:"{:?} uses the Debug view that derive(Debug) created."}}

);
