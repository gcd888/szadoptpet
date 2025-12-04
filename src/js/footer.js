// 页脚模块
class FooterModule {
    /**
     * 构造函数，初始化页脚模块
     */
    constructor() {
        this.footerData = null;
        // 异步初始化，不等待结果
        (async () => {
            try {
                await this.init();
            } catch (error) {
                console.error('页脚模块初始化失败:', error);
            }
        })();
    }

    /**
     * 初始化页脚模块
     * 加载HTML模板和页脚数据
     */
    async init() {
        try {
            const response = await fetch('../views/footer.html');
            const html = await response.text();
            document.getElementById('footer-container').innerHTML = html;
            
            await this.loadData();
        } catch (error) {
            console.error('加载页脚模块失败:', error);
        }
    }

    /**
     * 异步加载页脚数据
     * 从JSON文件加载页脚信息
     */
    async loadData() {
        const lang = window.i18n?.getCurrentLang() || 'cn';
        
        try {
            const response = await fetch(`../mock/${lang}/footer.json`);
            
            if (!response.ok) {
                throw new Error('获取页脚数据失败');
            }
            
            this.footerData = await response.json();

            this.renderFooter();
        } catch (error) {
            console.error('加载页脚数据失败:', error);
            this.useDefaultData();
        }
    }

    /**
     * 使用默认数据
     * 当无法加载JSON数据时使用默认页脚信息
     */
    useDefaultData() {
        // 默认数据，当无法加载JSON时使用
        this.footerData = {
            copyright: "版权所有：",
            organization: "深圳宠物领养中心",
            working_hours: "工作时间：",
            hours: "周一至周日   早上9:00-12:00   下午1:30-6:00",
            contact: "联系方式：",
            phones: [
                { label: "座机", number: "0755-86035169", description: "座机：0755-86035169" },
                { label: "苏先生", number: "13717112376", description: "苏先生：137 1711 2376" },
                { label: "王先生", number: "13794497660", description: "王先生：137 9449 7660" }
            ],
            addresses: [
                { title: "地址一：", detail: "深圳市南山区沙河街道睿印商城B2层 下沉广场 喵喵领养小屋（地铁红树湾南E出口旁）" }
            ],
            qq_group: "Q&nbsp;Q&nbsp;&nbsp;&nbsp;群：",
            qq_number: "26563144",
            icp: "粤ICP备17144833号-2"
        };
        
        this.renderFooter();
    }

    /**
     * 渲染页脚内容
     * 分别渲染各个部分的内容
     */
    renderFooter() {
        if (!this.footerData) return;

        // 渲染版权所有
        this.renderCopyright();
        
        // 渲染工作时间
        this.renderHours();
        
        // 渲染联系方式
        this.renderContact();
        
        // 渲染地址信息
        this.renderAddresses();
        
        // 渲染QQ群
        this.renderQQ();
        
        // 渲染ICP备案
        this.renderICP();
    }

    /**
     * 渲染版权所有部分
     */
    renderCopyright() {
        const copyrightElement = document.getElementById('footer-copyright');
        if (copyrightElement && this.footerData.organization) {
            copyrightElement.innerHTML = `<span>${this.footerData.organization}</span>`;
        }
    }

    /**
     * 渲染工作时间部分
     */
    renderHours() {
        const hoursElement = document.getElementById('footer-hours');
        if (hoursElement && this.footerData.hours) {
            hoursElement.innerHTML = `<span>${this.footerData.hours}</span>`;
        }
    }

    /**
     * 渲染联系方式部分
     */
    renderContact() {
        const contactElement = document.getElementById('footer-contact');
        if (contactElement && this.footerData.phones) {
            // 将联系方式并排显示，用空格分隔
            const contactHTML = this.footerData.phones.map(phone => 
                `<span>${phone.description}</span>`
            ).join(' &nbsp;&nbsp; ');
            contactElement.innerHTML = contactHTML;
        }
    }

    /**
     * 渲染地址信息部分
     */
    renderAddresses() {
        const addressesContainer = document.getElementById('footer-addresses');
        if (addressesContainer && this.footerData.addresses) {
            const addressesHTML = this.footerData.addresses.map(address => `
                <div class="rows clr">
                    <div class="leftName">${address.title}</div>
                    <div class="rightCnt"><span>${address.detail}</span></div>
                </div>
            `).join('');
            addressesContainer.innerHTML = addressesHTML;
        }
    }

    /**
     * 渲染QQ群部分
     */
    renderQQ() {
        const qqElement = document.getElementById('footer-qq');
        if (qqElement && this.footerData.qq_number) {
            qqElement.innerHTML = `<span>${this.footerData.qq_number}</span>`;
        }
    }

    /**
     * 渲染ICP备案部分
     */
    renderICP() {
        const icpElement = document.getElementById('footer-icp');
        if (icpElement && this.footerData.icp) {
            icpElement.innerHTML = `<a href="http://www.miitbeian.gov.cn/" target="_blank" rel="noopener">${this.footerData.icp}</a>`;
        }
    }
}

// 初始化footer模块
window.footerModule = new FooterModule();