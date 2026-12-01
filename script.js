const pages = [...document.querySelectorAll(".page")];
const ambient = document.getElementById("ambient");
const sparkles = document.getElementById("sparkles");
let noCount = 0;
let giftOpened = false;

function showPage(number) {
  pages.forEach((page, index) => {
    page.classList.toggle("active", index === number - 1);
    page.setAttribute("aria-hidden", index !== number - 1 ? "true" : "false");
  });
  window.scrollTo({top: 0, behavior: "smooth"});
}

function floatingHeart() {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = Math.random() > .45 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 22}px`;
  heart.style.animationDuration = `${8 + Math.random() * 8}s`;
  ambient.appendChild(heart);
  setTimeout(() => heart.remove(), 17000);
}
function sparkle() {
  const star = document.createElement("span");
  star.className = "sparkle";
  star.textContent = Math.random() > .5 ? "✦" : "·";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 2}s`;
  sparkles.appendChild(star);
  setTimeout(() => star.remove(), 4500);
}
setInterval(floatingHeart, 850);
setInterval(sparkle, 650);
for (let i=0;i<10;i++) setTimeout(floatingHeart, i*180);

function burst(count=28) {
  const symbols = ["♥","♡","✦","✨","💗"];
  for(let i=0;i<count;i++){
    const bit=document.createElement("span");
    bit.className="confetti";
    bit.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    bit.style.left=`${42+Math.random()*16}%`;
    bit.style.top=`${35+Math.random()*25}%`;
    bit.style.setProperty("--dx",`${(Math.random()-.5)*window.innerWidth*.9}px`);
    bit.style.setProperty("--dy",`${-80-Math.random()*window.innerHeight*.55}px`);
    bit.style.animationDelay=`${Math.random()*.25}s`;
    document.body.appendChild(bit);
    setTimeout(()=>bit.remove(),2300);
  }
}

document.getElementById("start-btn").addEventListener("click",()=>showPage(2));

const giftButton=document.getElementById("gift-button");
const giftReveal=document.getElementById("gift-reveal");
giftButton.addEventListener("click",()=>{
  if(giftOpened) return;
  giftOpened=true;
  giftButton.classList.add("opening");
  burst(42);
  setTimeout(()=>{
    giftButton.classList.add("hidden");
    giftReveal.classList.remove("hidden");
    giftReveal.scrollIntoView({behavior:"smooth",block:"center"});
  },650);
});
document.getElementById("gift-next").addEventListener("click",()=>showPage(3));

const questionTitle=document.getElementById("question-title");
const answerButtons=document.getElementById("answer-buttons");
const noButton=document.getElementById("no-btn");
const yesButton=document.getElementById("yes-btn");
const avatarStage=document.getElementById("avatar-stage");
const questionHint=document.getElementById("question-hint");
const finalReveal=document.getElementById("final-reveal");

function showFinalLove(){
  answerButtons.classList.add("hidden");
  avatarStage.classList.add("hidden");
  questionHint.classList.add("hidden");
  questionTitle.classList.add("hidden");
  finalReveal.classList.remove("hidden");
  burst(55);
}
yesButton.addEventListener("click",showFinalLove);

noButton.addEventListener("click",()=>{
  noCount++;
  if(noCount===1){
    questionTitle.textContent="Don't leave me please 🥺...";
    avatarStage.classList.add("sad");
    document.getElementById("girl-mood").textContent="🥺";
    document.getElementById("girl-person").classList.add("mood-sad");
    questionHint.textContent="Look at my tiny sad face… 🥹";
    burst(9);
  } else {
    questionTitle.textContent="You have no options, choose YES 😁😤";
    questionHint.textContent="Hehe… only one button left for you! 💗";
    noButton.classList.add("hidden");
    avatarStage.classList.remove("sad");
    document.getElementById("girl-mood").textContent="😤";
    document.getElementById("girl-person").classList.remove("mood-sad");
    document.getElementById("girl-person").classList.add("mood-determined");
    burst(15);
  }
});

document.getElementById("replay-btn").addEventListener("click",()=>{
  noCount=0; giftOpened=false;
  giftButton.classList.remove("opening","hidden");
  giftReveal.classList.add("hidden");
  questionTitle.textContent="Do you love me?😍";
  questionTitle.classList.remove("hidden");
  answerButtons.classList.remove("hidden");
  noButton.classList.remove("hidden");
  avatarStage.classList.remove("hidden","sad");
  document.getElementById("girl-mood").textContent="♡";
  document.getElementById("girl-person").classList.remove("mood-sad","mood-determined");
  questionHint.classList.remove("hidden");
  questionHint.textContent="Choose carefully… hehe 🙈";
  finalReveal.classList.add("hidden");
  showPage(1);
});

document.addEventListener("keydown",(event)=>{
  if(event.key==="Escape" && giftOpened && !giftReveal.classList.contains("hidden")){
    giftReveal.classList.add("hidden");
  }
});
