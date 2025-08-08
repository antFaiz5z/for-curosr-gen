// Futils 默认配置文件
window.FUTILS_CONFIG = {
    // 油价API配置
    oilPrice: {
        // 聚合数据API - 免费申请地址：https://www.juhe.cn/docs/api/id/51
        apiUrl: 'http://apis.juhe.cn/oil_price/query',
        defaultProvince: '北京', // 默认查询省份
        provinces: [
            '北京', '上海', '天津', '重庆', '河北', '山西', '内蒙古', '辽宁', '吉林', '黑龙江',
            '江苏', '浙江', '安徽', '福建', '江西', '山东', '河南', '湖北', '湖南', '广东',
            '广西', '海南', '四川', '贵州', '云南', '西藏', '陕西', '甘肃', '青海', '宁夏', '新疆'
        ]
    },
    
    // 应用设置
    app: {
        name: 'Futils',
        version: '1.0.0',
        description: '实用工具集合'
    },
    
    // 默认值
    defaults: {
        gasPrice92: 7.8,
        gasPrice95: 8.5,
        gasPrice98: 9.2,
        gasConsumption: 8,
        electricPrice: 0.5,
        electricConsumptionMin: 12,
        electricConsumptionMax: 14
    }
};
