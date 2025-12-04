// 待领养和已领养宠物模块
class MiddleModule {
    /**
     * 构造函数，初始化中部模块
     */
    constructor() {
        this.catsData = [];
        this.dogsData = [];
        // 异步初始化，不等待结果
        (async () => {
            try {
                await this.init();
            } catch (error) {
                console.error('中部模块初始化失败:', error);
            }
        })();
    }

    /**
     * 初始化中部模块
     * 加载HTML模板和宠物数据
     */
    async init() {
        try {
            const response = await fetch('../views/middle.html');
            const html = await response.text();
            document.getElementById('middle-container').innerHTML = html;
            
            await this.loadData();
        } catch (error) {
            console.error('加载中部模块失败:', error);
        }
    }

    /**
     * 异步加载宠物数据
     * 加载猫狗的JSON数据文件
     */
    async loadData() {
        const lang = window.i18n?.getCurrentLang() || 'cn';
        
        try {
            const [catResponse, dogResponse] = await Promise.all([
                fetch(`../mock/${lang}/cat.json`),
                fetch(`../mock/${lang}/dog.json`)
            ]);

            if (!catResponse.ok || !dogResponse.ok) {
                throw new Error('获取宠物数据失败');
            }

            this.catsData = await catResponse.json();
            this.dogsData = await dogResponse.json();

            this.renderPets();
        } catch (error) {
            console.error('加载宠物数据失败:', error);
            this.useDefaultData();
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
     * 当无法加载JSON数据时使用空数据
     */
    useDefaultData() {
        // 默认数据，当无法加载JSON时使用
        this.catsData = [];
        this.dogsData = [];
        this.renderPets();
    }

    /**
     * 渲染所有宠物列表
     * 分别渲染待领养和已领养的猫狗列表
     */
    renderPets() {
        const lang = window.i18n?.getCurrentLang() || 'cn';
        const langParam = lang === 'en' ? '?lang=en' : '';

        // 渲染待领养猫猫 - 不考虑isshow属性，按createDate倒序取前5个
        this.renderPetList(
            'cat-adoption-list',
            this.sortByCreateDateDesc(
                this.catsData.filter(cat => (cat.status === '待领养' || cat.status === 'For Adoption'))
            ).slice(0, 5),
            'cat'
        );
        // 设置待领养猫猫的更多链接
        this.setMoreLink('cat-adoption-list', `http://www.szadoptpet.com/product/1-1-0-1-0-0${langParam}`);

        // 渲染待领养狗狗 - 不考虑isshow属性，按createDate倒序取前5个
        this.renderPetList(
            'dog-adoption-list',
            this.sortByCreateDateDesc(
                this.dogsData.filter(dog => (dog.status === '待领养' || dog.status === 'For Adoption'))
            ).slice(0, 5),
            'dog'
        );
        // 设置待领养狗狗的更多链接
        this.setMoreLink('dog-adoption-list', `http://www.szadoptpet.com/product/1-1-0-2-0-0${langParam}`);

        // 渲染已领养猫猫 - 不考虑isshow属性，按createDate倒序取前5个
        this.renderPetList(
            'cat-adopted-list',
            this.sortByCreateDateDesc(
                this.catsData.filter(cat => (cat.status === '已领养' || cat.status === 'Adopted'))
            ).slice(0, 5),
            'cat'
        );
        // 设置已领养猫猫的更多链接
        this.setMoreLink('cat-adopted-list', `http://www.szadoptpet.com/product/1-2-0-1-0-0${langParam}`);

        // 渲染已领养狗狗 - 不考虑isshow属性，按createDate倒序取前5个
        this.renderPetList(
            'dog-adopted-list',
            this.sortByCreateDateDesc(
                this.dogsData.filter(dog => (dog.status === '已领养' || dog.status === 'Adopted'))
            ).slice(0, 5),
            'dog'
        );
        // 设置已领养狗狗的更多链接
        this.setMoreLink('dog-adopted-list', `http://www.szadoptpet.com/product/1-2-0-2-0-0${langParam}`);
    }

    /**
     * 渲染单个宠物列表
     * @param {string} containerId - 容器元素的ID
     * @param {Array} pets - 宠物数据数组
     * @param {string} type - 宠物类型 ('cat' 或 'dog')
     */
    renderPetList(containerId, pets, type) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const genderText = window.i18n?.getCurrentLang() === 'en' 
            ? { '公': 'Male', '母': 'Female' }
            : { '公': '公', '母': '母' };

        container.innerHTML = pets.map((pet, index) => `
            <li class="${index === 0 ? 'first' : ''}">
                <a href="${pet.detail_url}">
                    <div class="pic">
                        <img src="${pet.image_url}" alt="${pet.name}">
                    </div>
                    <div class="txt">
                        <div class="name">${pet.name}</div>
                        <div class="years">
                            ${genderText[pet.gender] || pet.gender} | ${pet.age_range} | ${pet.breed}
                        </div>
                    </div>
                </a>
            </li>
        `).join('');
    }

    /**
     * 设置"更多"链接
     * @param {string} listId - 宠物列表容器的ID
     * @param {string} url - 更多页面的URL
     */
    setMoreLink(listId, url) {
        // 找到对应的idxPartTwo容器
        const listContainer = document.getElementById(listId);
        if (!listContainer) return;

        const idxPartTwo = listContainer.closest('.idxPartTwo');
        if (!idxPartTwo) return;

        // 找到"更多"链接
        const moreLink = idxPartTwo.querySelector('.more a');
        if (moreLink) {
            moreLink.href = url;
            // 文本内容由国际化系统通过data-i18n属性自动处理
        }
    }
}

// 初始化middle模块
window.middleModule = new MiddleModule();