// Module 4: Ownership
(window.LESSONS=window.LESSONS||[]).push(

{id:"stack-heap",num:"4.1",title:"Stack and heap, in plain words",mins:12,
explain:`<p>Module 4 is about the idea that makes Rust different from most languages. To understand it, you first need a picture of <b>where values live</b> while a program runs. Your program gets two areas of memory to use: the <b>stack</b> and the <b>heap</b>.</p>
<h3>The stack: a row of labelled drawers</h3>
<p>Values whose size is known in advance and never changes go on the stack. An <code>i32</code> is always 4 bytes. A <code>bool</code> is always 1. A <code>char</code> is always 4. The computer can line these up neatly, one after the other, like drawers in a cabinet. Putting things in and taking them out is very fast.</p>
<h3>The heap: a warehouse</h3>
<p>Some values can grow. A <code>String</code> might hold "hi" now and a whole paragraph later. That doesn't fit in a fixed drawer, so the text goes to the heap: a big warehouse where the program asks for a space of the right size. The warehouse hands back a <b>ticket</b> saying where the space is.</p>
<p>The ticket is small and fixed in size, so <i>it</i> lives on the stack. For a <code>String</code>, the ticket holds three things: where the text is (a <b>pointer</b>), how long it is now, and how much room was reserved.</p>
<pre>let a = 5;
let s = String::from("hi");

  STACK                      HEAP
  a: 5
  s: [pointer ●──────────▶  h i
      length 2
      room   2]</pre>
<div class="note"><p><b>Why care?</b> Drawers on the stack are emptied automatically when a function finishes. Space in the warehouse has to be <b>given back</b> by someone, exactly once. Forget, and memory fills up. Give it back twice, or keep using it after, and the program can crash or worse. Lesson 4.2 shows how Rust makes sure this always happens correctly.</p></div>
<h3>Two kinds of text</h3>
<ul><li><code>"hi"</code> written straight in your code is a <b>string literal</b>. Its text is baked into the program file and can never change. Its type is <code>&amp;str</code>; you'll meet that properly in lesson 5.3.</li>
<li><code>String::from("hi")</code> makes a <code>String</code>: a copy of that text in the warehouse, which can grow. <code>push_str</code> adds text to the end, and <code>push</code> adds one <code>char</code>.</li></ul>`,
code:String.raw`fn main() {
    let a = 5;                         // fixed size: lives on the stack
    let greeting = "hi";               // fixed text, baked into the program

    let mut s = String::from("hi");    // growable text, kept on the heap
    s.push_str(", Rust");              // the heap part grows
    s.push('!');                       // one more character

    println!("a = {}", a);
    println!("greeting = {}", greeting);
    println!("s = {} ({} bytes long)", s, s.len());
}`,out:"a = 5  /  greeting = hi  /  s = hi, Rust! (9 bytes long)",
task:`<p>On paper, draw two columns, STACK and HEAP. Draw what exists after <code>let a = 5;</code> and after <code>let s = String::from("hi");</code>, like the picture above. Then draw what changes after <code>s.push_str(" there");</code>. Which column changed?</p>`,
quiz:{q:"Which value keeps its data on the heap?",code:"",opts:["let n: i32 = 10;","let c = 'x';","let s = String::from(\"x\");","let b = true;"],a:2,
why:"A String can grow, so its text lives on the heap. Numbers, chars and bools have a fixed size and live on the stack."},
fill:{q:"Add text to the end of a String.",code:String.raw`let mut s = String::from("hi");
s.____(" there");
println!("{}", s);`,a:["push_str"],why:"push_str adds a piece of text to the end of a String."}},

{id:"ownership",num:"4.2",title:"The three ownership rules",mins:12,
explain:`<p>Every program uses the computer's memory to keep its values. Memory must be given back when a value is no longer needed, or the program slowly fills up the machine.</p>
<p>Many languages clean up with a background helper (a "garbage collector"). Others make you clean up by hand, which is easy to get wrong. Rust uses a third way, <b>ownership</b>, checked by the compiler:</p>
<ol><li>Each value has one <b>owner</b>, a variable.</li><li>There is only one owner at a time.</li><li>When the owner's block ends (its closing <code>}</code>), the value is cleaned up.</li></ol>
<p>So when you write <code>let s2 = s1;</code> with a <code>String</code>, the text <b>moves</b> to <code>s2</code>. <code>s1</code> is now an empty label, and Rust won't let you use it.</p>
<div class="note"><p><b>Think of a house key.</b> If you hand your only key to a friend, you can't open the door any more. To both have one, you need to cut a copy: <code>.clone()</code>.</p></div>
<p>Small simple values, like whole numbers, are copied instead of moved, so both variables stay usable. You'll see why in lesson 4.3.</p>`,
code:String.raw`fn main() {
    let s1 = String::from("hello");
    let s2 = s1;            // the text moves to s2
    // println!("{}", s1);  // error: s1 was moved

    let s3 = s2.clone();    // cut a copy of the key
    println!("{} and {}", s2, s3);
}   // block ends: s2 and s3 are cleaned up here`,out:"hello and hello",
task:`<p>Make a <code>String</code>, move it into a second variable, then try to print the first one. Read the error: it shows where the value moved. Write one sentence in a comment explaining it in your own words, then fix the code with <code>.clone()</code>.</p>`,
quiz:{q:"Why does this fail to compile?",code:String.raw`let a = String::from("hi");
let b = a;
println!("{}", a);`,opts:["Text can't be printed with {}","a moved into b, so a can't be used any more","b was never used"],a:1,
why:"After let b = a; the String belongs to b. Using a gives the error \"borrow of moved value\"."},
fill:{q:"Fill the blank so both variables stay usable.",code:String.raw`let a = String::from("hi");
let b = a.____();
println!("{} {}", a, b);`,a:["clone"],why:"a.clone() makes a separate copy, so a keeps its own String."}},

{id:"clone-copy",num:"4.3",title:"Clone and Copy",mins:12,
explain:`<p>In lesson 4.2, <code>let s2 = s1;</code> <b>moved</b> a <code>String</code>, and <code>s1</code> became unusable. But <code>let y = x;</code> with a number leaves both <code>x</code> and <code>y</code> usable. Why the difference?</p>
<h3>Copy: cheap things are copied automatically</h3>
<p>Numbers, <code>bool</code> and <code>char</code> are small and live entirely on the stack. Copying one is as cheap as writing a phone number on a second sticky note. So Rust just copies them, and both variables keep their own value. Types that behave like this are called <b>Copy</b> types.</p>
<h3>Clone: big things are copied only when you ask</h3>
<p>A <code>String</code> has text in the warehouse (the heap). Copying it means asking for new space and copying every byte, like photocopying a whole book. That can be slow, so Rust never does it behind your back. If you want a copy, you say so: <code>.clone()</code>. Now the cost is visible in your code.</p>
<div class="note"><p><b>Back to the house key.</b> A number is like a phone number: tell it to a friend and you both know it. A <code>String</code> is like a key: give it away and it's gone, unless you go to the shop and cut a copy (<code>.clone()</code>).</p></div>
<h3>Functions take ownership too</h3>
<p>Passing a <code>String</code> into a function works like <code>let</code>: the value <b>moves</b> into the function's parameter. When the function ends, the value is cleaned up. So after <code>shout(word)</code>, <code>word</code> is gone from <code>main</code>.</p>
<p>To keep yours, you can send a clone: <code>shout(word.clone())</code>. That works, but cloning everywhere wastes time and memory. Module 5 shows the better way: <b>lending</b> the value instead of giving it away.</p>`,
code:String.raw`fn shout(text: String) {
    println!("{}!", text.to_uppercase());
}   // text is cleaned up here

fn main() {
    // Copy: numbers are copied, both stay usable
    let x = 10;
    let y = x;
    println!("x = {}, y = {}", x, y);

    // Move: giving a String to a function moves it
    let word = String::from("hello");
    shout(word.clone());   // send a copy, keep the original
    shout(word.clone());   // and another copy
    shout(word);           // send the original itself
    // println!("{}", word);  // error: word has moved away
}`,out:"x = 10, y = 10  /  HELLO!  /  HELLO!  /  HELLO!",
task:`<p>Write a function <code>fn greet(name: String)</code> that prints "Hello, NAME". In <code>main</code>, call it twice with the same <code>String</code>, using <code>.clone()</code> the first time. Then remove the <code>.clone()</code> and read the error: it says "value used here after move" and points at both calls.</p>`,
quiz:{q:"Does this compile?",code:String.raw`let a = 5;
let b = a;
println!("{} {}", a, b);`,opts:["No: a moved into b","Yes: integers are Copy, so b gets its own copy and a stays usable","Only with a.clone()"],a:1,
why:"Whole numbers are Copy types. let b = a; copies the value and both variables stay usable."},
fill:{q:"Keep name usable after the first call.",code:String.raw`fn print_it(s: String) {
    println!("{}", s);
}

let name = String::from("Ada");
print_it(name.____());
print_it(name);`,a:["clone"],why:"name.clone() sends a copy, so the original is still there for the second call."}}

);
