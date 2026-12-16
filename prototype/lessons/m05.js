// Module 5: Borrowing and slices
(window.LESSONS=window.LESSONS||[]).push(

{id:"borrowing",num:"5.1",title:"References",mins:12,
explain:`<p>Moving a value every time you use it in a function would be annoying: you'd keep losing it. Instead you can <b>lend</b> it. In Rust this is called <b>borrowing</b>, and you write it with <code>&amp;</code> in front of the name.</p>
<p><code>&amp;word</code> means "a reference to word": permission to look at it. The function reads the value, and when it is done, <code>word</code> is still yours.</p>
<p>In the function's list of inputs, <code>s: &amp;String</code> means "s is a borrowed String, not an owned one".</p>
<div class="note"><p><b>Think of lending a book.</b> A friend can read it, but it is still your book, and you get it back. They can't throw it away or write in it.</p></div>
<p>Changing a borrowed value needs a special kind of reference, <code>&amp;mut</code>. That is lesson 5.2.</p>`,
code:String.raw`fn count_letters(s: &String) -> usize {
    s.len()               // read it, don't take it
}

fn main() {
    let word = String::from("rust");
    let n = count_letters(&word);   // lend word
    println!("{} has {} letters", word, n);   // still ours
}`,out:"rust has 4 letters",
quiz:{q:"After count_letters(&word), can main still use word?",code:"",opts:["No, the function now owns it","Yes, it was only borrowed, so main still owns it","Only if you call .clone() first"],a:1,
why:"&word lends the value. Ownership never left main."},
fill:{q:"Borrow word instead of moving it.",code:String.raw`fn count_letters(s: &String) -> usize { s.len() }

let word = String::from("crab");
let n = count_letters(____word);
println!("{} {}", word, n);`,a:["&"],why:"count_letters(&word) lends word, so it is still yours afterwards."}}

);
