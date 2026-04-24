// 引入核心排盘库
const lunar = require('@tony801015/chinese-lunar');

export default function handler(req, res) {
    // 允许跨域请求 (CORS)，方便后续可能的前端接入
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    // 支持 GET 和 POST 两种请求方式接收参数
    const params = req.method === 'POST' ? req.body : req.query;
    const { year, month, day, hour } = params;

    // 基础校验：必须提供年月日
    if (!year || !month || !day) {
        return res.status(400).json({ 
            success: false, 
            error: "缺失必要参数：year, month, day" 
        });
    }

    try {
        // 1. 初始化阳历日期
        let baziInstance = lunar(year, month, day);

        // 2. 如果用户提供了具体出生时辰（00-23），则注入时间
        if (hour) {
            baziInstance = baziInstance.setTime(hour);
        }

        // 3. 获取所有命理基础参数
        const result = baziInstance.getJson();

        // 4. 返回标准化的 JSON 数据给 Coze
        return res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {
        return res.status(500).json({ 
            success: false, 
            error: "排盘计算出错: " + error.message 
        });
    }
}