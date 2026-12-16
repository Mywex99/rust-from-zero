// Module 8: Collections
(window.LESSONS=window.LESSONS||[]).push(

{id:"vectors",num:"8.1",title:"Vectors",mins:15,
explain:`<p>An array like <code>[10, 20, 30]</code> has a fixed length: three slots, forever. Most real lists grow and shrink: messages arrive, tasks get done. For that Rust has the <b>vector</b>, written <code>Vec</code>.</p>
<div class="note"><p><b>An array is an egg box</b>: it always has exactly six places. <b>A vector is a shopping list</b>: you can keep adding lines, and cross them off.</p></div>
<h3>Making one</h3>
<ul><li><code>Vec::new()</code> makes an empty vector. Make it <code>mut</code> so you can add to it.</li>
<li><code>vec![1, 2, 3]</code> makes one that already holds some values.</li></ul>
<p>Every item in a vector has the same type. A list of whole numbers is a <code>Vec&lt;i32&gt;</code>, a list of words is a <code>Vec&lt;String&gt;</code>. Rust usually works the type out from what you put in.</p>
<h3>Using one</h3>
<ul><li><code>v.push(x)</code> adds <code>x</code> to the end. <code>v.pop()</code> removes the last item and gives it back as an <code>Option</code>.</li>
<li><code>v.len()</code> is how many items there are.</li>
<li><code>v[0]</code> is the first item. Positions start at 0, as with slices.</li>
<li><code>v.get(10)</code> also reads an item, but returns an <code>Option</code>: <code>None</code> if there's no item 10.</li></ul>
<p>The difference matters. <code>v[10]</code> on a five-item vector <b>crashes</b> the program. <code>v.get(10)</code> calmly says <code>None</code>. Use <code>[ ]</code> when you're sure the item exists, and <code>.get()</code> when it might not.</p>
<h3>Going through every item</h3>
<p><code>for s in &amp;scores</code> lends you each item in turn, without taking the vector away. Each <code>s</code> is a reference, a borrowed look at the item. To get the number it points to, write <code>*s</code>. The <code>*</code> means "the value this reference points at".</p>`,
code:String.raw`fn main() {
    let mut scores = Vec::new();   // an empty list
    scores.push(72);
    scores.push(95);
    scores.push(58);
    scores.push(81);
    scores.push(64);
    println!("{} scores: {:?}", scores.len(), scores);

    let mut highest = scores[0];
    let mut lowest = scores[0];
    let mut total = 0;
    for s in &scores {
        if *s > highest { highest = *s; }
        if *s < lowest { lowest = *s; }
        total += *s;
    }
    let average = total as f64 / scores.len() as f64;
    println!("highest {}, lowest {}, average {}", highest, lowest, average);

    match scores.get(10) {
        Some(s) => println!("score 10 is {}", s),
        None => println!("there is no score number 10"),
    }
}`,out:"5 scores: [72, 95, 58, 81, 64]  /  highest 95, lowest 58, average 74  /  there is no score number 10",
task:`<p>On your own computer, read 5 scores from the keyboard (as in lesson 2.4, inside a <code>for</code> loop) and <code>push</code> each one into a vector. Then print the highest, the lowest and the average.</p>
<p>Extra: vectors have ready-made helpers. Look up what <code>scores.iter().max()</code> returns, and why it's an <code>Option</code>.</p>`,
quiz:{q:"What happens when this runs?",code:String.raw`let v = vec![1, 2, 3];
println!("{}", v[5]);`,opts:["It prints 0","It prints nothing","The program crashes: there is no item 5"],a:2,
why:"Indexing past the end stops the program with \"index out of bounds\". v.get(5) would return None instead."},
fill:{q:"Add 4 to the end of the list.",code:String.raw`let mut nums = vec![1, 2, 3];
nums.____(4);
println!("{:?}", nums);`,a:["push"],why:"push adds an item to the end of a vector."}},

{id:"strings",num:"8.2",title:"Strings in depth",mins:16,
explain:`<p>You've met two kinds of text. Now it's time to see clearly how they differ, because Rust code uses both all the time.</p>
<table><thead><tr><th>Type</th><th>What it is</th><th>Think of it as</th></tr></thead><tbody>
<tr><td><code>String</code></td><td>Owned text on the heap. Can grow and change.</td><td>Your own notebook</td></tr>
<tr><td><code>&amp;str</code></td><td>A borrowed view of some text, somewhere. Read-only.</td><td>Looking at someone's page</td></tr>
</tbody></table>
<p>Going between them: <code>String::from("hi")</code> or <code>"hi".to_string()</code> makes an owned <code>String</code>. <code>&amp;my_string</code> lends it out as a <code>&amp;str</code>. A good habit: functions that only <b>read</b> text take <code>&amp;str</code>; functions that <b>make</b> new text return <code>String</code>.</p>
<h3>Building text</h3>
<ul><li><code>s.push_str("...")</code> adds text to the end, <code>s.push('!')</code> adds one character.</li>
<li><code>format!</code> works exactly like <code>println!</code>, but instead of printing, it gives you the finished <code>String</code>.</li></ul>
<h3>Why s[0] isn't allowed</h3>
<p>Text is stored as bytes, using a system called <b>UTF-8</b>. Plain English letters take one byte each. But <code>é</code> takes two, Chinese characters take three, and an emoji takes four. So <code>"héllo"</code> is 5 characters but 6 bytes.</p>
<p>If Rust let you write <code>s[1]</code>, would you get a byte or a character? Half of an <code>é</code>? Rather than guess, Rust refuses, and asks you to say what you mean:</p>
<ul><li><code>s.chars()</code> goes through the text <b>character by character</b>. <code>s.chars().count()</code> counts characters.</li>
<li><code>s.len()</code> counts <b>bytes</b>.</li></ul>
<p>Two more useful tools in the example: <code>split_whitespace()</code> gives you each word, and <code>enumerate()</code> numbers the items as you go, so <code>(i, c)</code> is "the position and the character". <code>words.join(" ")</code> glues a vector of strings back together with spaces.</p>`,
code:String.raw`fn capitalize(word: &str) -> String {
    let mut result = String::new();
    for (i, c) in word.chars().enumerate() {
        if i == 0 {
            result.push(c.to_ascii_uppercase());
        } else {
            result.push(c);
        }
    }
    result
}

fn title_case(text: &str) -> String {
    let mut words = Vec::new();
    for word in text.split_whitespace() {
        words.push(capitalize(word));
    }
    words.join(" ")
}

fn main() {
    let name = "world";                         // &str: borrowed text
    let mut greeting = String::from("hello");   // String: owned, can grow
    greeting.push_str(", ");
    greeting.push_str(name);
    println!("{}", greeting);

    let line = format!("'{}' is {} bytes long", greeting, greeting.len());
    println!("{}", line);

    let word = "héllo";
    println!("{}: {} bytes, {} characters", word, word.len(), word.chars().count());

    println!("{}", title_case("hello wide world"));
}`,out:"hello, world  /  'hello, world' is 12 bytes long  /  héllo: 6 bytes, 5 characters  /  Hello Wide World",
task:`<p>Write <code>fn initials(name: &amp;str) -&gt; String</code> that turns <code>"Ada Lovelace"</code> into <code>"A.L."</code>. Use <code>split_whitespace()</code> to get each word and <code>word.chars().next()</code> to get its first letter (it's an <code>Option</code>, so handle <code>None</code>).</p>`,
quiz:{q:"Why won't this compile?",code:String.raw`let s = String::from("hello");
let c = s[0];`,opts:["Strings can't be read at all","Text is stored as UTF-8 bytes, so a single position could be part of a character. Rust makes you choose chars() or bytes.","s must be mut"],a:1,
why:"Some characters take several bytes, so Rust doesn't allow s[0]. Use s.chars() to work with characters."},
fill:{q:"Build a String without printing it.",code:String.raw`let msg = ____!("{} + {} = {}", 2, 3, 5);
println!("{}", msg);`,a:["format"],why:"format! works like println! but gives back the String instead of printing it."}},

{id:"hashmaps",num:"8.3",title:"HashMaps",mins:15,
explain:`<p>A vector finds things by <b>position</b>: item 0, item 1. Often you want to find things by <b>name</b>: Ada's phone number, the price of an apple, how many times the word "the" appears. For that there's the <code>HashMap</code>.</p>
<p>A HashMap stores pairs: a <b>key</b> and its <b>value</b>. You give it the key, it gives you back the value, quickly, even with millions of pairs.</p>
<div class="note"><p><b>Think of a cloakroom.</b> You hand over your coat and get a numbered ticket. Later you show the ticket (the key) and get your coat (the value) straight away, without anyone searching every hook.</p></div>
<p>HashMap isn't loaded automatically, so start with <code>use std::collections::HashMap;</code>.</p>
<h3>The basics</h3>
<ul><li><code>map.insert(key, value)</code> adds a pair. If the key was already there, the old value is replaced.</li>
<li><code>map.get(key)</code> returns an <code>Option</code>: <code>Some(value)</code>, or <code>None</code> if the key isn't there.</li>
<li><code>map.contains_key(key)</code> answers yes or no. <code>map.remove(key)</code> takes a pair out.</li>
<li><code>for (key, value) in &amp;map</code> goes through every pair.</li></ul>
<p>One surprise: a HashMap keeps <b>no order</b>. Going through it with <code>for</code> can give the pairs in a different order every time the program runs. If order matters, sort the keys first.</p>
<h3>The entry API: update or create</h3>
<p>Counting things is very common: "add 1 to this word's count, or start it at 0 if it's new". The <code>entry</code> method does exactly that:</p>
<pre class="rs">let count = counts.entry(word).or_insert(0);
*count += 1;</pre>
<p><code>entry(word)</code> finds this word's place in the map. <code>or_insert(0)</code> puts in 0 if it wasn't there yet. Either way you get back a mutable reference to the count, and <code>*count += 1</code> adds one to the number it points at.</p>`,
code:String.raw`use std::collections::HashMap;

fn main() {
    // A phone book: name -> number
    let mut phone = HashMap::new();
    phone.insert("Ada", "555-0101");
    phone.insert("Linus", "555-0199");

    match phone.get("Ada") {
        Some(number) => println!("Ada: {}", number),
        None => println!("no number for Ada"),
    }
    println!("Has Grace? {}", phone.contains_key("Grace"));

    // Counting words with the entry API
    let text = "the cat saw the dog and the dog ran";
    let mut counts = HashMap::new();
    for word in text.split_whitespace() {
        let count = counts.entry(word).or_insert(0);
        *count += 1;
    }
    println!("{} different words", counts.len());

    for word in ["the", "dog", "bird"] {
        match counts.get(word) {
            Some(n) => println!("{}: {}", word, n),
            None => println!("{}: not found", word),
        }
    }
}`,out:"Ada: 555-0101  /  Has Grace? false  /  6 different words  /  the: 3  /  dog: 2  /  bird: not found",
task:`<p>Pick a sentence or a short paragraph and count how many times each word appears. Print every pair with <code>for (word, n) in &amp;counts</code>. Run it two or three times and watch the order change.</p>
<p>Extra: make <code>"The"</code> and <code>"the"</code> count as the same word with <code>word.to_lowercase()</code>. Hint: the map's keys then become <code>String</code>s.</p>`,
quiz:{q:"What does map.get(\"x\") return when \"x\" is not a key?",code:"",opts:["An empty string","None","The program crashes"],a:1,
why:"get returns an Option, so a missing key gives None."},
fill:{q:"Find or create the counter for this word.",code:String.raw`use std::collections::HashMap;

let mut counts = HashMap::new();
let word = "hi";
let count = counts.____(word).or_insert(0);
*count += 1;
println!("{:?}", counts);`,a:["entry"],why:"entry(word).or_insert(0) gives you the counter, creating it at 0 if needed."}}

);
