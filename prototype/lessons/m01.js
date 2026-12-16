// Module 1: Getting set up
(window.LESSONS=window.LESSONS||[]).push(

{id:"program",num:"1.1",title:"What is a program?",mins:10,
explain:`<p>A <b>program</b> is a list of instructions for a computer. The computer does exactly what the instructions say, in order, very fast, and never guesses what you meant.</p>
<p>You write those instructions as text in a file. That text is called <b>source code</b>. Rust source code lives in files that end in <code>.rs</code>.</p>
<p>The computer can't read Rust directly. A tool called the <b>compiler</b> translates your source code into an <b>executable</b>: a file the computer can run. Rust's compiler is very strict and very helpful. When something is wrong it stops and tells you what and where, often with a suggested fix.</p>
<div class="note"><p><b>Think of a recipe.</b> Source code is the recipe written in Rust. The compiler is a translator who checks the recipe makes sense before handing it to the cook (the computer).</p></div>
<h3>Your first program</h3>
<p>The example below is the classic first program. Every Rust program starts running at <code>fn main()</code>. The line inside it, <code>println!</code>, prints a line of text on the screen. Press <b>Run</b> to try it in your browser, with nothing to install.</p>
<p>The <b>terminal</b> is a window where you type commands instead of clicking. On a Mac it is the app called Terminal; on Windows, PowerShell. In lesson 1.2 you'll use it to install Rust on your own computer.</p>`,
code:String.raw`// Lines starting with // are comments.
// The computer ignores them; they are notes for people.

fn main() {
    println!("Hello, world!");
    println!("I am learning Rust.");
}`,out:"Hello, world!  /  I am learning Rust.",
task:`<p>Open a terminal and try three commands. Press Enter after each one.</p>
<ul><li><code>pwd</code> prints the folder you are in right now ("print working directory"). On Windows PowerShell it works too.</li>
<li><code>ls</code> lists what is in that folder (on old Windows terminals, <code>dir</code>).</li>
<li><code>mkdir rust-learning</code> makes a new folder, and <code>cd rust-learning</code> moves into it. Run <code>pwd</code> again to see that you moved.</li></ul>
<p>That folder is where your Rust projects will live.</p>`,
quiz:{q:"What does the compiler do?",code:"",opts:["It runs your program faster","It checks your source code and turns it into a program the computer can run","It writes the code for you"],a:1,
why:"The compiler translates Rust source code into an executable, and stops with a helpful message if something is wrong."},
fill:{q:"Fill the blank so the program prints Hi.",code:String.raw`fn main() {
    ____!("Hi");
}`,a:["println"],why:"println!(\"Hi\"); prints Hi and moves to a new line."}},

{id:"install",num:"1.2",title:"Installing Rust",mins:15,
explain:`<p>To write Rust on your own computer you need three tools. One installer brings all of them.</p>
<ul><li><b><code>rustup</code></b> installs Rust and keeps it up to date. Think of it as the shop that delivers your toolbox and swaps in new tools when they come out.</li>
<li><b><code>rustc</code></b> is the compiler from lesson 1.1, the translator that turns <code>.rs</code> files into programs.</li>
<li><b><code>cargo</code></b> is your project assistant. It creates projects, calls <code>rustc</code> for you, and downloads code other people have shared. You will type <code>cargo</code> far more often than <code>rustc</code>.</li></ul>
<h3>Install it</h3>
<p><b>On a Mac or Linux</b>, open the terminal, paste this line and press Enter. When it asks, choose the default option (just press Enter).</p>
<pre><span class="c">$</span> curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh</pre>
<p>On a Mac you may be asked to install the "command line developer tools" first. Say yes, wait for it to finish, then run the line again.</p>
<p><b>On Windows</b>, go to <a href="https://rustup.rs" target="_blank" rel="noopener">rustup.rs</a>, download <code>rustup-init.exe</code> and run it. If it offers to install the Visual Studio C++ build tools, accept: Rust needs them to make Windows programs.</p>
<h3>Check it worked</h3>
<p><b>Close the terminal and open a new one</b>, so it notices the new tools. Then ask each tool for its version:</p>
<pre><span class="c">$</span> rustc --version
rustc 1.100.1 (20ddd0171 2026-11-25)
<span class="c">$</span> cargo --version
cargo 1.100.1 (…)</pre>
<p>Your numbers may be different; that's fine. A new version of Rust comes out every six weeks. To get it later, run <code>rustup update</code>.</p>
<div class="note"><p><b>"command not found"?</b> Nearly always the terminal was opened before the install finished. Close it, open a new one and try again.</p></div>
<h3>An editor</h3>
<p>You can write code in any text editor, but a code editor helps a lot. A good free choice is <a href="https://code.visualstudio.com" target="_blank" rel="noopener">VS Code</a> with the <b>rust-analyzer</b> extension: it colours your code and underlines mistakes as you type, before you even run the compiler.</p>
<p>Can't install anything on this computer? Every example on this site runs in the browser with the <b>Run</b> button, and the <a href="https://play.rust-lang.org" target="_blank" rel="noopener">Rust Playground</a> lets you write any program online.</p>`,
code:String.raw`// After installing, this same program
// will run on your own computer in lesson 1.3.

fn main() {
    println!("Rust is installed.");
    println!("rustup keeps it up to date.");
    println!("cargo runs my projects.");
}`,out:"Rust is installed.  /  rustup keeps it up to date.  /  cargo runs my projects.",
task:`<p>Install Rust with <code>rustup</code> as shown above. Then run <code>rustc --version</code> and <code>cargo --version</code> and write both numbers down somewhere. Next time Rust updates, you'll see them change.</p>`,
quiz:{q:"Which tool installs Rust and keeps it up to date?",code:"",opts:["rustc","rustup","cargo"],a:1,
why:"rustup installs and updates the toolbox. rustc is the compiler and cargo is the project assistant."},
fill:{q:"Fill the blank to ask cargo which version you have.",code:String.raw`cargo --____`,a:["version"],nocheck:true,why:"cargo --version prints the version number. rustc --version does the same for the compiler."}},

{id:"hello-cargo",num:"1.3",title:"Hello, world with cargo",mins:15,
explain:`<p>Real Rust programs live in <b>projects</b>: a folder with your code and a little file that describes it. <code>cargo</code> makes one for you. In the terminal, inside your <code>rust-learning</code> folder, type:</p>
<pre><span class="c">$</span> cargo new hello
<span class="ok2">Creating</span> binary (application) &#96;hello&#96; package
<span class="c">$</span> cd hello</pre>
<p>Cargo made this folder:</p>
<pre>hello/
├── Cargo.toml      <span class="c">the project's ID card</span>
└── src/
    └── main.rs     <span class="c">your code goes here</span></pre>
<p>Open <code>src/main.rs</code> in your editor. Cargo already wrote Hello World in it. Now build and run it with one command:</p>
<pre><span class="c">$</span> cargo run
<span class="ok2">Compiling</span> hello v0.1.0
<span class="ok2">Finished</span> dev profile [unoptimized + debuginfo]
<span class="ok2">Running</span> &#96;target/debug/hello&#96;
Hello, world!</pre>
<p>The first three lines are cargo talking: it compiled your code, then ran the program. The last line is your program. The finished program was saved in a new <code>target</code> folder. <code>cargo build</code> only compiles, without running.</p>
<h3>Reading the code, piece by piece</h3>
<ul><li><code>fn main()</code> is the front door. <code>fn</code> means "function", a named list of steps. Rust always starts at the one called <code>main</code>.</li>
<li><code>{</code> and <code>}</code> mark where the list of steps begins and ends.</li>
<li><code>println!</code> prints a line. The <code>!</code> tells you it is a <i>macro</i>, a special kind of command. For now, just remember to type the <code>!</code>.</li>
<li>Text in double quotes, like <code>"Hello, world!"</code>, is a <b>string</b>: text the program uses as it is.</li>
<li>The <code>;</code> at the end is like a full stop. It ends one instruction.</li></ul>
<div class="note"><p><b>Your loop from now on:</b> change the code, save the file, <code>cargo run</code>, read what comes back. If the compiler complains, read its message slowly. It points at the line and often suggests the fix.</p></div>`,
code:String.raw`fn main() {
    println!("My name is Ferris.");
    println!("My favourite food is pizza.");
}`,out:"My name is Ferris.  /  My favourite food is pizza.",
task:`<p>Make a new project with <code>cargo new about_me</code>. Change <code>src/main.rs</code> so it prints your name on one line and your favourite food on the next, then <code>cargo run</code> it.</p>
<p>Then break it on purpose: delete one <code>;</code> and run again. Read the error. Put the <code>;</code> back.</p>`,
quiz:{q:"Which command compiles your project and then runs it?",code:"",opts:["cargo new","cargo build","cargo run"],a:2,
why:"cargo run builds the program if anything changed and then starts it. cargo build only compiles."},
fill:{q:"Every Rust program starts at this function. Fill in its name.",code:String.raw`fn ____() {
    println!("Starting here");
}`,a:["main"],why:"fn main() is where every Rust program begins."}}

);
