/* eslint-disable */

// read the code
export class Game {
    private _lastSymbol = ' ';
    private _toto: Board = new Board();

    public Play(symbol: string, x: number, y: number): void {
        this.validateFirstMove(symbol);
        this.validateNextPlayer(symbol);
        this.validatePositionAvailable(x, y);

        this._lastSymbol = symbol;
        this._toto.AddTileAt(symbol, x, y);
    }

    public Winner(): string {
        let winner = this.rowWinner(0);
        if (winner != ' ') {
            return winner;
        }

        winner = this.rowWinner(1);
        if (winner != ' ') {
            return winner;
        }

        winner = this.rowWinner(2);
        if (winner != ' ') {
            return winner;
        }

        return ' ';
    }

    private validateFirstMove(symbol: string): void {
        if (this._lastSymbol == ' ' && symbol == 'O') {
            throw new Error('Invalid first player');
        }
    }

    private validateNextPlayer(symbol: string): void {
        if (this._lastSymbol != ' ' && symbol == this._lastSymbol) {
            throw new Error('Invalid next player');
        }
    }

    private validatePositionAvailable(x: number, y: number): void {
        if (this._lastSymbol != ' ' && this._toto.TileAt(x, y).Symbol != ' ') {
            throw new Error('Invalid position');
        }
    }

    private rowWinner(row: number): string {
        const a = this._toto.TileAt(row, 0).Symbol;
        const b = this._toto.TileAt(row, 1).Symbol;
        const c = this._toto.TileAt(row, 2).Symbol;

        if (a != ' ' && b != ' ' && c != ' ' && a == b && b == c) {
            return a;
        }

        return ' ';
    }
}

interface Tile {
    X: number;
    Y: number;
    Symbol: string;
}

class Board {
    private _plays: Tile[] = [];

    constructor() {
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                const tile: Tile = {X: i, Y: j, Symbol: ' '};
                this._plays.push(tile);
            }
        }
    }

    public TileAt(x: number, y: number): Tile {
        return this._plays.find((t: Tile) => t.X == x && t.Y == y)!;
    }

    public AddTileAt(symbol: string, x: number, y: number): void {
        const existing = this._plays.find((t: Tile) => t.X == x && t.Y == y)!;
        existing.Symbol = symbol;
    }
}

// create a PR,
// fix indentation first
//  commit and push
// make your comments,
// then refactor
// submit your PR for review