


const combatants: Enemy [] =[];


 class Enemy {
    constructor(
        private _name: string,
        protected _maxHP: number,
        protected _HP: number,
        private _IsAlive: boolean,
        private _attackPower: number

        ) {}


    get HP(): number {
        return this._HP;
    }

    get IsAlive(): boolean {
        return this._IsAlive;
    }

    

    get maxHP(): number {
        return this._maxHP;
    }


    set receiveDamage(amount: number): void {
        this._HP -= amount;
        if (this._HP <= 0) {
            this._IsAlive = false;
        }
    }

}