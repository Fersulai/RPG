import { checkForEncounter } from "./index.js";

let playerX = 1;
let playerY = 4;
export let playerHP = 100;
let playerLevel = 1;
let playerXP = 0;
let playerRequiredXP = 1000;

export let playerAttack = 10;
let playerSpeed = 10;
let playerDefense = 8;
export let playerTurnDelay = 100/playerSpeed;
export let playerNextAction = playerTurnDelay;

const playerHPText = document.getElementById('player-hp-text');
const battlePlayerHPText = document.getElementById('combat-player-hp');

const tiles = document.querySelectorAll('.tile');
const mapWidth = 8;
const mapHeight = 8;

const playerXPText = document.getElementById('player-xp-text');
const playerLevelText = document.getElementById('player-level-text');
const playerAttackText = document.getElementById('player-attack-text');
const playerDefenseText = document.getElementById('player-defense-text');
const playerSpeedText = document.getElementById('player-speed-text');
const combatPlayerSpeedStat = document.getElementById('player-combat-speed-stat-text');

const playerHPFill = document.querySelector('.hp-fill');
const playerXPFill = document.querySelector('.xp-fill')

const playerCombatHPFill = (document.querySelector('.combat-player-hp-fill'));

export function moveRight(){
    if(playerX < mapWidth - 1){
        playerX = playerX + 1;
        updatePlayerPosition();
        checkForEncounter()
    }
}
export function moveLeft(){
    if(playerX > 0){
        playerX = playerX - 1;
        updatePlayerPosition();
        checkForEncounter()
    }
}
export function moveUp(){
    if(playerY > 0){
        playerY = playerY - 1;
        updatePlayerPosition();
        checkForEncounter()
    }
}
export function moveDown(){
    if(playerY < mapHeight - 1){
        playerY = playerY + 1;
        updatePlayerPosition();
        checkForEncounter()
    }
}

export function updatePlayerPosition(){
    const currentTile = document.querySelector('.player');
    currentTile.classList.remove('player');
    const newIndex = playerY * mapWidth + playerX;
    tiles[newIndex].classList.add('player');
}

export function updatePlayerHP(){
    playerHPText.textContent = `HP: ${playerHP} /100`;
    battlePlayerHPText.textContent = `HP: ${playerHP} /100`;
    playerHPFill.style.width = `${(playerHP / 100) * 100}%`;
    playerCombatHPFill.style.width= `${(playerHP / 100) * 100}%`;
}

export function revivePlayer(){
    playerHP = 100;
    updatePlayerHP();
    playerX = 1;
    playerY = 4;
    updatePlayerPosition();
}

export function damagePlayer(damageTaken){
    playerHP = Math.max(0, playerHP - damageTaken);
    updatePlayerHP();
}

export function resetPlayerTurnAction(){
    playerNextAction = playerTurnDelay;
}

export function advancePlayerNextAction(){
    playerNextAction += playerTurnDelay;
}

export function playerXPReward(xp){
    playerXP += xp;
    updatePlayerStatsText();
    checkForLevelUp();
}
function updatePlayerStatsText(){
    playerLevelText.textContent = `Level: ${playerLevel}`;
    playerXPText.textContent = `Exp: ${playerXP}/${playerRequiredXP}`;
    playerAttackText.textContent = `Attack: ${playerAttack}`;
    playerDefenseText.textContent = `Defense: ${playerDefense}`;
    playerSpeedText.textContent = `Speed: ${playerSpeed}`;
    combatPlayerSpeedStat.textContent = `Speed: ${playerSpeed}`;
    playerXPFill.style.width = `${(playerXP / playerRequiredXP) * 100}%`;
    updatePlayerHP();
}

function levelUp(){
    playerLevel += 1;
    playerRequiredXP += 500;
    playerAttack += 3;
    playerDefense += 2;
    playerSpeed += 2;
    playerTurnDelay = 100/playerSpeed;
    playerXP = 0;
    fullyHealPlayer();
    updatePlayerStatsText();

}

function checkForLevelUp(){
    if(playerXP >= playerRequiredXP){
        levelUp();
    }
}

function fullyHealPlayer(){
    playerHP = 100;
}

