/**
 * 公共工具函数库
 */

/**
 * 根据容器高度动态截断文字
 * 支持中英文差异，英文按单词截取，中文按字符截取
 * @param {string} text - 原始文本
 * @param {HTMLElement} container - 容器元素
 * @param {string} moreText - 更多链接文本，如 '更多>' 或 'More>'
 * @returns {string} 截取后的文本
 */
function truncateTextByHeight(text, container, moreText = '') {
    const tempElement = document.createElement('div');
    const containerStyles = window.getComputedStyle(container);
    
    // 复制容器样式到临时元素
    tempElement.style.cssText = containerStyles.cssText;
    tempElement.style.position = 'absolute';
    tempElement.style.visibility = 'hidden';
    tempElement.style.height = 'auto';
    tempElement.style.width = containerStyles.width;
    tempElement.style.padding = containerStyles.padding;
    tempElement.style.fontSize = containerStyles.fontSize;
    tempElement.style.lineHeight = containerStyles.lineHeight;
    tempElement.style.fontFamily = containerStyles.fontFamily;
    tempElement.style.overflow = 'visible';
    tempElement.style.wordWrap = 'break-word';
    
    document.body.appendChild(tempElement);
    
    const containerHeight = container.clientHeight;
    const lang = window.i18n?.getCurrentLang() || 'cn';
    const isEnglish = lang === 'en';
    
    // 预处理文本：规范化空格，但保留换行符
    const processedText = text.replace(/[ \t]+/g, ' ').trim();
    
    // 先测试完整文本
    tempElement.textContent = processedText;
    const fullHeight = tempElement.clientHeight;
    console.log('完整文本高度:', fullHeight, '最大高度:', containerHeight);
    
    if (fullHeight <= containerHeight) {
        document.body.removeChild(tempElement);
        return processedText;
    }
    
    // 需要截取，预留后缀空间
    const result = simpleTruncate(processedText, tempElement, containerHeight, isEnglish, true, moreText);
    
    document.body.removeChild(tempElement);
    return result;
}

/**
 * 简单的文本截取函数
 * @param {string} text - 原始文本
 * @param {HTMLElement} tempElement - 临时测量元素
 * @param {number} maxHeight - 最大高度
 * @param {boolean} isEnglish - 是否为英文
 * @param {boolean} hasSuffix - 是否有后缀文本
 * @param {string} suffixText - 后缀文本
 * @returns {string} 截取后的文本
 */
function simpleTruncate(text, tempElement, maxHeight, isEnglish, hasSuffix, suffixText = '') {
    let result = text;
    
    // 先测试完整文本
    if (hasSuffix) {
        tempElement.innerHTML = text.replace(/\n/g, '<br>') + 
            '<span style="display:inline;white-space:nowrap;margin-left:5px">' + suffixText + '</span>';
    } else {
        tempElement.textContent = text;
    }
    
    const fullHeight = tempElement.clientHeight;
    console.log('完整文本高度:', fullHeight, '最大高度:', maxHeight);
    
    if (fullHeight <= maxHeight) {
        return text;
    }
    
    if (isEnglish) {
        // 英文按单词截取
        const words = text.split(/\s+/);
        for (let i = words.length; i > 0; i--) {
            const testText = words.slice(0, i).join(' ') + (i < words.length ? '...' : '');
            
            if (hasSuffix) {
                tempElement.innerHTML = testText.replace(/\n/g, '<br>') + 
                    '<span style="display:inline;white-space:nowrap;margin-left:5px">' + suffixText + '</span>';
            } else {
                tempElement.textContent = testText;
            }
            
            if (tempElement.clientHeight <= maxHeight) {
                result = testText;
                console.log('找到合适截取，单词数:', i, '高度:', tempElement.clientHeight);
                break;
            }
        }
    } else {
        // 中文按字符截取 - 使用更精确的步长
        let step = Math.ceil(text.length / 20); // 分成20步来查找
        let currentLength = text.length;
        
        while (currentLength > 0) {
            const testText = text.substring(0, currentLength) + (currentLength < text.length ? '...' : '');
            
            if (hasSuffix) {
                tempElement.innerHTML = testText.replace(/\n/g, '<br>') + 
                    '<span style="display:inline;white-space:nowrap;margin-left:5px">' + suffixText + '</span>';
            } else {
                tempElement.textContent = testText;
            }
            
            const currentHeight = tempElement.clientHeight;
            
            if (currentHeight <= maxHeight) {
                result = testText;
                console.log('找到合适截取，长度:', currentLength, '高度:', currentHeight);
                
                // 尝试优化：看能否添加更多字符
                for (let j = 1; j <= step * 2 && currentLength + j <= text.length; j++) {
                    const optimizedText = text.substring(0, currentLength + j) + '...';
                    
                    if (hasSuffix) {
                        tempElement.innerHTML = optimizedText.replace(/\n/g, '<br>') + 
                            '<span style="display:inline;white-space:nowrap;margin-left:5px">' + suffixText + '</span>';
                    } else {
                        tempElement.textContent = optimizedText;
                    }
                    
                    if (tempElement.clientHeight <= maxHeight) {
                        result = optimizedText;
                        currentLength += j;
                    } else {
                        break;
                    }
                }
                break;
            }
            
            currentLength -= step;
        }
        
        // 如果步长太大导致截取过多，进行精细调整
        if (currentLength <= 0 && result.length > 0) {
            // 从找到的结果开始，逐个字符增加
            let baseLength = result.replace('...', '').length;
            for (let j = baseLength; j < text.length; j++) {
                const testText = text.substring(0, j) + '...';
                
                if (hasSuffix) {
                    tempElement.innerHTML = testText.replace(/\n/g, '<br>') + 
                        '<span style="display:inline;white-space:nowrap;margin-left:5px">' + suffixText + '</span>';
                } else {
                    tempElement.textContent = testText;
                }
                
                if (tempElement.clientHeight > maxHeight) {
                    break;
                }
                result = testText;
            }
        }
    }
    
    console.log('最终结果长度:', result.length, '是否截取:', result.endsWith('...'));
    return result || '...';
}

/**
 * 检测文本是否包含中文字符
 * @param {string} text - 要检测的文本
 * @returns {boolean} 是否包含中文
 */
function containsChinese(text) {
    return /[\u4e00-\u9fa5]/.test(text);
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

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        truncateTextByHeight,
        containsChinese,
        getMoreText
    };
} else {
    // 浏览器环境下挂载到全局对象
    window.truncateTextByHeight = truncateTextByHeight;
    window.containsChinese = containsChinese;
    window.getMoreText = getMoreText;
}