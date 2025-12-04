// 轮播图、最新消息、领养须知模块
class UpModule {
    /**
     * 构造函数，初始化上部模块
     */
    constructor() {
        this.carouselData = [];
        this.newsData = null;
        this.noticeData = null;
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        // 异步初始化，不等待结果
        (async () => {
            try {
                await this.init();
            } catch (error) {
                console.error('上部模块初始化失败:', error);
            }
        })();
    }

    /**
     * 初始化上部模块
     * 加载HTML模板、数据并初始化轮播功能
     */
    async init() {
        try {
            const response = await fetch('../views/up.html');
            const html = await response.text();
            document.getElementById('up-container').innerHTML = html;

            await this.loadData();
            this.initCarousel();

            // 监听国际化变化，重新初始化轮播图事件
            if (window.i18n) {
                // 在国际化应用翻译后重新绑定事件
                setTimeout(() => {
                    this.rebindCarouselEvents();
                }, 500);

                // 监听语言切换事件
                const languageButtons = document.querySelectorAll('.language-toggle button');
                languageButtons.forEach(button => {
                    button.addEventListener('click', () => {
                        setTimeout(() => {
                            this.rebindCarouselEvents();
                        }, 1000);
                    });
                });
            }
        } catch (error) {
            console.error('加载上部模块失败:', error);
        }
    }

    /**
     * 异步加载模块数据
     * 加载猫狗数据、最新消息和领养须知信息
     */
    async loadData() {
        const lang = window.i18n?.getCurrentLang() || 'cn';

        try {
            // 加载猫狗数据用于轮播
            const [catResponse, dogResponse, newsResponse, noticeResponse] = await Promise.all([
                fetch(`../mock/${lang}/cat.json`),
                fetch(`../mock/${lang}/dog.json`),
                fetch(`../mock/${lang}/news.json`),
                fetch(`../mock/${lang}/notice.json`)
            ]);

            if (!catResponse.ok || !dogResponse.ok || !newsResponse.ok || !noticeResponse.ok) {
                throw new Error('获取数据失败');
            }

            const cats = await catResponse.json();
            const dogs = await dogResponse.json();
            this.newsData = await newsResponse.json();
            this.noticeData = await noticeResponse.json();

            // 轮播图：按isshow为true且按createDate倒序显示前2只猫和2只狗
            const availableCats = cats.filter(cat => cat.isshow && (cat.status === '待领养' || cat.status === 'For Adoption'));
            const availableDogs = dogs.filter(dog => dog.isshow && (dog.status === '待领养' || dog.status === 'For Adoption'));

            // 按createDate倒序排序
            const sortedCats = this.sortByCreateDateDesc(availableCats);
            const sortedDogs = this.sortByCreateDateDesc(availableDogs);

            this.carouselData = [
                ...sortedCats.slice(0, 2),
                ...sortedDogs.slice(0, 2)
            ];

            this.renderCarousel();
            this.renderNews();
            this.renderNotice();
        } catch (error) {
            console.error('加载数据失败:', error);
            // 使用默认数据
            this.useDefaultData();
        }
    }

    /**
     * 渲染轮播图内容
     * 生成轮播图片和指示按钮
     */
    renderCarousel() {
        const moveContainer = document.getElementById('carousel-move');
        const btnContainer = document.getElementById('carousel-btn');

        if (!moveContainer || !btnContainer) return;

        // 生成轮播内容
        moveContainer.innerHTML = this.carouselData.map(pet => `
            <li>
                <a href="${pet.detail_url}">
                    <img src="${pet.image_url}" alt="${pet.name}" class="pic">
                    <div class="des">
                        ${pet.status} ${pet.gender === '公' ? (window.i18n?.getCurrentLang() === 'en' ? 'Male' : '公') : (window.i18n?.getCurrentLang() === 'en' ? 'Female' : '母')} ${pet.name} ${pet.breed} ${pet.neutered}
                    </div>
                </a>
            </li>
        `).join('');

        // 生成按钮
        btnContainer.innerHTML = this.carouselData.map((_, index) => `
            <li class="${index === 0 ? 'current' : ''}" data-index="${index}"></li>
        `).join('');

 // 延迟绑定事件，确保DOM完全更新
        setTimeout(() => {
            // 重新获取按钮容器，防止国际化系统重新渲染
            const currentBtnContainer = document.getElementById('carousel-btn');
            if (!currentBtnContainer) return;

            // 清除所有现有事件监听器
            const newBtnContainer = currentBtnContainer.cloneNode(true);
            currentBtnContainer.parentNode.replaceChild(newBtnContainer, currentBtnContainer);

            // 直接为每个按钮绑定事件
            newBtnContainer.querySelectorAll('li').forEach((btn, index) => {
                // 鼠标悬停时切换到对应图片
                btn.addEventListener('mouseenter', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('鼠标悬停在按钮:', index);
                    this.goToSlide(index);
                    // 当前选中的按钮保持高亮
                    e.target.style.opacity = '1';
                });

                // 鼠标离开其他按钮时恢复透明度
                btn.addEventListener('mouseleave', (e) => {
                    if (index !== this.currentSlide) {
                        e.target.style.opacity = '0.6';
                    }
                });
            });

            console.log('轮播图按钮事件已绑定，按钮数量:', newBtnContainer.querySelectorAll('li').length);
        }, 50);
    }



    /**
     * 渲染最新消息内容
     * 显示最新消息的摘要和更多链接
     */
    renderNews() {
        const newsContent = document.getElementById('news-content');
        if (!newsContent || !this.newsData) return;

        // 延迟执行以确保DOM渲染完成
        setTimeout(() => {
            const moreText = getMoreText('more');
            const truncatedContent = truncateTextByHeight(this.newsData.content, newsContent, moreText);
            const lang = window.i18n?.getCurrentLang() || 'cn';
            const baseUrl = 'http://www.szadoptpet.com/list/2.html';
            const url = lang === 'en' ? `${baseUrl}?lang=en` : baseUrl;

            // 如果内容已经被截取（包含省略号），则添加链接
            if (truncatedContent.endsWith('...')) {
                const textWithoutEllipsis = truncatedContent.slice(0, -3);
                newsContent.innerHTML = `
                    ${textWithoutEllipsis}
                    <a href="${url}" target="_blank">${moreText}</a>
                `;
            } else {
                // 如果没有截取，直接显示内容
                newsContent.innerHTML = truncatedContent;
            }
        }, 100);
    }

    /**
     * 渲染领养须知内容
     * 显示领养须知的摘要和更多链接
     */
    renderNotice() {
        const noticeContent = document.getElementById('notice-content');
        if (!noticeContent || !this.noticeData) return;

        // 延迟执行以确保DOM渲染完成
        setTimeout(() => {
            const moreText = getMoreText('more');
            const truncatedContent = truncateTextByHeight(this.noticeData.content, noticeContent, moreText);
            const lang = window.i18n?.getCurrentLang() || 'cn';
            const baseUrl = 'http://www.szadoptpet.com/list/3.html';
            const url = lang === 'en' ? `${baseUrl}?lang=en` : baseUrl;

            // 如果内容已经被截取（包含省略号），则添加链接
            if (truncatedContent.endsWith('...')) {
                const textWithoutEllipsis = truncatedContent.slice(0, -3);
                noticeContent.innerHTML = `
                    ${textWithoutEllipsis}
                    <a href="${url}" target="_blank">${moreText}</a>
                `;
            } else {
                // 如果没有截取，直接显示内容
                noticeContent.innerHTML = truncatedContent;
            }
        }, 100);
    }

    /**
     * 初始化轮播功能
     * 设置自动播放和鼠标悬停事件
     */
    initCarousel() {
        if (this.carouselData.length <= 1) return;

        // 延迟初始化，确保DOM完全渲染完成
        setTimeout(() => {
            this.startAutoPlay();

            // 鼠标悬停时停止自动播放
            const carousel = document.querySelector('.scrollFun');
            if (carousel) {
                // 鼠标进入整个轮播区域时暂停自动播放
                carousel.addEventListener('mouseenter', () => {
                    this.stopAutoPlay();
                    // 立即更新当前幻灯片的位置
                    const moveContainer = document.getElementById('carousel-move');
                    if (moveContainer) {
                        const offset = -this.currentSlide * 425;
                        moveContainer.style.marginLeft = `${offset}px`;
                    }
                });

                // 鼠标离开整个轮播区域时恢复自动播放
                carousel.addEventListener('mouseleave', () => {
                    this.startAutoPlay();
                });
            }
        }, 100);
    }

    /**
     * 重新绑定轮播图事件
     * 在国际化系统重新渲染DOM后调用
     */
    rebindCarouselEvents() {
        const btnContainer = document.getElementById('carousel-btn');
        if (!btnContainer) return;

        // 移除旧的事件监听器（如果存在）
        btnContainer.removeEventListener('click', this.handleCarouselClick);
        btnContainer.removeEventListener('mouseover', this.handleCarouselMouseOver);
        btnContainer.removeEventListener('mouseout', this.handleCarouselMouseOut);

        // 绑定新的事件监听器
        this.handleCarouselClick = (e) => {
            if (e.target.tagName === 'LI') {
                const index = parseInt(e.target.getAttribute('data-index'));
                if (!isNaN(index)) {
                    e.preventDefault();
                    e.stopPropagation();
                    this.goToSlide(index);
                }
            }
        };

        this.handleCarouselMouseOver = (e) => {
            if (e.target.tagName === 'LI') {
                e.target.style.opacity = '1';
            }
        };

        this.handleCarouselMouseOut = (e) => {
            if (e.target.tagName === 'LI') {
                const index = parseInt(e.target.getAttribute('data-index'));
                if (!isNaN(index) && index !== this.currentSlide) {
                    e.target.style.opacity = '0.6';
                }
            }
        };

        btnContainer.addEventListener('click', this.handleCarouselClick);
        btnContainer.addEventListener('mouseover', this.handleCarouselMouseOver);
        btnContainer.addEventListener('mouseout', this.handleCarouselMouseOut);

        console.log('轮播图事件已重新绑定');
    }

    /**
     * 跳转到指定轮播图
     * @param {number} index - 目标轮播图的索引
     */
    goToSlide(index) {
        const moveContainer = document.getElementById('carousel-move');
        const buttons = document.querySelectorAll('#carousel-btn li');

        if (!moveContainer || buttons.length === 0) {
            console.warn('轮播图元素未找到:', { moveContainer: !!moveContainer, buttonCount: buttons.length });
            return;
        }

        console.log('切换到轮播图:', index);
        this.currentSlide = index;
        const offset = -index * 425;
        moveContainer.style.marginLeft = `${offset}px`;

        // 更新按钮状态
        buttons.forEach((btn, i) => {
            btn.classList.toggle('current', i === index);
        });
    }

    /**
     * 切换到下一张轮播图
     */
    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.carouselData.length;
        this.goToSlide(nextIndex);
    }

    /**
     * 开始自动播放轮播图
     */
    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => this.nextSlide(), 3000);
    }

    /**
     * 停止自动播放轮播图
     */
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    /**
     * 按createDate倒序排序
     * @param {Array} pets - 宠物数据数组
     * @returns {Array} 排序后的宠物数组
     */
    sortByCreateDateDesc(pets) {
        return pets.sort((a, b) => {
            // 如果没有createDate字段，将其排在最后
            if (!a.createDate) return 1;
            if (!b.createDate) return -1;

            // 将字符串日期转换为Date对象进行比较
            const dateA = new Date(a.createDate);
            const dateB = new Date(b.createDate);

            return dateB - dateA; // 倒序：最新的在前
        });
    }

    /**
     * 使用默认数据
     * 当无法加载JSON数据时使用默认内容
     */
    useDefaultData() {
        // 默认数据，当无法加载JSON时使用
        this.newsData = {
            content: "正在加载最新消息...",
            more_url: "#"
        };
        this.noticeData = {
            content: "正在加载领养须知...",
            more_url: "#"
        };
        this.carouselData = [];

        this.renderCarousel();
        this.renderNews();
        this.renderNotice();
    }
}

// 初始化up模块
window.upModule = new UpModule();
