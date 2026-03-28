export class UIManager {
    constructor(game) {
        this.game = game;
        
        this.livesContainer = document.getElementById('hud-lives');
        this.scoreEl = document.getElementById('score-display');
        this.levelEl = document.getElementById('level-display');
        this.msgArea = document.getElementById('message-area');
        this.bossHud = document.getElementById('boss-hud');
        this.bossHpBar = document.getElementById('boss-hp-bar');
        this.bossName = document.getElementById('boss-name');

        // Modals
        this.modalStart = document.getElementById('modal-start');
        this.modalPause = document.getElementById('modal-pause');
        this.modalGameOver = document.getElementById('modal-gameover');
        this.modalSkin = document.getElementById('modal-skin');

        this.finalScoreEl = document.getElementById('final-score');
        this.highScoreEl = document.getElementById('high-score');

        // Skin selection
        this.skinGrid = document.getElementById('skin-grid');
        this.skinInfo = document.getElementById('skin-info');

        // Loading
        this.loader = document.getElementById('loader');
        this.progressBar = document.getElementById('progress-bar');

        // 检测设备类型并更新控制提示
        this.updateControlsHint();
        
        // 初始化皮肤选择按钮事件
        this.initSkinSelection();
    }

    updateControlsHint() {
        const hint = document.getElementById('controls-hint');
        const startHint = document.getElementById('start-controls-hint');
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
                        || ('ontouchstart' in window);
        const text = isMobile ? '📱 左右滑动控制' : '⌨️ ← → 方向键控制';
        if (hint) hint.textContent = text;
        if (startHint) startHint.textContent = text;
    }

    hideLoader() {
        this.progressBar.style.width = '100%';
        setTimeout(() => {
            this.loader.style.opacity = 0;
            setTimeout(() => {
                this.loader.style.display = 'none';
            }, 500);
        }, 500);
    }

    updateLives(lives) {
        this.livesContainer.innerHTML = '';
        for (let i = 0; i < lives; i++) {
            const heart = document.createElement('div');
            heart.className = 'life-icon';
            heart.innerHTML = '❤'; // Simple char or SVG
            this.livesContainer.appendChild(heart);
        }
    }

    updateScore(score) {
        this.scoreEl.innerText = score;
    }

    showLevelUp(level) {
        this.levelEl.innerText = `LEVEL ${level}`;
        this.levelEl.classList.add('glow');
        setTimeout(() => this.levelEl.classList.remove('glow'), 1000);

        // 全屏霓虹LEVEL UP特效
        const overlay = document.createElement('div');
        overlay.className = 'levelup-overlay';
        overlay.innerHTML = `
            <div class="levelup-text">
                <span class="levelup-main">LEVEL UP!</span>
                <span class="levelup-level">LEVEL ${level}</span>
            </div>
        `;
        document.getElementById('game-container').appendChild(overlay);

        // 2秒后移除
        setTimeout(() => overlay.remove(), 2000);
    }

    showMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'game-msg';
        msg.innerText = text;
        this.msgArea.appendChild(msg);
        setTimeout(() => msg.remove(), 1600);
    }

    showBossHealth(show, bossType = '') {
        if (show) {
            this.bossHud.classList.remove('hidden');
            // 根据BOSS类型显示不同文字
            if (bossType === 'BOSS_ELITE') {
                this.bossName.innerText = '警告：精英BOSS来袭！';
            } else if (bossType === 'BOSS_ULTIMATE') {
                this.bossName.innerText = '警告：终极BOSS来袭！';
            } else {
                this.bossName.innerText = '警告：检测到BOSS';
            }
            this.bossHpBar.style.width = '100%';
        } else {
            this.bossHud.classList.add('hidden');
        }
    }

    updateBossHealth(current, max) {
        const pct = (current / max) * 100;
        this.bossHpBar.style.width = `${pct}%`;
    }

    togglePause(isPaused) {
        if (isPaused) {
            this.modalPause.classList.remove('hidden');
        } else {
            this.modalPause.classList.add('hidden');
        }
    }

    showGameOver(score, highscore) {
        this.finalScoreEl.innerText = score;
        this.highScoreEl.innerText = highscore;
        this.modalGameOver.classList.remove('hidden');
    }

    hideStart() {
        this.modalStart.style.display = 'none';
    }

    initSkinSelection() {
        const btnSelectSkin = document.getElementById('btn-select-skin');
        const btnCloseSkin = document.getElementById('btn-close-skin');
        
        if (btnSelectSkin) {
            btnSelectSkin.addEventListener('click', () => this.showSkinPanel());
        }
        
        if (btnCloseSkin) {
            btnCloseSkin.addEventListener('click', () => this.hideSkinPanel());
        }
    }

    showSkinPanel() {
        this.renderSkinGrid();
        this.updateSkinInfo();
        this.modalSkin.classList.remove('hidden');
    }

    hideSkinPanel() {
        this.modalSkin.classList.add('hidden');
    }

    renderSkinGrid() {
        this.skinGrid.innerHTML = '';
        const skins = this.game.skinManager.skins;
        const selectedSkinId = this.game.skinManager.selectedSkinId;

        skins.forEach(skin => {
            const skinCard = document.createElement('div');
            skinCard.className = `skin-card ${skin.unlocked ? '' : 'locked'} ${skin.id === selectedSkinId ? 'selected' : ''}`;
            skinCard.dataset.skinId = skin.id;

            let conditionText = '';
            if (skin.unlockCondition === 'default') {
                conditionText = '已解锁';
            } else if (skin.unlockCondition === 'score_5000') {
                conditionText = skin.unlocked ? '已解锁' : '需要5000分解锁';
            } else if (skin.unlockCondition === 'score_15000') {
                conditionText = skin.unlocked ? '已解锁' : '需要15000分解锁';
            } else if (skin.unlockCondition === 'boss') {
                conditionText = skin.unlocked ? '已解锁' : '击败终极BOSS解锁';
            }

            skinCard.innerHTML = `
                <div class="skin-preview">
                    <svg width="80" height="100" viewBox="0 0 80 100">
                        <polygon points="40,10 15,90 40,75 65,90" fill="${skin.bodyColor}" stroke="${skin.bodyColor}" stroke-width="2"/>
                        <polygon points="25,50 5,80 25,70" fill="${skin.bodyColor}" stroke="${skin.bodyColor}" stroke-width="2"/>
                        <polygon points="55,50 75,80 55,70" fill="${skin.bodyColor}" stroke="${skin.bodyColor}" stroke-width="2"/>
                        <ellipse cx="40" cy="95" rx="8" ry="12" fill="${skin.flameColor}" opacity="0.7"/>
                    </svg>
                </div>
                <div class="skin-name" style="color: ${skin.bodyColor}">${skin.name}</div>
                <div class="skin-condition">${conditionText}</div>
            `;

            if (skin.unlocked) {
                skinCard.addEventListener('click', () => {
                    this.game.skinManager.selectSkin(skin.id);
                    this.renderSkinGrid();
                });
            }

            this.skinGrid.appendChild(skinCard);
        });
    }

    updateSkinInfo() {
        const cumulativeScore = this.game.skinManager.cumulativeScore;
        const ultimateBossKilled = this.game.skinManager.ultimateBossKilled;
        
        this.skinInfo.innerHTML = `
            <p>累积分数: <span class="cumulative-score">${cumulativeScore}</span></p>
            <p>终极BOSS: ${ultimateBossKilled ? '已击败' : '未击败'}</p>
        `;
    }
}
