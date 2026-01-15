const apologyText = 
`Hey Sana meri bugoo❤️ ,

I know I hurt you, and I know it was because of my words.
No matter what the situation was, I should never have talked to you rudely.

You matter to me more than winning an argument.
Even if I was upset, even if I felt misunderstood —
I should have handled it better.

I’m genuinely sorry.
Not just for what I said, but for how it made you feel.

I don’t want distance between us.
I want us, calmly… respectfully… together.`;

let i = 0;
const speed = 35;
const textDiv = document.getElementById("text");

function typeText() {
  if (i < apologyText.length) {
    textDiv.innerHTML += apologyText.charAt(i);
    i++;
    setTimeout(typeText, speed);
  }
}

typeText();

function forgive() {
  alert("Whenever you’re ready… I’m here ❤️ on whatsapp hehe");
}

// Floating hearts generator
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}, 500);
