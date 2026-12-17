
const pages=[
["My Upe","The year 2026 gave me twelve more months of loving you, and I want to thank God for each one.",""],
["January","Another new year that also ushered your birthday anniversary, and I was still grateful to be walking into it with you.","Father, thank You for another year together."],
["February","If February is called the month of love. With you, every month is February then.","Thank You, Lord, for teaching me to love her better."],
["March","You are my calm when life gets loud.","Thank You Lord for peace, and for the woman who carries it."],
["April","Your smile still does something to me that I can’t explain.","Thank You Lord for this joy that keeps rising."],
["May","I’m grateful for your heart, how it gives and how it cares.","Thank You Lord for every kindness You placed in her."],
["June","Halfway through the year, and all the way sure about you.","Thank You Lord for keeping us this far."],
["July","On the easy days and the other days, I choose you.","Thank You Lord for grace when we needed it."],
["August","You make me want to be a better man.","Thank You Lord for growing us, patiently."],
["September","When I picture home, I see your face.","Thank You Lord for a love that feels safe."],
["October","I pray for you, for your dreams, your health and your happiness.","Lord, keep her and favour her always."],
["November","There is so much to be thankful for, and you are at the top of my list.","Thank You Lord for giving me Upe."],
["December","We made it till now. God has been faithful to us.","Every month, every day: thank You, Lord."],
["2027","As we approach 2027, this is the year we finally get married. The waiting turns into vows, and “my woman” becomes my wife.","Father, go before us. Build our home and be the centre of it."],
["I love you, Upe","I thank God for yesterday with you, and I can’t wait for forever.","Yours, always."]
];


// PHOTOS: Put a folder called "photos" beside index.html.

const photos=[
    "cover",
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
    "2027",
    "forever"
].map(name=>[`photos/${name}.jpg`,"50% 30%"]);


const skies=[
    "#e0637c",
    "#4a78c2",
    "#d4527a",
    "#3f9c8f",
    "#c98a3d",
    "#8a62c4",
    "#2f8fb5",
    "#d9694f",
    "#5d9a58",
    "#b5679b",
    "#4f6bb0",
    "#c2713f",
    "#b8404f",
    "#e08a52",
    "#c94f7c"
];


const $=id=>document.getElementById(id);

let i=0;
let busy=false;
let layer=0;


// Create progress bars.

pages.forEach(()=>$("bars").append(document.createElement("i")));


function render(){

    const [t,m,g]=pages[i];

    const c=$("content");

    c.textContent="";

    [["h1",t],["p",m],["p",g,"thanks"]].forEach(([tag,text,cls])=>{

        if(!text)return;

        const e=document.createElement(tag);

        e.textContent=text;

        if(cls)e.className=cls;

        c.append(e);

    });


    $("page").scrollTop=0;


    [...$("bars").children].forEach((b,n)=>
        b.classList.toggle("done",n<=i)
    );


    const d=$("bg").children;

    layer^=1;

    const [src,focus]=photos[i];

    d[layer].style.background=
        `url("${src}") ${focus}/cover, radial-gradient(circle at 70% 25%,#ffe3c4,${skies[i]} 38%,#14213d 85%)`;

    d[layer].classList.add("on");

    d[layer^1].classList.remove("on");


    $("back").hidden=i===0;

    $("next").textContent=
        i===0?"Open":i===pages.length-1?"Read again":"Next";

}


function go(n){

    if(busy||n<0)return;

    busy=true;

    $("page").classList.add("out");

    setTimeout(()=>{

        i=n%pages.length;

        render();

        $("page").classList.remove("out");

        busy=false;

    },350);

}


// Navigation buttons.

$("next").onclick=()=>go(i+1);

$("back").onclick=()=>go(i-1);


// Keyboard navigation.

addEventListener("keydown",e=>{

    if(e.key==="ArrowRight")go(i+1);

    if(e.key==="ArrowLeft")go(i-1);

});


// Mobile swipe navigation.

let x=null;
let y=null;

addEventListener("touchstart",e=>{

    x=e.touches[0].clientX;

    y=e.touches[0].clientY;

},{passive:true});


addEventListener("touchend",e=>{

    if(x===null)return;

    const dx=e.changedTouches[0].clientX-x;

    const dy=e.changedTouches[0].clientY-y;

    x=null;

    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)){

        go(dx<0?i+1:i-1);

    }

},{passive:true});


// Load the first page.

render();
