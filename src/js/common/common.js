/**
 * 公共工具函数库
 */

/**
 * 根据容器宽度高度及字体大小动态截断文字
 * 支持中英文差异：英文按单词截取，中文按字符截取
 * 截取完成后在末尾添加 "..."
 * @param {string} text - 原始文本
 * @param {string|HTMLElement} elementId - 容器元素的 id 或元素本身
 * @param {string} moreText - 更多链接文本，仅用于预留空间
 * @returns {string} 截取后的文本（若被截断则以 ... 结尾）
 */
function truncateTextByElement(text, elementId, moreText = '') {
    const div = typeof elementId === 'string'
        ? document.getElementById(elementId)
        : elementId;

    if (!div) {
        return text || '';
    }

    const original = String(text || '').trim();
    if (!original) {
        return '';
    }

    const style = window.getComputedStyle(div);
    const divWidth = div.clientWidth;
    const divHeight = div.clientHeight;

    if (!divWidth || !divHeight) {
        return original;
    }

    const fontSize = parseFloat(style.fontSize) || 14;
    let lineHeight = parseFloat(style.lineHeight);
    if (!lineHeight || isNaN(lineHeight)) {
        lineHeight = fontSize * 1.2;
    }

    // 可显示的最大行数
    const maxLines = Math.max(1, Math.floor(divHeight / lineHeight));

    // 判断是否包含中文
    const hasChinese = /[\u4e00-\u9fa5]/.test(original);
    const avgCharWidth = hasChinese ? fontSize : fontSize * 0.6; // 英文字符略窄
    const charsPerLine = Math.max(1, Math.floor(divWidth / avgCharWidth));

    // 让最后一行大约 2/3：整体按 2/3 系数
    let totalChars = Math.max(1, Math.floor(charsPerLine * maxLines * 2 / 3));

    // 如果有 moreText，为它预留一些字符位置
    if (moreText) {
        const moreIsChinese = /[\u4e00-\u9fa5]/.test(moreText);
        const moreAvgWidth = moreIsChinese ? fontSize : fontSize * 0.6;
        const moreChars = Math.ceil((moreText.length * moreAvgWidth) / avgCharWidth);
        totalChars = Math.max(1, totalChars - moreChars);
    }

    // 不需要截断
    if (original.length <= totalChars) {
        return original;
    }

    // 中文：按字符截取
    if (hasChinese) {
        const slice = Array.from(original).slice(0, totalChars).join('');
        return slice + '...';
    }

    // 英文：尽量按单词截取
    const roughSlice = original.slice(0, totalChars);
    const lastSpace = roughSlice.lastIndexOf(' ');
    const safeSlice = lastSpace > 0 ? roughSlice.slice(0, lastSpace) : roughSlice;

    return safeSlice + '...';
}

/**
 * 根据语言获取更多链接文本
 * @param {string} type - 链接类型 ('more', 'details')
 * @returns {string} 对应语言的链接文本
 */
function getMoreText(type = 'more') {
    const lang = window.i18n?.getCurrentLang() || 'cn';

    const textMap = {
        more: {
            cn: '更多>',
            en: 'More>'
        },
        details: {
            cn: '详情>',
            en: 'Details>'
        }
    };

    return textMap[type]?.[lang] || textMap.more.cn;
}
