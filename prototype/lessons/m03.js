// Module 3: Making decisions and repeating
(window.LESSONS=window.LESSONS||[]).push(

{id:"if-else",num:"3.1",title:"if and else",mins:12,
explain:`<p>Until now your programs ran every line, top to bottom. Real programs need to <b>choose</b>: if it's raining, take an umbrella, otherwise don't. In Rust you write exactly that:</p>
<pre class="rs">if raining {
    println!("Take an umbrella");
} else {
    println!("Leave it at home");
}</pre>
<p>The part after <code>if</code> is a <b>condition</b>: something that is either <code>true</code> or <code>false</code> (a <code>bool</code>, from lesson 2.2). If it is true, the first block runs. If not, the <code>else</code> block runs. You can leave out <code>else</code> when there's nothing to do otherwise.</p>
<h3>Comparing things</h3>
<table><thead><tr><th>Write</th><th>Means</th></tr></thead><tbody>
<tr><td><code>==</code></td><td>is equal to</td></tr>
<tr><td><code>!=</code></td><td>is not equal to</td></tr>
<tr><td><code>&lt;</code> <code>&gt;</code></td><td>is less than, is more than</td></tr>
<tr><td><code>&lt;=</code> <code>&gt;=</code></td><td>is at most, is at least</td></tr>
</tbody></table>
<p>Join conditions with <code>&amp;&amp;</code> (and) or <code>||</code> (or): <code>if age &gt;= 13 &amp;&amp; age &lt;= 19</code> means "a teenager".</p>
<div class="note"><p><b>One = or two?</b> A single <code>=</code> puts a value in a box. A double <code>==</code> asks a question: "are these the same?" Mixing them up is one of the most common beginner mistakes, and Rust's compiler catches it.</p></div>
<h3>More than two roads</h3>
<p>Chain choices with <code>else if</code>. Rust checks them in order and runs the <b>first</b> one that is true, then skips the rest.</p>
<h3>if gives back a value</h3>
<p>Like a function body, an <code>if</code> can produce a value, so you can store its answer: <code>let size = if n &gt; 100 { "big" } else { "small" };</code>. Both branches must give the same type.</p>
<p>The example uses <code>%</code>, the <b>remainder</b>: <code>7 % 2</code> is <code>1</code>, because 7 split into twos leaves 1 over. A number is even when its remainder after dividing by 2 is 0.</p>`,
code:String.raw`fn main() {
    let number = 7;

    if number % 2 == 0 {
        println!("{} is even", number);
    } else {
        println!("{} is odd", number);
    }

    let temperature = 18;
    if temperature > 30 {
        println!("Hot: stay in the shade");
    } else if temperature > 15 {
        println!("Nice: go for a walk");
    } else {
        println!("Cold: take a coat");
    }

    let size = if number > 100 { "big" } else { "small" };
    println!("{} is a {} number", number, size);
}`,out:"7 is odd  /  Nice: go for a walk  /  7 is a small number",
task:`<p>Using the input program from lesson 2.4, read a number from the keyboard and print whether it is even or odd. Then add a third answer: if the number is 0, print "zero" instead.</p>`,
quiz:{q:"What is wrong with this code?",code:String.raw`let x = 5;
if x = 5 {
    println!("five");
}`,opts:["Nothing, it prints five","It uses = (put a value in) where it needs == (compare)","if needs an else"],a:1,
why:"x = 5 tries to store 5 in x. To ask whether x equals 5, write x == 5."},
fill:{q:"Fill in the comparison for \"at least 18\".",code:String.raw`let age = 20;
if age ____ 18 {
    println!("Can vote");
}`,a:[">="],why:"age >= 18 is true for 18 and for every age above it."}},

{id:"loops",num:"3.2",title:"Loops",mins:14,
explain:`<p>Computers are good at doing the same thing many times without getting bored. A <b>loop</b> repeats a block of code. Rust has three kinds; each fits a different situation.</p>
<h3>for: a known number of times</h3>
<pre class="rs">for n in 1..=5 {
    println!("{}", n);
}</pre>
<p>This prints 1, 2, 3, 4, 5. <code>1..=5</code> is a <b>range</b>: the numbers from 1 up to and including 5. Without the <code>=</code>, <code>1..5</code> stops <i>before</i> 5. Each time round, <code>n</code> holds the next number.</p>
<h3>while: as long as something is true</h3>
<p><code>while</code> checks a condition before each round, and stops as soon as it is false. Use it when you don't know in advance how many rounds you need.</p>
<h3>loop: until you say stop</h3>
<p><code>loop</code> repeats forever, until the code inside reaches <code>break</code>. It is handy for "keep asking until the answer is right", which you'll use in the next lesson.</p>
<div class="note"><p><b>Think of laps on a running track.</b> <code>for</code> is "run 5 laps". <code>while</code> is "run while you still have energy". <code>loop</code> is "keep running until the coach blows the whistle" (<code>break</code>).</p></div>
<h3>break and continue</h3>
<p><code>break</code> leaves the loop straight away. <code>continue</code> skips the rest of this round and starts the next one. Both work in all three kinds of loop.</p>
<p>If your program seems frozen, you probably made a loop that never ends. In a terminal, press <b>Ctrl+C</b> to stop it.</p>`,
code:String.raw`fn main() {
    // for: count through a range
    for n in 1..=5 {
        println!("3 x {} = {}", n, 3 * n);
    }

    // while: repeat while the condition is true
    let mut countdown = 3;
    while countdown > 0 {
        println!("{}...", countdown);
        countdown -= 1;
    }
    println!("Lift off!");

    // loop: repeat until break
    let mut tries = 0;
    loop {
        tries += 1;
        if tries == 4 {
            break;
        }
    }
    println!("Stopped after {} tries", tries);
}`,out:"3 x 1 = 3  /  3 x 2 = 6  /  3 x 3 = 9  /  3 x 4 = 12  /  3 x 5 = 15  /  3...  /  2...  /  1...  /  Lift off!  /  Stopped after 4 tries",
task:`<p>Write a program that prints the multiplication table for any number from 1 to 10. Store the number in a variable (or read it from the keyboard, as in lesson 2.4), then use a <code>for</code> loop over <code>1..=10</code>.</p>
<p>Extra: put a <code>for</code> loop inside another one to print the whole table, 1 to 10 times 1 to 10.</p>`,
quiz:{q:"How many lines does this print?",code:String.raw`for i in 0..3 {
    println!("{}", i);
}`,opts:["2","3","4"],a:1,
why:"0..3 means 0, 1 and 2. The end number is not included unless you write 0..=3."},
fill:{q:"Make the loop stop when n reaches 10.",code:String.raw`let mut n = 0;
loop {
    n += 1;
    if n == 10 {
        ____;
    }
}`,a:["break"],why:"break leaves the loop straight away."}},

{id:"guessing-game",num:"3.3",title:"A first game",mins:25,
explain:`<p>Time to put it all together: input, decisions and loops. You'll build a game where the computer picks a secret number from 1 to 100 and the player guesses. After each guess the program says "too low" or "too high", until the player gets it.</p>
<h3>Borrowing code from other people</h3>
<p>Rust itself can't make random numbers. Someone else already wrote that code and shared it as a <b>crate</b> (Rust's word for a package of code) called <code>rand</code>. All shared crates live on <a href="https://crates.io" target="_blank" rel="noopener">crates.io</a>, and cargo can fetch them for you. In a new project, run:</p>
<pre><span class="c">$</span> cargo new guess
<span class="c">$</span> cd guess
<span class="c">$</span> cargo add rand</pre>
<p><code>cargo add</code> writes one line into <code>Cargo.toml</code>, under <code>[dependencies]</code>: something like <code>rand = "0.10"</code>. A <b>dependency</b> is a crate your project depends on. The next <code>cargo run</code> downloads it and builds it along with your code.</p>
<h3>The game</h3>
<p>Put this in <code>src/main.rs</code> and <code>cargo run</code> it:</p>
<pre class="rs">use std::cmp::Ordering;
use std::io;

fn main() {
    let secret: u32 = rand::random_range(1..=100);
    println!("I'm thinking of a number from 1 to 100.");

    loop {
        println!("Your guess:");
        let mut input = String::new();
        io::stdin().read_line(&amp;mut input).expect("could not read");
        let guess: u32 = input.trim().parse().expect("please type a number");

        match guess.cmp(&amp;secret) {
            Ordering::Less =&gt; println!("Too low"),
            Ordering::Greater =&gt; println!("Too high"),
            Ordering::Equal =&gt; {
                println!("You got it!");
                break;
            }
        }
    }
}</pre>
<h3>What's new here</h3>
<ul><li><code>rand::random_range(1..=100)</code> picks a random whole number in that range, using the crate you added.</li>
<li><code>guess.cmp(&amp;secret)</code> <b>compares</b> the two numbers. The answer is one of three values: <code>Ordering::Less</code>, <code>Ordering::Greater</code> or <code>Ordering::Equal</code>.</li>
<li><code>match</code> looks at that answer and runs the arm (the line after <code>=&gt;</code>) that fits. It is like an <code>if</code> with one branch per possible answer. Module 7 covers <code>match</code> properly.</li>
<li><code>loop</code> keeps asking, and <code>break</code> ends the game on a correct guess.</li></ul>
<p>The <b>Run</b> button can't wait for typing, so the example below lets the computer play against itself. It always guesses the middle of the numbers that are still possible, which finds any number from 1 to 100 in at most 7 guesses. Run it a few times: the secret changes every time.</p>`,
code:String.raw`use std::cmp::Ordering;

fn main() {
    let secret: u32 = rand::random_range(1..=100);
    println!("Secret picked. The computer will now guess it.");

    let mut low = 1;
    let mut high = 100;
    let mut tries = 0;

    loop {
        let guess = (low + high) / 2;   // try the middle
        tries += 1;

        match guess.cmp(&secret) {
            Ordering::Less => {
                println!("Guess {}: {} is too low", tries, guess);
                low = guess + 1;
            }
            Ordering::Greater => {
                println!("Guess {}: {} is too high", tries, guess);
                high = guess - 1;
            }
            Ordering::Equal => {
                println!("Guess {}: {} is right!", tries, guess);
                break;
            }
        }
    }
}`,
task:`<p>Build the game on your own computer. Then improve it:</p>
<ul><li>Count the guesses and print "You got it in 5 guesses!" at the end.</li>
<li>Instead of crashing when someone types a word, print "Please type a number" and ask again. Hint: you'll need a way to handle "parse failed" without <code>expect</code>. Try it now if you're curious, or come back after module 9.</li></ul>`,
quiz:{q:"What does cargo add rand do?",code:"",opts:["It writes a random number into your code","It adds the rand crate as a dependency in Cargo.toml, so cargo downloads and builds it","It installs a new version of Rust"],a:1,
why:"cargo add records the dependency in Cargo.toml. The next build downloads it from crates.io."},
fill:{q:"Fill in the comparison method that returns Less, Greater or Equal.",code:String.raw`use std::cmp::Ordering;

let guess = 40;
let secret = 50;
match guess.____(&secret) {
    Ordering::Less => println!("Too low"),
    Ordering::Greater => println!("Too high"),
    Ordering::Equal => println!("Right"),
}`,a:["cmp"],why:"cmp compares two values and says which is bigger, as an Ordering."}}

);
