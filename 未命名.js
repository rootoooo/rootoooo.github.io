{\rtf1\ansi\ansicpg936\cocoartf2908
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red123\green9\blue2;\red255\green255\blue255;\red37\green0\blue124;
\red0\green21\blue124;\red162\green64\blue4;\red79\green84\blue87;\red121\green213\blue255;\red14\green110\blue109;
\red14\green105\blue47;\red103\green0\blue124;\red252\green120\blue8;}
{\*\expandedcolortbl;;\cssrgb\c56078\c8235\c0;\cssrgb\c100000\c100000\c100000;\cssrgb\c19608\c0\c56078;
\cssrgb\c0\c14902\c56078;\cssrgb\c70196\c32549\c0;\cssrgb\c38431\c40392\c41569;\cssrgb\c53725\c86667\c100000;\cssrgb\c0\c50196\c50196;
\cssrgb\c0\c47843\c23922;\cssrgb\c48627\c0\c56078;\cssrgb\c100000\c54902\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs24 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 HTML_TEMPLATE\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf6 \strokec6 `\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf6 \cb3 \strokec6 <!DOCTYPE html>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <html lang="zh">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <head>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <meta charset="UTF-8">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <meta name="viewport" content="width=device-width, initial-scale=1.0">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <title>\uc0\u30382 \u30382 \u34430 </title>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <link rel="icon" type="image/jpeg" href="https://haoss.eu.org/ppx.jpg" />\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <script src="https://cdn.tailwindcss.com"></script>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <script src="https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js"></script>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <script src="https://cdn.jsdelivr.net/npm/flv.js@1.6.2/dist/flv.min.js"></script>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <style>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         .page-bg \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             background: #000;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             min-height: 100vh;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             background-image:\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.2) 2%, transparent 0%),\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 radial-gradient(circle at 75px 75px, rgba(255, 255, 255, 0.2) 2%, transparent 0%);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             background-size: 100px 100px;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         .card-hover \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             transition: all 0.3s ease;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             border: 1px solid rgba(255, 255, 255, 0.1);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         .card-hover:hover \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             border-color: rgba(255, 255, 255, 0.5);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             transform: translateY(-2px);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         .card-hover:hover img \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             transform: scale(1.03);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         .gradient-text \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             background: linear-gradient(to right, #fff, #999);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             -webkit-background-clip: text;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             -webkit-text-fill-color: transparent;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         .settings-panel \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             transform: translateX(100%);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             transition: transform 0.3s ease;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         .settings-panel.show \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             transform: translateX(0);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         ::-webkit-scrollbar \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             width: 8px;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             height: 8px;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         ::-webkit-scrollbar-track \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             background: #111;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             border-radius: 4px;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         ::-webkit-scrollbar-thumb \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             background: #333;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             border-radius: 4px;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             transition: all 0.3s ease;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         ::-webkit-scrollbar-thumb:hover \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             background: #444;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         * \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             scrollbar-width: thin;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             scrollbar-color: #333 #111;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     </style>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 </head>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <body class="page-bg text-white">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <div class="fixed top-4 right-4 z-50 flex items-center space-x-4">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         <button id="settingsBtn" onclick="toggleSettings(event)" class="bg-[#222] hover:bg-[#333] border border-[#333] hover:border-white rounded-lg px-4 py-2 transition-colors">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             </svg>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         </button>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6     <!-- \uc0\u35774 \u32622 \u38754 \u26495  -->\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <div id="settingsPanel" class="settings-panel fixed right-0 top-0 h-full w-80 bg-[#111] border-l border-[#333] p-6 z-40">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         <div class="flex justify-between items-center mb-6">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             <h3 class="text-xl font-bold gradient-text">\uc0\u35774 \u32622 </h3>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             <button onclick="toggleSettings(event)" class="text-gray-400 hover:text-white text-xl">&times;</button>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         <div class="space-y-4">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             <div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <label class="block text-sm font-medium text-gray-400 mb-2">\uc0\u36873 \u25321 \u37319 \u38598 \u31449 \u28857 </label>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <select id="apiSource" class="w-full bg-[#222] border border-[#333] text-white px-3 py-2 rounded-lg focus:outline-none focus:border-white transition-colors">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     <option value="ly">LY</option>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     <option value="md1">MD1</option>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     <option value="md2">MD2</option>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     <option value="custom">\uc0\u33258 \u23450 \u20041 \u25509 \u21475 </option>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 </select>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             <div id="customApiInput" class="hidden">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <label class="block text-sm font-medium text-gray-400 mb-2">\uc0\u33258 \u23450 \u20041 \u25509 \u21475 \u22320 \u22336 </label>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <input\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     type="text"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     id="customApiUrl"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     class="w-full bg-[#222] border border-[#333] text-white px-3 py-2 rounded-lg focus:outline-none focus:border-white transition-colors"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     placeholder="\uc0\u35831 \u36755 \u20837  vod \u25509 \u21475 \u22320 \u22336 ..."\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 >\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             <div class="mt-4">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <p class="text-xs text-gray-500">\uc0\u24403 \u21069 \u31449 \u28857 \u20195 \u30721 \u65306 \cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     <span id="currentCode" class="text-white"></span>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     <span id="siteStatus" class="ml-2"></span>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 </p>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6     <div class="container mx-auto px-4 py-8 flex flex-col min-h-screen">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         <div class="flex-1 flex flex-col">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             <div id="searchArea" class="flex-1 flex flex-col items-center justify-center">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <h1 class="text-5xl font-bold gradient-text mb-12">\uc0\u35270 \u39057 \u25628 \u32034 </h1>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <div class="w-full max-w-2xl">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     <div class="flex">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         <input type="text"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                id="searchInput"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                class="w-full bg-[#111] border border-[#333] text-white px-6 py-4 rounded-l-lg focus:outline-none focus:border-white transition-colors"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                placeholder="\uc0\u25628 \u32034 \u20320 \u21916 \u27426 \u30340 \u35270 \u39057 ...">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         <button onclick="search()"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                 class="px-8 py-4 bg-white text-black font-medium rounded-r-lg hover:bg-gray-200 transition-colors">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             \uc0\u25628 \u32034 \cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         </button>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             <div id="resultsArea" class="w-full hidden">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <div id="results" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6     <!-- \uc0\u35814 \u24773 \u19982 \u25773 \u25918 \u27169 \u24577 \u26694  -->\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <div id="modal" class="fixed inset-0 bg-black/95 hidden flex items-center justify-center z-30">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         <div class="bg-[#111] p-6 sm:p-8 rounded-lg w-11/12 max-w-4xl border border-[#333] max-h-[90vh] flex flex-col">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             <div class="flex justify-between items-center mb-6 flex-none">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <h2 id="modalTitle" class="text-xl sm:text-2xl font-bold gradient-text truncate pr-4"></h2>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <button onclick="closeModal()" class="text-gray-400 hover:text-white text-2xl transition-colors">&times;</button>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             <div id="modalContent" class="overflow-auto flex-1 min-h-0"></div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6     <!-- \uc0\u38169 \u35823 /\u29366 \u24577 \u25552 \u31034 \u26694  -->\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <div id="toast" class="fixed top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 opacity-0 -translate-y-full z-50">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         <p id="toastMessage"></p>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6     <!-- Loading \uc0\u25552 \u31034 \u26694  -->\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     <div id="loading" class="fixed inset-0 bg-black/80 hidden items-center justify-center z-50">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         <div class="bg-[#111] p-8 rounded-lg border border-[#333] flex items-center space-x-4">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             <div class="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             <p class="text-white text-lg">\uc0\u21152 \u36733 \u20013 ...</p>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6     <script>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         const VALID_SOURCES = ['ly', 'md1', 'md2', 'custom'];\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         let savedSource = localStorage.getItem('currentApiSource') || 'ly';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         if (!VALID_SOURCES.includes(savedSource)) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             savedSource = 'ly';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             localStorage.setItem('currentApiSource', 'ly');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         let currentApiSource = savedSource;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         let customApiUrl = localStorage.getItem('customApiUrl') || '';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         let currentEpisodes = [];\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         let currentVodName = '';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         let hlsInstance = null;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         let flvInstance = null;\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         if (currentApiSource === 'custom') \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('customApiInput').classList.remove('hidden');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('customApiUrl').value = customApiUrl;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         document.getElementById('apiSource').value = currentApiSource;\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function getApiParams(source = currentApiSource) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             return source === 'custom'\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 ? '&customApi=' + encodeURIComponent(customApiUrl)\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 : '&source=' + encodeURIComponent(source);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function toggleSettings(e) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             e && e.stopPropagation();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('settingsPanel').classList.toggle('show');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         async function testSiteAvailability(source) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             try \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const response = await fetch('/api/search?wd=' + getApiParams(source));\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const data = await response.json();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 return data.code !== 400;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \} catch (error) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 return false;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function updateSiteStatus(isAvailable) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const statusEl = document.getElementById('siteStatus');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             statusEl.innerHTML = isAvailable\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 ? '<span class="text-green-500">\uc0\u9679 </span> \u21487 \u29992 '\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 : '<span class="text-red-500">\uc0\u9679 </span> \u19981 \u21487 \u29992 ';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         document.getElementById('apiSource').addEventListener('change', async function(e) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             currentApiSource = e.target.value;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const customApiInput = document.getElementById('customApiInput');\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             if (currentApiSource === 'custom') \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 customApiInput.classList.remove('hidden');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 customApiUrl = document.getElementById('customApiUrl').value.trim();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 localStorage.setItem('customApiUrl', customApiUrl);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 document.getElementById('siteStatus').innerHTML = '<span class="text-gray-500">\uc0\u9679 </span> \u24453 \u27979 \u35797 ';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \} else \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 customApiInput.classList.add('hidden');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast('\uc0\u27491 \u22312 \u27979 \u35797 \u31449 \u28857 \u21487 \u29992 \u24615 ...', 'info');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const isAvailable = await testSiteAvailability(currentApiSource);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 updateSiteStatus(isAvailable);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast(isAvailable ? '\uc0\u31449 \u28857 \u21487 \u29992 ' : '\u24403 \u21069 \u31449 \u28857 \u19981 \u21487 \u29992 \u65292 \u35831 \u23581 \u35797 \u20854 \u20182 \u31449 \u28857 ', isAvailable ? 'success' : 'error');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             localStorage.setItem('currentApiSource', currentApiSource);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('currentCode').textContent = currentApiSource;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('results').innerHTML = '';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('searchInput').value = '';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \});\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         document.getElementById('customApiUrl').addEventListener('blur', async function(e) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             customApiUrl = e.target.value.trim();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             localStorage.setItem('customApiUrl', customApiUrl);\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             if (currentApiSource === 'custom' && customApiUrl) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast('\uc0\u27491 \u22312 \u27979 \u35797 \u25509 \u21475 \u21487 \u29992 \u24615 ...', 'info');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const isAvailable = await testSiteAvailability('custom');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 updateSiteStatus(isAvailable);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast(isAvailable ? '\uc0\u25509 \u21475 \u21487 \u29992 ' : '\u25509 \u21475 \u19981 \u21487 \u29992 \u65292 \u35831 \u26816 \u26597 \u22320 \u22336 \u26159 \u21542 \u27491 \u30830 ', isAvailable ? 'success' : 'error');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \});\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         document.getElementById('currentCode').textContent = currentApiSource;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         testSiteAvailability(currentApiSource).then(updateSiteStatus);\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function showToast(message, type = 'error') \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const toast = document.getElementById('toast');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const toastMessage = document.getElementById('toastMessage');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const bgColors = \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 'error': 'bg-red-500',\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 'success': 'bg-green-500',\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 'info': 'bg-blue-500'\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \};\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const bgColor = bgColors[type] || bgColors.error;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             toast.className = \cf8 \strokec8 \\`\cf6 \strokec6 fixed top-4 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 \cf8 \strokec8 \\$\cf6 \strokec6 \{bgColor\} text-white z-50\cf8 \strokec8 \\`\cf6 \strokec6 ;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             toastMessage.textContent = message;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             toast.style.opacity = '1';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             toast.style.transform = 'translateX(-50%) translateY(0)';\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             setTimeout(() => \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 toast.style.opacity = '0';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 toast.style.transform = 'translateX(-50%) translateY(-100%)';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}, 3000);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function showLoading() \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('loading').style.display = 'flex';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function hideLoading() \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('loading').style.display = 'none';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function escapeAttr(str) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             return String(str || '')\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 .replace(/&/g, '&amp;')\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 .replace(/"/g, '&quot;')\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 .replace(/'/g, '&#39;')\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 .replace(/</g, '&lt;')\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 .replace(/>/g, '&gt;');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function createFallbackCoverDataUrl(title = '\uc0\u26242 \u26080 \u23553 \u38754 ') \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const safeText = String(title || '\uc0\u26242 \u26080 \u23553 \u38754 ')\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 .slice(0, 10)\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 .replace(/[<>&"]/g, '');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const svg = \cf8 \strokec8 \\`\cf6 \strokec6 <svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <rect width="300" height="400" fill="#18181b"/>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <rect x="16" y="16" width="268" height="368" rx="12" fill="none" stroke="#27272a" stroke-width="2"/>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <text x="150" y="190" fill="#a1a1aa" font-family="sans-serif" font-size="20" text-anchor="middle">\cf8 \strokec8 \\$\cf6 \strokec6 \{safeText\}</text>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <text x="150" y="222" fill="#52525b" font-family="sans-serif" font-size="13" text-anchor="middle">NO COVER</text>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             </svg>\cf8 \strokec8 \\`\cf6 \strokec6 ;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function handleCoverError(img, title) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (!img || img.dataset.fallbackApplied) return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             img.dataset.fallbackApplied = '1';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             img.src = createFallbackCoverDataUrl(title);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         async function search() \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             showLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const query = document.getElementById('searchInput').value.trim();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             try \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const response = await fetch('/api/search?wd=' + encodeURIComponent(query) + getApiParams());\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const data = await response.json();\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                 if (data.code === 400) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     showToast(data.msg || '\uc0\u25628 \u32034 \u22833 \u36133 ');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                 document.getElementById('searchArea').classList.remove('flex-1');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 document.getElementById('searchArea').classList.add('mb-8');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 document.getElementById('resultsArea').classList.remove('hidden');\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                 const list = Array.isArray(data.list) ? data.list : [];\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const resultsDiv = document.getElementById('results');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 if (!list.length) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     resultsDiv.innerHTML = '<p class="text-gray-400 col-span-full text-center py-8">\uc0\u26410 \u25214 \u21040 \u30456 \u20851 \u35270 \u39057 </p>';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                 resultsDiv.innerHTML = list.map(item => \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     const coverUrl = (item.vod_pic || '').trim() || createFallbackCoverDataUrl(item.vod_name);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     return \cf8 \strokec8 \\`\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         <div class="card-hover bg-[#111] rounded-lg overflow-hidden cursor-pointer flex flex-col h-full" onclick="showDetails('\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(item.vod_id)\}', '\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(item.vod_name)\}')">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             <div class="aspect-[3/4] w-full bg-[#18181b] overflow-hidden relative">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                 <img src="\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(coverUrl)\}"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                      alt="\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(item.vod_name)\}"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                      loading="lazy"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                      referrerpolicy="no-referrer"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                      onerror="handleCoverError(this, '\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(item.vod_name)\}')"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                      class="w-full h-full object-cover transition-transform duration-300">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             <div class="p-4 flex-1 flex flex-col justify-between">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                 <div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                     <h3 class="text-base font-semibold mb-1.5 line-clamp-2" title="\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(item.vod_name)\}">\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(item.vod_name)\}</h3>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                     <p class="text-gray-400 text-xs mb-1 truncate">\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(item.type_name || '')\}</p>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                 </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                 <p class="text-gray-400 text-xs line-clamp-1">\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(item.vod_remarks || '')\}</p>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     \cf8 \strokec8 \\`\cf6 \strokec6 ;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \}).join('');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \} catch (error) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast('\uc0\u25628 \u32034 \u35831 \u27714 \u22833 \u36133 \u65292 \u35831 \u31245 \u21518 \u37325 \u35797 ');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \} finally \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 hideLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function renderEpisodeButtons(episodes) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             return \cf8 \strokec8 \\`\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     \cf8 \strokec8 \\$\cf6 \strokec6 \{episodes.map((episode, index) => \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         const label = episode.label || ('\uc0\u31532 ' + (index + 1) + '\u38598 ');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         return \cf8 \strokec8 \\`\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             <button type="button"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                     onclick="playVideo(\cf8 \strokec8 \\$\cf6 \strokec6 \{index\})"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                     class="px-3 py-2 bg-[#222] hover:bg-[#333] border border-[#333] hover:border-white rounded-lg transition-colors text-center text-sm truncate"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                     title="\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(label)\}">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                 \cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(label)\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             </button>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         \cf8 \strokec8 \\`\cf6 \strokec6 ;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     \}).join('')\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \cf8 \strokec8 \\`\cf6 \strokec6 ;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         async function showDetails(id, vod_name) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             showLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             try \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const response = await fetch('/api/detail?id=' + encodeURIComponent(id) + getApiParams());\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const data = await response.json();\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                 currentVodName = vod_name;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 currentEpisodes = Array.isArray(data.episodes) ? data.episodes : [];\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                 const modal = document.getElementById('modal');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const modalTitle = document.getElementById('modalTitle');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 const modalContent = document.getElementById('modalContent');\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                 destroyPlayerInstances();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 modalTitle.textContent = vod_name;\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                 if (!currentEpisodes.length) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     modalContent.innerHTML = '<p class="text-gray-400 text-center py-8">\uc0\u26242 \u26080 \u21487 \u29992 \u25773 \u25918 \u22320 \u22336 </p>';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \} else \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     modalContent.innerHTML = renderEpisodeButtons(currentEpisodes);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                 modal.classList.remove('hidden');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \} catch (error) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast('\uc0\u33719 \u21462 \u35814 \u24773 \u22833 \u36133 \u65292 \u35831 \u31245 \u21518 \u37325 \u35797 ');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \} finally \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 hideLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function destroyPlayerInstances() \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (hlsInstance) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 hlsInstance.destroy();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 hlsInstance = null;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (flvInstance) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 flvInstance.destroy();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 flvInstance = null;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const video = document.getElementById('mainVideo');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (video) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 video.pause();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 video.removeAttribute('src');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 video.load();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         async function closeModal() \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (document.pictureInPictureElement) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 try \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     await document.exitPictureInPicture();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \} catch (e) \{\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             destroyPlayerInstances();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('modal').classList.add('hidden');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             document.getElementById('modalContent').innerHTML = '';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function detectStreamType(url) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const clean = (url || '').split('?')[0].toLowerCase();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (clean.endsWith('.m3u8')) return 'hls';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (clean.endsWith('.flv')) return 'flv';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             return 'native';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function initVideoSource(video, url) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             destroyPlayerInstances();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const type = detectStreamType(url);\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             if (type === 'hls') \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 if (window.Hls && window.Hls.isSupported()) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     hlsInstance = new window.Hls(\{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         enableWorker: true,\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         lowLatencyMode: false\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     hlsInstance.loadSource(url);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     hlsInstance.attachMedia(video);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     hlsInstance.on(window.Hls.Events.MANIFEST_PARSED, function() \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         hideLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         video.play().catch(() => \{\});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     hlsInstance.on(window.Hls.Events.ERROR, function(_event, data) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         if (data.fatal) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             hideLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             showToast('HLS \uc0\u30452 \u36830 \u25773 \u25918 \u21463 \u38480 \u65292 \u21487 \u23581 \u35797 \u20999 \u25442 \u22806 \u37096 \u35299 \u26512 \u25773 \u25918 \u22120 ', 'info');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 if (video.canPlayType('application/vnd.apple.mpegurl')) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     video.src = url;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     video.addEventListener('loadedmetadata', () => \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         hideLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         video.play().catch(() => \{\});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     \}, \{ once: true \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             if (type === 'flv' && window.flvjs && window.flvjs.isSupported()) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 flvInstance = window.flvjs.createPlayer(\{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     type: 'flv',\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     url: url,\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     isLive: false\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 flvInstance.attachMediaElement(video);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 flvInstance.load();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 flvInstance.on(window.flvjs.Events.LOADING_COMPLETE, hideLoading);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 flvInstance.on(window.flvjs.Events.ERROR, function() \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     hideLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     showToast('FLV \uc0\u27969 \u21152 \u36733 \u22833 \u36133 \u65292 \u21487 \u23581 \u35797 \u20999 \u25442 \u22806 \u37096 \u25773 \u25918 \u22120 ', 'info');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 video.play().catch(() => \{\});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             video.src = url;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             video.addEventListener('canplay', () => \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 hideLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 video.play().catch(() => \{\});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}, \{ once: true \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             video.addEventListener('error', () => \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 hideLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast('\uc0\u24403 \u21069 \u35270 \u39057 \u27969 \u26080 \u27861 \u30452 \u36830 \u25773 \u25918 \u65292 \u35831 \u28857 \u20987 \'93\u22791 \u29992 \u35299 \u26512 \u25773 \u25918 \'94', 'info');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}, \{ once: true \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         async function togglePip() \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const video = document.getElementById('mainVideo');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (!video) return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (!document.pictureInPictureEnabled || video.disablePictureInPicture) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast('\uc0\u24403 \u21069 \u27983 \u35272 \u22120 \u25110 \u35270 \u39057 \u19981 \u25903 \u25345 \u30011 \u20013 \u30011 ', 'error');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             try \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 if (document.pictureInPictureElement) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     await document.exitPictureInPicture();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \} else \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     if (video.readyState === 0) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         await new Promise((resolve) => video.addEventListener('loadedmetadata', resolve, \{ once: true \}));\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     await video.requestPictureInPicture();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \} catch (err) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast('\uc0\u30011 \u20013 \u30011 \u20999 \u25442 \u22833 \u36133 \u65306 ' + (err.message || '\u35831 \u30830 \u20445 \u35270 \u39057 \u24050 \u24320 \u22987 \u21152 \u36733 '), 'error');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function switchToIframePlayer(url) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             destroyPlayerInstances();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const container = document.getElementById('playerContainer');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             container.innerHTML = \cf8 \strokec8 \\`\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <iframe\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     src="https://hoplayer.com/index.html?url=\cf8 \strokec8 \\$\cf6 \strokec6 \{encodeURIComponent(url)\}&autoplay=true"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     class="w-full h-[360px] sm:h-[520px] rounded-lg bg-black"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     frameborder="0"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     scrolling="no"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     allow="autoplay; fullscreen; picture-in-picture"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     allowfullscreen="true"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     onload="hideLoading()">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 </iframe>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \cf8 \strokec8 \\`\cf6 \strokec6 ;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         function playVideo(index) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const ep = currentEpisodes[index];\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (!ep || !ep.url) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 showToast('\uc0\u26080 \u25928 \u30340 \u25773 \u25918 \u22320 \u22336 ');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             showLoading();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const url = ep.url;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const epLabel = ep.label || ('\uc0\u31532 ' + (index + 1) + '\u38598 ');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const modalTitle = document.getElementById('modalTitle');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const modalContent = document.getElementById('modalContent');\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             modalTitle.textContent = currentVodName + ' - ' + epLabel;\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             modalContent.innerHTML = \cf8 \strokec8 \\`\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 <div class="space-y-4">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     <div id="playerContainer" class="w-full bg-black rounded-lg overflow-hidden border border-[#222]">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         <video\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             id="mainVideo"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             class="w-full max-h-[60vh] bg-black mx-auto"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             controls\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             autoplay\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             playsinline\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             webkit-playsinline\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             autopictureinpicture\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             preload="metadata">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         </video>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                     <div class="flex flex-wrap items-center justify-between gap-2 bg-[#1a1a1a] px-4 py-2.5 rounded-lg border border-[#2a2a2a]">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         <div class="flex flex-wrap items-center gap-2">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             <button type="button"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                     onclick="togglePip()"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                     class="px-3 py-1.5 bg-[#262626] hover:bg-[#383838] border border-[#444] rounded text-sm transition-colors">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                 \uc0\u30011 \u20013 \u30011  (PiP)\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             </button>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             <button type="button"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                     onclick="switchToIframePlayer('\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(url)\}')"\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                     class="px-3 py-1.5 bg-[#262626] hover:bg-[#383838] border border-[#444] rounded text-sm transition-colors">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                                 \uc0\u22791 \u29992 \u35299 \u26512 \u25773 \u25918 \cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                             </button>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         <span class="text-xs text-gray-400 truncate max-w-full sm:max-w-md" title="\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(url)\}">\cf8 \strokec8 \\$\cf6 \strokec6 \{escapeAttr(url)\}</span>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     </div>\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6                     <div class="episodes-list pt-2">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                         \cf8 \strokec8 \\$\cf6 \strokec6 \{renderEpisodeButtons(currentEpisodes)\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                     </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 </div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \cf8 \strokec8 \\`\cf6 \strokec6 ;\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6             const video = document.getElementById('mainVideo');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             video.addEventListener('loadeddata', hideLoading, \{ once: true \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             initVideoSource(video, url);\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \}\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         document.addEventListener('click', function(e) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const panel = document.getElementById('settingsPanel');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             const settingsButton = document.getElementById('settingsBtn');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (panel && settingsButton && !panel.contains(e.target) && !settingsButton.contains(e.target) && panel.classList.contains('show')) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 panel.classList.remove('show');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \});\cf7 \cb1 \strokec7 \
\
\cf6 \cb3 \strokec6         document.getElementById('searchInput').addEventListener('keypress', function(e) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             if (e.key === 'Enter') \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6                 search();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6             \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6         \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     </script>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 </body>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 </html>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 `\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 API_SITES\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3 \strokec4     ly\cf9 \strokec9 :\cf4 \strokec4  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         api\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'https://lbapi9.com/api.php/provide/vod/'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         name\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'LY'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         detail\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'https://lbapi9.com/api.php/provide/vod/'\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4     \cf9 \strokec9 \},\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4     md1\cf9 \strokec9 :\cf4 \strokec4  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         api\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'https://91md.me/api.php/provide/vod/'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         name\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'MD1'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         detail\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'https://91md.me/api.php/provide/vod/'\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4     \cf9 \strokec9 \},\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4     md2\cf9 \strokec9 :\cf4 \strokec4  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         api\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'http://madouse.la/api.php/provide/vod/'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         name\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'MD2'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         detail\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'http://madouse.la/api.php/provide/vod/'\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \};\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 buildVodApiUrl\cf9 \strokec9 (\cf11 \strokec11 baseOrFullUrl\cf9 \strokec9 ,\cf7 \strokec7  \cf11 \strokec11 queryParams\cf7 \strokec7  \cf2 \strokec2 =\cf7 \strokec7  \cf6 \strokec6 ''\cf9 \strokec9 )\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 trimmed\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  (\cf2 \strokec2 baseOrFullUrl\cf4 \strokec4  \cf2 \strokec2 ||\cf4 \strokec4  \cf6 \strokec6 ''\cf4 \strokec4 )\cf9 \strokec9 .\cf10 \strokec10 trim\cf4 \strokec4 ()\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 !trimmed\cf7 \strokec7 ) \cf2 \strokec2 return\cf7 \strokec7  \cf6 \strokec6 ''\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 hasProvideVod\cf4 \strokec4  \cf2 \strokec2 =\cf8 \strokec8  \cf6 \strokec6 /\cf8 \strokec8 \\/api\\.php\\/provide\\/vod\\/\cf2 \strokec2 ?\cf9 \strokec9 (\cf8 \strokec8 \\?.\cf2 \strokec2 *\cf9 \strokec9 )\cf2 \strokec2 ?$\cf6 \strokec6 /\cf5 \strokec5 i\cf9 \strokec9 .\cf10 \strokec10 test\cf4 \strokec4 (\cf2 \strokec2 trimmed\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 base\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 hasProvideVod\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 ?\cf7 \strokec7  \cf5 \strokec5 trimmed\cf9 \strokec9 .\cf10 \strokec10 replace\cf7 \strokec7 (\cf6 \strokec6 /\cf8 \strokec8 \\?.\cf2 \strokec2 *$\cf6 \strokec6 /\cf9 \strokec9 ,\cf7 \strokec7  \cf6 \strokec6 ''\cf7 \strokec7 )\cf9 \strokec9 .\cf10 \strokec10 replace\cf7 \strokec7 (\cf6 \strokec6 /\cf8 \strokec8 \\/\cf2 \strokec2 +$\cf6 \strokec6 /\cf9 \strokec9 ,\cf7 \strokec7  \cf6 \strokec6 ''\cf7 \strokec7 ) \cf2 \strokec2 +\cf7 \strokec7  \cf6 \strokec6 '/'\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 :\cf7 \strokec7  \cf5 \strokec5 trimmed\cf9 \strokec9 .\cf10 \strokec10 replace\cf7 \strokec7 (\cf6 \strokec6 /\cf8 \strokec8 \\/\cf2 \strokec2 +$\cf6 \strokec6 /\cf9 \strokec9 ,\cf7 \strokec7  \cf6 \strokec6 ''\cf7 \strokec7 ) \cf2 \strokec2 +\cf7 \strokec7  \cf6 \strokec6 '/api.php/provide/vod/'\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 !queryParams\cf7 \strokec7 ) \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 base\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 base\cf7 \strokec7  \cf2 \strokec2 +\cf7 \strokec7  (\cf5 \strokec5 base\cf9 \strokec9 .\cf10 \strokec10 includes\cf7 \strokec7 (\cf6 \strokec6 '?'\cf7 \strokec7 ) \cf2 \strokec2 ?\cf7 \strokec7  \cf6 \strokec6 '&'\cf7 \strokec7  \cf2 \strokec2 :\cf7 \strokec7  \cf6 \strokec6 '?'\cf7 \strokec7 ) \cf2 \strokec2 +\cf7 \strokec7  \cf5 \strokec5 queryParams\cf9 \strokec9 .\cf10 \strokec10 replace\cf7 \strokec7 (\cf6 \strokec6 /\cf2 \strokec2 ^\cf9 \strokec9 [\cf8 \strokec8 ?&\cf9 \strokec9 ]\cf6 \strokec6 /\cf9 \strokec9 ,\cf7 \strokec7  \cf6 \strokec6 ''\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 parsePlayUrlField\cf9 \strokec9 (\cf11 \strokec11 rawPlayUrl\cf9 \strokec9 )\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 !rawPlayUrl\cf7 \strokec7  \cf2 \strokec2 ||\cf7 \strokec7  \cf2 \strokec2 typeof\cf7 \strokec7  \cf2 \strokec2 rawPlayUrl\cf7 \strokec7  \cf2 \strokec2 !==\cf7 \strokec7  \cf6 \strokec6 'string'\cf7 \strokec7 ) \cf2 \strokec2 return\cf7 \strokec7  []\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 groups\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 rawPlayUrl\cf9 \strokec9 .\cf10 \strokec10 split\cf4 \strokec4 (\cf6 \strokec6 '$$$'\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 episodes\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  []\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 seen\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf10 \strokec10 Set\cf4 \strokec4 ()\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 for\cf7 \strokec7  (\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 group\cf4 \strokec4  \cf2 \strokec2 of\cf7 \strokec7  \cf2 \strokec2 groups\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 parts\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 group\cf9 \strokec9 .\cf10 \strokec10 split\cf4 \strokec4 (\cf6 \strokec6 '#'\cf4 \strokec4 )\cf9 \strokec9 .\cf10 \strokec10 map\cf4 \strokec4 (\cf11 \strokec11 s\cf4 \strokec4  \cf2 \strokec2 =>\cf4 \strokec4  \cf5 \strokec5 s\cf9 \strokec9 .\cf10 \strokec10 trim\cf4 \strokec4 ())\cf9 \strokec9 .\cf10 \strokec10 filter\cf4 \strokec4 (\cf2 \strokec2 Boolean\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 for\cf7 \strokec7  (\cf2 \strokec2 let\cf4 \strokec4  \cf2 \strokec2 i\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf11 \strokec11 0\cf9 \strokec9 ;\cf7 \strokec7  \cf2 \strokec2 i\cf7 \strokec7  \cf2 \strokec2 <\cf7 \strokec7  \cf5 \strokec5 parts\cf9 \strokec9 .\cf12 \strokec12 length\cf9 \strokec9 ;\cf7 \strokec7  \cf2 \strokec2 i++\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 part\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 parts\cf4 \strokec4 [\cf2 \strokec2 i\cf4 \strokec4 ]\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 let\cf4 \strokec4  \cf2 \strokec2 label\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf6 \strokec6 '\uc0\u31532 '\cf4 \strokec4  \cf2 \strokec2 +\cf4 \strokec4  (\cf2 \strokec2 i\cf4 \strokec4  \cf2 \strokec2 +\cf4 \strokec4  \cf11 \strokec11 1\cf4 \strokec4 ) \cf2 \strokec2 +\cf4 \strokec4  \cf6 \strokec6 '\uc0\u38598 '\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 let\cf4 \strokec4  \cf2 \strokec2 url\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf6 \strokec6 ''\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3             \cf2 \strokec2 if\cf7 \strokec7  (\cf5 \strokec5 part\cf9 \strokec9 .\cf10 \strokec10 includes\cf7 \strokec7 (\cf6 \strokec6 '$'\cf7 \strokec7 )) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 idx\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 part\cf9 \strokec9 .\cf10 \strokec10 indexOf\cf4 \strokec4 (\cf6 \strokec6 '$'\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 maybeLabel\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 part\cf9 \strokec9 .\cf10 \strokec10 slice\cf4 \strokec4 (\cf11 \strokec11 0\cf9 \strokec9 ,\cf4 \strokec4  \cf2 \strokec2 idx\cf4 \strokec4 )\cf9 \strokec9 .\cf10 \strokec10 trim\cf4 \strokec4 ()\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 maybeUrl\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 part\cf9 \strokec9 .\cf10 \strokec10 slice\cf4 \strokec4 (\cf2 \strokec2 idx\cf4 \strokec4  \cf2 \strokec2 +\cf4 \strokec4  \cf11 \strokec11 1\cf4 \strokec4 )\cf9 \strokec9 .\cf10 \strokec10 trim\cf4 \strokec4 ()\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 maybeLabel\cf7 \strokec7 ) \cf2 \strokec2 label\cf7 \strokec7  \cf2 \strokec2 =\cf7 \strokec7  \cf2 \strokec2 maybeLabel\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 url\cf7 \strokec7  \cf2 \strokec2 =\cf7 \strokec7  \cf2 \strokec2 maybeUrl\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \strokec7  \cf2 \strokec2 else\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 url\cf7 \strokec7  \cf2 \strokec2 =\cf7 \strokec7  \cf2 \strokec2 part\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\cb3             \cf2 \strokec2 if\cf7 \strokec7  (\cf6 \strokec6 /\cf2 \strokec2 ^\cf8 \strokec8 https\cf2 \strokec2 ?\cf8 \strokec8 :\\/\\/\\S\cf2 \strokec2 +\cf6 \strokec6 /\cf5 \strokec5 i\cf9 \strokec9 .\cf10 \strokec10 test\cf7 \strokec7 (\cf2 \strokec2 url\cf7 \strokec7 ) \cf2 \strokec2 &&\cf7 \strokec7  \cf2 \strokec2 !\cf5 \strokec5 seen\cf9 \strokec9 .\cf10 \strokec10 has\cf7 \strokec7 (\cf2 \strokec2 url\cf7 \strokec7 )) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 \cf5 \strokec5 seen\cf9 \strokec9 .\cf10 \strokec10 add\cf7 \strokec7 (\cf2 \strokec2 url\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                 \cf5 \strokec5 episodes\cf9 \strokec9 .\cf10 \strokec10 push\cf7 \strokec7 (\cf9 \strokec9 \{\cf7 \strokec7  \cf2 \strokec2 label\cf9 \strokec9 ,\cf7 \strokec7  \cf2 \strokec2 url\cf7 \strokec7  \cf9 \strokec9 \}\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3         \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 if\cf7 \strokec7  (\cf5 \strokec5 episodes\cf9 \strokec9 .\cf12 \strokec12 length\cf7 \strokec7  \cf2 \strokec2 >\cf7 \strokec7  \cf11 \strokec11 0\cf7 \strokec7 ) \cf2 \strokec2 break\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 episodes\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 extractFallbackMediaUrls\cf9 \strokec9 (\cf11 \strokec11 html\cf9 \strokec9 )\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 regex\cf4 \strokec4  \cf2 \strokec2 =\cf8 \strokec8  \cf6 \strokec6 /\cf8 \strokec8 https\cf2 \strokec2 ?\cf8 \strokec8 :\\/\\/\cf9 \strokec9 [\cf2 \strokec2 ^\cf8 \strokec8 "'\\\\\\s<>\cf9 \strokec9 ]\cf2 \strokec2 +?\cf8 \strokec8 \\.\cf9 \strokec9 (?:\cf8 \strokec8 m3u8\cf2 \strokec2 |\cf8 \strokec8 mp4\cf2 \strokec2 |\cf8 \strokec8 flv\cf2 \strokec2 |\cf8 \strokec8 mkv\cf2 \strokec2 |\cf8 \strokec8 webm\cf2 \strokec2 |\cf8 \strokec8 mov\cf2 \strokec2 |\cf8 \strokec8 m4v\cf9 \strokec9 )(?:\cf8 \strokec8 \\?\cf9 \strokec9 [\cf2 \strokec2 ^\cf8 \strokec8 "'\\\\\\s<>\cf9 \strokec9 ]\cf2 \strokec2 *\cf9 \strokec9 )\cf2 \strokec2 ?\cf6 \strokec6 /\cf5 \strokec5 gi\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 rawMatches\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 html\cf9 \strokec9 .\cf10 \strokec10 match\cf4 \strokec4 (\cf2 \strokec2 regex\cf4 \strokec4 ) \cf2 \strokec2 ||\cf4 \strokec4  []\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 unique\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  [\cf2 \strokec2 ...new\cf4 \strokec4  \cf10 \strokec10 Set\cf4 \strokec4 (\cf5 \strokec5 rawMatches\cf9 \strokec9 .\cf10 \strokec10 map\cf4 \strokec4 (\cf11 \strokec11 u\cf4 \strokec4  \cf2 \strokec2 =>\cf4 \strokec4  \cf5 \strokec5 u\cf9 \strokec9 .\cf10 \strokec10 replace\cf4 \strokec4 (\cf6 \strokec6 /\cf2 \strokec2 ^\cf8 \strokec8 \\$\cf2 \strokec2 +\cf6 \strokec6 /\cf9 \strokec9 ,\cf4 \strokec4  \cf6 \strokec6 ''\cf4 \strokec4 )))]\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 return\cf7 \strokec7  \cf5 \strokec5 unique\cf9 \strokec9 .\cf10 \strokec10 map\cf7 \strokec7 (\cf9 \strokec9 (\cf11 \strokec11 url\cf9 \strokec9 ,\cf7 \strokec7  \cf11 \strokec11 idx\cf9 \strokec9 )\cf7 \strokec7  \cf2 \strokec2 =>\cf7 \strokec7  (\cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         label\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 '\uc0\u31532 '\cf7 \strokec7  \cf2 \strokec2 +\cf7 \strokec7  (\cf2 \strokec2 idx\cf7 \strokec7  \cf2 \strokec2 +\cf7 \strokec7  \cf11 \strokec11 1\cf7 \strokec7 ) \cf2 \strokec2 +\cf7 \strokec7  \cf6 \strokec6 '\uc0\u38598 '\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 url\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \strokec7 ))\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 ACCESS_PASSWORD\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf6 \strokec6 '17777307400'\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cf2 \cb3 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 SESSION_COOKIE\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf6 \strokec6 'ppx_access'\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cf2 \cb3 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 SESSION_TTL\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf11 \strokec11 12\cf4 \strokec4  \cf2 \strokec2 *\cf4 \strokec4  \cf11 \strokec11 60\cf4 \strokec4  \cf2 \strokec2 *\cf4 \strokec4  \cf11 \strokec11 60\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cf2 \cb3 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 LOGIN_HTML\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf6 \strokec6 `<!DOCTYPE html>\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf6 \cb3 \strokec6 <html lang="en">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <head>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <meta charset="UTF-8">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <meta name="viewport" content="width=device-width, initial-scale=1.0">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <title>Access Required</title>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <style>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 *\{box-sizing:border-box\}body\{margin:0;min-height:100vh;display:grid;place-items:center;background:#050505;color:#fff;font-family:Arial,sans-serif;padding:24px\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 .login\{width:100%;max-width:380px;padding:32px;background:#111;border:1px solid #333;border-radius:16px\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 h1\{font-size:24px;margin:0 0 8px\}p\{color:#999;font-size:14px;margin:0 0 24px\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 input,button\{width:100%;height:48px;border-radius:8px;font-size:16px\}input\{padding:0 14px;background:#090909;border:1px solid #444;color:#fff;outline:none\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 input:focus\{border-color:#fff\}button\{margin-top:14px;border:0;background:#fff;color:#000;font-weight:600;cursor:pointer\}button:disabled\{opacity:.6;cursor:wait\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 #error\{min-height:20px;margin-top:14px;color:#f87171;font-size:13px\}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 </style>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 </head>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <body>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <form class="login" id="loginForm">\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <h1>Password Required</h1>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <p>Enter the password to continue.</p>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <input id="password" type="password" autocomplete="current-password" placeholder="Password" required autofocus>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <button id="submitButton" type="submit">Unlock</button>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <div id="error" role="alert"></div>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 </form>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 <script>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 document.getElementById('loginForm').addEventListener('submit', async function(event) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6   event.preventDefault();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6   const button = document.getElementById('submitButton');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6   const error = document.getElementById('error');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6   button.disabled = true;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6   error.textContent = '';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6   try \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     const response = await fetch('/api/login', \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6       method: 'POST',\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6       headers: \{ 'Content-Type': 'application/json' \},\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6       body: JSON.stringify(\{ password: document.getElementById('password').value \})\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     const result = await response.json();\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     if (response.ok && result.success) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6       window.location.replace('/');\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6       return;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     error.textContent = result.message || 'Incorrect password.';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6   \} catch (e) \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     error.textContent = 'Login failed. Please try again.';\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6   \} finally \{\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6     button.disabled = false;\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6   \}\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 \});\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 </script>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 </body>\cf7 \cb1 \strokec7 \
\cf6 \cb3 \strokec6 </html>`\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 bytesToBase64Url\cf9 \strokec9 (\cf11 \strokec11 bytes\cf9 \strokec9 )\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 let\cf4 \strokec4  \cf2 \strokec2 binary\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf6 \strokec6 ''\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 for\cf7 \strokec7  (\cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 byte\cf4 \strokec4  \cf2 \strokec2 of\cf7 \strokec7  \cf2 \strokec2 bytes\cf7 \strokec7 ) \cf2 \strokec2 binary\cf7 \strokec7  \cf2 \strokec2 +=\cf7 \strokec7  \cf5 \strokec5 String\cf9 \strokec9 .\cf10 \strokec10 fromCharCode\cf7 \strokec7 (\cf2 \strokec2 byte\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 return\cf7 \strokec7  \cf10 \strokec10 btoa\cf7 \strokec7 (\cf2 \strokec2 binary\cf7 \strokec7 )\cf9 \strokec9 .\cf10 \strokec10 replace\cf7 \strokec7 (\cf6 \strokec6 /\cf8 \strokec8 =\cf6 \strokec6 /\cf5 \strokec5 g\cf9 \strokec9 ,\cf7 \strokec7  \cf6 \strokec6 ''\cf7 \strokec7 )\cf9 \strokec9 .\cf10 \strokec10 replace\cf7 \strokec7 (\cf6 \strokec6 /\cf8 \strokec8 \\+\cf6 \strokec6 /\cf5 \strokec5 g\cf9 \strokec9 ,\cf7 \strokec7  \cf6 \strokec6 '-'\cf7 \strokec7 )\cf9 \strokec9 .\cf10 \strokec10 replace\cf7 \strokec7 (\cf6 \strokec6 /\cf8 \strokec8 \\/\cf6 \strokec6 /\cf5 \strokec5 g\cf9 \strokec9 ,\cf7 \strokec7  \cf6 \strokec6 '_'\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 base64UrlToBytes\cf9 \strokec9 (\cf11 \strokec11 value\cf9 \strokec9 )\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 base64\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 value\cf9 \strokec9 .\cf10 \strokec10 replace\cf4 \strokec4 (\cf6 \strokec6 /\cf8 \strokec8 -\cf6 \strokec6 /\cf5 \strokec5 g\cf9 \strokec9 ,\cf4 \strokec4  \cf6 \strokec6 '+'\cf4 \strokec4 )\cf9 \strokec9 .\cf10 \strokec10 replace\cf4 \strokec4 (\cf6 \strokec6 /\cf8 \strokec8 _\cf6 \strokec6 /\cf5 \strokec5 g\cf9 \strokec9 ,\cf4 \strokec4  \cf6 \strokec6 '/'\cf4 \strokec4 ) \cf2 \strokec2 +\cf4 \strokec4  \cf6 \strokec6 '='\cf9 \strokec9 .\cf10 \strokec10 repeat\cf4 \strokec4 ((\cf11 \strokec11 4\cf4 \strokec4  \cf2 \strokec2 -\cf4 \strokec4  \cf5 \strokec5 value\cf9 \strokec9 .\cf12 \strokec12 length\cf4 \strokec4  \cf2 \strokec2 %\cf4 \strokec4  \cf11 \strokec11 4\cf4 \strokec4 ) \cf2 \strokec2 %\cf4 \strokec4  \cf11 \strokec11 4\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 binary\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf10 \strokec10 atob\cf4 \strokec4 (\cf2 \strokec2 base64\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 return\cf7 \strokec7  \cf5 \strokec5 Uint8Array\cf9 \strokec9 .\cf10 \strokec10 from\cf7 \strokec7 (\cf2 \strokec2 binary\cf9 \strokec9 ,\cf7 \strokec7  \cf11 \strokec11 char\cf7 \strokec7  \cf2 \strokec2 =>\cf7 \strokec7  \cf5 \strokec5 char\cf9 \strokec9 .\cf10 \strokec10 charCodeAt\cf7 \strokec7 (\cf11 \strokec11 0\cf7 \strokec7 ))\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 async\cf7 \strokec7  \cf2 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 signSession\cf9 \strokec9 (\cf11 \strokec11 timestamp\cf9 \strokec9 )\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 key\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf5 \strokec5 crypto\cf9 \strokec9 .\cf5 \strokec5 subtle\cf9 \strokec9 .\cf10 \strokec10 importKey\cf4 \strokec4 (\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3 \strokec4         \cf6 \strokec6 'raw'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         \cf2 \strokec2 new\cf4 \strokec4  \cf10 \strokec10 TextEncoder\cf4 \strokec4 ()\cf9 \strokec9 .\cf10 \strokec10 encode\cf4 \strokec4 (\cf5 \strokec5 ACCESS_PASSWORD\cf4 \strokec4 )\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         \cf9 \strokec9 \{\cf4 \strokec4  name\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'HMAC'\cf9 \strokec9 ,\cf4 \strokec4  hash\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'SHA-256'\cf4 \strokec4  \cf9 \strokec9 \},\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         false\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4         [\cf6 \strokec6 'sign'\cf4 \strokec4 ]\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4     )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 signature\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf5 \strokec5 crypto\cf9 \strokec9 .\cf5 \strokec5 subtle\cf9 \strokec9 .\cf10 \strokec10 sign\cf4 \strokec4 (\cf6 \strokec6 'HMAC'\cf9 \strokec9 ,\cf4 \strokec4  \cf2 \strokec2 key\cf9 \strokec9 ,\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf10 \strokec10 TextEncoder\cf4 \strokec4 ()\cf9 \strokec9 .\cf10 \strokec10 encode\cf4 \strokec4 (\cf2 \strokec2 timestamp\cf4 \strokec4 ))\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 return\cf7 \strokec7  \cf10 \strokec10 bytesToBase64Url\cf7 \strokec7 (\cf2 \strokec2 new\cf7 \strokec7  \cf10 \strokec10 Uint8Array\cf7 \strokec7 (\cf2 \strokec2 signature\cf7 \strokec7 ))\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 async\cf7 \strokec7  \cf2 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 createSessionToken\cf9 \strokec9 ()\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 timestamp\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf10 \strokec10 String\cf4 \strokec4 (\cf5 \strokec5 Math\cf9 \strokec9 .\cf10 \strokec10 floor\cf4 \strokec4 (\cf5 \strokec5 Date\cf9 \strokec9 .\cf10 \strokec10 now\cf4 \strokec4 () \cf2 \strokec2 /\cf4 \strokec4  \cf11 \strokec11 1000\cf4 \strokec4 ))\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 timestamp\cf7 \strokec7  \cf2 \strokec2 +\cf7 \strokec7  \cf6 \strokec6 '.'\cf7 \strokec7  \cf2 \strokec2 +\cf7 \strokec7  \cf2 \strokec2 await\cf7 \strokec7  \cf10 \strokec10 signSession\cf7 \strokec7 (\cf2 \strokec2 timestamp\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 async\cf7 \strokec7  \cf2 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 isAuthenticated\cf9 \strokec9 (\cf11 \strokec11 request\cf9 \strokec9 )\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 cookieHeader\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 request\cf9 \strokec9 .\cf5 \strokec5 headers\cf9 \strokec9 .\cf10 \strokec10 get\cf4 \strokec4 (\cf6 \strokec6 'Cookie'\cf4 \strokec4 ) \cf2 \strokec2 ||\cf4 \strokec4  \cf6 \strokec6 ''\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 match\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 cookieHeader\cf9 \strokec9 .\cf10 \strokec10 match\cf4 \strokec4 (\cf2 \strokec2 new\cf4 \strokec4  \cf10 \strokec10 RegExp\cf4 \strokec4 (\cf6 \strokec6 '(?:^|;\cf8 \strokec8 \\\\\cf6 \strokec6 s*)'\cf4 \strokec4  \cf2 \strokec2 +\cf4 \strokec4  \cf5 \strokec5 SESSION_COOKIE\cf4 \strokec4  \cf2 \strokec2 +\cf4 \strokec4  \cf6 \strokec6 '=([^;]+)'\cf4 \strokec4 ))\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 !match\cf7 \strokec7 ) \cf2 \strokec2 return\cf7 \strokec7  \cf4 \strokec4 false\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 parts\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 match\cf4 \strokec4 [\cf11 \strokec11 1\cf4 \strokec4 ]\cf9 \strokec9 .\cf10 \strokec10 split\cf4 \strokec4 (\cf6 \strokec6 '.'\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf5 \strokec5 parts\cf9 \strokec9 .\cf12 \strokec12 length\cf7 \strokec7  \cf2 \strokec2 !==\cf7 \strokec7  \cf11 \strokec11 2\cf7 \strokec7  \cf2 \strokec2 ||\cf7 \strokec7  \cf2 \strokec2 !\cf6 \strokec6 /\cf2 \strokec2 ^\cf8 \strokec8 \\d\cf2 \strokec2 +$\cf6 \strokec6 /\cf9 \strokec9 .\cf10 \strokec10 test\cf7 \strokec7 (\cf2 \strokec2 parts\cf7 \strokec7 [\cf11 \strokec11 0\cf7 \strokec7 ])) \cf2 \strokec2 return\cf7 \strokec7  \cf4 \strokec4 false\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 issuedAt\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf10 \strokec10 Number\cf4 \strokec4 (\cf2 \strokec2 parts\cf4 \strokec4 [\cf11 \strokec11 0\cf4 \strokec4 ])\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 now\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 Math\cf9 \strokec9 .\cf10 \strokec10 floor\cf4 \strokec4 (\cf5 \strokec5 Date\cf9 \strokec9 .\cf10 \strokec10 now\cf4 \strokec4 () \cf2 \strokec2 /\cf4 \strokec4  \cf11 \strokec11 1000\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 !\cf5 \strokec5 Number\cf9 \strokec9 .\cf10 \strokec10 isSafeInteger\cf7 \strokec7 (\cf2 \strokec2 issuedAt\cf7 \strokec7 ) \cf2 \strokec2 ||\cf7 \strokec7  \cf2 \strokec2 issuedAt\cf7 \strokec7  \cf2 \strokec2 >\cf7 \strokec7  \cf2 \strokec2 now\cf7 \strokec7  \cf2 \strokec2 ||\cf7 \strokec7  \cf2 \strokec2 now\cf7 \strokec7  \cf2 \strokec2 -\cf7 \strokec7  \cf2 \strokec2 issuedAt\cf7 \strokec7  \cf2 \strokec2 >\cf7 \strokec7  \cf5 \strokec5 SESSION_TTL\cf7 \strokec7 ) \cf2 \strokec2 return\cf7 \strokec7  \cf4 \strokec4 false\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 try\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 expected\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf10 \strokec10 signSession\cf4 \strokec4 (\cf2 \strokec2 parts\cf4 \strokec4 [\cf11 \strokec11 0\cf4 \strokec4 ])\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 actualBytes\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf10 \strokec10 base64UrlToBytes\cf4 \strokec4 (\cf2 \strokec2 parts\cf4 \strokec4 [\cf11 \strokec11 1\cf4 \strokec4 ])\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 expectedBytes\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf10 \strokec10 base64UrlToBytes\cf4 \strokec4 (\cf2 \strokec2 expected\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 if\cf7 \strokec7  (\cf5 \strokec5 actualBytes\cf9 \strokec9 .\cf12 \strokec12 length\cf7 \strokec7  \cf2 \strokec2 !==\cf7 \strokec7  \cf5 \strokec5 expectedBytes\cf9 \strokec9 .\cf12 \strokec12 length\cf7 \strokec7 ) \cf2 \strokec2 return\cf7 \strokec7  \cf4 \strokec4 false\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 let\cf4 \strokec4  \cf2 \strokec2 difference\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf11 \strokec11 0\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 for\cf7 \strokec7  (\cf2 \strokec2 let\cf4 \strokec4  \cf2 \strokec2 i\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf11 \strokec11 0\cf9 \strokec9 ;\cf7 \strokec7  \cf2 \strokec2 i\cf7 \strokec7  \cf2 \strokec2 <\cf7 \strokec7  \cf5 \strokec5 actualBytes\cf9 \strokec9 .\cf12 \strokec12 length\cf9 \strokec9 ;\cf7 \strokec7  \cf2 \strokec2 i++\cf7 \strokec7 ) \cf2 \strokec2 difference\cf7 \strokec7  \cf2 \strokec2 |=\cf7 \strokec7  \cf2 \strokec2 actualBytes\cf7 \strokec7 [\cf2 \strokec2 i\cf7 \strokec7 ] \cf2 \strokec2 ^\cf7 \strokec7  \cf2 \strokec2 expectedBytes\cf7 \strokec7 [\cf2 \strokec2 i\cf7 \strokec7 ]\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 difference\cf7 \strokec7  \cf2 \strokec2 ===\cf7 \strokec7  \cf11 \strokec11 0\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \strokec7  \cf2 \strokec2 catch\cf7 \strokec7  (\cf2 \strokec2 error\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 return\cf7 \strokec7  \cf4 \strokec4 false\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 jsonResponse\cf9 \strokec9 (\cf11 \strokec11 data\cf9 \strokec9 ,\cf7 \strokec7  \cf11 \strokec11 status\cf7 \strokec7  \cf2 \strokec2 =\cf7 \strokec7  \cf11 \strokec11 200\cf9 \strokec9 ,\cf7 \strokec7  \cf11 \strokec11 headers\cf7 \strokec7  \cf2 \strokec2 =\cf7 \strokec7  \cf9 \strokec9 \{\})\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 new\cf7 \strokec7  \cf10 \strokec10 Response\cf7 \strokec7 (\cf5 \strokec5 JSON\cf9 \strokec9 .\cf10 \strokec10 stringify\cf7 \strokec7 (\cf2 \strokec2 data\cf7 \strokec7 )\cf9 \strokec9 ,\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 status\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3         headers\cf9 \strokec9 :\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \strokec7  \cf6 \strokec6 'Content-Type'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'application/json; charset=utf-8'\cf9 \strokec9 ,\cf7 \strokec7  \cf2 \strokec2 ...headers\cf7 \strokec7  \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 async\cf7 \strokec7  \cf2 \strokec2 function\cf7 \strokec7  \cf10 \strokec10 handleRequest\cf9 \strokec9 (\cf11 \strokec11 request\cf9 \strokec9 )\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 url\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf10 \strokec10 URL\cf4 \strokec4 (\cf5 \strokec5 request\cf9 \strokec9 .\cf5 \strokec5 url\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf5 \strokec5 url\cf9 \strokec9 .\cf5 \strokec5 pathname\cf7 \strokec7  \cf2 \strokec2 ===\cf7 \strokec7  \cf6 \strokec6 '/api/login'\cf7 \strokec7  \cf2 \strokec2 &&\cf7 \strokec7  \cf5 \strokec5 request\cf9 \strokec9 .\cf5 \strokec5 method\cf7 \strokec7  \cf2 \strokec2 ===\cf7 \strokec7  \cf6 \strokec6 'POST'\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 try\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 body\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf5 \strokec5 request\cf9 \strokec9 .\cf10 \strokec10 json\cf4 \strokec4 ()\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 supplied\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf10 \strokec10 String\cf4 \strokec4 (\cf5 \strokec5 body\cf9 \strokec9 .\cf5 \strokec5 password\cf4 \strokec4  \cf2 \strokec2 ||\cf4 \strokec4  \cf6 \strokec6 ''\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 supplied\cf7 \strokec7  \cf2 \strokec2 !==\cf7 \strokec7  \cf5 \strokec5 ACCESS_PASSWORD\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 return\cf7 \strokec7  \cf10 \strokec10 jsonResponse\cf7 \strokec7 (\cf9 \strokec9 \{\cf7 \strokec7  success\cf9 \strokec9 :\cf7 \strokec7  \cf4 \strokec4 false\cf9 \strokec9 ,\cf7 \strokec7  message\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'Incorrect password.'\cf7 \strokec7  \cf9 \strokec9 \},\cf7 \strokec7  \cf11 \strokec11 401\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 token\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf10 \strokec10 createSessionToken\cf4 \strokec4 ()\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 return\cf7 \strokec7  \cf10 \strokec10 jsonResponse\cf7 \strokec7 (\cb1 \
\cb3                 \cf9 \strokec9 \{\cf7 \strokec7  success\cf9 \strokec9 :\cf7 \strokec7  \cf4 \strokec4 true\cf7 \strokec7  \cf9 \strokec9 \},\cf7 \cb1 \strokec7 \
\cb3                 \cf11 \strokec11 200\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3                 \cf9 \strokec9 \{\cf7 \strokec7  \cf6 \strokec6 'Set-Cookie'\cf9 \strokec9 :\cf7 \strokec7  \cf5 \strokec5 SESSION_COOKIE\cf7 \strokec7  \cf2 \strokec2 +\cf7 \strokec7  \cf6 \strokec6 '='\cf7 \strokec7  \cf2 \strokec2 +\cf7 \strokec7  \cf2 \strokec2 token\cf7 \strokec7  \cf2 \strokec2 +\cf7 \strokec7  \cf6 \strokec6 '; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age='\cf7 \strokec7  \cf2 \strokec2 +\cf7 \strokec7  \cf5 \strokec5 SESSION_TTL\cf7 \strokec7  \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3             )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf9 \strokec9 \}\cf7 \strokec7  \cf2 \strokec2 catch\cf7 \strokec7  (\cf2 \strokec2 error\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 return\cf7 \strokec7  \cf10 \strokec10 jsonResponse\cf7 \strokec7 (\cf9 \strokec9 \{\cf7 \strokec7  success\cf9 \strokec9 :\cf7 \strokec7  \cf4 \strokec4 false\cf9 \strokec9 ,\cf7 \strokec7  message\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'Invalid login request.'\cf7 \strokec7  \cf9 \strokec9 \},\cf7 \strokec7  \cf11 \strokec11 400\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 !\cf7 \strokec7 (\cf2 \strokec2 await\cf7 \strokec7  \cf10 \strokec10 isAuthenticated\cf7 \strokec7 (\cf2 \strokec2 request\cf7 \strokec7 ))) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 if\cf7 \strokec7  (\cf5 \strokec5 url\cf9 \strokec9 .\cf5 \strokec5 pathname\cf9 \strokec9 .\cf10 \strokec10 startsWith\cf7 \strokec7 (\cf6 \strokec6 '/api/'\cf7 \strokec7 )) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 return\cf7 \strokec7  \cf10 \strokec10 jsonResponse\cf7 \strokec7 (\cf9 \strokec9 \{\cf7 \strokec7  code\cf9 \strokec9 :\cf7 \strokec7  \cf11 \strokec11 401\cf9 \strokec9 ,\cf7 \strokec7  msg\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'Authentication required.'\cf7 \strokec7  \cf9 \strokec9 \},\cf7 \strokec7  \cf11 \strokec11 401\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 new\cf7 \strokec7  \cf10 \strokec10 Response\cf7 \strokec7 (\cf5 \strokec5 LOGIN_HTML\cf9 \strokec9 ,\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3             status\cf9 \strokec9 :\cf7 \strokec7  \cf11 \strokec11 200\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3             headers\cf9 \strokec9 :\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \strokec7  \cf6 \strokec6 'Content-Type'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'text/html; charset=utf-8'\cf9 \strokec9 ,\cf7 \strokec7  \cf6 \strokec6 'Cache-Control'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'no-store'\cf7 \strokec7  \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3         \cf9 \strokec9 \}\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 customApi\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 url\cf9 \strokec9 .\cf5 \strokec5 searchParams\cf9 \strokec9 .\cf10 \strokec10 get\cf4 \strokec4 (\cf6 \strokec6 'customApi'\cf4 \strokec4 ) \cf2 \strokec2 ||\cf4 \strokec4  \cf6 \strokec6 ''\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf5 \strokec5 url\cf9 \strokec9 .\cf5 \strokec5 pathname\cf7 \strokec7  \cf2 \strokec2 ===\cf7 \strokec7  \cf6 \strokec6 '/api/search'\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 searchQuery\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 url\cf9 \strokec9 .\cf5 \strokec5 searchParams\cf9 \strokec9 .\cf10 \strokec10 get\cf4 \strokec4 (\cf6 \strokec6 'wd'\cf4 \strokec4 ) \cf2 \strokec2 ||\cf4 \strokec4  \cf6 \strokec6 ''\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 source\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 url\cf9 \strokec9 .\cf5 \strokec5 searchParams\cf9 \strokec9 .\cf10 \strokec10 get\cf4 \strokec4 (\cf6 \strokec6 'source'\cf4 \strokec4 ) \cf2 \strokec2 ||\cf4 \strokec4  \cf6 \strokec6 'ly'\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 siteConfig\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 API_SITES\cf4 \strokec4 [\cf2 \strokec2 source\cf4 \strokec4 ] \cf2 \strokec2 ||\cf4 \strokec4  \cf5 \strokec5 API_SITES\cf9 \strokec9 .\cf5 \strokec5 ly\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3         \cf2 \strokec2 try\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 targetBase\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 customApi\cf4 \strokec4  \cf2 \strokec2 ||\cf4 \strokec4  \cf5 \strokec5 siteConfig\cf9 \strokec9 .\cf5 \strokec5 api\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 apiUrl\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf10 \strokec10 buildVodApiUrl\cf4 \strokec4 (\cf2 \strokec2 targetBase\cf9 \strokec9 ,\cf4 \strokec4  \cf6 \strokec6 'ac=list&wd='\cf4 \strokec4  \cf2 \strokec2 +\cf4 \strokec4  \cf10 \strokec10 encodeURIComponent\cf4 \strokec4 (\cf2 \strokec2 searchQuery\cf4 \strokec4 ))\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 !apiUrl\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 throw\cf7 \strokec7  \cf2 \strokec2 new\cf7 \strokec7  \cf10 \strokec10 Error\cf7 \strokec7 (\cf6 \strokec6 '\uc0\u32570 \u23569 \u25509 \u21475 \u22320 \u22336 '\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\cb3             \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 response\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf10 \strokec10 fetch\cf4 \strokec4 (\cf2 \strokec2 apiUrl\cf9 \strokec9 ,\cf4 \strokec4  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3 \strokec4                 headers\cf9 \strokec9 :\cf4 \strokec4  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4                     \cf6 \strokec6 'User-Agent'\cf9 \strokec9 :\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4                         \cf6 \strokec6 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4                     \cf6 \strokec6 'Accept'\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'application/json, text/plain, */*'\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4                 \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4             \cf9 \strokec9 \}\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3             \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 !\cf5 \strokec5 response\cf9 \strokec9 .\cf5 \strokec5 ok\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 throw\cf7 \strokec7  \cf2 \strokec2 new\cf7 \strokec7  \cf10 \strokec10 Error\cf7 \strokec7 (\cf6 \strokec6 'API \uc0\u35831 \u27714 \u22833 \u36133 '\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 data\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf5 \strokec5 response\cf9 \strokec9 .\cf10 \strokec10 text\cf4 \strokec4 ()\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 new\cf7 \strokec7  \cf10 \strokec10 Response\cf7 \strokec7 (\cf2 \strokec2 data\cf9 \strokec9 ,\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 headers\cf9 \strokec9 :\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                     \cf6 \strokec6 'Content-Type'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'application/json; charset=utf-8'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3                     \cf6 \strokec6 'Access-Control-Allow-Origin'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 '*'\cf7 \cb1 \strokec7 \
\cb3                 \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf9 \strokec9 \}\cf7 \strokec7  \cf2 \strokec2 catch\cf7 \strokec7  (\cf2 \strokec2 error\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 new\cf7 \strokec7  \cf10 \strokec10 Response\cf7 \strokec7 (\cb1 \
\cb3                 \cf5 \strokec5 JSON\cf9 \strokec9 .\cf10 \strokec10 stringify\cf7 \strokec7 (\cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                     code\cf9 \strokec9 :\cf7 \strokec7  \cf11 \strokec11 400\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3                     msg\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 '\uc0\u25628 \u32034 \u26381 \u21153 \u26242 \u26102 \u19981 \u21487 \u29992 \u65292 \u35831 \u31245 \u21518 \u20877 \u35797 '\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3                     list\cf9 \strokec9 :\cf7 \strokec7  []\cb1 \
\cb3                 \cf9 \strokec9 \}\cf7 \strokec7 )\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3                 \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                     headers\cf9 \strokec9 :\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                         \cf6 \strokec6 'Content-Type'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'application/json; charset=utf-8'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3                         \cf6 \strokec6 'Access-Control-Allow-Origin'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 '*'\cf7 \cb1 \strokec7 \
\cb3                     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3                 \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3             )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 if\cf7 \strokec7  (\cf5 \strokec5 url\cf9 \strokec9 .\cf5 \strokec5 pathname\cf7 \strokec7  \cf2 \strokec2 ===\cf7 \strokec7  \cf6 \strokec6 '/api/detail'\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 id\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 url\cf9 \strokec9 .\cf5 \strokec5 searchParams\cf9 \strokec9 .\cf10 \strokec10 get\cf4 \strokec4 (\cf6 \strokec6 'id'\cf4 \strokec4 ) \cf2 \strokec2 ||\cf4 \strokec4  \cf6 \strokec6 ''\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 source\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 url\cf9 \strokec9 .\cf5 \strokec5 searchParams\cf9 \strokec9 .\cf10 \strokec10 get\cf4 \strokec4 (\cf6 \strokec6 'source'\cf4 \strokec4 ) \cf2 \strokec2 ||\cf4 \strokec4  \cf6 \strokec6 'ly'\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 siteConfig\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 API_SITES\cf4 \strokec4 [\cf2 \strokec2 source\cf4 \strokec4 ] \cf2 \strokec2 ||\cf4 \strokec4  \cf5 \strokec5 API_SITES\cf9 \strokec9 .\cf5 \strokec5 ly\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 targetBase\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 customApi\cf4 \strokec4  \cf2 \strokec2 ||\cf4 \strokec4  \cf5 \strokec5 siteConfig\cf9 \strokec9 .\cf5 \strokec5 detail\cf4 \strokec4  \cf2 \strokec2 ||\cf4 \strokec4  \cf5 \strokec5 siteConfig\cf9 \strokec9 .\cf5 \strokec5 api\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3         \cf2 \strokec2 let\cf4 \strokec4  \cf2 \strokec2 episodes\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  []\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 vodDetailApi\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf10 \strokec10 buildVodApiUrl\cf4 \strokec4 (\cf2 \strokec2 targetBase\cf9 \strokec9 ,\cf4 \strokec4  \cf6 \strokec6 'ac=videolist&ids='\cf4 \strokec4  \cf2 \strokec2 +\cf4 \strokec4  \cf10 \strokec10 encodeURIComponent\cf4 \strokec4 (\cf2 \strokec2 id\cf4 \strokec4 ))\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\
\cb3         \cf2 \strokec2 try\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 vodDetailApi\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 apiRes\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf10 \strokec10 fetch\cf4 \strokec4 (\cf2 \strokec2 vodDetailApi\cf9 \strokec9 ,\cf4 \strokec4  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3 \strokec4                     headers\cf9 \strokec9 :\cf4 \strokec4  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4                         \cf6 \strokec6 'User-Agent'\cf9 \strokec9 :\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4                             \cf6 \strokec6 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4                         \cf6 \strokec6 'Accept'\cf9 \strokec9 :\cf4 \strokec4  \cf6 \strokec6 'application/json, text/plain, */*'\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4                     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cf4 \cb3 \strokec4                 \cf9 \strokec9 \}\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3                 \cf2 \strokec2 if\cf7 \strokec7  (\cf5 \strokec5 apiRes\cf9 \strokec9 .\cf5 \strokec5 ok\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 jsonData\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf5 \strokec5 apiRes\cf9 \strokec9 .\cf10 \strokec10 json\cf4 \strokec4 ()\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                     \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 vodItem\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf5 \strokec5 Array\cf9 \strokec9 .\cf10 \strokec10 isArray\cf4 \strokec4 (\cf5 \strokec5 jsonData\cf9 \strokec9 .\cf5 \strokec5 list\cf4 \strokec4 ) \cf2 \strokec2 ?\cf4 \strokec4  \cf5 \strokec5 jsonData\cf9 \strokec9 .\cf5 \strokec5 list\cf4 \strokec4 [\cf11 \strokec11 0\cf4 \strokec4 ] \cf2 \strokec2 :\cf4 \strokec4  null\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                     \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 vodItem\cf7 \strokec7  \cf2 \strokec2 &&\cf7 \strokec7  \cf5 \strokec5 vodItem\cf9 \strokec9 .\cf5 \strokec5 vod_play_url\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                         \cf2 \strokec2 episodes\cf7 \strokec7  \cf2 \strokec2 =\cf7 \strokec7  \cf10 \strokec10 parsePlayUrlField\cf7 \strokec7 (\cf5 \strokec5 vodItem\cf9 \strokec9 .\cf5 \strokec5 vod_play_url\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3                 \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3         \cf9 \strokec9 \}\cf7 \strokec7  \cf2 \strokec2 catch\cf7 \strokec7  (\cf2 \strokec2 e\cf7 \strokec7 ) \cf9 \strokec9 \{\}\cf7 \cb1 \strokec7 \
\
\cb3         \cf2 \strokec2 let\cf4 \strokec4  \cf2 \strokec2 fallbackUrl\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf6 \strokec6 ''\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3         \cf2 \strokec2 if\cf7 \strokec7  (\cf2 \strokec2 !\cf5 \strokec5 episodes\cf9 \strokec9 .\cf12 \strokec12 length\cf7 \strokec7  \cf2 \strokec2 &&\cf7 \strokec7  \cf2 \strokec2 targetBase\cf7 \strokec7 ) \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3             \cf2 \strokec2 try\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 origin\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 new\cf4 \strokec4  \cf10 \strokec10 URL\cf4 \strokec4 (\cf2 \strokec2 targetBase\cf4 \strokec4 )\cf9 \strokec9 .\cf5 \strokec5 origin\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 fallbackUrl\cf7 \strokec7  \cf2 \strokec2 =\cf7 \strokec7  \cf6 \strokec6 `https://r.jina.ai/\cf9 \strokec9 $\{\cf2 \strokec2 origin\cf9 \strokec9 \}\cf6 \strokec6 /index.php/vod/detail/id/\cf9 \strokec9 $\{\cf10 \strokec10 encodeURIComponent\cf6 \strokec6 (\cf2 \strokec2 id\cf6 \strokec6 )\cf9 \strokec9 \}\cf6 \strokec6 .html`\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 htmlRes\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf10 \strokec10 fetch\cf4 \strokec4 (\cf2 \strokec2 fallbackUrl\cf4 \strokec4 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 const\cf4 \strokec4  \cf5 \strokec5 html\cf4 \strokec4  \cf2 \strokec2 =\cf4 \strokec4  \cf2 \strokec2 await\cf4 \strokec4  \cf5 \strokec5 htmlRes\cf9 \strokec9 .\cf10 \strokec10 text\cf4 \strokec4 ()\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 episodes\cf7 \strokec7  \cf2 \strokec2 =\cf7 \strokec7  \cf10 \strokec10 extractFallbackMediaUrls\cf7 \strokec7 (\cf2 \strokec2 html\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \strokec7  \cf2 \strokec2 catch\cf7 \strokec7  (\cf2 \strokec2 e\cf7 \strokec7 ) \cf9 \strokec9 \{\}\cf7 \cb1 \strokec7 \
\cb3         \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\cb3         \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 new\cf7 \strokec7  \cf10 \strokec10 Response\cf7 \strokec7 (\cb1 \
\cb3             \cf5 \strokec5 JSON\cf9 \strokec9 .\cf10 \strokec10 stringify\cf7 \strokec7 (\cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 \cf2 \strokec2 episodes\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3                 detailUrl\cf9 \strokec9 :\cf7 \strokec7  \cf2 \strokec2 vodDetailApi\cf7 \strokec7  \cf2 \strokec2 ||\cf7 \strokec7  \cf2 \strokec2 fallbackUrl\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \strokec7 )\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                 headers\cf9 \strokec9 :\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3                     \cf6 \strokec6 'Content-Type'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'application/json; charset=utf-8'\cf9 \strokec9 ,\cf7 \cb1 \strokec7 \
\cb3                     \cf6 \strokec6 'Access-Control-Allow-Origin'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 '*'\cf7 \cb1 \strokec7 \
\cb3                 \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3             \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3         )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\cb3     \cf2 \strokec2 return\cf7 \strokec7  \cf2 \strokec2 new\cf7 \strokec7  \cf10 \strokec10 Response\cf7 \strokec7 (\cf5 \strokec5 HTML_TEMPLATE\cf9 \strokec9 ,\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\cb3         headers\cf9 \strokec9 :\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \strokec7  \cf6 \strokec6 'Content-Type'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'text/html; charset=utf-8'\cf9 \strokec9 ,\cf7 \strokec7  \cf6 \strokec6 'Cache-Control'\cf9 \strokec9 :\cf7 \strokec7  \cf6 \strokec6 'no-store'\cf7 \strokec7  \cf9 \strokec9 \}\cf7 \cb1 \strokec7 \
\cb3     \cf9 \strokec9 \}\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \cb1 \strokec7 \
\
\pard\pardeftab720\partightenfactor0
\cf10 \cb3 \strokec10 addEventListener\cf7 \strokec7 (\cf6 \strokec6 'fetch'\cf9 \strokec9 ,\cf7 \strokec7  \cf11 \strokec11 event\cf7 \strokec7  \cf2 \strokec2 =>\cf7 \strokec7  \cf9 \strokec9 \{\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf7 \cb3     \cf5 \strokec5 event\cf9 \strokec9 .\cf10 \strokec10 respondWith\cf7 \strokec7 (\cf10 \strokec10 handleRequest\cf7 \strokec7 (\cf5 \strokec5 event\cf9 \strokec9 .\cf5 \strokec5 request\cf7 \strokec7 ))\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
\pard\pardeftab720\partightenfactor0
\cf9 \cb3 \strokec9 \}\cf7 \strokec7 )\cf9 \strokec9 ;\cf7 \cb1 \strokec7 \
}