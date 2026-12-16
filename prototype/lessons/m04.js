// Module 4: Ownership
(window.LESSONS=window.LESSONS||[]).push(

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
quiz:{q:"Why does this fail to compile?",code:String.raw`let a = String::from("hi");
let b = a;
println!("{}", a);`,opts:["Text can't be printed with {}","a moved into b, so a can't be used any more","b was never used"],a:1,
why:"After let b = a; the String belongs to b. Using a gives the error \"borrow of moved value\"."},
fill:{q:"Fill the blank so both variables stay usable.",code:String.raw`let a = String::from("hi");
let b = a.____();
println!("{} {}", a, b);`,a:["clone"],why:"a.clone() makes a separate copy, so a keeps its own String."}}

);
