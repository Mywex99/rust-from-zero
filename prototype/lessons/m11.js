// Module 11: Final project, a command-line to-do app
(window.LESSONS=window.LESSONS||[]).push(

{id:"todo-model",num:"11.1",title:"To-do app: model the data",mins:30,
explain:`<p>Time to build something real: a to-do list you use from the terminal.</p>
<pre><span class="c">$</span> todo add buy milk
Added task 1
<span class="c">$</span> todo done 1
Done: task 1
<span class="c">$</span> todo list
  1  [x] buy milk</pre>
<p>You'll build it in three parts. This part decides how a task looks in code and writes the functions that change the list. Part 2 reads commands from the terminal. Part 3 saves tasks to a file so they're still there tomorrow.</p>
<p>Start a project on your computer: <code>cargo new todo</code>, then <code>cd todo</code>.</p>
<h3>What is a task?</h3>
<p>A task has a number, some text, and a status. The status is either "to do" or "done": exactly one of two kinds, so it's an <b>enum</b> (module 7). The task itself bundles three things, so it's a <b>struct</b> (module 6). All tasks together are a <code>Vec&lt;Task&gt;</code> (module 8).</p>
<p>Why not a simple <code>done: bool</code>? It would work today. But if you later add "in progress" or "cancelled", an enum grows with you, and the compiler shows every <code>match</code> that needs updating.</p>
<h3>The functions</h3>
<ul><li><code>add</code> needs to change the list, so it borrows it with <code>&amp;mut</code>. It gives the new task the next number and returns that number.</li>
<li><code>list</code> only reads, so it takes a slice, <code>&amp;[Task]</code>.</li>
<li><code>mark_done</code> looks for the task with that number. <code>for task in tasks</code> on a <code>&amp;mut</code> list lends each task with permission to change it. It returns <code>true</code> if it found the task, <code>false</code> if not. Part 2 replaces that with a proper error.</li></ul>
<p>One new formatting trick: <code>{:&gt;3}</code> prints a value right-aligned in a space 3 characters wide, so the numbers line up in a column.</p>`,
code:String.raw`#[derive(Debug, PartialEq)]
enum Status {
    Todo,
    Done,
}

#[derive(Debug)]
struct Task {
    id: u32,
    text: String,
    status: Status,
}

fn add(tasks: &mut Vec<Task>, text: &str) -> u32 {
    let id = tasks.len() as u32 + 1;
    tasks.push(Task { id, text: String::from(text), status: Status::Todo });
    id
}

fn list(tasks: &[Task]) {
    for task in tasks {
        let mark = match task.status {
            Status::Todo => " ",
            Status::Done => "x",
        };
        println!("{:>3}  [{}] {}", task.id, mark, task.text);
    }
}

fn mark_done(tasks: &mut [Task], id: u32) -> bool {
    for task in tasks {
        if task.id == id {
            task.status = Status::Done;
            return true;
        }
    }
    false
}

fn main() {
    let mut tasks = Vec::new();
    add(&mut tasks, "buy milk");
    add(&mut tasks, "learn Rust");
    add(&mut tasks, "call Sam");

    mark_done(&mut tasks, 2);
    list(&tasks);
    println!("Mark task 9 done? {}", mark_done(&mut tasks, 9));
}`,out:"  1  [ ] buy milk  /    2  [x] learn Rust  /    3  [ ] call Sam  /  Mark task 9 done? false",
task:`<p>Type this into <code>src/main.rs</code> of your <code>todo</code> project yourself rather than copying it: typing makes you read every line. Run it. Then add:</p>
<ul><li><code>fn count_left(tasks: &amp;[Task]) -&gt; usize</code> that counts tasks still to do, and print "2 tasks left" after the list.</li>
<li>Extra: <code>fn remove(tasks: &amp;mut Vec&lt;Task&gt;, id: u32) -&gt; bool</code>. Look up <code>Vec::retain</code> or use a position and <code>tasks.remove(i)</code>.</li></ul>`,
quiz:{q:"Why is the status an enum instead of a bool called done?",code:"",opts:["Enums use less memory","It reads clearly and can grow: add InProgress later and the compiler finds every match to update","bool can't be stored in a struct"],a:1,
why:"An enum names each state and the compiler checks every match covers them all, so adding a state later is safe."},
fill:{q:"Mark the task as finished.",code:String.raw`#[derive(Debug)]
enum Status {
    Todo,
    Done,
}

let mut status = Status::Todo;
status = Status::____;
println!("{:?}", status);`,a:["Done"],why:"Status::Done is the finished variant."}},

{id:"todo-commands",num:"11.2",title:"To-do app: commands and errors",mins:30,
explain:`<p>Now the program needs to know what the user wants. When you type <code>todo add buy milk</code> in a terminal, the program receives the words after its name as <b>command-line arguments</b>. In Rust you read them with <code>std::env::args()</code>:</p>
<pre class="rs">use std::env;

fn main() {
    let args: Vec&lt;String&gt; = env::args().skip(1).collect();
    println!("{:?}", args);
}</pre>
<p><code>env::args()</code> hands over the words one by one. The first is always the program's own name, so <code>.skip(1)</code> leaves it out. <code>.collect()</code> gathers the rest into a <code>Vec&lt;String&gt;</code>.</p>
<p>While developing, run it through cargo with <code>--</code> in between. Everything after <code>--</code> goes to your program instead of to cargo:</p>
<pre><span class="c">$</span> cargo run -- add buy milk
["add", "buy", "milk"]</pre>
<h3>Turning words into actions</h3>
<p>A function <code>run</code> looks at the first word and decides what to do, with <code>match</code>. To match a <code>String</code> against text like <code>"add"</code>, turn it into a <code>&amp;str</code> first with <code>.as_str()</code>. The last arm, <code>other =&gt;</code>, catches any other word and gives it a name so the error message can include it.</p>
<h3>Errors, not crashes</h3>
<p>A to-do app gets bad input all the time: a typo in the command, a forgotten number, <code>done abc</code>. None of those are bugs, so the program shouldn't panic (lesson 9.1). <code>run</code> returns <code>Result&lt;(), String&gt;</code>, and every problem becomes an <code>Err</code> with a clear message. A small helper, <code>parse_id</code>, turns the number text into a <code>u32</code> or an error, and <code>?</code> passes that error up (lesson 9.3).</p>
<p><code>main</code> then decides what to do with an error: print it and stop. On your computer, use <code>eprintln!</code> (like <code>println!</code>, but to the error output) and end with <code>std::process::exit(1)</code>, which tells the terminal the program failed:</p>
<pre class="rs">fn main() {
    let args: Vec&lt;String&gt; = env::args().skip(1).collect();
    let mut tasks = Vec::new();
    if let Err(message) = run(&amp;args, &amp;mut tasks) {
        eprintln!("Error: {}", message);
        std::process::exit(1);
    }
}</pre>
<p>The Run box can't pass arguments, so the example's <code>main</code> pretends: it splits a few command lines into words and runs them one after another. You'll notice the list is empty every time you start the real program. Saving is part 3.</p>`,
code:String.raw`#[derive(Debug, PartialEq)]
enum Status {
    Todo,
    Done,
}

struct Task {
    id: u32,
    text: String,
    status: Status,
}

fn add(tasks: &mut Vec<Task>, text: &str) -> u32 {
    let id = tasks.len() as u32 + 1;
    tasks.push(Task { id, text: String::from(text), status: Status::Todo });
    id
}

fn list(tasks: &[Task]) {
    for task in tasks {
        let mark = match task.status {
            Status::Todo => " ",
            Status::Done => "x",
        };
        println!("{:>3}  [{}] {}", task.id, mark, task.text);
    }
}

fn mark_done(tasks: &mut [Task], id: u32) -> bool {
    for task in tasks {
        if task.id == id {
            task.status = Status::Done;
            return true;
        }
    }
    false
}

fn parse_id(text: &str) -> Result<u32, String> {
    match text.parse() {
        Ok(n) => Ok(n),
        Err(_) => Err(format!("'{}' is not a task number", text)),
    }
}

fn run(args: &[String], tasks: &mut Vec<Task>) -> Result<(), String> {
    if args.is_empty() {
        return Err(String::from("no command. Try: add, list, done"));
    }
    match args[0].as_str() {
        "add" => {
            if args.len() < 2 {
                return Err(String::from("add needs the task text"));
            }
            let id = add(tasks, &args[1..].join(" "));
            println!("Added task {}", id);
        }
        "list" => list(tasks),
        "done" => {
            if args.len() < 2 {
                return Err(String::from("done needs a task number"));
            }
            let id = parse_id(&args[1])?;
            if !mark_done(tasks, id) {
                return Err(format!("there is no task {}", id));
            }
            println!("Done: task {}", id);
        }
        other => return Err(format!("unknown command '{}'", other)),
    }
    Ok(())
}

fn main() {
    let mut tasks = Vec::new();
    // On your computer the words come from env::args(). Here we pretend.
    let command_lines = ["add buy milk", "add learn Rust", "done 1", "list", "done 7", "done abc", "remove 1", ""];

    for line in command_lines {
        println!("$ todo {}", line);
        let mut args = Vec::new();
        for word in line.split_whitespace() {
            args.push(String::from(word));
        }
        if let Err(message) = run(&args, &mut tasks) {
            println!("Error: {}", message);
        }
    }
}`,out:"$ todo add buy milk  /  Added task 1  /  $ todo add learn Rust  /  Added task 2  /  $ todo done 1  /  Done: task 1  /  $ todo list  /    1  [x] buy milk  /    2  [ ] learn Rust  /  $ todo done 7  /  Error: there is no task 7  /  $ todo done abc  /  Error: 'abc' is not a task number  /  $ todo remove 1  /  Error: unknown command 'remove'  /  $ todo   /  Error: no command. Try: add, list, done",
task:`<p>Add <code>parse_id</code> and <code>run</code> to your project, and replace <code>main</code> with the real one shown above (with <code>use std::env;</code> at the top). Try every command with <code>cargo run -- ...</code>, including wrong ones, and check each prints a helpful error.</p>
<p>Extra: add a <code>help</code> command that prints the list of commands, and make the "unknown command" error suggest it.</p>`,
quiz:{q:"You run cargo run -- done 3. What is args after env::args().skip(1).collect()?",code:"",opts:["[\"cargo\", \"run\", \"done\", \"3\"]","[\"done\", \"3\"]","[\"3\"]"],a:1,
why:"cargo keeps everything before --. Your program gets its own name plus done and 3, and skip(1) drops the name."},
fill:{q:"Turn the String into a &str so it can be matched against text.",code:String.raw`let args = vec![String::from("list")];
match args[0].____() {
    "list" => println!("listing"),
    other => println!("unknown {}", other),
}`,a:["as_str"],why:"as_str() lends the String as a &str, which can be matched against string literals."}},

{id:"todo-save",num:"11.3",title:"To-do app: save and polish",mins:35,
explain:`<p>Right now every run starts with an empty list. To remember tasks, the program must <b>save</b> them to a file when it finishes and <b>load</b> them when it starts. Each run of <code>todo</code> then becomes: load, run the command, save.</p>
<h3>A simple file format</h3>
<p>We'll write one task per line, with the parts separated by <code>|</code>:</p>
<pre>1|done|buy milk
2|todo|learn Rust</pre>
<p>It's plain text, so you can open <code>tasks.txt</code> in any editor and read it.</p>
<ul><li><code>save</code> builds the whole text with <code>format!</code>, line by line, then writes it with <code>fs::write</code>.</li>
<li><code>load</code> reads the file with <code>fs::read_to_string</code> and turns each line back into a <code>Task</code>. If the file can't be read, most likely because this is the first run and it doesn't exist yet, it starts with an empty list.</li>
<li><code>parse_line</code> splits a line with <code>splitn(3, '|')</code>: into at most 3 parts, so a task's text may itself contain a <code>|</code>. A broken line gives an error instead of a crash.</li></ul>
<h3>Polish: Display for Task</h3>
<p>Instead of building each list line inside <code>list</code>, the task now knows how to show itself: <code>impl fmt::Display for Task</code> (lesson 10.3). Then <code>list</code> is just <code>println!("{}", task)</code> for each task.</p>
<h3>Putting it together</h3>
<p><code>session</code> does one full run: <code>load</code>, <code>run</code>, <code>save</code>, with <code>?</code> after each, so any error stops it and is reported. On your computer, <code>main</code> is:</p>
<pre class="rs">fn main() {
    let args: Vec&lt;String&gt; = env::args().skip(1).collect();
    if let Err(message) = session(&amp;args) {
        eprintln!("Error: {}", message);
        std::process::exit(1);
    }
}</pre>
<p>The example plays several separate runs in a row. Watch how task 1 is still there in the second run: it came back from the file.</p>
<div class="note"><p><b>You've built a real program.</b> It uses structs and enums for the data, a <code>Vec</code> for the list, borrowing to change it safely, <code>Result</code> and <code>?</code> for every error, a file to remember things, and a trait to display them. That's every module of this course in one place.</p></div>
<p>To use it like a real command, run <code>cargo install --path .</code> in the project folder. After that, <code>todo list</code> works in any terminal window. (It keeps <code>tasks.txt</code> in whichever folder you're in.)</p>`,
code:String.raw`use std::fmt;
use std::fs;

const PATH: &str = "tasks.txt";

#[derive(Debug, PartialEq)]
enum Status {
    Todo,
    Done,
}

struct Task {
    id: u32,
    text: String,
    status: Status,
}

impl fmt::Display for Task {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        let mark = match self.status {
            Status::Todo => " ",
            Status::Done => "x",
        };
        write!(f, "{:>3}  [{}] {}", self.id, mark, self.text)
    }
}

fn add(tasks: &mut Vec<Task>, text: &str) -> u32 {
    let id = tasks.len() as u32 + 1;
    tasks.push(Task { id, text: String::from(text), status: Status::Todo });
    id
}

fn mark_done(tasks: &mut [Task], id: u32) -> bool {
    for task in tasks {
        if task.id == id {
            task.status = Status::Done;
            return true;
        }
    }
    false
}

fn parse_id(text: &str) -> Result<u32, String> {
    match text.parse() {
        Ok(n) => Ok(n),
        Err(_) => Err(format!("'{}' is not a task number", text)),
    }
}

fn run(args: &[String], tasks: &mut Vec<Task>) -> Result<(), String> {
    if args.is_empty() {
        return Err(String::from("no command. Try: add, list, done"));
    }
    match args[0].as_str() {
        "add" => {
            if args.len() < 2 {
                return Err(String::from("add needs the task text"));
            }
            let id = add(tasks, &args[1..].join(" "));
            println!("Added task {}", id);
        }
        "list" => {
            for task in tasks.iter() {
                println!("{}", task);
            }
        }
        "done" => {
            if args.len() < 2 {
                return Err(String::from("done needs a task number"));
            }
            let id = parse_id(&args[1])?;
            if !mark_done(tasks, id) {
                return Err(format!("there is no task {}", id));
            }
            println!("Done: task {}", id);
        }
        other => return Err(format!("unknown command '{}'", other)),
    }
    Ok(())
}

fn parse_line(line: &str) -> Result<Task, String> {
    let parts: Vec<&str> = line.splitn(3, '|').collect();
    if parts.len() != 3 {
        return Err(format!("bad line in {}: {}", PATH, line));
    }
    let id = parse_id(parts[0])?;
    let status = match parts[1] {
        "todo" => Status::Todo,
        "done" => Status::Done,
        other => return Err(format!("unknown status '{}' in {}", other, PATH)),
    };
    Ok(Task { id, text: String::from(parts[2]), status })
}

fn load() -> Result<Vec<Task>, String> {
    let text = match fs::read_to_string(PATH) {
        Ok(t) => t,
        Err(_) => return Ok(Vec::new()),   // no file yet: start empty
    };
    let mut tasks = Vec::new();
    for line in text.lines() {
        tasks.push(parse_line(line)?);
    }
    Ok(tasks)
}

fn save(tasks: &[Task]) -> Result<(), String> {
    let mut text = String::new();
    for task in tasks {
        let status = match task.status {
            Status::Todo => "todo",
            Status::Done => "done",
        };
        text.push_str(&format!("{}|{}|{}\n", task.id, status, task.text));
    }
    match fs::write(PATH, text) {
        Ok(()) => Ok(()),
        Err(e) => Err(format!("could not save {}: {}", PATH, e)),
    }
}

fn session(args: &[String]) -> Result<(), String> {
    let mut tasks = load()?;
    run(args, &mut tasks)?;
    save(&tasks)
}

fn main() {
    let _ = fs::remove_file(PATH);   // start this demo with no saved tasks

    // Each line below is a separate run of the program, as if typed in a terminal.
    let runs = ["add buy milk", "add learn Rust", "done 1", "list"];
    for line in runs {
        println!("$ todo {}", line);
        let mut args = Vec::new();
        for word in line.split_whitespace() {
            args.push(String::from(word));
        }
        if let Err(message) = session(&args) {
            println!("Error: {}", message);
        }
    }

    println!("--- tasks.txt now contains ---");
    print!("{}", fs::read_to_string(PATH).unwrap_or_default());
}`,out:"$ todo add buy milk  /  Added task 1  /  $ todo add learn Rust  /  Added task 2  /  $ todo done 1  /  Done: task 1  /  $ todo list  /    1  [x] buy milk  /    2  [ ] learn Rust  /  --- tasks.txt now contains ---  /  1|done|buy milk  /  2|todo|learn Rust",
task:`<p>Finish your app: add <code>load</code>, <code>save</code>, <code>parse_line</code>, <code>session</code> and the <code>Display</code> implementation, and use the real <code>main</code> above. Add a few tasks, close the terminal, open a new one, and run <code>cargo run -- list</code>: your tasks are still there.</p>
<p>Ideas to keep going, from easiest:</p>
<ul><li>A <code>clear</code> command that removes every finished task.</li>
<li>Filtering: <code>todo list done</code> and <code>todo list todo</code>.</li>
<li>A due date for each task (a new field, and a new part in each line of the file).</li>
<li>Replace your argument reading with the <a href="https://crates.io/crates/clap" target="_blank" rel="noopener">clap</a> crate, and your file format with JSON using <a href="https://crates.io/crates/serde" target="_blank" rel="noopener">serde</a>. Most real Rust command-line tools use both.</li></ul>`,
quiz:{q:"Why does parse_line use splitn(3, '|') instead of split('|')?",code:"",opts:["splitn is faster","So the task text may contain a | itself: everything after the second | stays together","split doesn't work on &str"],a:1,
why:"splitn(3, ...) stops after making 3 parts, so a | inside the text doesn't break the line apart."},
fill:{q:"Give Task a friendly printed form.",code:String.raw`use std::fmt;

struct Task {
    id: u32,
    text: String,
}

impl fmt::____ for Task {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}: {}", self.id, self.text)
    }
}

let t = Task { id: 1, text: String::from("buy milk") };
println!("{}", t);`,a:["Display"],why:"Implementing fmt::Display lets println!(\"{}\", t) print the task."}}

);
