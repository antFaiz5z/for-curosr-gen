// 获取DOM元素
const gasPriceInput = document.getElementById('gasPrice');
const gasConsumptionInput = document.getElementById('gasConsumption');
const electricPriceInput = document.getElementById('electricPrice');
const electricConsumptionMinInput = document.getElementById('electricConsumptionMin');
const electricConsumptionMaxInput = document.getElementById('electricConsumptionMax');

// 结果元素
const gasCostElement = document.getElementById('gasCost');
const electricCostElement = document.getElementById('electricCost');
const gasBarElement = document.getElementById('gasBar');
const electricBarElement = document.getElementById('electricBar');
const gasBarValueElement = document.getElementById('gasBarValue');
const electricBarValueElement = document.getElementById('electricBarValue');
const savingsPerKmElement = document.getElementById('savingsPerKm');
const savingsPerYearElement = document.getElementById('savingsPerYear');

// 计算函数
function calculateCosts() {
    // 获取输入值
    const gasPrice = parseFloat(gasPriceInput.value) || 0;
    const gasConsumption = parseFloat(gasConsumptionInput.value) || 0;
    const electricPrice = parseFloat(electricPriceInput.value) || 0;
    const electricConsumptionMin = parseFloat(electricConsumptionMinInput.value) || 0;
    const electricConsumptionMax = parseFloat(electricConsumptionMaxInput.value) || 0;

    // 计算汽油车每公里花费
    const gasCostPerKm = (gasPrice * gasConsumption) / 100;

    // 计算电动车每公里花费范围
    const electricCostPerKmMin = (electricPrice * electricConsumptionMin) / 100;
    const electricCostPerKmMax = (electricPrice * electricConsumptionMax) / 100;

    // 更新结果显示
    updateResults(gasCostPerKm, electricCostPerKmMin, electricCostPerKmMax);
}

// 更新结果显示
function updateResults(gasCost, electricCostMin, electricCostMax) {
    // 格式化数字显示
    const formatCurrency = (value) => {
        return `¥${value.toFixed(2)}`;
    };

    // 更新汽油车花费
    gasCostElement.textContent = formatCurrency(gasCost);
    gasBarValueElement.textContent = formatCurrency(gasCost);

    // 更新电动车花费
    if (electricCostMin === electricCostMax) {
        electricCostElement.textContent = formatCurrency(electricCostMin);
        electricBarValueElement.textContent = formatCurrency(electricCostMin);
    } else {
        electricCostElement.textContent = `${formatCurrency(electricCostMin)} - ${formatCurrency(electricCostMax)}`;
        electricBarValueElement.textContent = `${electricCostMin.toFixed(2)}-${electricCostMax.toFixed(2)}`;
    }

    // 更新对比条形图
    updateComparisonBars(gasCost, electricCostMin, electricCostMax);

    // 计算节省金额
    const savingsPerKm = gasCost - electricCostMax;
    const savingsPerYear = savingsPerKm * 10000;

    savingsPerKmElement.textContent = formatCurrency(savingsPerKm);
    savingsPerYearElement.textContent = formatCurrency(savingsPerYear);

    // 添加更新动画
    addUpdateAnimation();
}

// 更新对比条形图
function updateComparisonBars(gasCost, electricCostMin, electricCostMax) {
    const maxCost = Math.max(gasCost, electricCostMax);
    const maxBarWidth = 200;

    const gasBarWidth = (gasCost / maxCost) * maxBarWidth;
    const electricBarWidth = (electricCostMax / maxCost) * maxBarWidth;

    gasBarElement.style.width = `${gasBarWidth}px`;
    electricBarElement.style.width = `${electricBarWidth}px`;
}

// 添加更新动画
function addUpdateAnimation() {
    const elements = [
        gasCostElement,
        electricCostElement,
        savingsPerKmElement,
        savingsPerYearElement
    ];

    elements.forEach(element => {
        element.classList.add('updated');
        setTimeout(() => {
            element.classList.remove('updated');
        }, 600);
    });
}

// 输入验证函数
function validateInput(input, min = 0, max = 1000) {
    const value = parseFloat(input.value);
    
    if (isNaN(value) || value < min) {
        input.value = min;
        return false;
    }
    
    if (value > max) {
        input.value = max;
        return false;
    }
    
    return true;
}

// 添加输入事件监听器
const inputs = [
    gasPriceInput,
    gasConsumptionInput,
    electricPriceInput,
    electricConsumptionMinInput,
    electricConsumptionMaxInput
];

inputs.forEach(input => {
    input.addEventListener('input', () => {
        validateInput(input);
        calculateCosts();
    });

    input.addEventListener('focus', () => {
        input.select();
    });
});

// 特殊验证：确保电耗最小值不大于最大值
electricConsumptionMinInput.addEventListener('input', () => {
    const minValue = parseFloat(electricConsumptionMinInput.value);
    const maxValue = parseFloat(electricConsumptionMaxInput.value);
    
    if (minValue > maxValue) {
        electricConsumptionMaxInput.value = minValue;
    }
    
    calculateCosts();
});

electricConsumptionMaxInput.addEventListener('input', () => {
    const minValue = parseFloat(electricConsumptionMinInput.value);
    const maxValue = parseFloat(electricConsumptionMaxInput.value);
    
    if (maxValue < minValue) {
        electricConsumptionMinInput.value = maxValue;
    }
    
    calculateCosts();
});

// 键盘快捷键
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        resetToDefaults();
    }
});

// 重置为默认值函数
function resetToDefaults() {
    gasPriceInput.value = '8.5';
    gasConsumptionInput.value = '8';
    electricPriceInput.value = '0.5';
    electricConsumptionMinInput.value = '12';
    electricConsumptionMaxInput.value = '14';
    
    calculateCosts();
}

// 初始化计算
document.addEventListener('DOMContentLoaded', () => {
    calculateCosts();
    console.log('油耗电耗计算器已加载');
});
