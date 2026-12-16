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
quiz:{q:"What happens when Rust compiles this?",code:String.raw`let score = 10;
score = 20;`,opts:["It works, and score becomes 20","The compiler stops: score is not mut, so it can't change","It works, but crashes when it runs"],a:1,
why:"Without mut, score is locked. The compiler catches it before the program ever runs."},
fill:{q:"Add one word so this compiles.",code:String.raw`let ____ total = 0;
total += 5;`,a:["mut"],why:"let mut total = 0; makes total changeable."}}

);
