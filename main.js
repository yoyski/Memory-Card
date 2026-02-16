const questionInput = document.querySelector('.js-question-input');
const answerInput = document.querySelector('.js-answer-input');
const addCardButton = document.querySelector('.js-add-cards');
const plusCardButton = document.querySelector('.js-plus-card');
const questionAndAnswer = document.querySelector('.question-and-answer');
const playCards = document.querySelector('.play-cards');
const questionCard = document.querySelector('.question-card')
const nextCardButton = document.querySelector('.js-next-btn')
const previousCardButton = document.querySelector('.js-back-btn')

let memoryCardObj = [];

let i = 0;

addCardButton.addEventListener("click", addCards);
plusCardButton.addEventListener("click", togglePage);

  
function toggleCard(question, answer){
  
  let toggle = true
  questionCard.addEventListener("click",() => {
    toggle = !toggle
     
    questionCard.innerHTML = !toggle ? answer : question;
  })
}

nextCardButton.addEventListener("click", () => {
  
  if(i < (memoryCardObj.length - 1)){
    i ++;
    pageButton(i)
  }
})

previousCardButton.addEventListener("click", () => {
  if(i > 0){
    i --;
    pageButton(i)
  }
})

function addCards() {
  const question = questionInput.value;
  const answer = answerInput.value;
  if(question.length && answer.length){
  memoryCardObj.push({ question, answer });
  
  pageButton(i)
  togglePage();
  questionInput.value = "";
  answerInput.value = "";  
  }else{
    console.log("please enter")
  }
}

function togglePage() {
  questionAndAnswer.classList.toggle('new-question-and-answer');
  playCards.classList.toggle('new-play-cards');
  plusCardButton.classList.toggle('new-plus-card');
}

function pageButton(i){
  const questions = memoryCardObj.map(question => question.question);
  const answers = memoryCardObj.map(answer => answer.answer);
  
  document.querySelector('.js-page').innerHTML = `
    ${i+1}/${memoryCardObj.length}
  `
  questionCard.innerHTML = questions[i];
  toggleCard(questions[i], answers[i])
}