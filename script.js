// 获取DOM元素
const gasPrice92Input = document.getElementById('gasPrice92');
const gasPrice95Input = document.getElementById('gasPrice95');
const gasPrice98Input = document.getElementById('gasPrice98');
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
    const gasPrice92 = parseFloat(gasPrice92Input.value) || 0;
    const gasPrice95 = parseFloat(gasPrice95Input.value) || 0;
    const gasPrice98 = parseFloat(gasPrice98Input.value) || 0;
    const gasConsumption = parseFloat(gasConsumptionInput.value) || 0;
    const electricPrice = parseFloat(electricPriceInput.value) || 0;
    const electricConsumptionMin = parseFloat(electricConsumptionMinInput.value) || 0;
    const electricConsumptionMax = parseFloat(electricConsumptionMaxInput.value) || 0;

    // 计算各种汽油车每公里花费
    const gasCost92PerKm = (gasPrice92 * gasConsumption) / 100;
    const gasCost95PerKm = (gasPrice95 * gasConsumption) / 100;
    const gasCost98PerKm = (gasPrice98 * gasConsumption) / 100;

    // 计算电动车每公里花费范围
    const electricCostPerKmMin = (electricPrice * electricConsumptionMin) / 100;
    const electricCostPerKmMax = (electricPrice * electricConsumptionMax) / 100;

    // 更新结果显示
    updateResults(gasCost92PerKm, gasCost95PerKm, gasCost98PerKm, electricCostPerKmMin, electricCostPerKmMax);
}

// 更新结果显示
function updateResults(gasCost92, gasCost95, gasCost98, electricCostMin, electricCostMax) {
    // 格式化数字显示
    const formatCurrency = (value) => {
        return `¥${value.toFixed(2)}`;
    };

    // 更新各种汽油车花费
    document.getElementById('gasCost92').textContent = formatCurrency(gasCost92);
    document.getElementById('gasCost95').textContent = formatCurrency(gasCost95);
    document.getElementById('gasCost98').textContent = formatCurrency(gasCost98);

    // 更新电动车花费
    if (electricCostMin === electricCostMax) {
        electricCostElement.textContent = formatCurrency(electricCostMin);
        electricBarValueElement.textContent = formatCurrency(electricCostMin);
    } else {
        electricCostElement.textContent = `${formatCurrency(electricCostMin)} - ${formatCurrency(electricCostMax)}`;
        electricBarValueElement.textContent = `${electricCostMin.toFixed(2)}-${electricCostMax.toFixed(2)}`;
    }

    // 更新对比条形图
    updateComparisonBars(gasCost92, gasCost95, gasCost98, electricCostMin, electricCostMax);

    // 计算节省金额（以95号汽油为基准）
    const savingsPerKm = gasCost95 - electricCostMax;
    const savingsPerYear = savingsPerKm * 10000;

    savingsPerKmElement.textContent = formatCurrency(savingsPerKm);
    savingsPerYearElement.textContent = formatCurrency(savingsPerYear);

    // 添加更新动画
    addUpdateAnimation();
}

// 更新对比条形图
function updateComparisonBars(gasCost92, gasCost95, gasCost98, electricCostMin, electricCostMax) {
    const maxCost = Math.max(gasCost92, gasCost95, gasCost98, electricCostMax);
    const maxBarWidth = 200;

    const gasBar92Width = (gasCost92 / maxCost) * maxBarWidth;
    const gasBar95Width = (gasCost95 / maxCost) * maxBarWidth;
    const gasBar98Width = (gasCost98 / maxCost) * maxBarWidth;
    const electricBarWidth = (electricCostMax / maxCost) * maxBarWidth;

    document.getElementById('gasBar92').style.width = `${gasBar92Width}px`;
    document.getElementById('gasBar95').style.width = `${gasBar95Width}px`;
    document.getElementById('gasBar98').style.width = `${gasBar98Width}px`;
    document.getElementById('electricBar').style.width = `${electricBarWidth}px`;

    // 更新条形图数值显示
    document.getElementById('gasBarValue92').textContent = `¥${gasCost92.toFixed(2)}`;
    document.getElementById('gasBarValue95').textContent = `¥${gasCost95.toFixed(2)}`;
    document.getElementById('gasBarValue98').textContent = `¥${gasCost98.toFixed(2)}`;
    document.getElementById('electricBarValue').textContent = `¥${electricCostMin.toFixed(2)}-${electricCostMax.toFixed(2)}`;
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
    gasPrice92Input,
    gasPrice95Input,
    gasPrice98Input,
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

// 油价API配置
const OIL_PRICE_API = {
    key: window.API_KEYS?.oilPrice?.apiKey || 'your_api_key_here',
    url: window.FUTILS_CONFIG?.oilPrice?.apiUrl || 'http://apis.juhe.cn/oil_price/query',
    province: window.FUTILS_CONFIG?.oilPrice?.defaultProvince || '北京'
};

// 检查配置文件是否存在
function checkConfig() {
    if (!window.FUTILS_CONFIG) {
        console.warn('未找到配置文件，请创建 config.js 文件');
        showNotification('请配置基础配置文件', 'info');
        return false;
    }
    return true;
}

// 检查API密钥配置
function checkApiKeys() {
    if (!window.API_KEYS) {
        console.warn('未找到API密钥文件，请复制 api-keys.template.js 为 api-keys.js 并配置API密钥');
        showNotification('请配置API密钥以使用油价获取功能', 'info');
        return false;
    }
    return true;
}

// 初始化计算
document.addEventListener('DOMContentLoaded', () => {
    calculateCosts();
    console.log('Futils 已加载');
    
    // 初始化菜单功能
    setupMenuNavigation();
    
    // 初始化油价获取功能
    setupOilPriceFetch();
});

// 菜单导航功能
function setupMenuNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    const toolContainers = document.querySelectorAll('.tool-container');
    
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const toolId = item.getAttribute('data-tool');
            
            // 更新菜单项状态
            menuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');
            
            // 更新body的data-tool属性以改变背景色
            document.body.setAttribute('data-tool', toolId);
            
            // 显示对应的工具容器
            toolContainers.forEach(container => {
                if (container.id === toolId) {
                    container.classList.remove('hidden');
                } else {
                    container.classList.add('hidden');
                }
            });
            
            // 如果是油耗计算器，重新计算
            if (toolId === 'fuel-calculator') {
                calculateCosts();
            }
        });
    });
    
    // 初始化默认背景色
    document.body.setAttribute('data-tool', 'fuel-calculator');
}

// 油价获取功能
function setupOilPriceFetch() {
    const fetchBtn = document.getElementById('fetchOilPrice');
    const gasPriceInput = document.getElementById('gasPrice');
    const updateTimeElement = document.getElementById('updateTime');
    
    fetchBtn.addEventListener('click', async () => {
        if (fetchBtn.classList.contains('loading')) return;
        
        try {
            // 显示加载状态
            fetchBtn.classList.add('loading');
            fetchBtn.innerHTML = '<i class="fas fa-sync-alt"></i><span>获取中...</span>';
            
            // 获取所有汽油类型的油价
            await fetchAllOilPrices();
            
            // 显示成功提示
            showNotification('油价获取成功！', 'success');
            
        } catch (error) {
            console.error('获取油价失败:', error);
            showNotification('油价获取失败，请检查网络或API密钥', 'error');
        } finally {
            // 恢复按钮状态
            fetchBtn.classList.remove('loading');
            fetchBtn.innerHTML = '<i class="fas fa-sync-alt"></i><span>获取实时油价</span>';
        }
    });
}

// 获取所有汽油类型的油价
async function fetchAllOilPrices() {
    const updateTimeElement = document.getElementById('updateTime');
    
    try {
        const oilData = await fetchOilPrice();
        
        if (oilData) {
            // 更新所有汽油类型价格
            if (oilData['92号']) {
                gasPrice92Input.value = oilData['92号'];
            }
            if (oilData['95号']) {
                gasPrice95Input.value = oilData['95号'];
            }
            if (oilData['98号']) {
                gasPrice98Input.value = oilData['98号'];
            }
            
            // 更新更新时间
            const now = new Date();
            updateTimeElement.textContent = `更新时间：${now.toLocaleString()}`;
            
            // 重新计算
            calculateCosts();
            
            return true;
        } else {
            throw new Error('未获取到油价数据');
        }
    } catch (error) {
        throw error;
    }
}

// 获取油价API调用
async function fetchOilPrice() {
    // 检查配置文件
    if (!checkConfig()) {
        throw new Error('请先配置基础配置文件');
    }
    
    // 检查API密钥配置
    if (!checkApiKeys()) {
        throw new Error('请先配置API密钥');
    }
    
    // 检查API密钥
    if (OIL_PRICE_API.key === 'your_api_key_here') {
        throw new Error('请先配置API密钥');
    }
    
    const url = `${OIL_PRICE_API.url}?key=${OIL_PRICE_API.key}&province=${OIL_PRICE_API.province}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.error_code === 0) {
            return data.result;
        } else {
            throw new Error(data.reason || 'API调用失败');
        }
    } catch (error) {
        throw new Error(`网络请求失败: ${error.message}`);
    }
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // 添加样式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#667eea'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-size: 0.9rem;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}
