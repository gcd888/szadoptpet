// 国际化配置
class I18n {
    /**
     * 构造函数，初始化国际化实例
     */
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'cn';
        this.translations = {};
        this.init();
    }

    /**
     * 初始化国际化功能
     * 加载翻译文件并应用翻译，设置语言切换事件
     */
    async init() {
        await this.loadTranslations();
        // 等待DOM加载完成后再应用翻译
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                // 延迟更长时间确保所有模块都已加载
                setTimeout(() => {
                    this.applyTranslations();
                    this.setupLanguageToggle();
                }, 300);
            });
        } else {
            // 延迟更长时间确保所有模块都已加载
            setTimeout(() => {
                this.applyTranslations();
                this.setupLanguageToggle();
            }, 300);
        }
    }

    /**
     * 异步加载翻译文件
     * 加载中文和英文的翻译配置
     */
    async loadTranslations() {
        try {
            const cnResponse = await fetch('../i18n/lang_cn.json');
            const enResponse = await fetch('../i18n/lang_en.json');
            
            this.translations = {
                cn: await cnResponse.json(),
                en: await enResponse.json()
            };
        } catch (error) {
            console.error('加载翻译文件失败:', error);
        }
    }

    /**
     * 根据键值获取翻译文本
     * @param {string} key - 翻译键，支持点号分隔的嵌套键
     * @returns {string} 翻译后的文本或原始键名
     */
    t(key) {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];
        
        for (const k of keys) {
            value = value?.[k];
        }
        
        return value || key;
    }

    /**
     * 应用翻译到页面元素
     * 更新带有data-i18n属性的元素、页面标题和语言切换按钮
     */
    applyTranslations() {
        // 更新带有 data-i18n 属性的元素
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.t(key);
            
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translation;
            } else if (element.tagName === 'META') {
                element.content = translation;
            } else if (element.hasAttribute('data-has-icon')) {
                // 对于有图标的元素，只更新文本内容，保留em元素
                const emElement = element.querySelector('em');
                if (emElement) {
                    // 清除所有文本节点，保留em元素
                    const textNodes = Array.from(element.childNodes).filter(node => 
                        node.nodeType === Node.TEXT_NODE
                    );
                    textNodes.forEach(node => node.remove());
                    // 在em元素前插入新的翻译文本
                    element.insertBefore(document.createTextNode(translation), emElement);
                } else {
                    element.innerHTML = translation + '<em></em>';
                }
            } else {
                element.textContent = translation;
            }
        });

        // 更新页面标题
        const titleTranslation = this.t('site.title');
        if (titleTranslation) {
            document.title = titleTranslation;
        }

        // 更新logo图片
        this.updateLogo();

        // 更新导航栏样式
        this.updateNavStyles();

        // 更新语言切换按钮
        this.updateLanguageToggle();
    }

    /**
     * 设置当前语言
     * @param {string} lang - 语言代码 ('cn' 或 'en')
     */
    setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('language', lang);
        
        // 延迟应用翻译，确保DOM已更新
        setTimeout(() => {
            this.applyTranslations();
        }, 50);
        
        // 重新加载数据
        this.reloadData();
    }

    /**
     * 更新logo图片
     * 根据当前语言切换对应的logo
     */
    updateLogo() {
        const logoImg = document.getElementById('logo-img');
        if (logoImg) {
            const logoPath = this.currentLang === 'en' ? '../img/pic/logo_en.png' : '../img/pic/logo.png';
            logoImg.src = logoPath;
        }
    }

    /**
     * 更新导航栏样式
     * 根据当前语言调整导航栏字体大小和间距
     */
    updateNavStyles() {
        const navLinks = document.querySelectorAll('.nav li .lev1');
        const navItems = document.querySelectorAll('.nav li');
        const dropdownLinks = document.querySelectorAll('.nav li .hideNav a');

        // 检查导航元素是否存在
        if (navLinks.length === 0) {
            console.warn('导航栏元素未找到，跳过样式更新');
            return;
        }

        if (this.currentLang === 'en') {
            // 英文版本样式
            navLinks.forEach(link => {
                link.style.fontSize = '12px';
            });
            navItems.forEach(item => {
                item.style.padding = '0 13px';
            });
            dropdownLinks.forEach(link => {
                link.style.fontSize = '12px';
            });
        } else {
            // 中文版本样式 - 恢复到CSS默认值
            navLinks.forEach(link => {
                link.style.fontSize = ''; // 清除内联样式，使用CSS默认值
            });
            navItems.forEach(item => {
                item.style.padding = ''; // 清除内联样式，使用CSS默认值
            });
            dropdownLinks.forEach(link => {
                link.style.fontSize = ''; // 清除内联样式，使用CSS默认值
            });
        }
    }

    /**
     * 更新语言切换按钮的显示状态
     * 高亮当前选中的语言
     */
    updateLanguageToggle() {
        const langLinks = document.querySelectorAll('.language a');
        langLinks.forEach(link => {
            link.classList.remove('current');
            if (link.textContent.includes(this.currentLang === 'cn' ? '中文' : 'English')) {
                link.classList.add('current');
            }
        });
    }

    /**
     * 设置语言切换事件监听器
     * 为语言链接添加点击事件
     */
    setupLanguageToggle() {
        const langLinks = document.querySelectorAll('.language a');
        langLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = link.textContent.includes('中文') ? 'cn' : 'en';
                this.setLanguage(lang);
            });
        });
    }

    /**
     * 重新加载所有模块的数据
     * 当语言切换时，重新加载各模块的内容
     */
    async reloadData() {
        // 重新加载各模块的数据
        if (window.upModule) {
            await window.upModule.loadData();
        }
        if (window.middleModule) {
            await window.middleModule.loadData();
        }
        if (window.downModule) {
            await window.downModule.loadData();
        }
        if (window.footerModule) {
            await window.footerModule.loadData();
        }
        
        // 确保头部模块也重新应用翻译
        if (window.headerModule) {
            // 等待头部模块加载完成后再应用翻译
            setTimeout(() => {
                this.applyTranslations();
            }, 200);
        }
    }

    /**
     * 获取当前语言代码
     * @returns {string} 当前语言代码
     */
    getCurrentLang() {
        return this.currentLang;
    }
}

// 初始化国际化
window.i18n = new I18n();