import {moveUp, moveDown, moveRight, moveLeft, updatePlayerHP, revivePlayer, playerNextAction, playerAttack, playerHP, playerTurnDelay, damagePlayer, resetPlayerTurnAction, advancePlayerNextAction, playerXPReward} from './player.js'

let wolfHP = 30;
const wolfAttack = 5;
const wolfSpeed = 20;
const wolfTurnDelay = 100/wolfSpeed;
let wolfNextAction = wolfTurnDelay;
let elapsedTime = 0;
let currentTurn;

const map = document.getElementById('map');
const encounterScreen = document.getElementById('encounter-screen');
const battleScreen = document.getElementById('battle-screen');
const characterPanel = document.getElementById('character-panel');
const bottomMenu = document.getElementById('bottom-menu');
const beginBattleButton = document.getElementById('begin-battle');
const battleMessage = document.getElementById('battle-message');
const defeatMessage = document.getElementById('defeat-message');
const continueButton = document.getElementById('continue-button');
const restartButton = document.getElementById('restart-button');
const elapsedTimeText = document.getElementById('elapsed-time');
const actualTurnText = document.getElementById('actual-turn');

const moveUpButton = document.getElementById("move-up");
const moveLeftButton = document.getElementById("move-left");
const moveDownButton = document.getElementById("move-down");
const moveRightButton = document.getElementById("move-right");

const attackButton = document.getElementById('attack-button');
const nextTurnButton = document.getElementById('next-turn-button');

const wolfCombatHPFill = document.querySelector('.combat-wolf-hp-fill');

const wolfHPText = document.getElementById('wolf-hp');
let wolfXPReward = 100;

export function checkForEncounter(){
    const randomNumber = Math.random();
    console.log(randomNumber);

    if(randomNumber < 0.2){
        console.log('Wolf encounter!');
        map.style.display = "none";
        encounterScreen.style.display = "block";
    }
}

function determineNextTurn(){
    if(playerNextAction <= wolfNextAction){
        currentTurn = 'player';
        elapsedTime = playerNextAction;

        attackButton.style.display = 'inline-block';
        nextTurnButton.style.display = 'none';

        elapsedTimeText.textContent = `Elapsed time: ${elapsedTime.toFixed(1)}`;
        actualTurnText.textContent = 'Your Turn.'
    }
    else{
        currentTurn = 'wolf';
        elapsedTime = wolfNextAction;

        attackButton.style.display = 'none';
        nextTurnButton.style.display = 'inline-block';

        elapsedTimeText.textContent = `Elapsed time: ${elapsedTime.toFixed(1)}`;
        actualTurnText.textContent = "Wolf's Turn.";
    }
}

function showMap(){
    encounterScreen.style.display = 'none';
    battleScreen.style.display = 'none';
    map.style.display = 'flex';
}

function resetBattleUI(){
    attackButton.disabled = false;
    restartButton.style.display = 'none';
    continueButton.style.display = 'none';
    battleMessage.textContent = '';
    defeatMessage.textContent = '';
}

function resetWolf(){
    wolfHP = 30;
    wolfHPText.textContent = `HP: ${wolfHP} /30`;
    wolfCombatHPFill.style.width = `${(wolfHP / 30) * 100}%`;
}

document.addEventListener("keydown", function(event){

    if(event.repeat){
        return;
    }
    const key = event.key.toLowerCase();

    if(key === "w"){
        moveUp();
    }

    if(key === "s"){
        moveDown();
    }

    if(key === "d"){
        moveRight();
    }

    if(key === "a"){
        moveLeft();
    }
});

moveRightButton.addEventListener("click", moveRight);
moveLeftButton.addEventListener("click", moveLeft);
moveUpButton.addEventListener("click", moveUp);
moveDownButton.addEventListener("click", moveDown);

beginBattleButton.addEventListener('click', function(){
    encounterScreen.style.display = 'none';
    battleScreen.style.display = 'block';
    updatePlayerHP();

    elapsedTime = 0;

    resetPlayerTurnAction();
    wolfNextAction = wolfTurnDelay;

    determineNextTurn();
        
});

attackButton.addEventListener('click', () =>{
    if(currentTurn !== 'player'){
        return;
    }

    wolfHP = Math.max(0, wolfHP - playerAttack);
    wolfHPText.textContent = `HP: ${wolfHP} /30`;
    wolfCombatHPFill.style.width = `${(wolfHP / 30) * 100}%`;

    battleMessage.textContent = `You dealt ${playerAttack} damage!`;

    if(wolfHP <= 0){
        playerXPReward(wolfXPReward);
        battleMessage.textContent = `You defeated the Wolf!, Gained ${wolfXPReward}XP`;
        attackButton.disabled = true;
        continueButton.style.display = 'inline-block';
        return;
    }

    advancePlayerNextAction();
    determineNextTurn();

})

nextTurnButton.addEventListener('click', () =>{
    if(currentTurn !== 'wolf'){
        return;
    }

    damagePlayer(wolfAttack);

    if(playerHP <= 0){
        defeatMessage.textContent = 'You were defeated by the wolf';

        nextTurnButton.style.display = 'none';
        restartButton.style.display = 'inline-block';

        return;
    }
    battleMessage.textContent = `Wolf dealt ${wolfAttack} damage!`;

    wolfNextAction += wolfTurnDelay;

    determineNextTurn();

})

continueButton.addEventListener('click', () => {
    showMap();
    resetBattleUI();
    resetWolf();
    updatePlayerHP();
    characterPanel.style.display = 'block';
    bottomMenu.style.display = 'flex';
    
});

restartButton.addEventListener('click', () => {
    showMap();
    resetBattleUI();
    resetWolf();
    revivePlayer();
    characterPanel.style.display = 'block';
    bottomMenu.style.display = 'flex';
})
