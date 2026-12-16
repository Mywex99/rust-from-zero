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
task:`<p>Write <code>fn count_letters(s: &amp;String) -&gt; usize</code> yourself, without looking. Call it on a word, then print the word <i>after</i> the call to prove it is still yours. Now remove the <code>&amp;</code> in both places and read what the compiler says.</p>`,
quiz:{q:"After count_letters(&word), can main still use word?",code:"",opts:["No, the function now owns it","Yes, it was only borrowed, so main still owns it","Only if you call .clone() first"],a:1,
why:"&word lends the value. Ownership never left main."},
fill:{q:"Borrow word instead of moving it.",code:String.raw`fn count_letters(s: &String) -> usize { s.len() }

let word = String::from("crab");
let n = count_letters(____word);
println!("{} {}", word, n);`,a:["&"],why:"count_letters(&word) lends word, so it is still yours afterwards."}},

{id:"mut-refs",num:"5.2",title:"Mutable references",mins:14,
explain:`<p>A plain reference, <code>&amp;</code>, lets a function <b>look</b> at your value. Sometimes you want it to <b>change</b> the value too, without taking it away from you. That needs a <b>mutable reference</b>: <code>&amp;mut</code>.</p>
<p>Three places have to agree that changing is allowed:</p>
<ul><li>the variable itself: <code>let mut message</code></li>
<li>the function's parameter: <code>s: &amp;mut String</code></li>
<li>the call: <code>add_excitement(&amp;mut message)</code></li></ul>
<p>This looks like a lot of typing, but it means that anyone reading <code>main</code> can see, right at the call, that the function may change <code>message</code>. No surprises.</p>
<h3>The rule: many readers or one writer</h3>
<p>At any moment, a value can have <b>either</b> any number of <code>&amp;</code> references (readers), <b>or</b> exactly one <code>&amp;mut</code> reference (a writer). Never both at once.</p>
<div class="note"><p><b>Think of a whiteboard in a meeting.</b> Any number of people can read it at the same time. But while someone is writing on it, nobody else should be writing too, and nobody should copy down a sentence that is only half finished.</p></div>
<p>This rule stops a whole family of bugs, where one part of a program changes data while another part is in the middle of reading it. In many languages those bugs show up only sometimes, which makes them very hard to find. In Rust they don't compile. The error says <i>cannot borrow as mutable more than once at a time</i>.</p>
<p>A borrow lasts only until the reference is used for the last time. So once you're done with one <code>&amp;mut</code>, you can make another.</p>`,
code:String.raw`fn add_excitement(s: &mut String) {
    s.push_str("!");   // change the borrowed String
}

fn main() {
    let mut message = String::from("I like Rust");
    add_excitement(&mut message);
    add_excitement(&mut message);
    println!("{}", message);   // still ours, now changed

    // Two writers at the same time are not allowed.
    // Remove the // on the next three lines to see the error:
    // let a = &mut message;
    // let b = &mut message;
    // a.push_str("?");
}`,out:"I like Rust!!",
task:`<p>Write <code>fn shout(s: &amp;mut String)</code> that adds <code>"!"</code> to the end. Call it twice and print the result. Then make the double-borrow error happen on purpose: take two <code>&amp;mut</code> references to the same <code>String</code> and use the first one after making the second. Read the error and fix it by finishing with the first before making the second.</p>`,
quiz:{q:"Why won't this compile?",code:String.raw`let mut s = String::from("hi");
let a = &mut s;
let b = &mut s;
a.push_str("!");`,opts:["push_str can't be used on a reference","There are two writers (&mut) to s at the same time, and a is still used after b is made","s should not be mut"],a:1,
why:"Only one &mut borrow can be active at a time. a is still in use when b is created."},
fill:{q:"Lend t so the function may change it.",code:String.raw`fn add_bang(s: &mut String) {
    s.push_str("!");
}

let mut t = String::from("hi");
add_bang(____ t);`,a:["&mut"],why:"add_bang(&mut t) lends t with permission to change it."}},

{id:"slices",num:"5.3",title:"Slices",mins:14,
explain:`<p>Often you want just <b>part</b> of something: the first word of a sentence, or the middle three scores in a list. You could copy that part into a new value, but there's a cheaper way: a <b>slice</b>, a reference to a section of the original.</p>
<pre class="rs">let sentence = String::from("hello world");
let hello = &amp;sentence[0..5];
let world = &amp;sentence[6..11];</pre>
<p><code>[0..5]</code> is a range, like the ones you used with <code>for</code>: from position 0 up to, but not including, 5. Positions start counting at 0. Nothing is copied; <code>hello</code> just points at the first five letters of <code>sentence</code>.</p>
<div class="note"><p><b>Think of a highlighter pen.</b> A slice doesn't cut words out of the page. It marks a stretch of text that is still on the page, still owned by whoever owns the page.</p></div>
<p>Shortcuts: <code>[..5]</code> means from the start, <code>[6..]</code> means to the end, and <code>[..]</code> means all of it.</p>
<h3>&amp;str, the string slice</h3>
<p>The type of a string slice is <code>&amp;str</code>. You've used it all along: every string literal like <code>"crab"</code> is a <code>&amp;str</code>. That's why functions that only read text usually take <code>&amp;str</code> instead of <code>&amp;String</code>: they then accept a literal, a slice, or a whole <code>String</code> (with <code>&amp;</code>).</p>
<h3>Slices of lists</h3>
<p>The same works for other lists. <code>let scores = [10, 20, 30, 40, 50];</code> is an <b>array</b>: a fixed row of values. <code>&amp;scores[1..4]</code> is a slice holding 20, 30 and 40. Its type is <code>&amp;[i32]</code>.</p>
<p>In the example, <code>{:?}</code> inside <code>println!</code> prints the whole list with its brackets. Lesson 6.3 explains how that works.</p>
<p>One warning: string positions count <b>bytes</b>, not letters. For plain English text that's the same thing. Letters like é or emoji take more than one byte, and slicing through the middle of one stops the program. Lesson 8.2 deals with that.</p>`,
code:String.raw`fn first_word(s: &str) -> &str {
    for (i, c) in s.char_indices() {   // each character and its position
        if c == ' ' {
            return &s[..i];            // everything before the space
        }
    }
    s   // no space found: the whole text is one word
}

fn main() {
    let sentence = String::from("hello wide world");
    println!("{}", &sentence[0..5]);
    println!("{}", &sentence[6..10]);
    println!("first word: {}", first_word(&sentence));
    println!("first word: {}", first_word("crab"));

    let scores = [10, 20, 30, 40, 50];
    let middle = &scores[1..4];
    println!("middle scores: {:?}", middle);
}`,out:"hello  /  wide  /  first word: hello  /  first word: crab  /  middle scores: [20, 30, 40]",
task:`<p>Read <code>first_word</code> in the example until each line makes sense: <code>char_indices</code> hands over every character together with its position.</p>
<p>Then write <code>fn last_word(s: &amp;str) -&gt; &amp;str</code>. Hint: keep a <code>mut</code> variable <code>start</code>, set to 0. Every time you see a space at position <code>i</code>, set <code>start = i + 1</code>. At the end, return <code>&amp;s[start..]</code>.</p>`,
quiz:{q:"What does this print?",code:String.raw`let s = "rustacean";
println!("{}", &s[0..4]);`,opts:["rust","rusta","usta"],a:0,
why:"0..4 covers positions 0, 1, 2 and 3: r, u, s, t."},
fill:{q:"Slice the first three letters.",code:String.raw`let word = String::from("crabby");
let part = &word[____];
println!("{}", part);`,a:["0..3","..3"],why:"0..3 (or ..3) covers positions 0, 1 and 2, giving \"cra\"."}}

);
