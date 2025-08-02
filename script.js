class Dinogame{
    constructor(){
        this.gameCOntainer = document.getElementById('gameContainer')
        this.dino = document.getElementById("dino")
        this.scoreElement = document.getElementById('score')
        this.gameOverElement = document.getElementById('gameOver')
        this.gameOverElement = document.getElementById('finalScore')

        this.isGameRunning = false;
        this.isJumping = false;
        this.score = 0;
        this.highScore = localStorage.getItem('dinoHighScore')|| 0;
        this.gameSPeed = 2;
        this.obstacles = [];
        this.obstacleTimer= 0;
        this.gameloop = null;
        this.difficultyLevel =1;

        this-init();
    }

    init(){
        this.updateScore();
        this.setupEventListeners();

        this.dino.classList.add('running');
    }

    setupEventListeners(){
        document.addEventListener('keydown'),(c)=>{
            
        }
    }
}    
