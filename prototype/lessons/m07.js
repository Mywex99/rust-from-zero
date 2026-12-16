// Module 7: Enums and pattern matching
(window.LESSONS=window.LESSONS||[]).push(

{id:"enums",num:"7.1",title:"Enums",mins:14,
explain:`<p>A struct says "a book has a title <b>and</b> an author <b>and</b> pages". Sometimes you need the opposite: a value that is <b>one of</b> several kinds. A traffic light is red <b>or</b> yellow <b>or</b> green. A shape is a circle <b>or</b> a square. That's an <b>enum</b> (short for enumeration: a list of possibilities).</p>
<pre class="rs">enum Light {
    Red,
    Yellow,
    Green,
}</pre>
<p>Each possibility is a <b>variant</b>. You name one with the enum's name, two colons and the variant: <code>Light::Red</code>. A variable of type <code>Light</code> always holds exactly one of the three, never something else and never "nothing".</p>
<div class="note"><p><b>Think of a multiple-choice box on a form.</b> "Size: small / medium / large." You tick exactly one, and you can't write in "enormous".</p></div>
<h3>Variants can carry data</h3>
<p>A circle needs a radius. A rectangle needs a width and a height. Each variant can hold its own values, written in brackets:</p>
<pre class="rs">enum Shape {
    Circle(f64),
    Square(f64),
    Rectangle(f64, f64),
}</pre>
<p>Now <code>Shape::Circle(1.0)</code> is a circle with radius 1, and <code>Shape::Rectangle(2.0, 5.0)</code> is a 2 by 5 rectangle. Different variants, one type.</p>
<p>To work out an area, you need to ask "which kind of shape is this?" and get at the numbers inside. That's what <code>match</code> does, which you saw in the guessing game. The example uses it; the next lesson explains it fully.</p>
<p>The example also uses an array of shapes and <code>for shape in &amp;shapes</code>, which goes through the array lending you one shape at a time.</p>`,
code:String.raw`enum Shape {
    Circle(f64),          // radius
    Square(f64),          // side length
    Rectangle(f64, f64),  // width, height
}

fn area(shape: &Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.14159 * r * r,
        Shape::Square(side) => side * side,
        Shape::Rectangle(w, h) => w * h,
    }
}

fn main() {
    let shapes = [Shape::Circle(1.0), Shape::Square(3.0), Shape::Rectangle(2.0, 5.0)];
    for shape in &shapes {
        println!("area: {}", area(shape));
    }
}`,out:"area: 3.14159  /  area: 9  /  area: 10",
task:`<p>Add a fourth variant, <code>Triangle(f64, f64)</code> for base and height. Run the code before changing <code>area</code>: the compiler tells you that <code>match</code> doesn't handle triangles yet. Add the missing arm (a triangle's area is base times height divided by 2) and add a triangle to the array.</p>`,
quiz:{q:"A coffee can be small, medium or large. Which fits best?",code:"",opts:["A struct with three fields","An enum with three variants","Three separate bool variables"],a:1,
why:"The coffee is exactly one of the sizes. \"One of several kinds\" is what an enum describes."},
fill:{q:"Make a square with side 2.",code:String.raw`enum Shape {
    Circle(f64),
    Square(f64),
}

let s = Shape::____(2.0);`,a:["Square"],why:"Shape::Square(2.0) is the Square variant holding the side length 2."}},

{id:"match",num:"7.2",title:"match",mins:15,
explain:`<p><code>match</code> takes a value, compares it with a list of <b>patterns</b>, and runs the code for the first one that fits.</p>
<pre class="rs">match light {
    Light::Red =&gt; println!("Stop"),
    Light::Yellow =&gt; println!("Get ready"),
    Light::Green =&gt; println!("Go"),
}</pre>
<p>Each line is an <b>arm</b>: a pattern, then <code>=&gt;</code>, then the code to run. Arms are separated by commas. If an arm needs several lines, wrap them in <code>{ }</code>.</p>
<div class="note"><p><b>Think of a coin-sorting machine.</b> A coin rolls past a row of slots and drops into the first one it fits. <code>match</code> tries the arms from top to bottom the same way.</p></div>
<h3>The compiler checks every case</h3>
<p>A <code>match</code> must cover <b>every</b> possible value. Forget <code>Light::Yellow</code> and the program won't compile: the error says <i>non-exhaustive patterns</i> and names the missing one. When you add a new variant to an enum later, the compiler shows you every <code>match</code> that needs updating. In big programs this is a huge help.</p>
<h3>Catching the rest with _</h3>
<p>When you match a number, you can't list every possible number. The pattern <code>_</code> means "anything else" and goes last. Patterns can also be several values joined with <code>|</code> ("or"), or a range like <code>4..=9</code>.</p>
<h3>Taking data out</h3>
<p>When a variant carries data, the pattern can give it a name, as in <code>Shape::Circle(r) =&gt; ...</code> from the last lesson. Inside that arm, <code>r</code> is the radius.</p>
<p>Like <code>if</code>, a <code>match</code> gives back a value, so a method can simply <i>be</i> one <code>match</code>. In the example, <code>for _ in 0..4</code> repeats four times; the <code>_</code> says we don't need the counter.</p>`,
code:String.raw`#[derive(Debug)]
enum Light {
    Red,
    Yellow,
    Green,
}

impl Light {
    fn next(&self) -> Light {
        match self {
            Light::Red => Light::Green,
            Light::Green => Light::Yellow,
            Light::Yellow => Light::Red,
        }
    }

    fn seconds(&self) -> u32 {
        match self {
            Light::Red => 30,
            Light::Yellow => 3,
            Light::Green => 25,
        }
    }
}

fn describe(n: i32) {
    match n {
        0 => println!("{}: none", n),
        1 | 2 | 3 => println!("{}: a few", n),
        4..=9 => println!("{}: several", n),
        _ => println!("{}: lots", n),
    }
}

fn main() {
    let mut light = Light::Red;
    for _ in 0..4 {
        println!("{:?} for {} seconds", light, light.seconds());
        light = light.next();
    }

    describe(0);
    describe(2);
    describe(7);
    describe(100);
}`,out:"Red for 30 seconds  /  Green for 25 seconds  /  Yellow for 3 seconds  /  Red for 30 seconds  /  0: none  /  2: a few  /  7: several  /  100: lots",
task:`<p>Add a variant <code>Off</code> to <code>Light</code>. Run the code and read the errors: the compiler lists both <code>match</code>es that no longer cover every case. Decide what <code>Off</code> should do (maybe <code>next()</code> stays <code>Off</code>, for 0 seconds) and fix both.</p>`,
quiz:{q:"What happens if you delete the Light::Yellow arm from next()?",code:"",opts:["Yellow lights stay yellow forever","The program crashes when the light is yellow","The compiler stops: the match no longer covers every variant"],a:2,
why:"match must be exhaustive. The compiler reports the missing pattern Light::Yellow before the program can run."},
fill:{q:"Fill in the pattern that catches every other number.",code:String.raw`let n = 42;
match n {
    1 => println!("one"),
    2 => println!("two"),
    ____ => println!("something else"),
}`,a:["_"],why:"_ matches any value, so it catches everything the arms above did not."}},

{id:"option",num:"7.3",title:"Option instead of null",mins:15,
explain:`<p>Sometimes a value might simply not be there. You search a list for a number that isn't in it. A user leaves the "nickname" box empty. Many languages use a special value called <b>null</b> for "nothing here". The trouble is that any variable might secretly be null, and using one by accident crashes the program. It's one of the most common bugs in software.</p>
<p>Rust has no null. Instead, "maybe a value" is its own type, an enum called <code>Option</code>:</p>
<pre class="rs">enum Option&lt;T&gt; {
    Some(T),
    None,
}</pre>
<p>The <code>&lt;T&gt;</code> means "any type goes here": <code>Option&lt;usize&gt;</code> is "maybe a position", <code>Option&lt;String&gt;</code> is "maybe some text". (Module 10 explains <code>&lt;T&gt;</code>.) A value is either <code>Some(...)</code> with something inside, or <code>None</code>. <code>Option</code>, <code>Some</code> and <code>None</code> are so common that you can use them without any <code>use</code> line.</p>
<div class="note"><p><b>Think of a parcel.</b> An <code>Option</code> is a box that may or may not have something in it. You can't use what's inside without opening the box and checking first. Rust won't let you forget to check.</p></div>
<h3>Opening the box</h3>
<ul><li><code>match</code> with a <code>Some(x)</code> arm and a <code>None</code> arm handles both cases.</li>
<li><code>if let Some(x) = value { ... }</code> is a shorter form when you only care about the <code>Some</code> case. You can add an <code>else</code>.</li>
<li><code>value.unwrap_or(fallback)</code> gives the inside if there is one, or the fallback if it's <code>None</code>.</li></ul>
<p>You'll also see <code>.unwrap()</code>, which takes the value out and <b>crashes</b> if it's <code>None</code>. Avoid it for now; lesson 9.1 explains when it's acceptable.</p>`,
code:String.raw`fn find_index(list: &[i32], target: i32) -> Option<usize> {
    for i in 0..list.len() {
        if list[i] == target {
            return Some(i);   // found: here is the position
        }
    }
    None   // looked everywhere, it's not there
}

fn main() {
    let numbers = [3, 9, 15, 21, 42];

    match find_index(&numbers, 15) {
        Some(i) => println!("15 is at position {}", i),
        None => println!("15 is not in the list"),
    }

    if let Some(i) = find_index(&numbers, 99) {
        println!("99 is at position {}", i);
    } else {
        println!("99 is not in the list");
    }

    let nickname: Option<&str> = None;
    println!("Hello, {}!", nickname.unwrap_or("friend"));
}`,out:"15 is at position 2  /  99 is not in the list  /  Hello, friend!",
task:`<p>Write <code>fn first_even(list: &amp;[i32]) -&gt; Option&lt;i32&gt;</code> that returns the first even number in the list, or <code>None</code> if there isn't one. Test it with <code>[1, 3, 8, 5]</code> and with <code>[1, 3, 5]</code>, printing the result with a <code>match</code> each time.</p>`,
quiz:{q:"What does find_index(&[1, 2, 3], 5) return?",code:"",opts:["0","None","Some(5)"],a:1,
why:"5 is not in the list, so the loop finishes and the function returns None."},
fill:{q:"Return the position wrapped in the right variant.",code:String.raw`fn find(list: &[i32], target: i32) -> Option<usize> {
    for i in 0..list.len() {
        if list[i] == target {
            return ____(i);
        }
    }
    None
}

println!("{:?}", find(&[5, 6], 6));`,a:["Some"],why:"Some(i) puts the found position inside the Option."}}

);
