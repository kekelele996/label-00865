export class SkinManager {
    static SKINS = [
        {
            id: 'ghost-blue',
            name: '幽灵蓝',
            unlocked: true,
            unlockCondition: '默认解锁',
            colors: {
                body: '#00f0ff',
                bullet: '#00f0ff',
                engine: '#d000ff'
            }
        },
        {
            id: 'fluorescent-purple',
            name: '荧光紫',
            unlocked: false,
            unlockCondition: '5000分解锁',
            unlockScore: 5000,
            colors: {
                body: '#d000ff',
                bullet: '#d000ff',
                engine: '#ff0080'
            }
        },
        {
            id: 'flame-red',
            name: '赤焰红',
            unlocked: false,
            unlockCondition: '15000分解锁',
            unlockScore: 15000,
            colors: {
                body: '#ff0080',
                bullet: '#ff0080',
                engine: '#00f0ff'
            }
        },
        {
            id: 'aurora-white',
            name: '极光白',
            unlocked: false,
            unlockCondition: '击败终极BOSS解锁',
            unlockBoss: 'BOSS_ULTIMATE',
            colors: {
                body: '#ffffff',
                bullet: '#00f0ff',
                engine: '#ffffff'
            }
        }
    ];

    static STORAGE_KEY = 'cyber-fighter-skins';
    static SELECTED_SKIN_KEY = 'cyber-fighter-selected-skin';

    constructor() {
        this.skins = this.loadSkins();
        this.selectedSkin = this.loadSelectedSkin();
    }

    loadSkins() {
        const stored = localStorage.getItem(SkinManager.STORAGE_KEY);
        if (stored) {
            try {
                const savedSkins = JSON.parse(stored);
                return SkinManager.SKINS.map(skin => {
                    const saved = savedSkins.find(s => s.id === skin.id);
                    return saved ? { ...skin, unlocked: saved.unlocked } : skin;
                });
            } catch (e) {
                console.error('Failed to load skins:', e);
            }
        }
        return SkinManager.SKINS.map(skin => ({ ...skin }));
    }

    saveSkins() {
        localStorage.setItem(SkinManager.STORAGE_KEY, JSON.stringify(this.skins));
    }

    loadSelectedSkin() {
        const stored = localStorage.getItem(SkinManager.SELECTED_SKIN_KEY);
        return stored || 'ghost-blue';
    }

    saveSelectedSkin() {
        localStorage.setItem(SkinManager.SELECTED_SKIN_KEY, this.selectedSkin);
    }

    getSkins() {
        return this.skins;
    }

    getSelectedSkin() {
        return this.skins.find(s => s.id === this.selectedSkin);
    }

    selectSkin(skinId) {
        const skin = this.skins.find(s => s.id === skinId);
        if (skin && skin.unlocked) {
            this.selectedSkin = skinId;
            this.saveSelectedSkin();
            return true;
        }
        return false;
    }

    checkUnlockConditions(score, defeatedBosses = []) {
        let newUnlocked = false;
        this.skins.forEach(skin => {
            if (skin.unlocked) return;

            if (skin.unlockScore && score >= skin.unlockScore) {
                skin.unlocked = true;
                newUnlocked = true;
            }

            if (skin.unlockBoss && defeatedBosses.includes(skin.unlockBoss)) {
                skin.unlocked = true;
                newUnlocked = true;
            }
        });

        if (newUnlocked) {
            this.saveSkins();
        }
        return newUnlocked;
    }
}
