// 页面导航功能
document.addEventListener('DOMContentLoaded', function() {
    // 获取所有导航项和页面
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    const pageTitle = document.getElementById('page-title');
    
    // 页面标题映射
    const pageTitles = {
        'dashboard': '仪表盘',
        'products': '产品管理',
        'orders': '订单管理',
        'members': '会员管理',
        'inventory': '库存管理',
        'reports': '报表统计'
    };
    
    // 导航点击事件
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            
            // 移除所有活动状态
            navItems.forEach(nav => nav.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            document.getElementById(targetPage).classList.add('active');
            
            // 更新页面标题
            pageTitle.textContent = pageTitles[targetPage] || '管理系统';
        });
    });
    
    // 订单状态过滤功能
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(tab => tab.classList.remove('active'));
            this.classList.add('active');
            
            // 这里可以添加实际的过滤逻辑
            console.log('过滤订单:', this.textContent);
        });
    });
    
    // 订单操作按钮功能
    document.addEventListener('click', function(e) {
        if (e.target.textContent === '开始制作') {
            e.target.textContent = '制作中';
            e.target.className = 'btn btn-sm btn-warning';
            
            // 更新状态显示
            const statusSpan = e.target.closest('tr').querySelector('.status');
            statusSpan.textContent = '制作中';
            statusSpan.className = 'status processing';
            
            showNotification('订单已开始制作', 'success');
        } else if (e.target.textContent === '完成') {
            e.target.textContent = '已完成';
            e.target.className = 'btn btn-sm btn-success';
            e.target.disabled = true;
            
            // 更新状态显示
            const statusSpan = e.target.closest('tr').querySelector('.status');
            statusSpan.textContent = '已完成';
            statusSpan.className = 'status completed';
            
            showNotification('订单已完成', 'success');
        }
    });
    
    // 产品操作功能
    document.addEventListener('click', function(e) {
        if (e.target.textContent === '删除' && e.target.classList.contains('btn-danger')) {
            if (confirm('确定要删除这个产品吗？')) {
                e.target.closest('.product-card').remove();
                showNotification('产品已删除', 'success');
            }
        } else if (e.target.textContent === '编辑') {
            showNotification('编辑功能开发中...', 'info');
        }
    });
    
    // 会员充值功能
    document.addEventListener('click', function(e) {
        if (e.target.textContent === '充值') {
            const amount = prompt('请输入充值金额：');
            if (amount && !isNaN(amount) && amount > 0) {
                showNotification(`充值成功：¥${amount}`, 'success');
            }
        }
    });
    
    // 实时时间更新
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('zh-CN', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit'
        });
        
        // 更新订单时间（示例）
        const timeElements = document.querySelectorAll('.order-time');
        timeElements.forEach(el => {
            if (el.textContent === '刚刚') {
                el.textContent = timeString;
            }
        });
    }
    
    // 每分钟更新一次时间
    setInterval(updateTime, 60000);
    
    // 模拟实时数据更新
    function updateDashboardData() {
        // 模拟营业额增长
        const revenueElement = document.querySelector('.stat-value');
        if (revenueElement && revenueElement.textContent.includes('¥')) {
            const currentValue = parseInt(revenueElement.textContent.replace(/[^\d]/g, ''));
            const newValue = currentValue + Math.floor(Math.random() * 50);
            revenueElement.textContent = `¥${newValue.toLocaleString()}`;
        }
        
        // 模拟订单数量增长
        const orderElements = document.querySelectorAll('.stat-value');
        if (orderElements[1]) {
            const currentOrders = parseInt(orderElements[1].textContent);
            const newOrders = currentOrders + Math.floor(Math.random() * 3);
            orderElements[1].textContent = newOrders;
        }
    }
    
    // 每30秒更新一次数据
    setInterval(updateDashboardData, 30000);
    
    // 搜索功能
    function addSearchFunctionality() {
        const searchInputs = document.querySelectorAll('input[type="search"]');
        searchInputs.forEach(input => {
            input.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                const targetTable = this.closest('.page').querySelector('table');
                
                if (targetTable) {
                    const rows = targetTable.querySelectorAll('tbody tr');
                    rows.forEach(row => {
                        const text = row.textContent.toLowerCase();
                        row.style.display = text.includes(searchTerm) ? '' : 'none';
                    });
                }
            });
        });
    }
    
    addSearchFunctionality();
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        // Ctrl + 数字键快速切换页面
        if (e.ctrlKey && e.key >= '1' && e.key <= '6') {
            e.preventDefault();
            const pageIndex = parseInt(e.key) - 1;
            const navItem = navItems[pageIndex];
            if (navItem) {
                navItem.click();
            }
        }
        
        // ESC 键关闭模态框
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // 添加页面加载动画
    function addLoadingAnimation() {
        const cards = document.querySelectorAll('.stat-card, .product-card, .inventory-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    addLoadingAnimation();
});

// 模态框控制函数
function showAddProductModal() {
    const modal = document.getElementById('addProductModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

// 点击模态框外部关闭
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        closeModal();
    }
});

// 通知系统
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // 添加通知样式
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
                z-index: 1001;
                animation: slideInRight 0.3s ease;
                border-left: 4px solid #667eea;
            }
            
            .notification-success {
                border-left-color: #28a745;
            }
            
            .notification-error {
                border-left-color: #dc3545;
            }
            
            .notification-warning {
                border-left-color: #ffc107;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .notification-close {
                background: none;
                border: none;
                cursor: pointer;
                color: #6c757d;
                padding: 5px;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 3秒后自动移除
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// 表单验证
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            input.style.borderColor = '#28a745';
        }
    });
    
    return isValid;
}

// 数据导出功能
function exportData(type) {
    const data = {
        'orders': getOrdersData(),
        'members': getMembersData(),
        'products': getProductsData(),
        'inventory': getInventoryData()
    };
    
    const csvContent = convertToCSV(data[type]);
    downloadCSV(csvContent, `${type}_${new Date().toISOString().split('T')[0]}.csv`);
    
    showNotification(`${type}数据导出成功`, 'success');
}

function getOrdersData() {
    // 模拟订单数据
    return [
        { id: '#001', product: '珍珠奶茶', quantity: 2, amount: 36, status: '已完成', time: '14:30' },
        { id: '#002', product: '芒果布丁', quantity: 1, amount: 22, status: '制作中', time: '14:45' },
        { id: '#003', product: '红豆奶茶', quantity: 1, amount: 18, status: '待制作', time: '14:50' }
    ];
}

function getMembersData() {
    // 模拟会员数据
    return [
        { id: 'M001', name: '张小明', phone: '138****1234', points: 580, level: '金卡', registerDate: '2024-01-15' },
        { id: 'M002', name: '李小红', phone: '139****5678', points: 320, level: '银卡', registerDate: '2024-02-20' }
    ];
}

function getProductsData() {
    // 模拟产品数据
    return [
        { name: '珍珠奶茶', price: 18, description: '经典珍珠奶茶，香浓顺滑' },
        { name: '芒果布丁', price: 22, description: '新鲜芒果制作，口感丰富' },
        { name: '红豆奶茶', price: 16, description: '香甜红豆配奶茶，温暖味道' }
    ];
}

function getInventoryData() {
    // 模拟库存数据
    return [
        { item: '茶叶', stock: '50kg', status: '库存偏低' },
        { item: '珍珠', stock: '20kg', status: '库存正常' },
        { item: '牛奶', stock: '100L', status: '库存正常' }
    ];
}

function convertToCSV(data) {
    if (!data || data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(',')];
    
    data.forEach(row => {
        const values = headers.map(header => {
            const value = row[header];
            return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
        });
        csvRows.push(values.join(','));
    });
    
    return csvRows.join('\n');
}

function downloadCSV(csvContent, filename) {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// 本地存储功能
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('保存到本地存储失败:', e);
        return false;
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('从本地存储加载失败:', e);
        return null;
    }
}

// 主题切换功能
function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('dark-theme');
    
    if (isDark) {
        body.classList.remove('dark-theme');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    }
}

// 加载保存的主题
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', loadSavedTheme);

// 打印功能
function printPage() {
    window.print();
}

// 全屏功能
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

// 页面性能监控
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            const perfData = performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`页面加载时间: ${loadTime}ms`);
            
            if (loadTime > 3000) {
                console.warn('页面加载时间较长，建议优化');
            }
        });
    }
}

monitorPerformance();