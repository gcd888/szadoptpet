// 头部模块
class HeaderModule {
    /**
     * 构造函数，初始化头部模块
     */
    constructor() {
        this.loaded = false;
        // 等待DOM加载完成后再初始化
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.init();
            });
        } else {
            this.init();
        }
    }

    /**
     * 初始化头部模块
     * 加载头部HTML模板并设置国际化事件
     */
    async init() {
        try {
            console.log('开始加载头部模块...');
            const response = await fetch('../views/header.html');
            const headerHtml = await response.text();
            
            const container = document.getElementById('header-container');
            if (container) {
                container.innerHTML = headerHtml;
                console.log('头部HTML已插入');
                this.loaded = true;
                
                // 等待国际化加载完成后再设置事件
                if (window.i18n) {
                    // 等待国际化完全初始化
                    setTimeout(() => {
                        window.i18n.setupLanguageToggle();
                        // 重新应用翻译以确保头部正确显示
                        window.i18n.applyTranslations();
                        console.log('头部翻译已应用');
                    }, 200);
                }
            } else {
                console.error('header-container 元素未找到');
            }
        } catch (error) {
            console.error('加载头部模块失败:', error);
        }
    }
}

// 初始化头部模块
window.headerModule = new HeaderModule();