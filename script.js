(function () {
    'use strict';

    const CONFIG = {
        paths: ['/'],
        delayShow: 1000,
        // Keep the WebP files beside script.js when hosting the popup.
        logoUrl: 'https://api2-bnj.imgnxb.com/images/ri6sixksw6i/logo_mobile_31182c2e-2dc3-4cf3-9607-441e05d3ac66_1796696216390.png',
        bannerUrl: 'https://api2-bnj.imgnxb.com/images/ri6sixksw6i/id_cbm_7b42b027-637d-4c48-8af1-04977fb0c12d_1776997003047.jpg',
        links: {
            line: 'https://rebrand.ly/trubet777cs'
        },
        frequency: 'every-load', // Options: 'every-load', 'once-per-session', 'once-per-day'
        debugMode: false,              // Set to true to force show on local development
        officialDomain: 'https://trubet777.xyz/sign-up'
    };

    function shouldRun() {
        if (CONFIG.debugMode) return true;

        // Path checking
        const isMatchedPath = (!CONFIG.paths || CONFIG.paths.length === 0) || (CONFIG.paths.indexOf(window.location.pathname) !== -1);
        if (!isMatchedPath) return false;

        // Smart Frequency Capping
        if (CONFIG.frequency === 'once-per-session') {
            if (sessionStorage.getItem('pgx_popup_shown')) return false;
        } else if (CONFIG.frequency === 'once-per-day') {
            const lastShown = localStorage.getItem('pgx_popup_last_shown');
            if (lastShown) {
                const diff = Date.now() - parseInt(lastShown, 10);
                if (diff < 24 * 60 * 60 * 1000) return false; // 24 Hours
            }
        }
        return true;
    }

    function closePopup() {
        const el = document.getElementById('pgx_final_overlay');
        if (el) {
            el.style.opacity = '0';
            const inner = el.querySelector('#pgx_final_container');
            if (inner) {
                inner.style.transform = 'perspective(1000px) rotateX(12deg) scale(0.9) translateY(40px)';
                inner.style.filter = 'blur(4px)';
            }

            setTimeout(function () {
                el.remove();

                // Pure DOM: Clean up dynamic style tags to maintain document hygiene
                const style = document.getElementById('pgx_final_styles');
                if (style) style.remove();

                // Accessibility: Return focus to previous active element
                if (window.pgx_prev_active_element && typeof window.pgx_prev_active_element.focus === 'function') {
                    window.pgx_prev_active_element.focus();
                }
            }, 300);
        }
    }
    const startPopup = function () {
        if (document.getElementById('pgx_final_overlay')) return;

        const lineLink = CONFIG.links.line
            ? `href="${CONFIG.links.line}" target="_blank" rel="noopener"`
            : 'aria-disabled="true"';

        // Auto-resolve base directory path to support cross-domain embedded asset loading
        const baseUrl = (function () {
            if (document.currentScript && document.currentScript.src) {
                const src = document.currentScript.src;
                return src.substring(0, src.lastIndexOf('/') + 1);
            }
            return '';
        })();

        const resolveUrl = function (url) {
            if (!url) return '';
            if (url.indexOf('://') !== -1 || url.startsWith('//') || url.startsWith('data:')) {
                return url;
            }
            return baseUrl + url;
        };

        const resolvedLogoUrl = resolveUrl(CONFIG.logoUrl);
        const resolvedBannerUrl = resolveUrl(CONFIG.bannerUrl);

        // --- CSS INJECTION ---
        const style = document.createElement('style');
        style.id = 'pgx_final_styles';
        style.textContent = `
            @keyframes pgxFinalFadeIn {
                from { opacity: 0; backdrop-filter: blur(0px); -webkit-backdrop-filter: blur(0px); }
                to { opacity: 1; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
            }
            @keyframes pgxFinal3DEntrance {
                0% {
                    opacity: 0;
                    transform: perspective(1000px) rotateX(12deg) scale(0.9) translateY(40px);
                    filter: blur(4px);
                }
                100% {
                    opacity: 1;
                    transform: perspective(1000px) rotateX(0deg) scale(1) translateY(0);
                    filter: blur(0px);
                }
            }
            #pgx_final_overlay {
                --pgx-gold: #ffda74;
                --pgx-text: #fff;
                --pgx-muted: #c4d9fa;
                --pgx-border: rgba(116, 189, 255, 0.35);
                position: fixed;
                inset: 0;
                z-index: 2147483647;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 16px 10px;
                background: rgba(1, 7, 28, 0.8);
                color: var(--pgx-text);
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                font-family: 'Leelawadee UI', 'Noto Sans Thai', 'Segoe UI', Tahoma, sans-serif;
                line-height: 1.5;
                animation: pgxFinalFadeIn 0.35s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
                transition: opacity 0.3s ease;
            }
            #pgx_final_overlay * { box-sizing: border-box; }
            #pgx_final_overlay :is(a[href], button) { cursor: pointer; }
            #pgx_final_overlay a[aria-disabled="true"] { pointer-events: none; }
            #pgx_final_overlay .pgx-line[aria-disabled="true"] .pgx-btn-arrow { display: none; }
            #pgx_final_overlay :focus-visible {
                outline: 2px solid var(--pgx-gold);
                outline-offset: 2px;
            }
            
            #pgx_final_container {
                position: relative;
                width: 100%;
                max-width: 370px;
                max-height: 100%;
                overflow-y: auto;
                overscroll-behavior: contain;
                scrollbar-width: thin;
                scrollbar-color: #4076ca #061739;
                background: linear-gradient(180deg, #082e84 0%, #061c4b 44%, #030e2c 100%);
                border-radius: 20px;
                border: 1px solid var(--pgx-border);
                animation: pgxFinal3DEntrance 0.5s cubic-bezier(0.25, 1, 0.2, 1.1) forwards;
                box-shadow: 0 24px 64px rgba(0, 5, 26, 0.65);
            }

            /* Custom mouse spotlight tracker glow */
            #pgx_glow_effect {
                position: absolute;
                inset: 0;
                pointer-events: none;
                background: radial-gradient(280px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(63, 172, 255, 0.1), transparent 85%);
                transition: background 0.15s ease;
                z-index: 1;
            }

            #pgx_final_close {
                position: absolute;
                top: 10px;
                right: 10px;
                width: 44px;
                height: 44px;
                padding: 0;
                background: rgba(0, 18, 69, 0.48);
                border: 1px solid var(--pgx-border);
                border-radius: 50%;
                color: var(--pgx-text);
                font-size: 24px;
                line-height: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                z-index: 10;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            #pgx_final_close:hover { 
                transform: rotate(90deg) scale(1.08); 
                color: #fff; 
                border-color: var(--pgx-gold);
            }
            #pgx_final_close:active { transform: scale(0.96); }
            
            .pgx-header {
                width: 100%;
                text-align: center;
                padding: 0 58px;
                background: radial-gradient(ellipse 55% 95% at 55% 50%, #73d9ff, #1582fd 52%, transparent 95%);
                border-bottom: 1px solid var(--pgx-border);
                position: relative;
                z-index: 2;
            }
            .pgx-header-logo {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 64px;
            }
            .pgx-header-logo img {
                width: 100%;
                max-width: 236px;
                height: auto;
                object-fit: contain;
                display: block;
            }
            .pgx-content-heading {
                margin: 0 0 12px;
                padding: 0;
                font-size: clamp(16px, 4.85vw, 18px);
                font-weight: 800;
                letter-spacing: normal;
                line-height: 1.4;
                text-wrap: balance;
                text-align: center;
                color: var(--pgx-gold);
                text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
                position: relative;
                z-index: 2;
            }
            
            #pgx_final_content {
                padding: 14px clamp(12px, 4vw, 18px) 16px;
                position: relative;
                z-index: 2;
            }

            /* Banner Wrapper and interactive styling */
            .pgx-banner-wrapper {
                width: 100%;
                margin-bottom: 12px;
                border-radius: 12px;
                overflow: hidden;
                border: 1px solid var(--pgx-border);
                transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
            }
            .pgx-banner-wrapper:has(a[href]):hover {
                border-color: var(--pgx-gold);
                transform: translateY(-2px);
            }
            #pgx_final_overlay .pgx-banner-wrapper a:focus-visible {
                outline-offset: -3px;
                border-radius: 12px;
            }
            .pgx-banner-wrapper:has(a[href]):active { transform: scale(0.99); }
            .pgx-banner-wrapper a {
                display: block;
                width: 100%;
                height: 100%;
            }
            .pgx-banner-wrapper img {
                width: 100%;
                height: auto;
                display: block;
                object-fit: cover;
                transition: transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1);
            }
            .pgx-banner-wrapper a[href]:hover img {
                transform: scale(1.04);
            }

            .pgx-btn-grid {
                display: grid;
                grid-template-columns: minmax(0, 1fr);
                gap: 12px;
            }

            .pgx-btn {
                position: relative;
                display: flex;
                align-items: center;
                text-decoration: none;
                padding: 12px;
                border-radius: 12px;
                overflow: hidden;
                transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
                border: 1px solid #489aff;
                background: linear-gradient(110deg, #0852ce, #073da3);
            }
            .pgx-btn:hover { 
                transform: translateY(-3px) scale(1.01);
                border-color: #8ddaff;
            }
            .pgx-btn:active { transform: translateY(-1px); }
            
            /* Glass Shine sweep on hover */
            .pgx-btn::before {
                content: '';
                position: absolute;
                top: 0; left: -150%;
                width: 100%; height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.14), transparent);
                transform: skewX(-20deg);
                transition: left 0.6s ease;
                z-index: 2;
            }
            .pgx-btn:hover::before {
                left: 150%;
            }

            .pgx-btn-icon-wrapper {
                flex-shrink: 0;
                width: 40px;
                height: 40px;
                border-radius: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.3s ease;
                background: var(--pgx-text);
            }
            .pgx-btn:hover .pgx-btn-icon-wrapper {
                transform: scale(1.08) rotate(3deg);
            }
            .pgx-btn-svg {
                width: 26px;
                height: 26px;
                color: #084ac1;
                display: block;
            }

            .pgx-btn-text {
                display: flex;
                flex-direction: column;
                margin-left: 12px;
                text-align: left;
                flex: 1;
                min-width: 0;
            }
            .pgx-btn-title { 
                color: #FFF; 
                font-size: 16px; 
                font-weight: 700; 
                letter-spacing: 0.02em;
                text-shadow: 0 1px 3px rgba(0,0,0,0.6);
            }
            .pgx-btn-sub { 
                color: #ecf6ff;
                font-size: 12px;
                margin-top: 1px; 
                font-weight: 500;
            }
            
            .pgx-btn-arrow {
                width: 18px;
                height: 18px;
                color: var(--pgx-text);
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }
            .pgx-btn-arrow svg {
                width: 100%;
                height: 100%;
            }
            .pgx-btn:hover .pgx-btn-arrow {
                color: var(--pgx-gold);
                transform: translateX(4px);
            }

            .pgx-info-box {
                margin-top: 16px;
                padding: 14px 12px;
                border-radius: 12px;
                text-align: left;
                line-height: 1.55;
                background: rgba(6, 26, 70, 0.65);
                border: 1px solid var(--pgx-border);
            }
            .pgx-info-head {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 8px;
            }
            .pgx-info-badge {
                flex-shrink: 0;
                width: 30px;
                height: 30px;
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(52, 122, 255, 0.22);
            }
            .pgx-shield-svg {
                width: 19px;
                height: 19px;
                color: var(--pgx-gold);
                display: block;
            }
            .pgx-info-title {
                font-size: 14px;
                font-weight: 700;
                color: var(--pgx-text);
                margin: 0;
                flex: 1;
            }
            .pgx-info-desc {
                margin: 0;
                font-size: 13px;
                font-weight: 400;
                color: var(--pgx-muted);
                line-height: 1.6;
            }

            /* Click-To-Copy domain interface styling */
            .pgx-copy-container {
                margin-top: 12px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
            }
            .pgx-copy-label {
                font-size: 12px;
                color: var(--pgx-muted);
                font-weight: 500;
                text-align: center;
            }
            .pgx-copy-input-group {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                padding: 10px 8px;
                font: inherit;
                width: 100%;
                min-height: 44px;
                border-radius: 10px;
                background: #020e2d;
                border: 1px solid rgba(255, 218, 116, 0.5);
                transition: all 0.2s ease;
                position: relative;
            }
            .pgx-copy-input-group:hover {
                background: #0b2861;
                border-color: var(--pgx-gold);
                transform: translateY(-1px);
            }
            .pgx-copy-input-group:active { transform: scale(0.99); }
            .pgx-copy-val {
                font-size: clamp(13px, 3.8vw, 14px);
                overflow-wrap: anywhere;
                font-weight: 700;
                color: var(--pgx-gold);
            }
            .pgx-copy-icon {
                color: var(--pgx-gold);
                flex-shrink: 0;
                width: 16px;
                height: 16px;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.2s ease;
            }
            .pgx-copy-svg {
                width: 100%;
                height: 100%;
            }
            
            /* Copy success tooltip */
            .pgx-copy-tooltip {
                position: absolute;
                bottom: 125%;
                left: 50%;
                background: var(--pgx-gold);
                color: #04143b;
                font-size: 11px;
                font-weight: 700;
                padding: 4px 10px;
                border-radius: 4px;
                opacity: 0;
                transform: translate(-50%, 5px);
                pointer-events: none;
                transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.45);
                white-space: nowrap;
                display: flex;
                align-items: center;
                gap: 4px;
                z-index: 100;
            }
            .pgx-copy-tooltip.active {
                opacity: 1;
                transform: translate(-50%, 0);
            }
            .pgx-copy-tooltip::after {
                content: '';
                position: absolute;
                top: 100%;
                left: 50%;
                transform: translateX(-50%);
                border: 5px solid transparent;
                border-top-color: var(--pgx-gold);
            }

            .pgx-footer-text {
                margin-top: 14px;
                text-align: center;
                font-size: 11px;
                color: #adcaef;
                text-wrap: balance;
                line-height: 1.6;
            }

            @media (max-width: 355px) {
                .pgx-btn-icon-wrapper { display: none; }
                .pgx-btn-text { margin-left: 0; }
                .pgx-info-box { padding: 12px 10px; }
                .pgx-info-title { font-size: 13px; }
                .pgx-info-head { gap: 6px; }
            }

            @media (prefers-reduced-motion: reduce) {
                #pgx_final_overlay, #pgx_final_overlay *, #pgx_final_overlay *::before {
                    animation: none !important;
                    transition: none !important;
                    transform: none !important;
                }
                #pgx_glow_effect { display: none; }
                #pgx_final_overlay .pgx-copy-tooltip { transform: translateX(-50%) !important; }
            }
        `;
        document.head.appendChild(style);

        // --- HTML INJECTION ---
        const popupHTML = `
            <div id="pgx_final_overlay" role="dialog" aria-modal="true" lang="th" aria-labelledby="pgx_title">
                <div id="pgx_final_container">
                    <div id="pgx_glow_effect"></div>
                    <button type="button" id="pgx_final_close" aria-label="ปิดโฆษณา">×</button>
                    
                    <div class="pgx-header">
                        <div class="pgx-header-logo">
                            <img src="${resolvedLogoUrl}" width="2172" height="724" alt="TRUBET777" decoding="async" loading="eager">
                        </div>
                    </div>
                    
                    <div id="pgx_final_content">
                        <h1 class="pgx-content-heading" id="pgx_title">TRUBET777 ทางเข้าสำหรับสมาชิก VIP</h1>
                        
                        <!-- PREMIUM BANNER -->
                        <div class="pgx-banner-wrapper">
                            <a ${lineLink} aria-label="ติดต่อ TRUBET777 ทาง LINE">
                                <img src="${resolvedBannerUrl}" width="1280" height="428" alt="TRUBET777 สล็อตเว็บตรง 2027" decoding="async" loading="eager" fetchpriority="high">
                            </a>
                        </div>
                        
                        <div class="pgx-btn-grid" role="group" aria-label="ช่องทางด่วน">
                            <!-- LINE BUTTON -->
                            <a class="pgx-btn pgx-line" ${lineLink}>
                                <div class="pgx-btn-icon-wrapper">
                                    <svg class="pgx-btn-svg" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2C6.48 2 2 5.82 2 10.53c0 2.63 1.41 4.96 3.62 6.46-.1.61-.37 2.22-.42 2.53-.08.45.18.45.38.31.29-.2 4.14-2.81 4.54-3.07.61.17 1.25.26 1.88.26 5.52 0 10-3.82 10-8.53S17.52 2 12 2z"/>
                                    </svg>
                                </div>
                                <div class="pgx-btn-text">
                                    <span class="pgx-btn-title">LINE ทางการ 💬</span>
                                    <span class="pgx-btn-sub">ติดต่อทีมดูแลสมาชิก<br>พร้อมให้ความช่วยเหลือทุกวันตลอด 24 ชั่วโมง</span>
                                </div>
                                <div class="pgx-btn-arrow" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                                </div>
                            </a>
                        </div>

                        <!-- VERIFIED INFO CONTAINER -->
                        <div class="pgx-info-box" role="note">
                            <div class="pgx-info-head">
                                <div class="pgx-info-badge">
                                    <svg class="pgx-shield-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                                        <rect x="9" y="11" width="6" height="5" rx="1"/>
                                        <path d="M10 11V9a2 2 0 1 1 4 0v2"/>
                                    </svg>
                                </div>
                                <span class="pgx-info-title">เข้าใช้งาน TRUBET777 อย่างปลอดภัย</span>
                            </div>
                            <p class="pgx-info-desc">เพื่อปกป้องข้อมูลของคุณ โปรดเข้าใช้งานผ่านลิงก์ทางการของ TRUBET777 และทำธุรกรรมภายในเว็บไซต์เท่านั้น</p>
                            
                            <!-- INTERACTIVE CLIPBOARD COMPONENT -->
                            <div class="pgx-copy-container">
                                <button type="button" class="pgx-copy-input-group" id="pgx_copy_link_btn" aria-label="คัดลอกเว็บทางการ ${CONFIG.officialDomain}">
                                    <span class="pgx-copy-val">${CONFIG.officialDomain}</span>
                                    <span class="pgx-copy-icon" aria-hidden="true">
                                        <svg class="pgx-copy-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                                        </svg>
                                    </span>
                                    <span class="pgx-copy-tooltip" id="pgx_copy_tooltip">
                                        <span class="pgx-copy-tooltip-text">คัดลอกลิงก์สำเร็จ!</span>
                                    </span>
                                </button>
                                <span class="pgx-copy-label">ช่องทางเข้าใช้งาน TRUBET777 อย่างเป็นทางการ</span>
                            </div>
                        </div>
                        
                        <div class="pgx-footer-text">
                            © 2027 TRUBET777 ขอสงวนลิขสิทธิ์และสิทธิ์ทั้งหมดตามกฎหมาย
                        </div>
                    </div>
                </div>
            </div>
        `;

        function initPopup() {
            // Capture focus after the display delay, just before opening the dialog.
            window.pgx_prev_active_element = document.activeElement;

            // Write html to body
            document.body.insertAdjacentHTML('beforeend', popupHTML);

            const overlay = document.getElementById('pgx_final_overlay');
            const container = document.getElementById('pgx_final_container');
            const closeBtn = document.getElementById('pgx_final_close');
            const copyBtn = document.getElementById('pgx_copy_link_btn');

            // Set frequency cap in sessionStorage / localStorage
            if (!CONFIG.debugMode) {
                if (CONFIG.frequency === 'once-per-session') {
                    sessionStorage.setItem('pgx_popup_shown', 'true');
                } else if (CONFIG.frequency === 'once-per-day') {
                    localStorage.setItem('pgx_popup_last_shown', Date.now().toString());
                }
            }

            // Click Handlers
            if (closeBtn) closeBtn.addEventListener('click', closePopup);

            if (overlay) {
                overlay.addEventListener('click', function (e) {
                    if (e.target === overlay) closePopup();
                });
            }

            // Spotlight cursor effect
            if (container) {
                container.addEventListener('mousemove', function (e) {
                    const rect = container.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    container.style.setProperty('--mouse-x', x + 'px');
                    container.style.setProperty('--mouse-y', y + 'px');
                });
            }

            // Copy clip functionality
            if (copyBtn) {
                copyBtn.addEventListener('click', function (e) {
                    e.stopPropagation();
                    const copyText = CONFIG.officialDomain;

                    const handleSuccess = () => {
                        const tooltip = document.getElementById('pgx_copy_tooltip');
                        if (tooltip) {
                            tooltip.classList.add('active');
                            const iconWrap = copyBtn.querySelector('.pgx-copy-icon');
                            if (iconWrap) {
                                const prevHTML = iconWrap.innerHTML;
                                iconWrap.innerHTML = `
                                    <svg class="pgx-copy-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                `;
                                setTimeout(() => { iconWrap.innerHTML = prevHTML; }, 2000);
                            }
                            setTimeout(() => { tooltip.classList.remove('active'); }, 2000);
                        }
                    };

                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(copyText).then(handleSuccess).catch(() => {
                            fallbackCopy(copyText, handleSuccess);
                        });
                    } else {
                        fallbackCopy(copyText, handleSuccess);
                    }
                });
            }

            function fallbackCopy(text, cb) {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                document.body.appendChild(ta);
                ta.focus();
                ta.select();
                try {
                    if (document.execCommand('copy')) cb();
                } catch (err) {
                    console.error('Copy fallback failed', err);
                }
                document.body.removeChild(ta);
                copyBtn.focus();
            }

            // Accessibility: Modal Keyboard Focus Trapping & ESC key dismissal
            if (overlay && container) {
                const focusableElements = container.querySelectorAll('button, a[href], [tabindex="0"]');
                if (focusableElements.length > 0) {
                    const firstEl = focusableElements[0];
                    const lastEl = focusableElements[focusableElements.length - 1];

                    // Autofocus trigger on entry
                    setTimeout(() => { firstEl.focus(); }, 150);

                    overlay.addEventListener('keydown', function (e) {
                        if (e.key === 'Tab') {
                            if (e.shiftKey) { /* Shift + Tab */
                                if (document.activeElement === firstEl) {
                                    lastEl.focus();
                                    e.preventDefault();
                                }
                            } else { /* Tab */
                                if (document.activeElement === lastEl) {
                                    firstEl.focus();
                                    e.preventDefault();
                                }
                            }
                        } else if (e.key === 'Escape') {
                            closePopup();
                        }
                    });
                }
            }
        }

        setTimeout(() => {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initPopup);
            } else {
                initPopup();
            }
        }, CONFIG.delayShow);
    };

    if (shouldRun()) {
        startPopup();
    }
})();
