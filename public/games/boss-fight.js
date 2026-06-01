
class BossFight {
    constructor(bossName, playerHealth, bossHealth) {
        this.bossName = bossName;
        this.playerHealth = playerHealth;
        this.bossHealth = bossHealth;
        this.isGameOver = false;
        this.onLog = null;
        this.onUpdate = null;
    }

    attack() {
        if (this.isGameOver) return;
        
        this.bossHealth -= 10;
        if (this.bossHealth < 0) this.bossHealth = 0;
        
        this.updateUI('You attacked the boss!');
        
        if (this.bossHealth <= 0) {
            this.win();
        }
    }

    bossTurn() {
        if (this.isGameOver) return;

        this.playerHealth -= 10;
        if (this.playerHealth < 0) this.playerHealth = 0;

        this.updateUI('The boss attacked you!');

        if (this.playerHealth <= 0) {
            this.lose();
        }
    }

    startBossCounterAttack() {
        const interval = Math.floor(Math.random() * (4000 - 2000 + 1)) + 2000;
        setTimeout(() => {
            if (!this.isGameOver) {
                this.bossTurn();
                this.startBossCounterAttack();
            }
        }, interval);
    }

    win() {
        this.isGameOver = true;
        this.updateUI('You won! You defeated the boss!');
    }

    lose() {
        this.isGameOver = true;
        this.updateUI('You lost! The boss defeated you.');
    }

    updateUI(message) {
        if (this.onLog) this.onLog(message);
        if (this.onUpdate) this.onUpdate({ bossHealth: this.bossHealth, playerHealth: this.playerHealth });
    }
}

export default BossFight;
