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
    gasPrice92Input.value = '7.8';
    gasPrice95Input.value = '8.5';
    gasPrice98Input.value = '9.2';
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
    try {
        console.log('Futils 开始加载...');
        
        // 初始化菜单功能
        setupMenuNavigation();
        console.log('菜单导航功能已初始化');
        
        // 初始化油价获取功能
        setupOilPriceFetch();
        console.log('油价获取功能已初始化');
        
        // 初始化进制转换功能
        setupBaseConverter();
        console.log('进制转换功能已初始化');
        
        // 初始化色值转换功能
        setupColorConverter();
        console.log('色值转换功能已初始化');
        
        // 初始化贝塞尔曲线功能
        setupBezierCurve();
        console.log('贝塞尔曲线功能已初始化');
        
        // 初始化计算
        calculateCosts();
        console.log('Futils 已完全加载');
        
    } catch (error) {
        console.error('Futils 加载过程中出现错误:', error);
    }
});

// 菜单导航功能
function setupMenuNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    const toolContainers = document.querySelectorAll('.tool-container');
    
    console.log('找到菜单项数量:', menuItems.length);
    console.log('找到工具容器数量:', toolContainers.length);
    
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const toolId = item.getAttribute('data-tool');
            console.log('点击菜单项:', toolId);
            
            // 更新菜单项状态
            menuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');
            
            // 更新body的data-tool属性以改变背景色
            document.body.setAttribute('data-tool', toolId);
            
            // 显示对应的工具容器
            toolContainers.forEach(container => {
                if (container.id === toolId) {
                    container.classList.remove('hidden');
                    console.log('显示容器:', container.id);
                } else {
                    container.classList.add('hidden');
                    console.log('隐藏容器:', container.id);
                }
            });
            
            // 如果是油耗计算器，重新计算
            if (toolId === 'fuel-calculator') {
                calculateCosts();
            }
            
            // 如果是贝塞尔曲线，重新初始化canvas
            if (toolId === 'bezier-curve') {
                setTimeout(() => {
                    const bezierCanvas = document.getElementById('bezierCanvas');
                    if (bezierCanvas) {
                        // 重新计算canvas尺寸
                        const rect = bezierCanvas.getBoundingClientRect();
                        bezierCanvas.width = rect.width || 800;
                        bezierCanvas.height = rect.height || 600;
                        
                        // 重新设置曲线类型以居中显示
                        if (window.setCurveType) {
                            window.setCurveType('linear');
                        }
                        
                        // 触发重新绘制
                        const event = new Event('resize');
                        window.dispatchEvent(event);
                    }
                }, 200);
            }
        });
    });
    
    // 初始化默认背景色
    document.body.setAttribute('data-tool', 'fuel-calculator');
    console.log('菜单导航功能设置完成');
}

// 油价获取功能
function setupOilPriceFetch() {
    const fetchBtn = document.getElementById('fetchOilPrice');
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

// 进制转换功能
function setupBaseConverter() {
    const binaryInput = document.getElementById('binaryInput');
    const decimalInput = document.getElementById('decimalInput');
    const hexInput = document.getElementById('hexInput');
    const copyButtons = document.querySelectorAll('.copy-btn');
    
    // 进制转换函数
    function convertBase(value, fromBase, toBase) {
        if (!value) return '';
        
        try {
            const decimal = parseInt(value, fromBase);
            if (isNaN(decimal)) return '';
            
            if (toBase === 16) {
                return decimal.toString(16).toUpperCase();
            } else if (toBase === 2) {
                return decimal.toString(2);
            } else {
                return decimal.toString();
            }
        } catch (error) {
            return '';
        }
    }
    
    // 验证输入格式
    function validateInput(value, base) {
        if (!value) return true;
        
        const patterns = {
            2: /^[01]+$/,
            10: /^\d+$/,
            16: /^[0-9A-Fa-f]+$/
        };
        
        return patterns[base].test(value);
    }
    
    // 更新输入框样式
    function updateInputStyle(input, isValid) {
        input.classList.remove('valid', 'invalid');
        if (input.value) {
            input.classList.add(isValid ? 'valid' : 'invalid');
        }
    }
    
    // 转换并更新所有输入框
    function convertAndUpdate(sourceInput, sourceBase) {
        const value = sourceInput.value.trim();
        
        // 验证源输入
        const isValid = validateInput(value, sourceBase);
        updateInputStyle(sourceInput, isValid);
        
        if (!isValid || !value) {
            // 清空其他输入框
            if (sourceInput !== binaryInput) binaryInput.value = '';
            if (sourceInput !== decimalInput) decimalInput.value = '';
            if (sourceInput !== hexInput) hexInput.value = '';
            return;
        }
        
        // 转换到其他进制
        if (sourceInput !== binaryInput) {
            binaryInput.value = convertBase(value, sourceBase, 2);
            updateInputStyle(binaryInput, true);
        }
        
        if (sourceInput !== decimalInput) {
            decimalInput.value = convertBase(value, sourceBase, 10);
            updateInputStyle(decimalInput, true);
        }
        
        if (sourceInput !== hexInput) {
            hexInput.value = convertBase(value, sourceBase, 16);
            updateInputStyle(hexInput, true);
        }
    }
    
    // 添加输入事件监听器
    binaryInput.addEventListener('input', () => {
        convertAndUpdate(binaryInput, 2);
    });
    
    decimalInput.addEventListener('input', () => {
        convertAndUpdate(decimalInput, 10);
    });
    
    hexInput.addEventListener('input', () => {
        convertAndUpdate(hexInput, 16);
    });
    
    // 复制功能
    copyButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const targetId = button.getAttribute('data-target');
            const targetInput = document.getElementById(targetId);
            const value = targetInput.value;
            
            if (value) {
                try {
                    await navigator.clipboard.writeText(value);
                    
                    // 显示复制成功状态
                    const originalText = button.innerHTML;
                    button.innerHTML = '<i class="fas fa-check"></i>';
                    button.classList.add('copied');
                    
                    // 恢复原始状态
                    setTimeout(() => {
                        button.innerHTML = originalText;
                        button.classList.remove('copied');
                    }, 1500);
                    
                    showNotification('已复制到剪贴板', 'success');
                } catch (error) {
                    showNotification('复制失败', 'error');
                }
            }
        });
    });
    
    // 初始化示例
    decimalInput.value = '255';
    convertAndUpdate(decimalInput, 10);
}

// 色值转换功能
function setupColorConverter() {
    // 获取DOM元素
    const alphaInput = document.getElementById('alphaInput');
    const redInput = document.getElementById('redInput');
    const greenInput = document.getElementById('greenInput');
    const blueInput = document.getElementById('blueInput');
    const alphaSlider = document.getElementById('alphaSlider');
    const redSlider = document.getElementById('redSlider');
    const greenSlider = document.getElementById('greenSlider');
    const blueSlider = document.getElementById('blueSlider');
    
    const cyanInput = document.getElementById('cyanInput');
    const magentaInput = document.getElementById('magentaInput');
    const yellowInput = document.getElementById('yellowInput');
    const blackInput = document.getElementById('blackInput');
    const cyanSlider = document.getElementById('cyanSlider');
    const magentaSlider = document.getElementById('magentaSlider');
    const yellowSlider = document.getElementById('yellowSlider');
    const blackSlider = document.getElementById('blackSlider');
    
    const colorDisplay = document.getElementById('colorDisplay');
    const argbValue = document.getElementById('argbValue');
    const rgbValue = document.getElementById('rgbValue');
    const hexValue = document.getElementById('hexValue');
    const cmykValue = document.getElementById('cmykValue');
    const hslValue = document.getElementById('hslValue');
    
    const colorPicker = document.getElementById('colorPicker');
    const hueSlider = document.getElementById('hueSlider');
    
    let currentColor = { a: 255, r: 255, g: 128, b: 0 };
    let isUpdating = false;
    
    // RGB转CMYK
    function rgbToCmyk(r, g, b) {
        r = r / 255;
        g = g / 255;
        b = b / 255;
        
        const k = 1 - Math.max(r, g, b);
        if (k === 1) {
            return { c: 0, m: 0, y: 0, k: 100 };
        }
        
        const c = (1 - r - k) / (1 - k) * 100;
        const m = (1 - g - k) / (1 - k) * 100;
        const y = (1 - b - k) / (1 - k) * 100;
        
        return {
            c: Math.round(c * 10) / 10,
            m: Math.round(m * 10) / 10,
            y: Math.round(y * 10) / 10,
            k: Math.round(k * 100 * 10) / 10
        };
    }
    
    // CMYK转RGB
    function cmykToRgb(c, m, y, k) {
        c = c / 100;
        m = m / 100;
        y = y / 100;
        k = k / 100;
        
        const r = 255 * (1 - c) * (1 - k);
        const g = 255 * (1 - m) * (1 - k);
        const b = 255 * (1 - y) * (1 - k);
        
        return {
            r: Math.round(r),
            g: Math.round(g),
            b: Math.round(b)
        };
    }
    
    // RGB转HSL
    function rgbToHsl(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;
        
        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        
        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100)
        };
    }
    
    // RGB转HEX
    function rgbToHex(r, g, b) {
        return '#' + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('').toUpperCase();
    }
    
    // 更新颜色显示
    function updateColorDisplay() {
        if (isUpdating) return;
        
        const { a, r, g, b } = currentColor;
        const cmyk = rgbToCmyk(r, g, b);
        const hsl = rgbToHsl(r, g, b);
        const hex = rgbToHex(r, g, b);
        
        // 更新颜色预览
        colorDisplay.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${a/255})`;
        
        // 更新颜色值显示
        argbValue.textContent = `argb(${a}, ${r}, ${g}, ${b})`;
        rgbValue.textContent = `rgb(${r}, ${g}, ${b})`;
        hexValue.textContent = hex;
        cmykValue.textContent = `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`;
        hslValue.textContent = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
        
        // 更新CMYK输入框
        isUpdating = true;
        cyanInput.value = cmyk.c;
        magentaInput.value = cmyk.m;
        yellowInput.value = cmyk.y;
        blackInput.value = cmyk.k;
        cyanSlider.value = cmyk.c;
        magentaSlider.value = cmyk.m;
        yellowSlider.value = cmyk.y;
        blackSlider.value = cmyk.k;
        isUpdating = false;
    }
    
    // ARGB输入事件
    function setupArgbInputs() {
        const argbInputs = [alphaInput, redInput, greenInput, blueInput];
        const argbSliders = [alphaSlider, redSlider, greenSlider, blueSlider];
        
        argbInputs.forEach((input, index) => {
            input.addEventListener('input', () => {
                const value = parseInt(input.value) || 0;
                currentColor = { ...currentColor };
                if (index === 0) currentColor.a = Math.max(0, Math.min(255, value));
                if (index === 1) currentColor.r = Math.max(0, Math.min(255, value));
                if (index === 2) currentColor.g = Math.max(0, Math.min(255, value));
                if (index === 3) currentColor.b = Math.max(0, Math.min(255, value));
                
                argbSliders[index].value = value;
                updateColorDisplay();
            });
        });
        
        argbSliders.forEach((slider, index) => {
            slider.addEventListener('input', () => {
                const value = parseInt(slider.value);
                currentColor = { ...currentColor };
                if (index === 0) currentColor.a = value;
                if (index === 1) currentColor.r = value;
                if (index === 2) currentColor.g = value;
                if (index === 3) currentColor.b = value;
                
                argbInputs[index].value = value;
                updateColorDisplay();
            });
        });
    }
    
    // CMYK输入事件
    function setupCmykInputs() {
        const cmykInputs = [cyanInput, magentaInput, yellowInput, blackInput];
        const cmykSliders = [cyanSlider, magentaSlider, yellowSlider, blackSlider];
        
        cmykInputs.forEach((input, index) => {
            input.addEventListener('input', () => {
                if (isUpdating) return;
                
                const value = parseFloat(input.value) || 0;
                const cmyk = {
                    c: parseFloat(cyanInput.value) || 0,
                    m: parseFloat(magentaInput.value) || 0,
                    y: parseFloat(yellowInput.value) || 0,
                    k: parseFloat(blackInput.value) || 0
                };
                
                currentColor = cmykToRgb(cmyk.c, cmyk.m, cmyk.y, cmyk.k);
                
                // 更新RGB输入框
                isUpdating = true;
                redInput.value = currentColor.r;
                greenInput.value = currentColor.g;
                blueInput.value = currentColor.b;
                redSlider.value = currentColor.r;
                greenSlider.value = currentColor.g;
                blueSlider.value = currentColor.b;
                isUpdating = false;
                
                updateColorDisplay();
            });
        });
        
        cmykSliders.forEach((slider, index) => {
            slider.addEventListener('input', () => {
                if (isUpdating) return;
                
                const value = parseFloat(slider.value);
                const cmyk = {
                    c: parseFloat(cyanSlider.value) || 0,
                    m: parseFloat(magentaSlider.value) || 0,
                    y: parseFloat(yellowSlider.value) || 0,
                    k: parseFloat(blackSlider.value) || 0
                };
                
                currentColor = cmykToRgb(cmyk.c, cmyk.m, cmyk.y, cmyk.k);
                
                // 更新RGB输入框
                isUpdating = true;
                redInput.value = currentColor.r;
                greenInput.value = currentColor.g;
                blueInput.value = currentColor.b;
                redSlider.value = currentColor.r;
                greenSlider.value = currentColor.g;
                blueSlider.value = currentColor.b;
                isUpdating = false;
                
                updateColorDisplay();
            });
        });
    }
    
    // 色盘选择器
    function setupColorPicker() {
        const ctx = colorPicker.getContext('2d');
        let isDrawing = false;
        
        function drawColorPicker() {
            const hue = parseInt(hueSlider.value);
            
            // 绘制色盘
            for (let x = 0; x < colorPicker.width; x++) {
                for (let y = 0; y < colorPicker.height; y++) {
                    const saturation = x / colorPicker.width;
                    const lightness = 1 - (y / colorPicker.height);
                    
                    const rgb = hslToRgb(hue, saturation * 100, lightness * 100);
                    ctx.fillStyle = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
                    ctx.fillRect(x, y, 1, 1);
                }
            }
        }
        
        function hslToRgb(h, s, l) {
            s /= 100;
            l /= 100;
            
            const c = (1 - Math.abs(2 * l - 1)) * s;
            const x = c * (1 - Math.abs((h / 60) % 2 - 1));
            const m = l - c / 2;
            let r = 0, g = 0, b = 0;
            
            if (0 <= h && h < 60) {
                r = c; g = x; b = 0;
            } else if (60 <= h && h < 120) {
                r = x; g = c; b = 0;
            } else if (120 <= h && h < 180) {
                r = 0; g = c; b = x;
            } else if (180 <= h && h < 240) {
                r = 0; g = x; b = c;
            } else if (240 <= h && h < 300) {
                r = x; g = 0; b = c;
            } else if (300 <= h && h < 360) {
                r = c; g = 0; b = x;
            }
            
            return {
                r: Math.round((r + m) * 255),
                g: Math.round((g + m) * 255),
                b: Math.round((b + m) * 255)
            };
        }
        
        // 初始化色盘
        drawColorPicker();
        
        // 色盘点击事件
        colorPicker.addEventListener('mousedown', (e) => {
            isDrawing = true;
            handleColorPickerClick(e);
        });
        
        colorPicker.addEventListener('mousemove', (e) => {
            if (isDrawing) {
                handleColorPickerClick(e);
            }
        });
        
        document.addEventListener('mouseup', () => {
            isDrawing = false;
        });
        
        function handleColorPickerClick(e) {
            const rect = colorPicker.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            if (x < 0 || x > colorPicker.width || y < 0 || y > colorPicker.height) return;
            
            const saturation = x / colorPicker.width;
            const lightness = 1 - (y / colorPicker.height);
            const hue = parseInt(hueSlider.value);
            
            const rgb = hslToRgb(hue, saturation * 100, lightness * 100);
            currentColor = { ...currentColor, ...rgb };
            
            // 更新ARGB输入框
            isUpdating = true;
            redInput.value = rgb.r;
            greenInput.value = rgb.g;
            blueInput.value = rgb.b;
            redSlider.value = rgb.r;
            greenSlider.value = rgb.g;
            blueSlider.value = rgb.b;
            isUpdating = false;
            
            updateColorDisplay();
        }
        
        // 色相滑块事件
        hueSlider.addEventListener('input', () => {
            drawColorPicker();
        });
    }
    
    // 推荐颜色
    function setupRecommendedColors() {
        const recommendedColors = [
            { name: '红色', rgb: [255, 0, 0], hex: '#FF0000' },
            { name: '橙色', rgb: [255, 165, 0], hex: '#FFA500' },
            { name: '黄色', rgb: [255, 255, 0], hex: '#FFFF00' },
            { name: '绿色', rgb: [0, 255, 0], hex: '#00FF00' },
            { name: '青色', rgb: [0, 255, 255], hex: '#00FFFF' },
            { name: '蓝色', rgb: [0, 0, 255], hex: '#0000FF' },
            { name: '紫色', rgb: [128, 0, 128], hex: '#800080' },
            { name: '粉色', rgb: [255, 192, 203], hex: '#FFC0CB' },
            { name: '棕色', rgb: [165, 42, 42], hex: '#A52A2A' },
            { name: '灰色', rgb: [128, 128, 128], hex: '#808080' },
            { name: '黑色', rgb: [0, 0, 0], hex: '#000000' },
            { name: '白色', rgb: [255, 255, 255], hex: '#FFFFFF' }
        ];
        
        const container = document.getElementById('recommendedColors');
        
        recommendedColors.forEach(color => {
            const item = document.createElement('div');
            item.className = 'recommended-color-item';
            item.innerHTML = `
                <div class="recommended-color-preview" style="background-color: ${color.hex}"></div>
                <div class="recommended-color-name">${color.name}</div>
                <div class="recommended-color-value">${color.hex}</div>
            `;
            
            item.addEventListener('click', () => {
                currentColor = { a: 255, r: color.rgb[0], g: color.rgb[1], b: color.rgb[2] };
                
                // 更新ARGB输入框
                isUpdating = true;
                alphaInput.value = currentColor.a;
                redInput.value = currentColor.r;
                greenInput.value = currentColor.g;
                blueInput.value = currentColor.b;
                alphaSlider.value = currentColor.a;
                redSlider.value = currentColor.r;
                greenSlider.value = currentColor.g;
                blueSlider.value = currentColor.b;
                isUpdating = false;
                
                updateColorDisplay();
            });
            
            container.appendChild(item);
        });
    }
    
    // 复制功能
    function setupCopyButtons() {
        const copyButtons = document.querySelectorAll('.color-converter-content .copy-btn');
        
        copyButtons.forEach(button => {
            button.addEventListener('click', async () => {
                const targetId = button.getAttribute('data-target');
                const targetElement = document.getElementById(targetId);
                const value = targetElement.textContent;
                
                if (value) {
                    try {
                        await navigator.clipboard.writeText(value);
                        
                        // 显示复制成功状态
                        const originalText = button.innerHTML;
                        button.innerHTML = '<i class="fas fa-check"></i>';
                        button.classList.add('copied');
                        
                        // 恢复原始状态
                        setTimeout(() => {
                            button.innerHTML = originalText;
                            button.classList.remove('copied');
                        }, 1500);
                        
                        showNotification('已复制到剪贴板', 'success');
                    } catch (error) {
                        showNotification('复制失败', 'error');
                    }
                }
            });
        });
    }
    
    // 初始化所有功能
    setupArgbInputs();
    setupCmykInputs();
    setupColorPicker();
    setupRecommendedColors();
    setupCopyButtons();
    updateColorDisplay();
}

// 贝塞尔曲线功能
function setupBezierCurve() {
    const canvas = document.getElementById('bezierCanvas');
    const ctx = canvas.getContext('2d');
    const curveTypeSelect = document.getElementById('curveType');
    const controlPointsContainer = document.getElementById('controlPointsContainer');
    const showControlPointsCheckbox = document.getElementById('showControlPoints');
    const showControlLinesCheckbox = document.getElementById('showControlLines');
    const showCurvePointsCheckbox = document.getElementById('showCurvePoints');
    const curveStepsInput = document.getElementById('curveSteps');
    const curveLengthElement = document.getElementById('curveLength');
    const controlPointCountElement = document.getElementById('controlPointCount');
    const curveEquationElement = document.getElementById('curveEquation');
    
    let controlPoints = [];
    let isDragging = false;
    let draggedPointIndex = -1;
    let canvasRect;
    

    
    // 预设曲线配置生成函数
    function generatePresetPoints(presetName) {
        const canvasWidth = canvas.width || 800;
        const canvasHeight = canvas.height || 600;
        const margin = 100;
        const centerX = canvasWidth / 2;
        const centerY = canvasHeight / 2;
        const availableWidth = canvasWidth - 2 * margin;
        
        const presets = {
            linear: {
                points: [
                    {x: margin, y: centerY},
                    {x: margin + availableWidth, y: centerY}
                ],
                equation: 'B(t) = P₀(1-t) + P₁t'
            },
            quadratic: {
                points: [
                    {x: margin, y: centerY},
                    {x: centerX, y: centerY - 120},
                    {x: margin + availableWidth, y: centerY}
                ],
                equation: 'B(t) = (1-t)²P₀ + 2(1-t)tP₁ + t²P₂'
            },
            cubic: {
                points: [
                    {x: margin, y: centerY},
                    {x: centerX - 100, y: centerY - 120},
                    {x: centerX + 100, y: centerY + 120},
                    {x: margin + availableWidth, y: centerY}
                ],
                equation: 'B(t) = (1-t)³P₀ + 3(1-t)²tP₁ + 3(1-t)t²P₂ + t³P₃'
            },
            's-curve': {
                points: [
                    {x: margin, y: centerY},
                    {x: margin + availableWidth * 0.3, y: centerY - 120},
                    {x: margin + availableWidth * 0.7, y: centerY + 120},
                    {x: margin + availableWidth, y: centerY}
                ],
                equation: 'B(t) = (1-t)³P₀ + 3(1-t)²tP₁ + 3(1-t)t²P₂ + t³P₃'
            },
            loop: {
                points: [
                    {x: centerX, y: centerY},
                    {x: centerX + 120, y: centerY - 80},
                    {x: centerX + 120, y: centerY + 80},
                    {x: centerX, y: centerY}
                ],
                equation: 'B(t) = (1-t)³P₀ + 3(1-t)²tP₁ + 3(1-t)t²P₂ + t³P₃'
            },
            wave: {
                points: [
                    {x: margin, y: centerY},
                    {x: margin + availableWidth * 0.2, y: centerY - 80},
                    {x: margin + availableWidth * 0.4, y: centerY + 80},
                    {x: margin + availableWidth * 0.6, y: centerY},
                    {x: margin + availableWidth * 0.8, y: centerY - 80},
                    {x: margin + availableWidth, y: centerY + 80}
                ],
                equation: 'B(t) = 多项式插值'
            },
            spiral: {
                points: [
                    {x: centerX, y: centerY},
                    {x: centerX + 80, y: centerY - 50},
                    {x: centerX + 120, y: centerY + 50},
                    {x: centerX, y: centerY + 100},
                    {x: centerX - 80, y: centerY + 50},
                    {x: centerX - 120, y: centerY - 50},
                    {x: centerX, y: centerY}
                ],
                equation: 'B(t) = 螺旋插值'
            }
        };
        
        return presets[presetName] || presets.linear;
    }
    
    // 强制重新计算canvas尺寸
    function recalculateCanvasSize() {
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width || 800;
        canvas.height = rect.height || 600;
        canvasRect = canvas.getBoundingClientRect();
    }
    
    // 初始化
    function init() {
        // 延迟初始化，确保DOM完全加载
        setTimeout(() => {
            // 设置canvas的实际尺寸
            recalculateCanvasSize();
            
            // 确保canvas尺寸设置完成后再设置曲线
            setTimeout(() => {
                setCurveType('linear');
                setupEventListeners();
                drawCurve();
            }, 50);
        }, 100);
    }
    
    // 设置事件监听器
    function setupEventListeners() {
        // 曲线类型选择
        curveTypeSelect.addEventListener('change', () => {
            setCurveType(curveTypeSelect.value);
        });
        
        // 显示选项
        showControlPointsCheckbox.addEventListener('change', drawCurve);
        showControlLinesCheckbox.addEventListener('change', drawCurve);
        showCurvePointsCheckbox.addEventListener('change', drawCurve);
        curveStepsInput.addEventListener('change', drawCurve);
        

        
        // 预设按钮
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const preset = btn.getAttribute('data-preset');
                if (preset === 'custom') {
                    setCurveType('cubic');
                } else {
                    loadPreset(preset);
                }
                
                // 更新按钮状态
                document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
        
        // 鼠标事件
        canvas.addEventListener('mousedown', handleMouseDown);
        canvas.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('mouseup', handleMouseUp);
        canvas.addEventListener('mouseleave', handleMouseUp);
        
        // 触摸事件
        canvas.addEventListener('touchstart', handleTouchStart);
        canvas.addEventListener('touchmove', handleTouchMove);
        canvas.addEventListener('touchend', handleTouchEnd);
        
        // 窗口大小改变时重新设置canvas尺寸
        window.addEventListener('resize', () => {
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width || 800;
            canvas.height = rect.height || 600;
            canvasRect = canvas.getBoundingClientRect();
            drawCurve();
        });
        
        // 监听贝塞尔曲线容器的显示事件
        const bezierContainer = document.getElementById('bezier-curve');
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (!bezierContainer.classList.contains('hidden')) {
                        // 当容器显示时，重新初始化canvas
                        setTimeout(() => {
                            const rect = canvas.getBoundingClientRect();
                            canvas.width = rect.width || 800;
                            canvas.height = rect.height || 600;
                            canvasRect = canvas.getBoundingClientRect();
                            drawCurve();
                        }, 100);
                    }
                }
            });
        });
        
        observer.observe(bezierContainer, { attributes: true });
    }
    

    
    // 设置曲线类型
    function setCurveType(type) {
        // 确保canvas尺寸是最新的
        recalculateCanvasSize();
        
        const typeConfigs = {
            linear: { count: 2, equation: 'B(t) = P₀(1-t) + P₁t' },
            quadratic: { count: 3, equation: 'B(t) = (1-t)²P₀ + 2(1-t)tP₁ + t²P₂' },
            cubic: { count: 4, equation: 'B(t) = (1-t)³P₀ + 3(1-t)²tP₁ + 3(1-t)t²P₂ + t³P₃' },
            quartic: { count: 5, equation: 'B(t) = (1-t)⁴P₀ + 4(1-t)³tP₁ + 6(1-t)²t²P₂ + 4(1-t)t³P₃ + t⁴P₄' }
        };
        
        const config = typeConfigs[type];
        if (!config) return;
        
        // 生成控制点
        controlPoints = [];
        const canvasWidth = canvas.width || 800;
        const canvasHeight = canvas.height || 600;
        const margin = 100; // 边距
        const availableWidth = canvasWidth - 2 * margin;
        const spacing = availableWidth / (config.count - 1);
        const centerY = canvasHeight / 2;
        
        for (let i = 0; i < config.count; i++) {
            controlPoints.push({
                x: margin + i * spacing,
                y: centerY + (i % 2 === 0 ? 0 : (i % 2 === 1 ? -80 : 80))
            });
        }
        
        updateControlPointsUI();
        updateCurveInfo();
        drawCurve();
    }
    
    // 加载预设
    function loadPreset(preset) {
        // 确保canvas尺寸是最新的
        recalculateCanvasSize();
        
        const presetConfig = generatePresetPoints(preset);
        if (presetConfig) {
            controlPoints = presetConfig.points.map(p => ({...p}));
            curveEquationElement.textContent = presetConfig.equation;
            updateControlPointsUI();
            updateCurveInfo();
            drawCurve();
        }
    }
    
    // 更新控制点UI
    function updateControlPointsUI() {
        controlPointsContainer.innerHTML = '';
        
        controlPoints.forEach((point, index) => {
            const group = document.createElement('div');
            group.className = 'control-point-group';
            const canvasWidth = canvas.width || 800;
            const canvasHeight = canvas.height || 600;
            group.innerHTML = `
                <label>P${index}:</label>
                <input type="number" value="${Math.round(point.x)}" min="0" max="${canvasWidth}" data-index="${index}" data-coord="x" placeholder="X">
                <input type="number" value="${Math.round(point.y)}" min="0" max="${canvasHeight}" data-index="${index}" data-coord="y" placeholder="Y">
            `;
            
            // 添加输入事件
            group.querySelectorAll('input').forEach(input => {
                input.addEventListener('change', (e) => {
                    const index = parseInt(e.target.dataset.index);
                    const coord = e.target.dataset.coord;
                    const value = parseInt(e.target.value);
                    
                    const canvasWidth = canvas.width || 800;
                    const canvasHeight = canvas.height || 600;
                    if (coord === 'x') {
                        controlPoints[index].x = Math.max(0, Math.min(canvasWidth, value));
                    } else {
                        controlPoints[index].y = Math.max(0, Math.min(canvasHeight, value));
                    }
                    
                    drawCurve();
                    updateCurveInfo();
                });
            });
            
            controlPointsContainer.appendChild(group);
        });
    }
    
    // 更新曲线信息
    function updateCurveInfo() {
        controlPointCountElement.textContent = controlPoints.length;
        
        // 计算曲线长度（近似）
        const steps = parseInt(curveStepsInput.value) || 100;
        let length = 0;
        let prevPoint = null;
        
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const point = calculateBezierPoint(t);
            
            if (prevPoint) {
                const dx = point.x - prevPoint.x;
                const dy = point.y - prevPoint.y;
                length += Math.sqrt(dx * dx + dy * dy);
            }
            prevPoint = point;
        }
        
        curveLengthElement.textContent = length.toFixed(2);
    }
    
    // 计算贝塞尔曲线点
    function calculateBezierPoint(t) {
        const n = controlPoints.length - 1;
        let x = 0, y = 0;
        
        for (let i = 0; i <= n; i++) {
            const coefficient = binomialCoefficient(n, i) * Math.pow(1 - t, n - i) * Math.pow(t, i);
            x += coefficient * controlPoints[i].x;
            y += coefficient * controlPoints[i].y;
        }
        
        return { x, y };
    }
    
    // 二项式系数
    function binomialCoefficient(n, k) {
        if (k > n) return 0;
        if (k === 0 || k === n) return 1;
        
        let result = 1;
        for (let i = 1; i <= k; i++) {
            result = result * (n - i + 1) / i;
        }
        return result;
    }
    
    // 绘制曲线
    function drawCurve() {
        // 清空画布
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 绘制网格
        drawGrid();
        
        // 绘制控制线
        if (showControlLinesCheckbox.checked) {
            drawControlLines();
        }
        
        // 绘制贝塞尔曲线
        drawBezierCurve();
        
        // 绘制控制点
        if (showControlPointsCheckbox.checked) {
            drawControlPoints();
        }
        
        // 绘制曲线点
        if (showCurvePointsCheckbox.checked) {
            drawCurvePoints();
        }
    }
    
    // 绘制网格
    function drawGrid() {
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 1;
        
        // 绘制垂直线
        for (let x = 0; x <= canvas.width; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }
        
        // 绘制水平线
        for (let y = 0; y <= canvas.height; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    }
    
    // 绘制控制线
    function drawControlLines() {
        ctx.strokeStyle = '#ccc';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        
        for (let i = 0; i < controlPoints.length - 1; i++) {
            ctx.beginPath();
            ctx.moveTo(controlPoints[i].x, controlPoints[i].y);
            ctx.lineTo(controlPoints[i + 1].x, controlPoints[i + 1].y);
            ctx.stroke();
        }
        
        ctx.setLineDash([]);
    }
    
    // 绘制贝塞尔曲线
    function drawBezierCurve() {
        const steps = parseInt(curveStepsInput.value) || 100;
        
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const point = calculateBezierPoint(t);
            
            if (i === 0) {
                ctx.moveTo(point.x, point.y);
            } else {
                ctx.lineTo(point.x, point.y);
            }
        }
        
        ctx.stroke();
    }
    
    // 绘制控制点
    function drawControlPoints() {
        controlPoints.forEach((point, index) => {
            // 绘制点
            ctx.fillStyle = '#667eea';
            ctx.beginPath();
            ctx.arc(point.x, point.y, 6, 0, 2 * Math.PI);
            ctx.fill();
            
            // 绘制边框
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // 绘制标签
            ctx.fillStyle = '#333';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`P${index}`, point.x, point.y - 10);
        });
    }
    
    // 绘制曲线点
    function drawCurvePoints() {
        const steps = parseInt(curveStepsInput.value) || 100;
        
        ctx.fillStyle = 'rgba(255, 0, 0, 0.6)';
        
        for (let i = 0; i <= steps; i += 5) {
            const t = i / steps;
            const point = calculateBezierPoint(t);
            
            ctx.beginPath();
            ctx.arc(point.x, point.y, 2, 0, 2 * Math.PI);
            ctx.fill();
        }
    }
    


    
    // 鼠标事件处理
    function handleMouseDown(e) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        
        // 检查是否点击了控制点
        for (let i = 0; i < controlPoints.length; i++) {
            const point = controlPoints[i];
            const distance = Math.sqrt((x - point.x) ** 2 + (y - point.y) ** 2);
            
            if (distance <= 15) {
                isDragging = true;
                draggedPointIndex = i;
                break;
            }
        }
    }
    
    function handleMouseMove(e) {
        if (!isDragging) return;
        
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        
        // 限制在画布范围内
        const clampedX = Math.max(0, Math.min(canvas.width, x));
        const clampedY = Math.max(0, Math.min(canvas.height, y));
        
        controlPoints[draggedPointIndex].x = clampedX;
        controlPoints[draggedPointIndex].y = clampedY;
        
        // 更新UI
        const inputs = controlPointsContainer.querySelectorAll(`[data-index="${draggedPointIndex}"]`);
        if (inputs.length >= 2) {
            inputs[0].value = Math.round(clampedX);
            inputs[1].value = Math.round(clampedY);
        }
        
        drawCurve();
        updateCurveInfo();
    }
    
    function handleMouseUp() {
        isDragging = false;
        draggedPointIndex = -1;
    }
    
    // 触摸事件处理
    function handleTouchStart(e) {
        e.preventDefault();
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const x = (touch.clientX - rect.left) * scaleX;
        const y = (touch.clientY - rect.top) * scaleY;
        
        // 检查是否点击了控制点
        for (let i = 0; i < controlPoints.length; i++) {
            const point = controlPoints[i];
            const distance = Math.sqrt((x - point.x) ** 2 + (y - point.y) ** 2);
            
            if (distance <= 20) {
                isDragging = true;
                draggedPointIndex = i;
                break;
            }
        }
    }
    
    function handleTouchMove(e) {
        e.preventDefault();
        if (!isDragging) return;
        
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const x = (touch.clientX - rect.left) * scaleX;
        const y = (touch.clientY - rect.top) * scaleY;
        
        // 限制在画布范围内
        const clampedX = Math.max(0, Math.min(canvas.width, x));
        const clampedY = Math.max(0, Math.min(canvas.height, y));
        
        controlPoints[draggedPointIndex].x = clampedX;
        controlPoints[draggedPointIndex].y = clampedY;
        
        // 更新UI
        const inputs = controlPointsContainer.querySelectorAll(`[data-index="${draggedPointIndex}"]`);
        if (inputs.length >= 2) {
            inputs[0].value = Math.round(clampedX);
            inputs[1].value = Math.round(clampedY);
        }
        
        drawCurve();
        updateCurveInfo();
    }
    
    function handleTouchEnd(e) {
        e.preventDefault();
        isDragging = false;
        draggedPointIndex = -1;
    }
    

    
    // 初始化
    init();
}
