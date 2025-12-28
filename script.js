let score = 0;
let number = 0;

let gameStarted = false;
let gameLoop, enemyIncrementLoop, startTime;

function startGame() {
  if(gameStarted) return; 
  gameStarted = true;

 



  const gameArea = document.getElementById('gameArea');
  gameArea.innerHTML = `
    <div style="text-align:center;">
      <canvas id="gameCanvas" width="800" height="550" style="border:1px solid #d3d3d3; background: url('istockphoto-1408518230-612x612.jpg') no-repeat center center; background-size: cover;"></canvas>
      <br/>
      <button onclick="playAgain()">Play Again</button>
    </div>
  `;






  startTime = new Date();
  initGame();
  gameLoop = setInterval(moveBalls, 20);
  enemyIncrementLoop = setInterval(incrementEnemy, 5000);
}






function resetGame() {
  score = 0;
  alert('Game reset.');
  stopGame();
  document.getElementById('gameArea').innerHTML = '';
  gameStarted = false;
}





function viewScore() {
  alert('Your score is: ' + score);
}


function exitGame() {
  window.location.href = 'index.html';
}







function updateGame() {
  document.getElementById('adminArea').innerHTML = 'Game updated';
}

function manageScores() {
  document.getElementById('adminArea').innerHTML = 'Scores managed';
}

function banPlayer() {
  const name = prompt('Enter player name to ban:');
  if(name) alert(name + ' has been banned.');
}










var container = {width: 900, height: 500};
var player = {x: container.width / 2, y: container.height - 90, width: 50, height: 80, speedX: 20, speedY: 5};
var objects = [];

var clouds = [
  {x: -150, y: 50, width: 50, height: 50, speedX: 3},
  {x: -300, y: 100, width: 50, height: 50, speedX: 2}  
];

var doll = {x: container.width/2 - 25, y: container.height - 90, width: 50, height: 80};

var config = {font:"25px Arial", fontColor:"rgba(0,0,0,0.9)"};
var c, ctx;






function initGame() {
  objects = [];
  incrementEnemy();
  c = document.getElementById("gameCanvas");
  ctx = c.getContext("2d");
  ctx.font = config.font;
  c.addEventListener("mousemove", gamemousemove);
  window.addEventListener("keydown", gamekeyboardlistener);
}








function incrementEnemy() {
  if(objects.length < 10) {
    let r = Math.ceil(Math.random() * 255);
    let g = Math.ceil(Math.random() * 255);
    let b = Math.ceil(Math.random() * 255);
    let color = `rgba(${r},${g},${b},0.7)`; 
    let xPosition = container.width * Math.random();
    let xRadius = Math.ceil(Math.random() * 40) + 10;
    let xSpeed = Math.ceil(Math.random() * 6) + 2;
    let ySpeed = Math.ceil(Math.random() * 6) + 2;
    if(xPosition <= 2 * xRadius || xPosition + 2 * xRadius >= container.width) {
      xPosition = container.width / 2;
    }
    objects.push({radius: xRadius, speedX: xSpeed, speedY: ySpeed, color: color, centerX: xPosition, centerY: 80});
  }
}







var mouseOffset = 1;
var currentLoopCountOffset = 0;

function gamemousemove(event) {
  if(currentLoopCountOffset == mouseOffset) {
    currentLoopCountOffset = 0;
    if(event.pageX - event.target.offsetLeft > player.width / 2 && event.pageX - event.target.offsetLeft <= container.width - player.width / 2) {
      player.x = event.pageX - player.width / 2 - event.target.offsetLeft;
      doll.x = player.x; 
    }
    if(event.pageY - event.target.offsetTop > player.height / 2  && event.pageY - event.target.offsetTop <= container.height - player.height / 2) {
      player.y = event.pageY - player.height / 2 - event.target.offsetTop;
      doll.y = player.y;
    }
  }
  currentLoopCountOffset++;
}





function gamekeyboardlistener(event) {
  if(event.keyCode == 37) {
    if(player.x > 0) {
      player.x -= player.speedX;
      doll.x = player.x;
    }
  }
  if(event.keyCode == 39) {
    if(player.x + player.width + player.speedX < container.width) {
      player.x += player.speedX;
      doll.x = player.x;
    }
  }
}




function moveBalls() {
  ctx.clearRect(0, 0, container.width, container.height);

 


  clouds.forEach(cloud => {
    let imgCloud = new Image();
    imgCloud.src = "cloud.png";
    ctx.drawImage(imgCloud, cloud.x, cloud.y, cloud.width, cloud.height);

    cloud.x += cloud.speedX;
    if(cloud.x > container.width) cloud.x = -cloud.width;
  });




  
  let imgDoll = new Image();
  imgDoll.src = "me.png";
  ctx.drawImage(imgDoll, doll.x, doll.y, doll.width, doll.height);





  for(let i in objects) {
    let object = objects[i];




   


    if(
      (object.centerY + object.radius * 0.75 >= player.y && object.centerY + object.radius * 0.75 <= player.y + player.height)
      || 
      (object.centerY - object.radius * 0.75 >= player.y && object.centerY - object.radius * 0.75 <= player.y + player.height)
    ) {
      if(
        (object.centerX + object.radius * 0.75 > player.x && object.centerX + object.radius * 0.75 < player.x + player.width)
        || 
        (object.centerX - object.radius * 0.75 > player.x && object.centerX - object.radius * 0.75 < player.x + player.width)
      ) {
        score = Math.ceil((new Date() - startTime) / 1000);
        if(score < 0) score *= -1;
        ctx.fillStyle = config.fontColor;
        ctx.fillText("Game Over", container.width / 2 - 3 * 25, container.height / 2);
        ctx.fillText("Score : " + score + " seconds", container.width / 2 - 4 * 25, container.height / 2 + 35);
        clearInterval(gameLoop);
        clearInterval(enemyIncrementLoop);
        gameStarted = false;
        return;
      }
    }



    
    if(object.centerX + object.radius > container.width || object.centerX - object.radius < 0) {
      object.speedX *= -1;
    }
    if(object.centerY + object.radius > container.height || object.centerY - object.radius < 0) {
      object.speedY *= -1;
    }
    ctx.beginPath();
    ctx.fillStyle = object.color;
    ctx.arc(object.centerX, object.centerY, object.radius, 0, 2 * Math.PI);
    ctx.fill();
    object.centerX += object.speedX;
    object.centerY += object.speedY;
  }

  ctx.font = config.font;
  ctx.fillStyle = config.fontColor;
  ctx.fillText("Sec : " + (Math.floor((new Date() - startTime)/1000)) + "", container.width * 0.8, 40);
}

function playAgain() {
  if(gameStarted) return;
  gameStarted = true;
  startTime = new Date();
  objects = [];
  incrementEnemy();
  gameLoop = setInterval(moveBalls, 20);
  enemyIncrementLoop = setInterval(incrementEnemy, 5000);
}

function stopGame() {
  clearInterval(gameLoop);
  clearInterval(enemyIncrementLoop);
  gameStarted = false;
  document.getElementById('gameArea').innerHTML = '';
}