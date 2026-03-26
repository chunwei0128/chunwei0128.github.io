const storyData = {
    start: {
        text: "開學第一天，你因為睡過頭而在街道上狂奔，嘴裡還叼著一片吐司。突然，在一個轉角處，你不小心撞到了一個人！",
        choices: [
            { text: "趕緊道歉，然後繼續狂奔找教室", next: "ran_away" },
            { text: "覺得很抱歉，把嘴裡的半片吐司遞給對方", next: "gave_toast" }
        ],
        progress: 10
    },
    ran_away: {
        text: "你總算在鐘聲響起前滑進了教室。不久，老師走進來，身後跟著一位轉學生...居然就是剛剛被你撞到的人！他冷冷地看了你一眼，然後坐在你旁邊的空位。",
        choices: [
            { text: "主動搭話：「嗨，剛剛真的很抱歉！」", next: "talked" },
            { text: "覺得太尷尬了，假裝不認識他", next: "awkward" }
        ],
        progress: 30
    },
    gave_toast: {
        text: "那個人愣住了，疑惑地接過吐司：「...謝、謝謝？」你趁機逃跑。結果到了班上才發現，他竟然是新來的轉學生。他看著你，揚了揚手中的吐司。",
        choices: [
            { text: "鼓起勇氣問：「吐司還好吃嗎？」", next: "talked" },
            { text: "把臉埋進書裡，假裝什麼都沒發生", next: "awkward" }
        ],
        progress: 30
    },
    talked: {
        text: "他忍不住笑了出來：「沒關係啦，我叫林宇。」你們就這樣聊了開來，意外地非常合拍。放學時，林宇問你要不要一起走到車站。",
        choices: [
            { text: "開心地答應他！", next: "ending_1" },
            { text: "說自己還有社團活動要準備", next: "small_spark" }
        ],
        progress: 60
    },
    awkward: {
        text: "你們之間的氣氛有些尷尬。到了午休時間，你發現他一個人坐在頂樓吃著午餐，看起來有點孤單。",
        choices: [
            { text: "走過去坐在他旁邊一起吃", next: "small_spark" },
            { text: "不想打擾他，自己默默離開", next: "ending_2" }
        ],
        progress: 60
    },
    small_spark: {
        text: "雖然相處的時間不多，但你們對彼此都有了些許好感。放學鐘聲響起，大家陸續離開教室，他走到你面前欲言又止。",
        choices: [
            { text: "主動向他要聯絡方式", next: "ending_3" },
            { text: "笑著揮手說明天見", next: "ending_4" }
        ],
        progress: 80
    }
};

const endings = {
    ending_1: {
        title: "💖 甜蜜的校園戀曲",
        desc: "你們在夕陽下並肩走著，影子拉得長長的。這不僅僅是放學後的陪伴，而是一段美好青春戀曲的開始。恭喜你，收穫了滿滿的甜蜜！"
    },
    ending_2: {
        title: "🍃 擦肩而過",
        desc: "你選擇了不打擾。或許你們都在彼此的世界裡繼續著各自的生活。雖然有些遺憾，但這也是青春的一部分。下次遇到了心儀的人，試著再勇敢一點吧！"
    },
    ending_3: {
        title: "💌 新的聯繫",
        desc: "「那...這是我的 ID...」他紅著臉說道。晚上回家後，你們透過手機聊到了半夜。美好的故事正等著你們去慢慢揭開序幕！"
    },
    ending_4: {
        title: "🌱 慢慢發芽",
        desc: "「明天見！」最平凡的告別，卻充滿了對明天的期待。感情不需要著急，就像春天慢慢發芽的種子，總有一天會開出美麗的花朵。"
    }
};

// DOM Elements
const screens = {
    home: document.getElementById('home-screen'),
    story: document.getElementById('story-screen'),
    ending: document.getElementById('ending-screen')
};

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const storyText = document.getElementById('story-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-fill');
const endingTitle = document.getElementById('ending-title');
const endingDesc = document.getElementById('ending-desc');

let currentNode = 'start';

// Event Listeners
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', () => {
    showScreen('home');
    currentNode = 'start';
});

function startGame() {
    currentNode = 'start';
    renderNode(currentNode);
    showScreen('story');
}

function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function renderNode(nodeId) {
    // Check if it's an ending
    if (endings[nodeId]) {
        renderEnding(nodeId);
        return;
    }

    const node = storyData[nodeId];
    
    // Update progress bar
    progressFill.style.width = `${node.progress}%`;

    // Update Story text with mild fade effect
    const storyCard = document.querySelector('.story-card');
    storyCard.style.opacity = '0';
    
    setTimeout(() => {
        storyText.innerText = node.text;
        storyCard.style.opacity = '1';
        
        // Clear previous options
        optionsContainer.innerHTML = '';

        // Create new option buttons
        node.choices.forEach(choice => {
            const button = document.createElement('button');
            button.innerText = choice.text;
            button.addEventListener('click', () => {
                currentNode = choice.next;
                renderNode(currentNode);
            });
            optionsContainer.appendChild(button);
        });
    }, 300);
}

function renderEnding(endingId) {
    const ending = endings[endingId];
    progressFill.style.width = '100%';
    
    endingTitle.innerText = ending.title;
    endingDesc.innerText = ending.desc;
    
    setTimeout(() => {
        showScreen('ending');
    }, 400);
}
