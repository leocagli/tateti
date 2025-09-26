class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.cells = document.querySelectorAll('.cell');
        this.status = document.getElementById('status');
        this.resetBtn = document.getElementById('reset');
        
        this.winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
            [0, 4, 8], [2, 4, 6] // diagonales
        ];
        
        this.init();
    }
    
    init() {
        this.cells.forEach(cell => {
            cell.addEventListener('click', this.handleCellClick.bind(this));
        });
        this.resetBtn.addEventListener('click', this.resetGame.bind(this));
    }
    
    handleCellClick(e) {
        const index = parseInt(e.target.dataset.index);
        
        if (this.board[index] !== '' || !this.gameActive) return;
        
        this.board[index] = this.currentPlayer;
        e.target.textContent = this.currentPlayer;
        e.target.classList.add(this.currentPlayer.toLowerCase());
        
        if (this.checkWinner()) {
            this.status.textContent = `¡Jugador ${this.currentPlayer} gana!`;
            this.gameActive = false;
            this.highlightWinner();
        } else if (this.board.every(cell => cell !== '')) {
            this.status.textContent = '¡Empate!';
            this.gameActive = false;
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.status.textContent = `Turno del jugador ${this.currentPlayer}`;
        }
    }
    
    checkWinner() {
        return this.winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            return this.board[a] && 
                   this.board[a] === this.board[b] && 
                   this.board[a] === this.board[c];
        });
    }
    
    highlightWinner() {
        this.winPatterns.forEach(pattern => {
            const [a, b, c] = pattern;
            if (this.board[a] && 
                this.board[a] === this.board[b] && 
                this.board[a] === this.board[c]) {
                this.cells[a].classList.add('winner');
                this.cells[b].classList.add('winner');
                this.cells[c].classList.add('winner');
            }
        });
    }
    
    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.status.textContent = 'Turno del jugador X';
        
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.className = 'cell';
        });
    }
}

// Inicializar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});