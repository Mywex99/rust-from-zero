// Module 10: Traits and generics
(window.LESSONS=window.LESSONS||[]).push(

{id:"traits",num:"10.1",title:"Traits",mins:15,
explain:`<p>A dog and a cat are different structs with different fields. But they can both make a sound. A <b>trait</b> describes a skill that many types can share: "anything with this trait can speak".</p>
<pre class="rs">trait Speak {
    fn name(&amp;self) -&gt; String;
    fn sound(&amp;self) -&gt; String;
}</pre>
<p>This lists the methods a type must have, but only their first line, ending with <code>;</code>. There's no body: the trait says <b>what</b> must be possible, not <b>how</b>.</p>
<div class="note"><p><b>Think of a job description.</b> "Must be able to drive and to speak English." It doesn't say who you are or how you learned. Anyone who can do those things fits the job. A trait is the job description; each type that implements it is someone who got the job.</p></div>
<h3>Implementing a trait</h3>
<p><code>impl Speak for Dog { ... }</code> gives the bodies for <code>Dog</code>. It must provide every method the trait lists, or the compiler names the missing ones. <code>impl Speak for Cat</code> does the same for cats, in its own way.</p>
<h3>Default methods</h3>
<p>A trait can also include a method <b>with</b> a body. Every type that implements the trait gets it for free, and can still write its own version to replace it. In the example, <code>speak</code> is a default method built from <code>name</code> and <code>sound</code>, and <code>Cat</code> replaces it.</p>
<h3>Using a trait</h3>
<p>The real power is writing code that works with <b>any</b> type that has the skill. <code>fn make_noise(animal: &amp;impl Speak)</code> accepts a dog, a cat, or any type you create later that implements <code>Speak</code>. You'll see more of this in the next lesson.</p>`,
code:String.raw`trait Speak {
    fn name(&self) -> String;
    fn sound(&self) -> String;

    // a default method: every Speak type gets it for free
    fn speak(&self) {
        println!("{} says {}", self.name(), self.sound());
    }
}

struct Dog {
    name: String,
}

struct Cat {
    lives: u32,
}

impl Speak for Dog {
    fn name(&self) -> String {
        self.name.clone()
    }
    fn sound(&self) -> String {
        String::from("woof")
    }
}

impl Speak for Cat {
    fn name(&self) -> String {
        format!("A cat with {} lives", self.lives)
    }
    fn sound(&self) -> String {
        String::from("meow")
    }
    fn speak(&self) {   // replaces the default
        println!("{} ignores you.", self.name());
    }
}

fn make_noise(animal: &impl Speak) {
    animal.speak();
}

fn main() {
    let rex = Dog { name: String::from("Rex") };
    let tom = Cat { lives: 9 };
    make_noise(&rex);
    make_noise(&tom);
}`,out:"Rex says woof  /  A cat with 9 lives ignores you.",
task:`<p>Add a <code>Cow</code> struct and implement <code>Speak</code> for it. Pass it to <code>make_noise</code>. Then try to implement <code>Speak</code> for <code>Cow</code> with the <code>sound</code> method missing, and read how the compiler lists what's not there.</p>`,
quiz:{q:"What must a type provide to implement a trait?",code:"",opts:["Every method the trait lists without a body","Every method in the trait, including the default ones","Nothing, the trait writes them all"],a:0,
why:"Methods without a body must be written for each type. Default methods are optional to replace."},
fill:{q:"Implement Speak for Cow.",code:String.raw`trait Speak {
    fn sound(&self) -> String;
}

struct Cow;

impl Speak ____ Cow {
    fn sound(&self) -> String {
        String::from("moo")
    }
}

println!("{}", Cow.sound());`,a:["for"],why:"impl Speak for Cow means \"here is how Cow does Speak\"."}},

{id:"generics",num:"10.2",title:"Generics",mins:16,
explain:`<p>Say you write a function to find the largest number in a list of <code>i32</code>. Then you need the same for a list of <code>char</code>s, and another for <code>f64</code>s. Three functions, the same steps, only the type changes. <b>Generics</b> let you write it once.</p>
<pre class="rs">fn largest&lt;T&gt;(list: &amp;[T]) -&gt; T</pre>
<p>The <code>&lt;T&gt;</code> after the name says "this function works with some type; let's call it <code>T</code>". <code>T</code> is a placeholder, filled in each time the function is called: with <code>i32</code> for a list of numbers, with <code>char</code> for a list of letters.</p>
<p>You've used generic types all along: <code>Vec&lt;T&gt;</code>, <code>Option&lt;T&gt;</code> and <code>Result&lt;T, E&gt;</code> work with whatever type you put in them.</p>
<div class="note"><p><b>Think of a recipe for fruit pie.</b> It says "fruit" rather than "apples", so it works with any fruit. But not just anything: it has to be something you can bake. That condition is the next part.</p></div>
<h3>Trait bounds</h3>
<p>With a bare <code>T</code>, the function can't do much, because <code>T</code> could be anything. To use <code>&gt;</code>, the type must be comparable. You say so with a <b>trait bound</b>:</p>
<pre class="rs">fn largest&lt;T: PartialOrd + Copy&gt;(list: &amp;[T]) -&gt; T</pre>
<ul><li><code>PartialOrd</code> is the standard trait for "can be compared with <code>&lt;</code> and <code>&gt;</code>".</li>
<li><code>Copy</code> means values can be copied out of the list, like numbers can (lesson 4.3).</li>
<li><code>+</code> means both are required.</li></ul>
<p>Leave out <code>PartialOrd</code> and the compiler says <i>binary operation &gt; cannot be applied to type T</i>, and suggests the bound to add.</p>
<h3>The short form: impl Trait</h3>
<p><code>fn show(x: impl Display)</code> is a shorter way to write <code>fn show&lt;T: Display&gt;(x: T)</code>: "any type that implements <code>Display</code>". You used it in the last lesson with <code>&amp;impl Speak</code>. <code>Display</code> is the trait that makes <code>{}</code> work in <code>println!</code>.</p>`,
code:String.raw`use std::fmt::Display;

fn largest<T: PartialOrd + Copy>(list: &[T]) -> T {
    let mut biggest = list[0];
    for item in list {
        if *item > biggest {
            biggest = *item;
        }
    }
    biggest
}

fn show_twice(x: impl Display) {
    println!("{} {}", x, x);
}

fn main() {
    let numbers = vec![34, 50, 25, 100, 65];
    let letters = vec!['r', 'u', 's', 't'];
    let prices = [4.99, 12.5, 0.99];

    println!("largest number: {}", largest(&numbers));
    println!("largest letter: {}", largest(&letters));
    println!("largest price: {}", largest(&prices));

    show_twice(7);
    show_twice("hey");
}`,out:"largest number: 100  /  largest letter: u  /  largest price: 12.5  /  7 7  /  hey hey",
task:`<p><code>largest</code> panics on an empty list, because <code>list[0]</code> doesn't exist. Change it to return <code>Option&lt;T&gt;</code>: <code>None</code> for an empty list, <code>Some(biggest)</code> otherwise. Test it with an empty <code>Vec&lt;i32&gt;</code> and with a list of words (<code>&amp;str</code>s are <code>Copy</code> too).</p>`,
quiz:{q:"Why does largest need T: PartialOrd?",code:"",opts:["So T can be printed","So the function is allowed to compare two T values with >","So T can be stored in a list"],a:1,
why:"Without the bound, T might be a type that can't be compared, so the compiler refuses item > biggest."},
fill:{q:"Add the bound that allows comparing with >.",code:String.raw`fn largest<T: ____ + Copy>(list: &[T]) -> T {
    let mut biggest = list[0];
    for item in list {
        if *item > biggest {
            biggest = *item;
        }
    }
    biggest
}

println!("{}", largest(&[3, 8, 1]));`,a:["PartialOrd"],why:"PartialOrd is the trait for comparing values with < and >."}},

{id:"std-traits",num:"10.3",title:"Useful standard traits",mins:15,
explain:`<p>Rust's standard library comes with traits that nearly every program uses. Once you recognise them, a lot of Rust code becomes easier to read. Here are the ones you'll meet most:</p>
<table><thead><tr><th>Trait</th><th>What it gives you</th></tr></thead><tbody>
<tr><td><code>Debug</code></td><td><code>{:?}</code> printing, for programmers (lesson 6.3)</td></tr>
<tr><td><code>Display</code></td><td><code>{}</code> printing, for the people using your program</td></tr>
<tr><td><code>Clone</code></td><td><code>.clone()</code>, a full copy (lesson 4.3)</td></tr>
<tr><td><code>Copy</code></td><td>copied automatically instead of moved, for small simple types</td></tr>
<tr><td><code>PartialEq</code></td><td>comparing with <code>==</code> and <code>!=</code></td></tr>
<tr><td><code>PartialOrd</code></td><td>comparing with <code>&lt;</code> and <code>&gt;</code> (lesson 10.2)</td></tr>
</tbody></table>
<div class="note"><p><b>Think of standard plugs.</b> A lamp with a normal plug works in every socket in the house. A type that implements the standard traits works with <code>println!</code>, <code>==</code>, sorting and much more, without anyone writing special code for it.</p></div>
<h3>derive: let the compiler write it</h3>
<p>For most of these, the code is obvious: two books are equal if all their fields are equal. So you don't write it; you ask for it: <code>#[derive(Debug, Clone, PartialEq)]</code> above the struct.</p>
<h3>Display: you have to write it</h3>
<p>There's no obvious way a book should look to a reader, so <code>Display</code> can't be derived. You implement it yourself, with a method called <code>fmt</code>:</p>
<pre class="rs">impl fmt::Display for Book {
    fn fmt(&amp;self, f: &amp;mut fmt::Formatter) -&gt; fmt::Result {
        write!(f, "{} by {}", self.title, self.author)
    }
}</pre>
<p>That first line is always the same; copy it. Inside, <code>write!</code> works like <code>format!</code>, but writes into <code>f</code>, the place where the text is being printed. Once a type has <code>Display</code>, <code>println!("{}", book)</code> works, and so does <code>book.to_string()</code>, for free.</p>`,
code:String.raw`use std::fmt;

#[derive(Debug, Clone, PartialEq)]
struct Book {
    title: String,
    author: String,
    pages: u32,
}

impl fmt::Display for Book {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} by {}, {} pages", self.title, self.author, self.pages)
    }
}

fn main() {
    let a = Book {
        title: String::from("Dune"),
        author: String::from("Frank Herbert"),
        pages: 412,
    };
    let b = a.clone();                   // Clone: a full copy

    println!("{}", a);                   // Display: the friendly view
    println!("{:?}", b);                 // Debug: the programmer's view
    println!("same book? {}", a == b);   // PartialEq: compare with ==

    let line = a.to_string();            // free with Display
    println!("{} characters", line.len());
}`,out:"Dune by Frank Herbert, 412 pages  /  Book { title: \"Dune\", author: \"Frank Herbert\", pages: 412 }  /  same book? true  /  32 characters",
task:`<p>Take the <code>Book</code> you built in module 6 and implement <code>Display</code> for it, so <code>println!("{}", book)</code> prints one nice line. Then implement <code>Display</code> for <code>Rectangle</code> from lesson 6.3 so it prints like <code>30 x 20</code>.</p>`,
quiz:{q:"Which of these can't be added with #[derive(...)] and must be written by hand?",code:"",opts:["Debug","PartialEq","Display"],a:2,
why:"Only you know how your type should look to users, so Display has no automatic version."},
fill:{q:"Make a == b work.",code:String.raw`#[derive(Debug, ____)]
struct Point {
    x: i32,
    y: i32,
}

let a = Point { x: 1, y: 2 };
let b = Point { x: 1, y: 2 };
println!("{}", a == b);`,a:["PartialEq"],why:"PartialEq is the trait behind == and !=."}}

);
