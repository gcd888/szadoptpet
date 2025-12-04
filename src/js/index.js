// 主页面初始化脚本

/**
 * DOM加载完成后的初始化函数
 * 确保所有模块正确加载和初始化
 */
document.addEventListener('DOMContentLoaded', async function() {
    console.log('DOM加载完成，开始初始化...');
    
    // 等待国际化初始化完成
    if (window.i18n) {
        console.log('等待国际化初始化...');
        await new Promise(resolve => {
            const checkI18n = () => {
                if (window.i18n && window.i18n.translations.cn) {
                    resolve();
                } else {
                    setTimeout(checkI18n, 100);
                }
            };
            checkI18n();
        });
        console.log('国际化初始化完成');
    }
    
    // 等待所有模块加载完成
    await new Promise(resolve => {
        const checkModules = () => {
            if (window.headerModule && window.upModule && window.middleModule && window.downModule && window.footerModule) {
                resolve();
            } else {
                setTimeout(checkModules, 100);
            }
        };
        checkModules();
    });
    
    // 确保翻译正确应用
    if (window.i18n) {
        setTimeout(() => {
            window.i18n.applyTranslations();
            console.log('翻译重新应用完成');
        }, 500);
    }
    
    console.log('宠物领养网站加载成功');
});