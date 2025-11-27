// 1. 初始化：嘗試讀取 LocalStorage
let storedList = localStorage.getItem('myFoodList');
// 預設清單也換成比較美味的選項
let foodList = storedList ? JSON.parse(storedList) : ['🍜 拉麵', '🍔 漢堡', '🍛 咖哩飯', '🍕 披薩', '🍣 壽司', '🍲火鍋', '🍝義大利麵', '🍱便當','🍗炸雞', '🥟水餃'];

// 2. 抓取 DOM 元素
const resultEl = document.getElementById('result');
const startBtn = document.getElementById('startBtn');
const addBtn = document.getElementById('addBtn');
const foodInput = document.getElementById('foodInput');
const listEl = document.getElementById('foodList');

// 3. 存檔小工具
function saveToLocalStorage() {
    localStorage.setItem('myFoodList', JSON.stringify(foodList));
}

// 4. 渲染清單
function renderList() {
    listEl.innerHTML = '';
    foodList.forEach((food, index) => {
        const li = document.createElement('li');
        // 這裡我們在食物名稱前面不用再加 emoji，因為使用者可能會自己輸入
        li.innerHTML = `
            <span>${food}</span>
            <span class="delete-btn" onclick="removeFood(${index})">×</span>
        `;
        listEl.appendChild(li);
    });
}

// 5. 按鈕事件：新增食物
addBtn.addEventListener('click', () => {
    const newFood = foodInput.value.trim();
    if (newFood) {
        foodList.push(newFood);
        saveToLocalStorage();
        foodInput.value = '';
        renderList();
        // 新增後讓輸入框重新取得焦點，方便連續輸入
        foodInput.focus();
    }
});

// 支援按 Enter 鍵新增
foodInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// 6. 全域函數：刪除食物
window.removeFood = function(index) {
    foodList.splice(index, 1);
    saveToLocalStorage();
    renderList();
};

// 7. 按鈕事件：隨機選擇 (抽籤動畫)
startBtn.addEventListener('click', () => {
    if (foodList.length === 0) {
        alert('菜單是空的，請先加入一些美食！');
        foodInput.focus();
        return;
    }

    // 開始前先移除獲勝特效
    resultEl.classList.remove('winner');
    
    // 按鈕在抽籤時暫時不能按
    startBtn.disabled = true;
    startBtn.innerText = '🎲 正在挑選中...';

    let count = 0;
    const interval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * foodList.length);
        resultEl.innerText = foodList[randomIndex];
        count++;

        // 跑 25 次後停下 (稍微跑久一點點)
        if (count > 25) {
            clearInterval(interval);
            // 加入獲勝特效 class
            resultEl.classList.add('winner');
            // 恢復按鈕
            startBtn.disabled = false;
            startBtn.innerText = '🎲 幫我決定！';
        }
    }, 50);
});

// 程式一啟動就先畫一次清單
renderList();