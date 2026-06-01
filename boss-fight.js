/**
 * boss-fight.js
 * Core mechanics for the Aevor boss fight sequence.
 */

class BossFight {
    constructor(bossName, health) {
        this.bossName = bossName;
        this.bossHealth = health;
        this.playerHealth = 100;
        this.isGameOver = false;
    }

    attack() {
        if (this.isGameOver) return;
        
        const damage = Math.floor(Math.random() * 20) + 10;
        this.bossHealth -= damage;
        console.log(`Player attacked ${this.bossName} for ${damage} damage.`);
        
        if (this.bossHealth <= 0) {
            this.bossHealth = 0;
            this.win();
        } else {
            this.bossTurn();
        }
    }

    bossTurn() {
        if (this.isGameOver) return;

        const damage = Math.floor(Math.random() * 15) + 5;
        this.playerHealth -= damage;
        console.log(`${this.bossName} attacked player for ${damage} damage.`);

        if (this.playerHealth <= 0) {
            this.playerHealth = 0;
            this.lose();
        }
    }

    win() {
        this.isGameOver = true;
        console.log(`You defeated ${this.bossName}!`);
    }

    lose() {
        this.isGameOver = true;
        console.log(`${this.bossName} defeated you.`);
    }
}

export default BossFight;
