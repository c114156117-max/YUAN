const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

card.style.background = `
radial-gradient(
circle at ${x}px ${y}px,
rgba(56,189,248,.3),
#111827
)
`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="#111827";

});

});