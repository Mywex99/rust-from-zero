// Module 9: Error handling
(window.LESSONS=window.LESSONS||[]).push(

{id:"panic",num:"9.1",title:"panic! and when it is fine",mins:12,
explain:`<p>Things go wrong. A file is missing, someone types "abc" where you asked for a number, a list is shorter than you thought. Rust sorts these problems into two kinds:</p>
<ul><li><b>Bugs</b>: something that should be impossible happened, so the code itself is wrong. The program can't sensibly carry on.</li>
<li><b>Expected failures</b>: things that can normally go wrong in the real world. The program should deal with them and keep going.</li></ul>
<p>For bugs, Rust <b>panics</b>: it stops the program immediately and prints a message saying what went wrong and on which line. You've already seen a few ways this happens:</p>
<ul><li>Reading past the end of a vector: <code>v[10]</code> on a short vector.</li>
<li><code>.expect("message")</code> or <code>.unwrap()</code> on a <code>None</code> or a failed <code>parse</code>.</li>
<li>Calling <code>panic!("message")</code> yourself.</li></ul>
<div class="note"><p><b>Think of a fire alarm.</b> When it goes off, everyone leaves the building at once. That's exactly right for a fire, and far too much for burnt toast. <code>panic!</code> is the fire alarm.</p></div>
<h3>Reading a panic</h3>
<pre>thread 'main' (13) panicked at src/main.rs:7:19:
index out of bounds: the len is 3 but the index is 5</pre>
<p>It tells you the file, the line (7) and the column (19), and what went wrong. (The number after <code>main</code> just identifies the running thread; ignore it.) On your own computer, run <code>RUST_BACKTRACE=1 cargo run</code> to also see a <b>backtrace</b>: the chain of functions that were running when it happened, which helps when the panic is deep inside your program.</p>
<h3>When is panicking fine?</h3>
<ul><li>In examples, experiments and quick prototypes, where crashing early is simplest.</li>
<li>When something truly can't happen unless your code has a bug. Then crashing loudly is better than carrying on with wrong data.</li></ul>
<p>Prefer <code>expect("why this should work")</code> over <code>unwrap()</code>: if it ever does panic, your message tells you which assumption broke. For expected failures, don't panic: return an error instead. That's the next lesson.</p>`,
code:String.raw`fn main() {
    let scores = vec![10, 20, 30];
    println!("There are {} scores.", scores.len());

    let position = 5;
    println!("Looking for score number {}...", position);
    let s = scores[position];   // there is no position 5: panic!
    println!("Found {}", s);    // this line never runs
}`,out:"There are 3 scores.  /  Looking for score number 5...",mayFail:true,
task:`<p>Run the example and read the crash message: find the line and column it names. Then fix the program so it doesn't crash: use <code>scores.get(position)</code> and a <code>match</code> that prints "no such score" for <code>None</code>.</p>
<p>Extra: on your own computer, run it with <code>RUST_BACKTRACE=1 cargo run</code> and look at the backtrace.</p>`,
quiz:{q:"Which situation is a good reason to panic?",code:"",opts:["The user typed letters where you asked for a number","A settings file is missing","Your own code reaches a state that should be impossible, which means it has a bug"],a:2,
why:"Bugs deserve a panic. Bad input and missing files are expected failures: handle them with Result."},
fill:{q:"Crash with a helpful message if parsing fails.",code:String.raw`let n: i32 = "42".parse().____("the text should be a number");
println!("{}", n);`,a:["expect"],why:"expect unwraps the value, or panics with your message if it failed."}},

{id:"result",num:"9.2",title:"Result",mins:16,
explain:`<p>For failures you expect, a function shouldn't crash. It should <b>report</b> what happened and let the code that called it decide what to do. Rust does this with another enum, <code>Result</code>:</p>
<pre class="rs">enum Result&lt;T, E&gt; {
    Ok(T),
    Err(E),
}</pre>
<p>A <code>Result</code> is either <code>Ok</code> holding the answer (of type <code>T</code>), or <code>Err</code> holding an error (of type <code>E</code>) that explains what went wrong. Like <code>Option</code>, you can use <code>Ok</code> and <code>Err</code> without any <code>use</code> line.</p>
<div class="note"><p><b>Think of a parcel delivery.</b> Either the parcel arrives (<code>Ok</code>, with the parcel), or you get a card through the door saying why not: "nobody home", "wrong address" (<code>Err</code>, with the reason). <code>Option</code>'s <code>None</code> is an empty doorstep with no card.</p></div>
<p>You've been using <code>Result</code> already: <code>"42".parse()</code> returns one. <code>.expect()</code> took the <code>Ok</code> value and panicked on <code>Err</code>. Now you'll handle the <code>Err</code> instead.</p>
<h3>Writing a function that can fail</h3>
<p>Say the return type is <code>Result&lt;u32, String&gt;</code>: "a number if it works, a message if it doesn't". Then end with <code>Ok(age)</code> when all is well, or <code>return Err(...)</code> as soon as something is wrong.</p>
<h3>Handling the result</h3>
<p>The caller uses <code>match</code> with an <code>Ok(...)</code> arm and an <code>Err(...)</code> arm, just like with <code>Option</code>. Because it's an enum, the compiler won't let you forget the error case.</p>
<p>In the example, <code>Err(_)</code> means "it failed, and I don't need the details". The program then makes its own clearer message with <code>format!</code>.</p>`,
code:String.raw`fn parse_age(text: &str) -> Result<u32, String> {
    let age: u32 = match text.trim().parse() {
        Ok(n) => n,
        Err(_) => return Err(format!("'{}' is not a number", text)),
    };
    if age > 150 {
        return Err(format!("{} is too old to be real", age));
    }
    Ok(age)
}

fn main() {
    for input in ["42", "abc", "200", " 7 "] {
        match parse_age(input) {
            Ok(age) => println!("OK: {} years", age),
            Err(message) => println!("Error: {}", message),
        }
    }
}`,out:"OK: 42 years  /  Error: 'abc' is not a number  /  Error: 200 is too old to be real  /  OK: 7 years",
task:`<p>Write <code>fn divide(a: f64, b: f64) -&gt; Result&lt;f64, String&gt;</code> that returns an <code>Err</code> when <code>b</code> is <code>0.0</code>. Call it with a few pairs and print each result with <code>match</code>.</p>
<p>Then go back to your guessing game from lesson 3.3. Replace the <code>.expect(...)</code> after <code>parse()</code> with a <code>match</code>, so that typing a word prints "Please type a number" and asks again (<code>continue</code>) instead of crashing.</p>`,
quiz:{q:"What does Result give you that Option doesn't?",code:"",opts:["Result is faster","When it fails, Result's Err carries a value explaining why","Result can never fail"],a:1,
why:"None only says \"nothing\". Err(e) carries the reason, so the caller can show or act on it."},
fill:{q:"Report the error instead of crashing.",code:String.raw`fn check(n: i32) -> Result<i32, String> {
    if n > 100 {
        return ____(String::from("too big"));
    }
    Ok(n)
}

println!("{:?}", check(500));`,a:["Err"],why:"Err(...) is the failure variant of Result, carrying the error message."}},

{id:"question-mark",num:"9.3",title:"The ? operator",mins:15,
explain:`<p>In a bigger program, errors usually need to travel <b>up</b>: a function that reads a file can't decide what to do if the file is missing, so it passes the error to whoever called it. With <code>match</code> that gets long:</p>
<pre class="rs">let text = match fs::read_to_string(path) {
    Ok(t) =&gt; t,
    Err(e) =&gt; return Err(e),
};</pre>
<p>This pattern is so common that Rust has a one-character shortcut for it, the question mark:</p>
<pre class="rs">let text = fs::read_to_string(path)?;</pre>
<p><code>?</code> means: "if this is <code>Ok</code>, take the value out and carry on. If it's <code>Err</code>, stop this function right here and return that error to the caller."</p>
<div class="note"><p><b>Think of passing a problem to your manager.</b> If a task goes fine, you carry on. If it fails in a way that isn't yours to decide, you hand it straight up, with the details, instead of guessing.</p></div>
<p>Because <code>?</code> may return an error, it only works inside a function whose return type is a <code>Result</code> (or an <code>Option</code>, where it passes up <code>None</code>).</p>
<h3>Files</h3>
<p>The example uses <code>std::fs</code>, the file system tools. <code>fs::read_to_string(path)</code> reads a whole file as text, returning <code>Result&lt;String, io::Error&gt;</code>. <code>fs::write(path, text)</code> creates or replaces a file. <code>.lines()</code> splits text into lines.</p>
<h3>main can return a Result too</h3>
<pre class="rs">fn main() -&gt; Result&lt;(), io::Error&gt; {
    let n = count_lines("notes.txt")?;
    println!("{} lines", n);
    Ok(())
}</pre>
<p><code>()</code> is Rust's "nothing" value, so <code>Ok(())</code> means "finished fine, nothing to report". If an error reaches <code>main</code> through <code>?</code>, the program stops and prints it. That's handy for small tools, but a friendly message, as in the example, is nicer for users.</p>`,
code:String.raw`use std::fs;
use std::io;

fn count_lines(path: &str) -> Result<usize, io::Error> {
    let text = fs::read_to_string(path)?;   // on error: return it right away
    Ok(text.lines().count())
}

fn main() {
    // Make a small file to read. On your computer you'd use a real one.
    fs::write("notes.txt", "buy milk\ncall Sam\nlearn Rust\n").expect("could not write");

    for path in ["notes.txt", "missing.txt"] {
        match count_lines(path) {
            Ok(n) => println!("{} has {} lines", path, n),
            Err(e) => println!("Could not read {}: {}", path, e),
        }
    }
}`,out:"notes.txt has 3 lines  /  Could not read missing.txt: No such file or directory (os error 2)",
task:`<p>On your own computer, create a text file with a few lines in your project folder. Write a program that prints its number of lines and words (<code>split_whitespace().count()</code>), using a function that returns a <code>Result</code> and uses <code>?</code>. If the file is missing, print a friendly message instead of crashing.</p>`,
quiz:{q:"What does ? do when the Result is an Err?",code:"",opts:["It ignores the error and carries on","It returns the error from the current function straight away","It always panics"],a:1,
why:"? unwraps an Ok, or returns the Err to the caller immediately."},
fill:{q:"Pass the error up to the caller.",code:String.raw`use std::fs;

fn read_it(path: &str) -> Result<String, std::io::Error> {
    let text = fs::read_to_string(path)____;
    Ok(text)
}

println!("{}", read_it("nope.txt").is_err());`,a:["?"],why:"? returns the io::Error to the caller if reading fails."}}

);
