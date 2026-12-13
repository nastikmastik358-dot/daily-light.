const cards = [
  {category:"Self Love", quote:"You are allowed to begin again.", message:"Your next chapter can start with one small, kind choice.", reflection:"What is one thing you can give yourself permission to try?"},
  {category:"Confidence", quote:"You don't need permission to believe in yourself.", message:"Let your choices be guided by what matters to you, not by the fear of getting everything perfect.", reflection:"Where could you back yourself today?"},
  {category:"Growth", quote:"Small steps are still forward movement.", message:"Progress is often quiet. Give yourself credit for showing up and trying.", reflection:"What is one small step that would make today feel meaningful?"},
  {category:"Inner Peace", quote:"You can pause without falling behind.", message:"A slower moment can help you return to what matters with more clarity.", reflection:"What can wait, so you can make room to breathe?"},
  {category:"Abundance", quote:"Notice what is already growing.", message:"There may be more possibilities around you than you can see from where you stand today.", reflection:"What opportunity, however small, can you appreciate?"},
  {category:"Self Love", quote:"Speak to yourself like someone worth caring for.", message:"You deserve patience while you learn, change and find your way.", reflection:"What would a kinder inner voice say right now?"},
  {category:"Confidence", quote:"Your voice deserves a place in the room.", message:"You can be thoughtful and still be clear about what you need.", reflection:"What is one thing you would like to express honestly?"},
  {category:"Growth", quote:"You are a work in progress, not a problem to solve.", message:"You can keep learning without treating yourself as unfinished or unworthy.", reflection:"What have you learned about yourself recently?"},
  {category:"Inner Peace", quote:"Not every thought needs your attention.", message:"Let a passing worry be a passing worry. Return gently to the present.", reflection:"What deserves your attention more than today's noise?"},
  {category:"Abundance", quote:"Make room for possibilities.", message:"Stay curious. A new direction can begin with one question or conversation.", reflection:"What would you explore if you gave yourself permission?"},
  {category:"Self Love", quote:"Rest is part of becoming.", message:"You do not have to earn every moment of rest. Your wellbeing matters along the way.", reflection:"What would feeling cared for look like today?"},
  {category:"Confidence", quote:"You can do brave things imperfectly.", message:"Courage is not the absence of uncertainty; it is choosing a meaningful next step.", reflection:"What small brave step feels possible?"},
  {category:"Growth", quote:"Let today teach you something.", message:"You don't need a perfect plan to stay open to learning.", reflection:"What might today's challenge be teaching you?"},
  {category:"Inner Peace", quote:"You are allowed to choose calm.", message:"You can respond thoughtfully instead of reacting to every demand around you.", reflection:"What boundary could protect a little of your peace?"},
  {category:"Abundance", quote:"There is more than one way forward.", message:"When one path feels closed, give yourself time to notice another.", reflection:"What alternative have you not considered yet?"},
  {category:"Self Love", quote:"You are worthy on ordinary days, too.", message:"Your value is not measured by your productivity or your to-do list.", reflection:"How can you appreciate yourself beyond what you accomplish?"},
  {category:"Confidence", quote:"Trust the effort you have already made.", message:"Remember the skills, patience and resilience that helped you reach this point.", reflection:"What past effort are you proud you made?"},
  {category:"Growth", quote:"Begin where you are, not where you think you should be.", message:"Your real starting point is enough. Work with the day you have.", reflection:"What is manageable from exactly where you are?"},
  {category:"Inner Peace", quote:"You don't have to solve everything today.", message:"Choose the next useful thing. The rest can be approached in its own time.", reflection:"What is one thing you can set down for now?"},
  {category:"Abundance", quote:"Celebrate the good that is already here.", message:"Gratitude can help you notice support, progress and possibility in everyday life.", reflection:"What is one small good thing you might otherwise overlook?"},
  {category:"Self Love", quote:"Give yourself the patience you give others.", message:"Growth takes time. You can be honest about what you want to change and kind to yourself as you change it.", reflection:"Where could you replace criticism with encouragement?"},
  {category:"Confidence", quote:"You are allowed to take up space.", message:"Your ideas, preferences and needs matter. You can share them with care and confidence.", reflection:"Where would you like to be a little more visible?"},
  {category:"Growth", quote:"Consistency can be gentle.", message:"A sustainable rhythm often matters more than an intense start.", reflection:"What tiny habit could support the person you want to become?"},
  {category:"Inner Peace", quote:"Come back to this moment.", message:"Notice what is here now. You can meet the next moment when it arrives.", reflection:"What can you see, hear or appreciate in this moment?"},
  {category:"Abundance", quote:"Let yourself receive support.", message:"You do not have to do everything alone. Accepting help can be a strength.", reflection:"What support could you ask for or welcome?"},
  {category:"Self Love", quote:"Your journey does not need to look like anyone else's.", message:"Move at a pace that respects your real life, values and needs.", reflection:"What would progress look like on your own terms?"},
  {category:"Confidence", quote:"You can learn as you go.", message:"Not knowing everything yet does not mean you are not ready to begin.", reflection:"What would you try if learning were part of the plan?"},
  {category:"Growth", quote:"Make today a little more intentional.", message:"One thoughtful choice can shift the direction of an ordinary day.", reflection:"What do you want to make space for today?"},
  {category:"Inner Peace", quote:"Release the need to have every answer.", message:"Clarity can arrive gradually. Give yourself room to think, rest and adjust.", reflection:"Which question can remain unanswered for now?"},
  {category:"Abundance", quote:"There is room for good things to find you.", message:"Stay open to connection, ideas and opportunities, while taking practical steps toward what matters.", reflection:"What possibility would you like to stay open to?"}
];

const $ = (id) => document.getElementById(id);
let currentCard = cards[0];
let currentIndex = 0;
let saved = [];
let showingSaved = false;

function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}
function dailyIndex() {
  const now = new Date();
  return (dayOfYear(now) - 1) % cards.length;
}
function displayCard(card, index) {
  currentCard = card;
  currentIndex = index;
  $("categoryLabel").textContent = card.category.toUpperCase();
  $("quote").textContent = card.quote;
  $("message").textContent = card.message;
  $("reflection").textContent = card.reflection;
  $("cardNumber").textContent = `${String(index + 1).padStart(2,"0")} / ${cards.length}`;
  $("saveButton").innerHTML = `${saved.some(x => x.quote === card.quote) ? "♥" : "♡"} <span>${saved.some(x => x.quote === card.quote) ? "Saved" : "Save"}</span>`;
}
function showDaily() {
  showingSaved = false;
  $("sectionTitle").textContent = "A little light for today.";
  $("dateLabel").textContent = new Intl.DateTimeFormat(undefined,{weekday:"long",month:"long",day:"numeric"}).format(new Date()).toUpperCase();
  const idx = dailyIndex();
  displayCard(cards[idx], idx);
  $("favoritesToggle").textContent = "♡";
}
function showNext() {
  const selected = $("categorySelect").value;
  const pool = cards.map((c,i)=>({card:c,index:i})).filter(x => selected === "All" || x.card.category === selected);
  const currentPoolPos = pool.findIndex(x => x.index === currentIndex);
  const next = pool[(currentPoolPos + 1) % pool.length];
  displayCard(next.card, next.index);
  $("status").textContent = "A fresh thought for you.";
}
async function loadSaved() {
  const data = await chrome.storage.local.get({savedCards:[]});
  saved = data.savedCards;
}
async function toggleSave() {
  const exists = saved.some(x => x.quote === currentCard.quote);
  saved = exists ? saved.filter(x => x.quote !== currentCard.quote) : [...saved, currentCard];
  await chrome.storage.local.set({savedCards:saved});
  displayCard(currentCard,currentIndex);
  $("status").textContent = exists ? "Removed from saved cards." : "Saved for another moment.";
}
function toggleSavedView() {
  if (!showingSaved) {
    showingSaved = true;
    $("sectionTitle").textContent = "Your saved reminders.";
    $("dateLabel").textContent = "A COLLECTION FOR YOU";
    $("favoritesToggle").textContent = "←";
    if (!saved.length) {
      displayCard({category:"Your collection",quote:"Keep the words that speak to you.",message:"Save a daily card and it will be waiting here whenever you need it.",reflection:"Which reminder would you like to carry with you?"},0);
      $("cardNumber").textContent = "♡";
    } else displayCard(saved[saved.length-1], cards.findIndex(c=>c.quote===saved[saved.length-1].quote) >= 0 ? cards.findIndex(c=>c.quote===saved[saved.length-1].quote) : 0);
    $("status").textContent = `${saved.length} saved card${saved.length===1?"":"s"}.`;
  } else showDaily();
}
async function shareCard() {
  const text = `${currentCard.quote}\n\n${currentCard.message}\n\nA moment to reflect: ${currentCard.reflection}\n\n— Daily Light`;
  if (navigator.share) {
    try { await navigator.share({title:"Daily Light",text}); } catch (_) {}
  } else {
    await navigator.clipboard.writeText(text);
    $("status").textContent = "Card copied. Ready to share!";
  }
}
$("nextButton").addEventListener("click",showNext);
$("saveButton").addEventListener("click",toggleSave);
$("shareButton").addEventListener("click",shareCard);
$("favoritesToggle").addEventListener("click",toggleSavedView);
$("categorySelect").addEventListener("change",showNext);
(async function init(){ await loadSaved(); showDaily(); })();
