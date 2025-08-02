let playerscore = 0;
let computerscore = 0;

function play(choice){
    const choices = ['piedra', 'papel', 'tijera'];
    const computerChoice= choices[Math.floor(Math.random() *3 )];

    const resultDiv = document.getElementById('result')

    if (choice === computerChoice){
        resultDiv.textContent = 'empate ambos elijieron', choice;
    } else if(
        (choice === 'piedra' && computerChoice === 'tijera') ||
        (choice === 'tijera' && computerChoice === 'papel') ||
        (choice === 'papel' && computerChoice === 'piedra')   
    ){
        playerscore++;
        resultDiv.textContent = 'Ganaste!'
    } else{
        computerscore++;
        resultDiv.textContent = 'Perdiste'
    }
    
    document.getElementById('player-score').textContent = playerscore;
    document.getElementById('computer-score').textContent = computerScore;
}