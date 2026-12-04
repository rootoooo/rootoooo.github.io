const HTML_TEMPLATE = `
<!DOCTYPE html>
<html lang="zh">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>皮皮虾</title>
    <link rel="icon" type="image/jpeg" href="https://haoss.eu.org/ppx.jpg" />
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/flv.js@1.6.2/dist/flv.min.js"></script>
    <style>
        .page-bg {
            background: #000;
            min-height: 100vh;
            background-image:
                radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.2) 2%, transparent 0%),
                radial-gradient(circle at 75px 75px, rgba(255, 255, 255, 0.2) 2%, transparent 0%);
            background-size: 100px 100px;
        }
        .card-hover {
            transition: all 0.3s ease;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .card-hover:hover {
            border-color: rgba(255, 255, 255, 0.5);
            transform: translateY(-2px);
        }
        .card-hover:hover img {
            transform: scale(1.03);
        }
        .gradient-text {
            background: linear-gradient(to right, #fff, #999);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .settings-panel {
            transform: translateX(100%);
            transition: transform 0.3s ease;
        }
        .settings-panel.show {
            transform: translateX(0);
        }

        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #111;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb {
            background: #333;
            border-radius: 4px;
            transition: all 0.3s ease;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #444;
        }
        * {
            scrollbar-width: thin;
            scrollbar-color: #333 #111;
        }
    </style>
</head>
<body class="page-bg text-white">
    <div class="fixed top-4 right-4 z-50 flex items-center space-x-4">
        <button id="settingsBtn" onclick="toggleSettings(event)" class="bg-[#222] hover:bg-[#333] border border-[#333] hover:border-white rounded-lg px-4 py-2 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
        </button>
    </div>

    <!-- 设置面板 -->
    <div id="settingsPanel" class="settings-panel fixed right-0 top-0 h-full w-80 bg-[#111] border-l border-[#333] p-6 z-40">
        <div class="flex justify-between items-center mb-6">
            <h3 class="text-xl font-bold gradient-text">设置</h3>
            <button onclick="toggleSettings(event)" class="text-gray-400 hover:text-white text-xl">&times;</button>
        </div>
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-400 mb-2">选择采集站点</label>
                <select id="apiSource" class="w-full bg-[#222] border border-[#333] text-white px-3 py-2 rounded-lg focus:outline-none focus:border-white transition-colors">
                    <option value="ly">LY</option>
                    <option value="md1">MD1</option>
                    <option value="md2">MD2</option>
                    <option value="custom">自定义接口</option>
                </select>
            </div>

            <div id="customApiInput" class="hidden">
                <label class="block text-sm font-medium text-gray-400 mb-2">自定义接口地址</label>
                <input
                    type="text"
                    id="customApiUrl"
                    class="w-full bg-[#222] border border-[#333] text-white px-3 py-2 rounded-lg focus:outline-none focus:border-white transition-colors"
                    placeholder="请输入 vod 接口地址..."
                >
            </div>

            <div class="mt-4">
                <p class="text-xs text-gray-500">当前站点代码：
                    <span id="currentCode" class="text-white"></span>
                    <span id="siteStatus" class="ml-2"></span>
                </p>
            </div>
        </div>
    </div>

    <div class="container mx-auto px-4 py-8 flex flex-col min-h-screen">
        <div class="flex-1 flex flex-col">
            <div id="searchArea" class="flex-1 flex flex-col items-center justify-center">
                <h1 class="text-5xl font-bold gradient-text mb-12">视频搜索</h1>
                <div class="w-full max-w-2xl">
                    <div class="flex">
                        <input type="text"
                               id="searchInput"
                               class="w-full bg-[#111] border border-[#333] text-white px-6 py-4 rounded-l-lg focus:outline-none focus:border-white transition-colors"
                               placeholder="搜索你喜欢的视频...">
                        <button onclick="search(1)"
                                class="px-8 py-4 bg-white text-black font-medium rounded-r-lg hover:bg-gray-200 transition-colors">
                            搜索
                        </button>
                    </div>
                </div>
            </div>

            <div id="resultsArea" class="w-full hidden">
                <div id="results" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                </div>
                <div id="pagination" class="mt-8 flex flex-wrap items-center justify-center gap-3"></div>
            </div>
        </div>
    </div>

    <!-- 详情与播放模态框 -->
    <div id="modal" class="fixed inset-0 bg-black/95 hidden flex items-center justify-center z-30">
        <div class="bg-[#111] p-6 sm:p-8 rounded-lg w-11/12 max-w-4xl border border-[#333] max-h-[90vh] flex flex-col">
            <div class="flex justify-between items-center mb-6 flex-none">
                <h2 id="modalTitle" class="text-xl sm:text-2xl font-bold gradient-text truncate pr-4"></h2>
                <button onclick="closeModal()" class="text-gray-400 hover:text-white text-2xl transition-colors">&times;</button>
            </div>
            <div id="modalContent" class="overflow-auto flex-1 min-h-0"></div>
        </div>
    </div>

    <!-- 错误/状态提示框 -->
    <div id="toast" class="fixed top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 opacity-0 -translate-y-full z-50">
        <p id="toastMessage"></p>
    </div>

    <!-- Loading 提示框 -->
    <div id="loading" class="fixed inset-0 bg-black/80 hidden items-center justify-center z-50">
        <div class="bg-[#111] p-8 rounded-lg border border-[#333] flex items-center space-x-4">
            <div class="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            <p class="text-white text-lg">加载中...</p>
        </div>
    </div>

    <script>
        const VALID_SOURCES = ['ly', 'md1', 'md2', 'custom'];
        let savedSource = localStorage.getItem('currentApiSource') || 'ly';
        if (!VALID_SOURCES.includes(savedSource)) {
            savedSource = 'ly';
            localStorage.setItem('currentApiSource', 'ly');
        }

        let currentApiSource = savedSource;
        let customApiUrl = localStorage.getItem('customApiUrl') || '';
        let currentEpisodes = [];
        let currentVodName = '';
        let currentPage = 1;
        let totalPages = 1;
        let lastSearchQuery = '';
        let hlsInstance = null;
        let flvInstance = null;

        if (currentApiSource === 'custom') {
            document.getElementById('customApiInput').classList.remove('hidden');
            document.getElementById('customApiUrl').value = customApiUrl;
        }
        document.getElementById('apiSource').value = currentApiSource;

        function getApiParams(source = currentApiSource) {
            return source === 'custom'
                ? '&customApi=' + encodeURIComponent(customApiUrl)
                : '&source=' + encodeURIComponent(source);
        }

        function toggleSettings(e) {
            e && e.stopPropagation();
            document.getElementById('settingsPanel').classList.toggle('show');
        }

        async function testSiteAvailability(source) {
            try {
                const response = await fetch('/api/search?wd=&pg=1' + getApiParams(source));
                const data = await response.json();
                return data.code !== 400;
            } catch (error) {
                return false;
            }
        }

        function updateSiteStatus(isAvailable) {
            const statusEl = document.getElementById('siteStatus');
            statusEl.innerHTML = isAvailable
                ? '<span class="text-green-500">●</span> 可用'
                : '<span class="text-red-500">●</span> 不可用';
        }

        function resetSearchResults() {
            currentPage = 1;
            totalPages = 1;
            lastSearchQuery = '';
            document.getElementById('results').innerHTML = '';
            document.getElementById('pagination').innerHTML = '';
            document.getElementById('resultsArea').classList.add('hidden');
            document.getElementById('searchArea').classList.add('flex-1');
            document.getElementById('searchArea').classList.remove('mb-8');
        }

        document.getElementById('apiSource').addEventListener('change', async function(e) {
            currentApiSource = e.target.value;
            const customApiInput = document.getElementById('customApiInput');

            if (currentApiSource === 'custom') {
                customApiInput.classList.remove('hidden');
                customApiUrl = document.getElementById('customApiUrl').value.trim();
                localStorage.setItem('customApiUrl', customApiUrl);
                document.getElementById('siteStatus').innerHTML = '<span class="text-gray-500">●</span> 待测试';
            } else {
                customApiInput.classList.add('hidden');
                showToast('正在测试站点可用性...', 'info');
                const isAvailable = await testSiteAvailability(currentApiSource);
                updateSiteStatus(isAvailable);
                showToast(isAvailable ? '站点可用' : '当前站点不可用，请尝试其他站点', isAvailable ? 'success' : 'error');
            }

            localStorage.setItem('currentApiSource', currentApiSource);
            document.getElementById('currentCode').textContent = currentApiSource;
            resetSearchResults();
            document.getElementById('searchInput').value = '';
        });

        document.getElementById('customApiUrl').addEventListener('blur', async function(e) {
            customApiUrl = e.target.value.trim();
            localStorage.setItem('customApiUrl', customApiUrl);

            if (currentApiSource === 'custom' && customApiUrl) {
                showToast('正在测试接口可用性...', 'info');
                const isAvailable = await testSiteAvailability('custom');
                updateSiteStatus(isAvailable);
                showToast(isAvailable ? '接口可用' : '接口不可用，请检查地址是否正确', isAvailable ? 'success' : 'error');
            }
        });

        document.getElementById('currentCode').textContent = currentApiSource;
        testSiteAvailability(currentApiSource).then(updateSiteStatus);

        function showToast(message, type = 'error') {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            const bgColors = {
                'error': 'bg-red-500',
                'success': 'bg-green-500',
                'info': 'bg-blue-500'
            };
            const bgColor = bgColors[type] || bgColors.error;
            toast.className = \`fixed top-4 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 \${bgColor} text-white z-50\`;
            toastMessage.textContent = message;
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateX(-50%) translateY(-100%)';
            }, 3000);
        }

        function showLoading() {
            document.getElementById('loading').style.display = 'flex';
        }

        function hideLoading() {
            document.getElementById('loading').style.display = 'none';
        }

        function escapeAttr(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
        }

        function createFallbackCoverDataUrl(title = '暂无封面') {
            const safeText = String(title || '暂无封面')
                .slice(0, 10)
                .replace(/[<>&"]/g, '');
            const svg = \`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
                <rect width="300" height="400" fill="#18181b"/>
                <rect x="16" y="16" width="268" height="368" rx="12" fill="none" stroke="#27272a" stroke-width="2"/>
                <text x="150" y="190" fill="#a1a1aa" font-family="sans-serif" font-size="20" text-anchor="middle">\${safeText}</text>
                <text x="150" y="222" fill="#52525b" font-family="sans-serif" font-size="13" text-anchor="middle">NO COVER</text>
            </svg>\`;
            return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
        }

        function handleCoverError(img, title) {
            if (!img || img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = '1';
            img.src = createFallbackCoverDataUrl(title);
        }

        function renderPagination(page, pageCount, total, itemCount) {
            const paginationEl = document.getElementById('pagination');
            if (!paginationEl) return;

            const safePage = Math.max(1, Number(page) || 1);
            const hasMoreFallback = itemCount >= 10 && (!pageCount || pageCount <= safePage);
            const computedTotalPages = Math.max(1, Number(pageCount) || (hasMoreFallback ? safePage + 1 : safePage));

            if (computedTotalPages <= 1 && safePage <= 1) {
                paginationEl.innerHTML = '';
                return;
            }

            const prevDisabled = safePage <= 1;
            const nextDisabled = pageCount ? safePage >= computedTotalPages : itemCount === 0;
            const totalText = total ? \` · 共 \${total} 条\` : '';

            paginationEl.innerHTML = \`
                <button type="button"
                        \${prevDisabled ? 'disabled' : ''}
                        onclick="goToPage(\${safePage - 1})"
                        class="px-4 py-2 rounded-lg border text-sm transition-colors \${prevDisabled ? 'bg-[#111] border-[#222] text-gray-600 cursor-not-allowed' : 'bg-[#18181b] hover:bg-[#27272a] border-[#333] hover:border-white text-white'}">
                    上一页
                </button>
                <span class="px-4 py-2 text-sm text-gray-300 bg-[#111] border border-[#262626] rounded-lg">
                    第 \${safePage} / \${computedTotalPages} 页\${totalText}
                </span>
                <button type="button"
                        \${nextDisabled ? 'disabled' : ''}
                        onclick="goToPage(\${safePage + 1})"
                        class="px-4 py-2 rounded-lg border text-sm transition-colors \${nextDisabled ? 'bg-[#111] border-[#222] text-gray-600 cursor-not-allowed' : 'bg-[#18181b] hover:bg-[#27272a] border-[#333] hover:border-white text-white'}">
                    下一页
                </button>
            \`;
        }

        function goToPage(targetPage) {
            if (targetPage < 1) return;
            search(targetPage, true);
        }

        async function search(page = 1, scrollTop = false) {
            showLoading();
            const inputEl = document.getElementById('searchInput');
            const query = page === 1 ? inputEl.value.trim() : (lastSearchQuery || inputEl.value.trim());
            const targetPage = Math.max(1, parseInt(page, 10) || 1);

            try {
                const response = await fetch(
                    '/api/search?wd=' + encodeURIComponent(query) + '&pg=' + encodeURIComponent(targetPage) + getApiParams()
                );
                const data = await response.json();

                if (data.code === 400) {
                    showToast(data.msg || '搜索失败');
                    return;
                }

                lastSearchQuery = query;
                currentPage = Number(data.page) || targetPage;
                totalPages = Number(data.pagecount) || currentPage;

                document.getElementById('searchArea').classList.remove('flex-1');
                document.getElementById('searchArea').classList.add('mb-8');
                document.getElementById('resultsArea').classList.remove('hidden');

                const list = Array.isArray(data.list) ? data.list : [];
                const resultsDiv = document.getElementById('results');
                if (!list.length) {
                    resultsDiv.innerHTML = '<p class="text-gray-400 col-span-full text-center py-8">未找到相关视频</p>';
                    renderPagination(currentPage, totalPages, Number(data.total) || 0, 0);
                    return;
                }

                resultsDiv.innerHTML = list.map(item => {
                    const coverUrl = (item.vod_pic || '').trim() || createFallbackCoverDataUrl(item.vod_name);
                    return \`
                        <div class="card-hover bg-[#111] rounded-lg overflow-hidden cursor-pointer flex flex-col h-full" onclick="showDetails('\${escapeAttr(item.vod_id)}', '\${escapeAttr(item.vod_name)}')">
                            <div class="aspect-[3/4] w-full bg-[#18181b] overflow-hidden relative">
                                <img src="\${escapeAttr(coverUrl)}"
                                     alt="\${escapeAttr(item.vod_name)}"
                                     loading="lazy"
                                     referrerpolicy="no-referrer"
                                     onerror="handleCoverError(this, '\${escapeAttr(item.vod_name)}')"
                                     class="w-full h-full object-cover transition-transform duration-300">
                            </div>
                            <div class="p-4 flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 class="text-base font-semibold mb-1.5 line-clamp-2" title="\${escapeAttr(item.vod_name)}">\${escapeAttr(item.vod_name)}</h3>
                                    <p class="text-gray-400 text-xs mb-1 truncate">\${escapeAttr(item.type_name || '')}</p>
                                </div>
                                <p class="text-gray-400 text-xs line-clamp-1">\${escapeAttr(item.vod_remarks || '')}</p>
                            </div>
                        </div>
                    \`;
                }).join('');

                renderPagination(currentPage, totalPages, Number(data.total) || 0, list.length);

                if (scrollTop) {
                    document.getElementById('resultsArea').scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            } catch (error) {
                showToast('搜索请求失败，请稍后重试');
            } finally {
                hideLoading();
            }
        }

        function renderEpisodeButtons(episodes) {
            return \`
                <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
                    \${episodes.map((episode, index) => {
                        const label = episode.label || ('第' + (index + 1) + '集');
                        return \`
                            <button type="button"
                                    onclick="playVideo(\${index})"
                                    class="px-3 py-2 bg-[#222] hover:bg-[#333] border border-[#333] hover:border-white rounded-lg transition-colors text-center text-sm truncate"
                                    title="\${escapeAttr(label)}">
                                \${escapeAttr(label)}
                            </button>
                        \`;
                    }).join('')}
                </div>
            \`;
        }

        async function showDetails(id, vod_name) {
            showLoading();
            try {
                const response = await fetch('/api/detail?id=' + encodeURIComponent(id) + getApiParams());
                const data = await response.json();

                currentVodName = vod_name;
                currentEpisodes = Array.isArray(data.episodes) ? data.episodes : [];

                const modal = document.getElementById('modal');
                const modalTitle = document.getElementById('modalTitle');
                const modalContent = document.getElementById('modalContent');

                destroyPlayerInstances();
                modalTitle.textContent = vod_name;

                if (!currentEpisodes.length) {
                    modalContent.innerHTML = '<p class="text-gray-400 text-center py-8">暂无可用播放地址</p>';
                } else {
                    modalContent.innerHTML = renderEpisodeButtons(currentEpisodes);
                }

                modal.classList.remove('hidden');
            } catch (error) {
                showToast('获取详情失败，请稍后重试');
            } finally {
                hideLoading();
            }
        }

        function destroyPlayerInstances() {
            if (hlsInstance) {
                hlsInstance.destroy();
                hlsInstance = null;
            }
            if (flvInstance) {
                flvInstance.destroy();
                flvInstance = null;
            }
            const video = document.getElementById('mainVideo');
            if (video) {
                video.pause();
                video.removeAttribute('src');
                video.load();
            }
        }

        async function closeModal() {
            if (document.pictureInPictureElement) {
                try {
                    await document.exitPictureInPicture();
                } catch (e) {}
            }
            destroyPlayerInstances();
            document.getElementById('modal').classList.add('hidden');
            document.getElementById('modalContent').innerHTML = '';
        }

        function detectStreamType(url) {
            const clean = (url || '').split('?')[0].toLowerCase();
            if (clean.endsWith('.m3u8')) return 'hls';
            if (clean.endsWith('.flv')) return 'flv';
            return 'native';
        }

        function initVideoSource(video, url) {
            destroyPlayerInstances();
            const type = detectStreamType(url);

            if (type === 'hls') {
                if (window.Hls && window.Hls.isSupported()) {
                    hlsInstance = new window.Hls({
                        enableWorker: true,
                        lowLatencyMode: false
                    });
                    hlsInstance.loadSource(url);
                    hlsInstance.attachMedia(video);
                    hlsInstance.on(window.Hls.Events.MANIFEST_PARSED, function() {
                        hideLoading();
                        video.play().catch(() => {});
                    });
                    hlsInstance.on(window.Hls.Events.ERROR, function(_event, data) {
                        if (data.fatal) {
                            hideLoading();
                            showToast('HLS 直连播放受限，可尝试切换外部解析播放器', 'info');
                        }
                    });
                    return;
                }
                if (video.canPlayType('application/vnd.apple.mpegurl')) {
                    video.src = url;
                    video.addEventListener('loadedmetadata', () => {
                        hideLoading();
                        video.play().catch(() => {});
                    }, { once: true });
                    return;
                }
            }

            if (type === 'flv' && window.flvjs && window.flvjs.isSupported()) {
                flvInstance = window.flvjs.createPlayer({
                    type: 'flv',
                    url: url,
                    isLive: false
                });
                flvInstance.attachMediaElement(video);
                flvInstance.load();
                flvInstance.on(window.flvjs.Events.LOADING_COMPLETE, hideLoading);
                flvInstance.on(window.flvjs.Events.ERROR, function() {
                    hideLoading();
                    showToast('FLV 流加载失败，可尝试切换外部播放器', 'info');
                });
                video.play().catch(() => {});
                return;
            }

            video.src = url;
            video.addEventListener('canplay', () => {
                hideLoading();
                video.play().catch(() => {});
            }, { once: true });
            video.addEventListener('error', () => {
                hideLoading();
                showToast('当前视频流无法直连播放，请点击“备用解析播放”', 'info');
            }, { once: true });
        }

        async function togglePip() {
            const video = document.getElementById('mainVideo');
            if (!video) return;
            if (!document.pictureInPictureEnabled || video.disablePictureInPicture) {
                showToast('当前浏览器或视频不支持画中画', 'error');
                return;
            }
            try {
                if (document.pictureInPictureElement) {
                    await document.exitPictureInPicture();
                } else {
                    if (video.readyState === 0) {
                        await new Promise((resolve) => video.addEventListener('loadedmetadata', resolve, { once: true }));
                    }
                    await video.requestPictureInPicture();
                }
            } catch (err) {
                showToast('画中画切换失败：' + (err.message || '请确保视频已开始加载'), 'error');
            }
        }

        function switchToIframePlayer(url) {
            destroyPlayerInstances();
            const container = document.getElementById('playerContainer');
            container.innerHTML = \`
                <iframe
                    src="https://hoplayer.com/index.html?url=\${encodeURIComponent(url)}&autoplay=true"
                    class="w-full h-[360px] sm:h-[520px] rounded-lg bg-black"
                    frameborder="0"
                    scrolling="no"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowfullscreen="true"
                    onload="hideLoading()">
                </iframe>
            \`;
        }

        function playVideo(index) {
            const ep = currentEpisodes[index];
            if (!ep || !ep.url) {
                showToast('无效的播放地址');
                return;
            }

            showLoading();
            const url = ep.url;
            const epLabel = ep.label || ('第' + (index + 1) + '集');
            const modalTitle = document.getElementById('modalTitle');
            const modalContent = document.getElementById('modalContent');

            modalTitle.textContent = currentVodName + ' - ' + epLabel;

            modalContent.innerHTML = \`
                <div class="space-y-4">
                    <div id="playerContainer" class="w-full bg-black rounded-lg overflow-hidden border border-[#222]">
                        <video
                            id="mainVideo"
                            class="w-full max-h-[60vh] bg-black mx-auto"
                            controls
                            autoplay
                            playsinline
                            webkit-playsinline
                            autopictureinpicture
                            preload="metadata">
                        </video>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2 bg-[#1a1a1a] px-4 py-2.5 rounded-lg border border-[#2a2a2a]">
                        <div class="flex flex-wrap items-center gap-2">
                            <button type="button"
                                    onclick="togglePip()"
                                    class="px-3 py-1.5 bg-[#262626] hover:bg-[#383838] border border-[#444] rounded text-sm transition-colors">
                                画中画 (PiP)
                            </button>
                            <button type="button"
                                    onclick="switchToIframePlayer('\${escapeAttr(url)}')"
                                    class="px-3 py-1.5 bg-[#262626] hover:bg-[#383838] border border-[#444] rounded text-sm transition-colors">
                                备用解析播放
                            </button>
                        </div>
                        <span class="text-xs text-gray-400 truncate max-w-full sm:max-w-md" title="\${escapeAttr(url)}">\${escapeAttr(url)}</span>
                    </div>

                    <div class="episodes-list pt-2">
                        \${renderEpisodeButtons(currentEpisodes)}
                    </div>
                </div>
            \`;

            const video = document.getElementById('mainVideo');
            video.addEventListener('loadeddata', hideLoading, { once: true });
            initVideoSource(video, url);
        }

        document.addEventListener('click', function(e) {
            const panel = document.getElementById('settingsPanel');
            const settingsButton = document.getElementById('settingsBtn');
            if (panel && settingsButton && !panel.contains(e.target) && !settingsButton.contains(e.target) && panel.classList.contains('show')) {
                panel.classList.remove('show');
            }
        });

        document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                search(1);
            }
        });
    </script>
</body>
</html>
`;

const API_SITES = {
    ly: {
        api: 'https://lbapi9.com/api.php/provide/vod/',
        name: 'LY',
        detail: 'https://lbapi9.com/api.php/provide/vod/'
    },
    md1: {
        api: 'https://91md.me/api.php/provide/vod/',
        name: 'MD1',
        detail: 'https://91md.me/api.php/provide/vod/'
    },
    md2: {
        api: 'http://madouse.la/api.php/provide/vod/',
        name: 'MD2',
        detail: 'http://madouse.la/api.php/provide/vod/'
    }
};

function buildVodApiUrl(baseOrFullUrl, queryParams = '') {
    const trimmed = (baseOrFullUrl || '').trim();
    if (!trimmed) return '';
    const hasProvideVod = /\/api\.php\/provide\/vod\/?(\?.*)?$/i.test(trimmed);
    const base = hasProvideVod
        ? trimmed.replace(/\?.*$/, '').replace(/\/+$/, '') + '/'
        : trimmed.replace(/\/+$/, '') + '/api.php/provide/vod/';

    if (!queryParams) return base;
    return base + (base.includes('?') ? '&' : '?') + queryParams.replace(/^[?&]/, '');
}

function parsePlayUrlField(rawPlayUrl) {
    if (!rawPlayUrl || typeof rawPlayUrl !== 'string') return [];
    const groups = rawPlayUrl.split('$$$');
    const episodes = [];
    const seen = new Set();

    for (const group of groups) {
        const parts = group.split('#').map(s => s.trim()).filter(Boolean);
        for (let i = 0; i < parts.length; i++) {
            const part = parts[i];
            let label = '第' + (i + 1) + '集';
            let url = '';

            if (part.includes('$')) {
                const idx = part.indexOf('$');
                const maybeLabel = part.slice(0, idx).trim();
                const maybeUrl = part.slice(idx + 1).trim();
                if (maybeLabel) label = maybeLabel;
                url = maybeUrl;
            } else {
                url = part;
            }

            if (/^https?:\/\/\S+/i.test(url) && !seen.has(url)) {
                seen.add(url);
                episodes.push({ label, url });
            }
        }
        if (episodes.length > 0) break;
    }

    return episodes;
}

function extractFallbackMediaUrls(html) {
    const regex = /https?:\/\/[^"'\\\s<>]+?\.(?:m3u8|mp4|flv|mkv|webm|mov|m4v)(?:\?[^"'\\\s<>]*)?/gi;
    const rawMatches = html.match(regex) || [];
    const unique = [...new Set(rawMatches.map(u => u.replace(/^\$+/, '')))];
    return unique.map((url, idx) => ({
        label: '第' + (idx + 1) + '集',
        url
    }));
}


const ACCESS_PASSWORD = '17777307400';
const SESSION_COOKIE = 'ppx_access';
const SESSION_TTL = 12 * 60 * 60;

const LOGIN_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Access Required</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#050505;color:#fff;font-family:Arial,sans-serif;padding:24px}
.login{width:100%;max-width:380px;padding:32px;background:#111;border:1px solid #333;border-radius:16px}
h1{font-size:24px;margin:0 0 8px}p{color:#999;font-size:14px;margin:0 0 24px}
input,button{width:100%;height:48px;border-radius:8px;font-size:16px}input{padding:0 14px;background:#090909;border:1px solid #444;color:#fff;outline:none}
input:focus{border-color:#fff}button{margin-top:14px;border:0;background:#fff;color:#000;font-weight:600;cursor:pointer}button:disabled{opacity:.6;cursor:wait}
#error{min-height:20px;margin-top:14px;color:#f87171;font-size:13px}
</style>
</head>
<body>
<form class="login" id="loginForm">
<h1>Password Required</h1>
<p>Enter the password to continue.</p>
<input id="password" type="password" autocomplete="current-password" placeholder="Password" required autofocus>
<button id="submitButton" type="submit">Unlock</button>
<div id="error" role="alert"></div>
</form>
<script>
document.getElementById('loginForm').addEventListener('submit', async function(event) {
  event.preventDefault();
  const button = document.getElementById('submitButton');
  const error = document.getElementById('error');
  button.disabled = true;
  error.textContent = '';
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: document.getElementById('password').value })
    });
    const result = await response.json();
    if (response.ok && result.success) {
      window.location.replace('/');
      return;
    }
    error.textContent = result.message || 'Incorrect password.';
  } catch (e) {
    error.textContent = 'Login failed. Please try again.';
  } finally {
    button.disabled = false;
  }
});
</script>
</body>
</html>`;

function bytesToBase64Url(bytes) {
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function base64UrlToBytes(value) {
    const base64 = value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - value.length % 4) % 4);
    const binary = atob(base64);
    return Uint8Array.from(binary, char => char.charCodeAt(0));
}

async function signSession(timestamp) {
    const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(ACCESS_PASSWORD),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(timestamp));
    return bytesToBase64Url(new Uint8Array(signature));
}

async function createSessionToken() {
    const timestamp = String(Math.floor(Date.now() / 1000));
    return timestamp + '.' + await signSession(timestamp);
}

async function isAuthenticated(request) {
    const cookieHeader = request.headers.get('Cookie') || '';
    const match = cookieHeader.match(new RegExp('(?:^|;\\s*)' + SESSION_COOKIE + '=([^;]+)'));
    if (!match) return false;

    const parts = match[1].split('.');
    if (parts.length !== 2 || !/^\d+$/.test(parts[0])) return false;

    const issuedAt = Number(parts[0]);
    const now = Math.floor(Date.now() / 1000);
    if (!Number.isSafeInteger(issuedAt) || issuedAt > now || now - issuedAt > SESSION_TTL) return false;

    try {
        const expected = await signSession(parts[0]);
        const actualBytes = base64UrlToBytes(parts[1]);
        const expectedBytes = base64UrlToBytes(expected);
        if (actualBytes.length !== expectedBytes.length) return false;
        let difference = 0;
        for (let i = 0; i < actualBytes.length; i++) difference |= actualBytes[i] ^ expectedBytes[i];
        return difference === 0;
    } catch (error) {
        return false;
    }
}

function jsonResponse(data, status = 200, headers = {}) {
    return new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers }
    });
}

async function handleRequest(request) {
    const url = new URL(request.url);

    if (url.pathname === '/api/login' && request.method === 'POST') {
        try {
            const body = await request.json();
            const supplied = String(body.password || '');
            if (supplied !== ACCESS_PASSWORD) {
                return jsonResponse({ success: false, message: 'Incorrect password.' }, 401);
            }
            const token = await createSessionToken();
            return jsonResponse(
                { success: true },
                200,
                { 'Set-Cookie': SESSION_COOKIE + '=' + token + '; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=' + SESSION_TTL }
            );
        } catch (error) {
            return jsonResponse({ success: false, message: 'Invalid login request.' }, 400);
        }
    }

    if (!(await isAuthenticated(request))) {
        if (url.pathname.startsWith('/api/')) {
            return jsonResponse({ code: 401, msg: 'Authentication required.' }, 401);
        }
        return new Response(LOGIN_HTML, {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
        });
    }

    const customApi = url.searchParams.get('customApi') || '';

    if (url.pathname === '/api/search') {
        const searchQuery = url.searchParams.get('wd') || '';
        const page = Math.max(1, parseInt(url.searchParams.get('pg') || '1', 10) || 1);
        const source = url.searchParams.get('source') || 'ly';
        const siteConfig = API_SITES[source] || API_SITES.ly;

        try {
            const targetBase = customApi || siteConfig.api;
            const apiUrl = buildVodApiUrl(
                targetBase,
                'ac=list&wd=' + encodeURIComponent(searchQuery) + '&pg=' + encodeURIComponent(page)
            );
            if (!apiUrl) {
                throw new Error('缺少接口地址');
            }

            const response = await fetch(apiUrl, {
                headers: {
                    'User-Agent':
                        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
                    'Accept': 'application/json, text/plain, */*'
                }
            });
            if (!response.ok) {
                throw new Error('API 请求失败');
            }
            const rawText = await response.text();
            let parsed;
            try {
                parsed = JSON.parse(rawText);
            } catch (e) {
                return new Response(rawText, {
                    headers: {
                        'Content-Type': 'application/json; charset=utf-8',
                        'Access-Control-Allow-Origin': '*'
                    }
                });
            }

            const list = Array.isArray(parsed.list) ? parsed.list : [];
            const normalizedPayload = {
                ...parsed,
                code: parsed.code ?? 1,
                list,
                page: Number(parsed.page) || page,
                pagecount: Number(parsed.pagecount) || (list.length > 0 ? page : 1),
                total: Number(parsed.total) || list.length
            };

            return new Response(JSON.stringify(normalizedPayload), {
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                    'Access-Control-Allow-Origin': '*'
                }
            });
        } catch (error) {
            return new Response(
                JSON.stringify({
                    code: 400,
                    msg: '搜索服务暂时不可用，请稍后再试',
                    list: [],
                    page,
                    pagecount: 1,
                    total: 0
                }),
                {
                    headers: {
                        'Content-Type': 'application/json; charset=utf-8',
                        'Access-Control-Allow-Origin': '*'
                    }
                }
            );
        }
    }

    if (url.pathname === '/api/detail') {
        const id = url.searchParams.get('id') || '';
        const source = url.searchParams.get('source') || 'ly';
        const siteConfig = API_SITES[source] || API_SITES.ly;
        const targetBase = customApi || siteConfig.detail || siteConfig.api;

        let episodes = [];
        const vodDetailApi = buildVodApiUrl(targetBase, 'ac=videolist&ids=' + encodeURIComponent(id));

        try {
            if (vodDetailApi) {
                const apiRes = await fetch(vodDetailApi, {
                    headers: {
                        'User-Agent':
                            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
                        'Accept': 'application/json, text/plain, */*'
                    }
                });
                if (apiRes.ok) {
                    const jsonData = await apiRes.json();
                    const vodItem = Array.isArray(jsonData.list) ? jsonData.list[0] : null;
                    if (vodItem && vodItem.vod_play_url) {
                        episodes = parsePlayUrlField(vodItem.vod_play_url);
                    }
                }
            }
        } catch (e) {}

        let fallbackUrl = '';
        if (!episodes.length && targetBase) {
            try {
                const origin = new URL(targetBase).origin;
                fallbackUrl = `https://r.jina.ai/${origin}/index.php/vod/detail/id/${encodeURIComponent(id)}.html`;
                const htmlRes = await fetch(fallbackUrl);
                const html = await htmlRes.text();
                episodes = extractFallbackMediaUrls(html);
            } catch (e) {}
        }

        return new Response(
            JSON.stringify({
                episodes,
                detailUrl: vodDetailApi || fallbackUrl
            }),
            {
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                    'Access-Control-Allow-Origin': '*'
                }
            }
        );
    }

    return new Response(HTML_TEMPLATE, {
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
    });
}

addEventListener('fetch', event => {
    event.respondWith(handleRequest(event.request));
});
