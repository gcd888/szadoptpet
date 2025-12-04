// 小常识和关于我们模块
class DownModule {
    /**
     * 构造函数，初始化下部模块
     */
    constructor() {
        this.tipsData = null;
        this.aboutData = null;
        // 异步初始化，不等待结果
        (async () => {
            try {
                await this.init();
            } catch (error) {
                console.error('下部模块初始化失败:', error);
            }
        })();
    }

    /**
     * 初始化下部模块
     * 加载HTML模板和数据内容
     */
    async init() {
        try {
            const response = await fetch('../views/down.html');
            const html = await response.text();
            document.getElementById('down-container').innerHTML = html;
            
            await this.loadData();
        } catch (error) {
            console.error('加载下部模块失败:', error);
        }
    }

    /**
     * 异步加载模块数据
     * 加载小常识和关于我们的内容数据
     */
    async loadData() {
        const lang = window.i18n?.getCurrentLang() || 'cn';
        
        try {
            const [tipsResponse, aboutResponse] = await Promise.all([
                fetch(`../mock/${lang}/tips.json`),
                fetch(`../mock/${lang}/about.json`)
            ]);

            if (!tipsResponse.ok || !aboutResponse.ok) {
                throw new Error('获取数据失败');
            }

            this.tipsData = await tipsResponse.json();
            this.aboutData = await aboutResponse.json();

            this.renderTips();
            this.renderAbout();
        } catch (error) {
            console.error('加载数据失败:', error);
            this.useDefaultData();
        }
    }

    /**
     * 使用默认数据
     * 当无法加载JSON数据时使用默认内容
     */
    useDefaultData() {
        // 默认数据，当无法加载JSON时使用
        this.tipsData = {
            content: "正在加载小常识...",
            more_url: "#"
        };
        this.aboutData = {
            content: "正在加载关于我们...",
            more_url: "#"
        };
        
        this.renderTips();
        this.renderAbout();
    }



    /**
     * 渲染小常识内容
     * 显示小常识的摘要和更多链接
     */
    renderTips() {
        const tipsContent = document.getElementById('tips-content');
        if (!tipsContent || !this.tipsData) return;

        // 延迟执行以确保DOM渲染完成
        setTimeout(() => {
            const moreText = getMoreText('more');
            const truncatedContent = truncateTextByHeight(this.tipsData.content, tipsContent, moreText);
            const lang = window.i18n?.getCurrentLang() || 'cn';
            const baseUrl = 'http://www.szadoptpet.com/list/4.html';
            const url = lang === 'en' ? `${baseUrl}?lang=en` : baseUrl;
            
            // 如果内容已经被截取（包含省略号），则添加链接
            if (truncatedContent.endsWith('...')) {
                const textWithoutEllipsis = truncatedContent.slice(0, -3);
                tipsContent.innerHTML = `
                    ${textWithoutEllipsis.replace(/\n/g, '<br>')}
                    <a href="${url}" target="_blank">${moreText}</a>
                `;
            } else {
                // 如果没有截取，直接显示内容
                tipsContent.innerHTML = truncatedContent.replace(/\n/g, '<br>');
            }
        }, 100);
    }

    /**
     * 渲染关于我们内容
     * 显示关于我们的摘要和更多链接
     */
    renderAbout() {
        const aboutContent = document.getElementById('about-content');
        if (!aboutContent || !this.aboutData) return;

        // 延迟执行以确保DOM渲染完成
        setTimeout(() => {
            const moreText = getMoreText('details');
            const truncatedContent = truncateTextByHeight(this.aboutData.content, aboutContent, moreText);
            const lang = window.i18n?.getCurrentLang() || 'cn';
            const baseUrl = 'http://www.szadoptpet.com/list/5.html';
            const url = lang === 'en' ? `${baseUrl}?lang=en` : baseUrl;
            
            // 如果内容已经被截取（包含省略号），则添加链接
            if (truncatedContent.endsWith('...')) {
                const textWithoutEllipsis = truncatedContent.slice(0, -3);
                aboutContent.innerHTML = `
                    ${textWithoutEllipsis.replace(/\n/g, '<br>')}
                    <a href="${url}" target="_blank">${moreText}</a>
                `;
            } else {
                // 如果没有截取，直接显示内容
                aboutContent.innerHTML = truncatedContent.replace(/\n/g, '<br>');
            }
        }, 100);
    }
}

// 初始化down模块
window.downModule = new DownModule();