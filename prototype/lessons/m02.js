// Module 2: First programs
(window.LESSONS=window.LESSONS||[]).push(

{id:"variables",num:"2.1",title:"Variables and mutability",mins:10,
explain:`<p>A <b>variable</b> is a labelled box that holds a value, like a number or some text. You make one with <code>let</code>, give it a name, and put a value in it with <code>=</code>.</p>
<p>Here is the Rust surprise: once a box is filled, it is <b>locked</b>. You can't put a new value in it. This is called being <i>immutable</i>, and it is on purpose. Many bugs happen when a value changes somewhere you didn't expect.</p>
<p>When you do want a value to change, add the word <code>mut</code> (short for mutable, meaning changeable). Now anyone reading your code knows to keep an eye on it.</p>
<div class="note"><p><b>Inside println!</b>, each pair of curly braces <code>{}</code> is a gap that gets filled with the next value after the comma.</p></div>
<h3>Shadowing</h3>
<p>You can write <code>let</code> again with the same name. That doesn't change the old box; it makes a brand-new box that hides the old one. This is called <i>shadowing</i>.</p>`,
code:String.raw`fn main() {
    let apples = 3;        // locked box
    let mut coins = 0;     // changeable box

    coins = coins + 5;
    coins += 1;            // short for coins = coins + 1

    let apples = apples * 2;   // a new box called apples
    println!("{} apples, {} coins", apples, coins);
}`,out:"6 apples, 6 coins",
task:`<p>In a new project (or in the editor above), store your age in a variable without <code>mut</code>. On the next line, add one year to it. Run it and read the compiler error: it names the variable and suggests the fix. Apply the fix and run again.</p>`,
quiz:{q:"What happens when Rust compiles this?",code:String.raw`let score = 10;
score = 20;`,opts:["It works, and score becomes 20","The compiler stops: score is not mut, so it can't change","It works, but crashes when it runs"],a:1,
why:"Without mut, score is locked. The compiler catches it before the program ever runs."},
fill:{q:"Add one word so this compiles.",code:String.raw`let ____ total = 0;
total += 5;`,a:["mut"],why:"let mut total = 0; makes total changeable."}},

{id:"types",num:"2.2",title:"Basic types",mins:12,
explain:`<p>Every value in Rust has a <b>type</b>: what kind of thing it is. The type tells the computer how much room to keep for the value and what you are allowed to do with it. You can add two numbers, but you can't add a number to <code>true</code>.</p>
<div class="note"><p><b>Think of kitchen containers.</b> An egg box holds eggs, a bottle holds liquid. Pouring soup into an egg box goes badly. Rust checks that every value goes in a container of the right shape, before the program runs.</p></div>
<h3>The everyday types</h3>
<table><thead><tr><th>Type</th><th>What it holds</th><th>Examples</th></tr></thead><tbody>
<tr><td><code>i32</code></td><td>Whole numbers, negative or positive (up to about 2 billion either way)</td><td><code>-7</code>, <code>0</code>, <code>2026</code></td></tr>
<tr><td><code>u32</code></td><td>Whole numbers that can never be negative</td><td><code>0</code>, <code>42</code></td></tr>
<tr><td><code>f64</code></td><td>Numbers with a decimal point</td><td><code>3.5</code>, <code>-0.25</code></td></tr>
<tr><td><code>bool</code></td><td>Yes or no</td><td><code>true</code>, <code>false</code></td></tr>
<tr><td><code>char</code></td><td>One single character, in single quotes</td><td><code>'R'</code>, <code>'7'</code>, <code>'🦀'</code></td></tr>
</tbody></table>
<p>The names are short codes. <code>i</code> means integer (a whole number), <code>u</code> means <i>unsigned</i> (no minus sign), <code>f</code> means float (a number with a decimal point that "floats"). The number is the size in bits: bigger means more room.</p>
<h3>Saying the type out loud</h3>
<p>Usually Rust works out the type by itself: <code>let x = 5;</code> becomes an <code>i32</code>. When you want to be clear, add a colon and the type after the name. This is called a <b>type annotation</b>:</p>
<pre class="rs">let age: u32 = 30;
let price: f64 = 4.99;</pre>
<h3>Two surprises</h3>
<ul><li>Dividing two whole numbers gives a whole number: <code>7 / 2</code> is <code>3</code>, the rest is dropped. Use <code>7.0 / 2.0</code> to get <code>3.5</code>.</li>
<li>Rust won't mix types for you. <code>2 * 1.5</code> is an error, because <code>2</code> is a whole number. Write <code>2.0 * 1.5</code>, or convert with <code>as</code>: <code>(n as f64) * 1.5</code>.</li></ul>`,
code:String.raw`fn main() {
    let celsius: f64 = 21.5;
    let fahrenheit = celsius * 9.0 / 5.0 + 32.0;
    println!("{} C is {} F", celsius, fahrenheit);

    let year: i32 = 2026;
    let is_warm: bool = celsius > 20.0;   // is 21.5 more than 20?
    let grade: char = 'A';
    println!("Year {}, warm: {}, grade {}", year, is_warm, grade);

    println!("7 / 2 = {}", 7 / 2);
    println!("7.0 / 2.0 = {}", 7.0 / 2.0);
}`,out:"21.5 C is 70.7 F  /  Year 2026, warm: true, grade A  /  7 / 2 = 3  /  7.0 / 2.0 = 3.5",
task:`<p>Go the other way: store a temperature in Fahrenheit and convert it to Celsius with <code>(f - 32.0) * 5.0 / 9.0</code>. Print both. Then try writing <code>32</code> instead of <code>32.0</code> and read what the compiler says about mixing types.</p>`,
quiz:{q:"What happens when Rust compiles this line?",code:String.raw`let apples: u32 = -5;`,opts:["apples becomes -5","apples becomes 5","The compiler stops: a u32 can never be negative"],a:2,
why:"u32 is unsigned: it has no room for a minus sign. The compiler refuses the value before the program runs."},
fill:{q:"Pick a type that can hold 4.99.",code:String.raw`let price: ____ = 4.99;`,a:["f64","f32"],why:"Numbers with a decimal point are floats. f64 is the usual choice."}},

{id:"functions",num:"2.3",title:"Functions",mins:14,
explain:`<p>A <b>function</b> is a named piece of code you can use again and again. You've already written one: <code>main</code>. Now you'll write your own, so you can say "work out the area" instead of repeating the same sum everywhere.</p>
<div class="note"><p><b>Think of a vending machine.</b> You put something in (coins and a button number), it does its work inside, and something comes out (a snack). A function takes <b>inputs</b>, does its steps, and can hand back a <b>result</b>.</p></div>
<pre class="rs">fn area(width: f64, height: f64) -&gt; f64 {
    width * height
}</pre>
<ul><li><code>fn area</code> names the function.</li>
<li><code>(width: f64, height: f64)</code> are its inputs, called <b>parameters</b>. Each one needs a name <i>and</i> a type. Rust won't guess here.</li>
<li><code>-&gt; f64</code> says what comes out: a decimal number.</li>
<li><code>width * height</code> is the result. Notice: <b>no semicolon</b>.</li></ul>
<p>To use it, you <b>call</b> it with real values: <code>area(3.0, 4.0)</code> gives back <code>12.0</code>.</p>
<h3>The missing semicolon</h3>
<p>In Rust, a line without a semicolon at the end of a block is an <b>expression</b>: it produces a value, and that value is what the block hands back. Adding a <code>;</code> turns it into a <b>statement</b>: it does something, but hands back nothing.</p>
<p>So if you write <code>width * height;</code> with a semicolon, the function returns nothing, and the compiler complains that it expected an <code>f64</code>. Its message even says "remove this semicolon". You can also write <code>return width * height;</code> to hand a value back early, but the no-semicolon style is what most Rust code uses.</p>
<p>A function that gives nothing back, like <code>print_area</code> in the example, just leaves out the <code>-&gt;</code> part.</p>`,
code:String.raw`fn area(width: f64, height: f64) -> f64 {
    width * height   // no semicolon: this is the result
}

fn print_area(width: f64, height: f64) {
    println!("A {} by {} room is {} square metres", width, height, area(width, height));
}

fn main() {
    print_area(3.0, 4.0);
    print_area(2.5, 2.0);
    let total = area(3.0, 4.0) + area(2.5, 2.0);
    println!("Both rooms together: {}", total);
}`,out:"A 3 by 4 room is 12 square metres  /  A 2.5 by 2 room is 5 square metres  /  Both rooms together: 17",
task:`<p>Write <code>fn perimeter(width: f64, height: f64) -&gt; f64</code> that returns the distance all the way round a rectangle (<code>2.0 * (width + height)</code>). Call it three times with different sizes and print the results. Then add a semicolon after the result line and read the error.</p>`,
quiz:{q:"Why won't this compile?",code:String.raw`fn double(x: i32) -> i32 {
    x * 2;
}`,opts:["x * 2 is not allowed for i32","The semicolon makes it a statement, so the function returns nothing instead of an i32","Functions need the word return"],a:1,
why:"With the semicolon, nothing is handed back. Remove it and x * 2 becomes the result."},
fill:{q:"Fill in the arrow that says what the function returns.",code:String.raw`fn add(a: i32, b: i32) ____ i32 {
    a + b
}`,a:["->"],why:"-> i32 says the function hands back an i32."}},

{id:"input",num:"2.4",title:"Reading input and comments",mins:15,
explain:`<p>So far your programs talk but never listen. To read what someone types, Rust gives you <code>std::io::stdin</code>, the program's "standard input": the keyboard, in a terminal. Here is a complete program to try on your own computer:</p>
<pre class="rs">use std::io;

fn main() {
    println!("Type a number and press Enter:");

    let mut input = String::new();
    io::stdin().read_line(&amp;mut input).expect("could not read");

    let number: i32 = input.trim().parse().expect("that was not a number");
    println!("Double that is {}", number * 2);
}</pre>
<p>Line by line:</p>
<ul><li><code>use std::io;</code> brings the input/output tools into view, so you can write <code>io::stdin()</code> instead of the long name.</li>
<li><code>String::new()</code> makes an empty <code>String</code>: text that can grow. It must be <code>mut</code>, because typing will fill it.</li>
<li><code>read_line(&amp;mut input)</code> waits for a line and writes it into <code>input</code>. The <code>&amp;mut</code> lets it change your variable; module 5 explains how.</li>
<li><code>.expect("...")</code> means "if this goes wrong, stop the program with this message".</li>
<li><code>.trim()</code> cuts off spaces and the invisible Enter key at the end. Then <code>.parse()</code> turns the text <code>"42"</code> into the number <code>42</code>. The <code>: i32</code> tells it which kind of number to make.</li></ul>
<div class="note"><p><b>Text is not a number.</b> To the computer, <code>"42"</code> is two characters, a 4 and a 2. <code>parse</code> reads them and builds the number. If someone types <code>hello</code>, there's no number to build, and <code>expect</code> stops the program with your message.</p></div>
<p>The <b>Run</b> button on this page can't wait for you to type, so the example below starts with the text already "typed", exactly as <code>read_line</code> would hand it over.</p>
<h3>Comments</h3>
<p>Anything after <code>//</code> on a line is a <b>comment</b>: a note for people, ignored by the compiler. Use them to explain <i>why</i> the code does something. For longer notes, <code>/* ... */</code> can cover several lines.</p>`,
code:String.raw`fn main() {
    // Pretend someone typed 42 and pressed Enter.
    // read_line hands over the text with the Enter (\n) on the end.
    let typed = String::from("42\n");

    let clean = typed.trim();   // now it is just "42"
    let number: i32 = clean.parse().expect("that was not a number");

    println!("You typed {}. Double that is {}.", number, number * 2);

    // Try changing "42\n" to "hello\n" above
    // and run it again to see expect stop the program.
}`,out:"You typed 42. Double that is 84.",
task:`<p>On your own computer, write a program that asks for two numbers, one per line, and prints their sum. You'll need two <code>String</code>s, two <code>read_line</code> calls and two <code>parse</code> calls. Add a comment above each part saying what it does.</p>`,
quiz:{q:"Why do we call .trim() before .parse()?",code:"",opts:["To make the number smaller","The typed text ends with an invisible Enter, and \"42\" plus Enter is not a number","parse only works on short text"],a:1,
why:"read_line keeps the Enter key at the end of the line. trim removes it so parse sees only the digits."},
fill:{q:"Turn the text into a number.",code:String.raw`let text = String::from("7");
let n: i32 = text.trim().____().expect("not a number");`,a:["parse"],why:"parse reads the text and builds a number of the type you asked for."}}

);
