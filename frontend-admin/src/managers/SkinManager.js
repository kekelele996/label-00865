export class SkinManager {
    constructor() {
        this.STORAGE_KEY = 'cyber_ship_skins';
        this.SELECTED_KEY = 'cyber_selected_skin';
        this.CUMULATIVE_SCORE_KEY = 'cyber_cumulative_score';
        this.ULTIMATE_BOSS_KILLED_KEY = 'cyber_ultimate_boss_killed';
        
        this.skins = [
            {
                id: 'ghost_blue',
                name: '幽灵蓝',
                bodyColor: '#00f0ff',
                bulletColor: '#00f0ff',
                flameColor: '#d000ff',
                unlockCondition: 'default',
                unlocked: true
            },
            {
                id: 'neon_purple',
                name: '荧光紫',
                bodyColor: '#d000ff',
                bulletColor: '#d000ff',
                flameColor: '#00f0ff',
                unlockCondition: 'score_5000',
                unlockScore: 5000,
                unlocked: false
            },
            {
                id: 'flame_red',
                name: '赤焰红',
                bodyColor: '#ff0080',
                bulletColor: '#ff0080',
                flameColor: '#ffaa00',
                unlockCondition: 'score_15000',
                unlockScore: 15000,
                unlocked: false
            },
            {
                id: 'aurora_white',
                name: '极光白',
                bodyColor: '#ffffff',
                bulletColor: '#ffffff',
                flameColor: '#00ffff',
                unlockCondition: 'boss_ultimate',
                unlocked: false
            }
        ];
        
        this.selectedSkinId = 'ghost_blue';
        this.cumulativeScore = 0;
        this.ultimateBossKilled = false;
        
        this.loadFromStorage();
    }
    
    loadFromStorage() {
        const savedSkins = localStorage.getItem(this.STORAGE_KEY);
        const savedSelected = localStorage.getItem(this.SELECTED_KEY);
        const savedScore = localStorage.getItem(this.CUMULATIVE_SCORE_KEY);
        const savedBossKilled = localStorage.getItem(this.ULTIMATE_BOSS_KILLED_KEY);
        
        if (savedSkins) {
            const unlockedStates = JSON.parse(savedSkins);
            this.skins.forEach(skin => {
                if (unlockedStates[skin.id] !== undefined) {
                    skin.unlocked = unlockedStates[skin.id];
                }
            });
        }
        
        if (savedSelected) {
            this.selectedSkinId = savedSelected;
        }
        
        if (savedScore) {
            this.cumulativeScore = parseInt(savedScore) || 0;
        }
        
        if (savedBossKilled) {
            this.ultimateBossKilled = savedBossKilled === 'true';
        }
        
        this.checkUnlocks();
    }
    
    saveToStorage() {
        const unlockedStates = {};
        this.skins.forEach(skin => {
            unlockedStates[skin.id] = skin.unlocked;
        });
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(unlockedStates));
        localStorage.setItem(this.SELECTED_KEY, this.selectedSkinId);
        localStorage.setItem(this.CUMULATIVE_SCORE_KEY, this.cumulativeScore.toString());
        localStorage.setItem(this.ULTIMATE_BOSS_KILLED_KEY, this.ultimateBossKilled.toString());
    }
    
    addToCumulativeScore(score) {
        this.cumulativeScore += score;
        this.checkUnlocks();
        this.saveToStorage();
    }
    
    setUltimateBossKilled() {
        if (!this.ultimateBossKilled) {
            this.ultimateBossKilled = true;
            this.checkUnlocks();
            this.saveToStorage();
        }
    }
    
    checkUnlocks() {
        let newUnlocks = [];
        
        this.skins.forEach(skin => {
            if (!skin.unlocked) {
                if (skin.unlockCondition === 'score_5000' && this.cumulativeScore >= 5000) {
                    skin.unlocked = true;
                    newUnlocks.push(skin);
                } else if (skin.unlockCondition === 'score_15000' && this.cumulativeScore >= 15000) {
                    skin.unlocked = true;
                    newUnlocks.push(skin);
                } else if (skin.unlockCondition === 'boss_ultimate' && this.ultimateBossKilled) {
                    skin.unlocked = true;
                    newUnlocks.push(skin);
                }
            }
        });
        
        return newUnlocks;
    }
    
    selectSkin(skinId) {
        const skin = this.skins.find(s => s.id === skinId);
        if (skin && skin.unlocked) {
            this.selectedSkinId = skinId;
            this.saveToStorage();
            return true;
        }
        return false;
    }
    
    getCurrentSkin() {
        return this.skins.find(s => s.id === this.selectedSkinId);
    }
    
    getAllSkins() {
        return this.skins;
    }
    
    getCumulativeScore() {
        return this.cumulativeScore;
    }
}
