(function () {
    'use strict';

    const CONFIG = {
        paths: ['/'],
        delayShow: 0,
        // Ganti menjadi true untuk menampilkan logo dan banner lama.
        useOriginalImages: false,
        logoUrl: 'https://api2-bnj.imgnxb.com/images/ri6sixksw6i/logo_mobile_31182c2e-2dc3-4cf3-9607-441e05d3ac66_1796696216390.png',
        bannerUrl: 'https://api2-bnj.imgnxb.com/images/ri6sixksw6i/id_cbm_7b42b027-637d-4c48-8af1-04977fb0c12d_1776997003047.jpg',
        links: {
            // ISI EMPAT LINK DI SINI. Gunakan alamat lengkap https://...
            whatsapp: '',
            promoVIP: '',
            apk: '',
            alternatif: '',
            // Tautan lama untuk gambar naga.
            line: 'https://21ly.org/ns88'
        },
        frequency: 'every-load', // Options: 'every-load', 'once-per-session', 'once-per-day'
        debugMode: true,              // true = selalu tampil. false = ikuti paths dan frequency.
        officialDomain: 'https://21ly.org/ns88'
    };

    // Urutan tombol dari kiri ke kanan.
    const buttons = [
        ['WhatsApp', 'chat', CONFIG.links.whatsapp],
        ['Promo VIP', 'gift', CONFIG.links.promoVIP],
        ['Download APK', 'phone', CONFIG.links.apk],
        ['Link Alternatif', 'link', CONFIG.links.alternatif]
    ];

    function shouldRun() {
        if (CONFIG.debugMode) return true;

        // Path checking
        const isMatchedPath = (!CONFIG.paths || CONFIG.paths.length === 0) || (CONFIG.paths.indexOf(window.location.pathname) !== -1);
        if (!isMatchedPath) return false;

        try {
            if (CONFIG.frequency === 'once-per-session') {
                if (sessionStorage.getItem('pgx_popup_shown')) return false;
            } else if (CONFIG.frequency === 'once-per-day') {
                const lastShown = localStorage.getItem('pgx_popup_last_shown');
                if (lastShown) {
                    const diff = Date.now() - parseInt(lastShown, 10);
                    if (diff < 24 * 60 * 60 * 1000) return false; // 24 Hours
                }
            }
        } catch (_) { /* Penyimpanan browser diblokir. */ }
        return true;
    }

    const base = document.currentScript?.src || document.baseURI;
    const resolveUrl = value => new URL(value, base).href;

    function startPopup() {
        if (document.getElementById('pgx_final_overlay')) return;
        const previous = document.activeElement;
        const style = document.createElement('style');
        style.id = 'pgx_final_styles';
        style.textContent = `
        html:has(#pgx_final_overlay[open]) {overflow:hidden}
        #pgx_final_overlay {
            all:initial; position:fixed; inset:0; width:100%; height:100%; height:100dvh;
            box-sizing:border-box; padding:10px; margin:0; max-width:none; max-height:none;
            border:0; background:rgba(0,0,0,.59); color:#fff; text-align:center;
            font:14px/1.3 Arial,"Segoe UI",sans-serif; z-index:2147483647;
            display:grid; place-items:center; grid-template-rows:minmax(0,1fr); grid-template-columns:minmax(0,1fr);
            animation:pgxIn .22s ease-out; overscroll-behavior:contain;
        }
        #pgx_final_overlay::backdrop { background:transparent }
        #pgx_final_overlay:not([open]) {display:none}
        #pgx_final_overlay * {box-sizing:border-box; margin:0; padding:0; min-width:0; font:inherit; color:inherit;
            text-align:center; line-height:inherit; letter-spacing:normal; text-decoration:none; text-transform:none}
        #pgx_final_overlay :is(button,a) {cursor:pointer; appearance:none; border:none; background:none; box-shadow:none; touch-action:manipulation}
        #pgx_final_overlay :is(button,a):is(:hover,:active) {filter:brightness(1.22)}
        #pgx_final_overlay :is(button,a):active {transform:translateY(1px)}
        #pgx_final_overlay :is(button,a):focus-visible {outline:2px solid #ffe082;outline-offset:2px}
        #pgx_final_overlay svg {display:block; width:18px; height:18px; flex:none}
        #pgx_final_overlay #pgx_final_container {
            width:min(100%,372px); max-height:100%; position:relative; border-radius:7px;
            background:#0d0d0d; display:flex; flex-direction:column; box-shadow:0 20px 68px #0009;
            animation:pgxUp .3s ease-out; overflow:hidden;
        }
        #pgx_final_overlay #pgx_final_close {
            position:absolute; top:0; right:0; width:44px; height:44px; z-index:2;
            font:bold 21px/1 Arial; color:white; outline-offset:-6px; border-radius:8px;
        }
        #pgx_final_overlay .pgx-head {padding:20px 42px 19px; flex:none}
        #pgx_final_overlay .pgx-head svg {width:46px;height:46px; margin:0 auto 10px; color:#d6230c}
        #pgx_final_overlay #pgx_title {font-size:12px; font-weight:800; text-transform:uppercase}
        #pgx_final_overlay .pgx-scroll {overflow:auto; overscroll-behavior:contain; min-height:0;
            padding:2px 12px; scrollbar-width:thin;scrollbar-color:#754715 #111}
        #pgx_final_overlay #pgx_final_content {
            position:relative; isolation:isolate; width:min(100%,284px); margin:auto;
            padding:17px 14px 14px; border:1px solid transparent; border-radius:12px;
            background:radial-gradient(ellipse at 50% 6%,#2b1005 0%,#100603 31%,#090403 58%,#160a04 100%) padding-box,
                linear-gradient(90deg,#6e4312,#ad6618 23%,#ffdb40 49%,#9d5e14 79%,#6e4312) border-box;
            box-shadow:inset 0 0 23px #0009,0 0 12px #ff91000c;
        }
        #pgx_final_content::before,#pgx_final_content::after {
            content:'';position:absolute; left:7%; width:86%; height:2px; top:-1px;
            background:linear-gradient(90deg,transparent,#ffad08 37%,#fff08a,#ffad08 64%,transparent);
        }
        #pgx_final_content::after {top:auto;bottom:-1px;left:-10%;width:120%;height:3px}
        #pgx_final_overlay .pgx-spark {position:absolute;top:9px;right:14px;font-size:14px;
            color:#ffdc48;text-shadow:0 0 7px #ff9a00;animation:pgxTwinkle 2.3s alternate infinite}
        #pgx_final_overlay .pgx-left {left:16px; right:auto; animation-delay:-1.4s}
        #pgx_final_overlay .pgx-hat {position:absolute;left:-9px;top:7px; width:24px;height:26px;transform:rotate(-23deg)}
        #pgx_final_overlay .pgx-seal {width:68px;height:68px;margin:auto;filter:drop-shadow(0 0 10px #fc7d002e)}
        #pgx_final_overlay .pgx-logo {display:block; width:88%; height:68px;object-fit:contain;margin:auto}
        #pgx_final_overlay .pgx-kicker {margin:10px auto 9px;display:flex;justify-content:center;align-items:center;
            gap:8px;font:bold 9px/1.3 Arial;letter-spacing:1.8px;color:#eeb055}
        #pgx_final_overlay .pgx-kicker:before,#pgx_final_overlay .pgx-kicker:after,#pgx_final_overlay .pgx-gem {
            content:'';display:block;width:5px;height:5px;background:#ffdc22;box-shadow:0 0 8px #ffb900;transform:rotate(45deg)}
        #pgx_final_overlay .pgx-welcome {font:900 19px/1.12 "Arial Black",Arial,sans-serif;letter-spacing:-.6px;-webkit-text-stroke:.4px}
        #pgx_final_overlay .pgx-welcome b {display:block;color:#ffdf30;text-shadow:0 0 14px #ffab00a8;letter-spacing:.35px}
        #pgx_final_overlay .pgx-lead {margin:19px auto 3px; font:1000 clamp(16px,5.7vw,21px)/1.14 "Arial Black",Arial,sans-serif;
            letter-spacing:-.7px; filter:drop-shadow(0 2px 0 #800d08) drop-shadow(0 0 2px #af1f00);-webkit-text-stroke:.75px}
        #pgx_final_overlay .pgx-lead span, #pgx_final_overlay .pgx-lead b {
            background:linear-gradient(#fff 30%,#eef4ff 55%,#a6aec3 96%);background-clip:text;-webkit-background-clip:text;
            -webkit-text-fill-color:transparent;letter-spacing:inherit;color:#fff}
        #pgx_final_overlay .pgx-lead b {color:#ffe750;background-image:linear-gradient(#fff6a2 20%,#ffd21c 50%,#ff8b00 82%,#ffff77)}
        #pgx_final_overlay .pgx-hero {display:flex;align-items:center;justify-content:center;min-height:20px;
            margin:0 auto; border-radius:8px}
        #pgx_final_overlay .pgx-hero img {width:100%;height:auto;display:block;object-fit:contain;max-height:188px;mix-blend-mode:screen}
        #pgx_final_overlay .pgx-search {display:flex;align-items:center;justify-content:center;gap:9px;
            font:bold 11px/1.25 Arial; margin:5px auto 0;flex-wrap:wrap}
        #pgx_final_overlay .pgx-search b {padding:5px 13px;color:white;letter-spacing:.45px; border-radius:9px;
            border:1px solid #ffba31;box-shadow:inset 0 0 0 2px #730c00,inset 0 0 6px #ffd000,0 0 5px #c335005e;
            background:linear-gradient(#ff6339,#d41100 45%,#880000 72%,#fb3400);text-shadow:0 1px 2px #600}
        #pgx_final_overlay .pgx-rule {height:1px;margin:20px 0 13px;background:linear-gradient(90deg,transparent,#efad30,transparent)}
        #pgx_final_overlay .pgx-buttons {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
        #pgx_final_overlay .pgx-buttons .pgx-btn {
            display:flex;align-items:center;justify-content:center;gap:4px;min-height:37px;
            border-radius:7px;border:1px solid #ffedcccf;padding:3px 2px;
            font:bold 10px/1.12 Arial,sans-serif; text-transform:uppercase; text-shadow:0 1px 2px #000a;
            box-shadow:inset 0 1px 1px #fffc,inset 0 -2px 4px #0005,0 0 9px var(--shine);
            background:linear-gradient(#ffffff50,transparent 33%,#0002 56%,#0007),var(--base);
        }
        #pgx_final_overlay .pgx-buttons svg {width:16px;height:16px}
        #pgx_final_overlay .pgx-btn:nth-child(1){--base:#009353;--shine:#00ff8c36}
        #pgx_final_overlay .pgx-btn:nth-child(2){--base:#b41170;--shine:#ff17823d}
        #pgx_final_overlay .pgx-btn:nth-child(3){--base:#304cbe;--shine:#264aff42}
        #pgx_final_overlay .pgx-btn:nth-child(4){--base:#db4800;--shine:#ff58003d}
        #pgx_final_overlay .pgx-note {margin:15px auto 0;max-width:235px;color:#e1c9a5;font-size:10.5px;line-height:1.45;text-wrap:balance}
        #pgx_final_overlay .pgx-note b {color:#ffd341;font-weight:800}
        #pgx_final_overlay .pgx-gem {margin:12px auto 3px}
        #pgx_final_overlay .pgx-foot {position:relative;flex:none;border-top:1px solid #282420;margin:9px 16px 0;padding:9px 0 12px}
        #pgx_final_overlay .pgx-tree {position:absolute;right:0;top:-12px;font-size:20px}
        #pgx_final_overlay #pgx_ok {width:78px;min-height:30px;border-radius:5px;background:linear-gradient(#fa310e,#ba0c00 70%,#920700);
            box-shadow:inset 0 1px #ff8366; font:bold 12px Arial}
        #pgx_final_overlay .pgx-status:not(:empty) {display:block; color:#ffdc82; font-size:12px;margin-top:9px;overflow-wrap:anywhere;user-select:text}
        #pgx_final_overlay .pgx-buttons button:disabled {cursor:not-allowed;opacity:1;filter:none;transform:none}
        @keyframes pgxIn {from {opacity:0}}
        @keyframes pgxUp {from {transform:translateY(12px) scale(.98)}}
        @keyframes pgxTwinkle {to {opacity:.45;transform:scale(.67)}}
        @media(max-height:800px) {
            #pgx_final_overlay .pgx-head {padding:10px 44px 12px}
            #pgx_final_overlay .pgx-head svg {height:36px;width:36px;margin-bottom:5px}
            #pgx_final_overlay #pgx_final_content {padding-block:11px}
            #pgx_final_overlay .pgx-seal {width:56px;height:56px}
            #pgx_final_overlay .pgx-lead {margin-top:12px}
            #pgx_final_overlay .pgx-rule {margin:12px 0}
            #pgx_final_overlay .pgx-foot {padding:6px 0 8px;margin-top:6px}
        }
        @media(max-height:700px) {
            #pgx_final_overlay .pgx-head {display:flex;gap:8px;align-items:center;justify-content:center}
            #pgx_final_overlay .pgx-head svg {margin:0;width:28px;height:28px}
            #pgx_final_overlay .pgx-seal {height:44px;width:44px}
            #pgx_final_overlay .pgx-hero img {max-height:139px}
            #pgx_final_overlay .pgx-kicker {margin:6px auto}
            #pgx_final_overlay .pgx-note {margin-top:9px}
        }
        @media(pointer:coarse) {
            #pgx_final_overlay .pgx-buttons .pgx-btn {min-height:43px}
            #pgx_final_overlay #pgx_ok {min-height:38px}
        }
        @media(prefers-reduced-motion:reduce) {
            #pgx_final_overlay,#pgx_final_overlay * {animation:none !important}
        }
        `;
        const icons = {
            chat: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M2 22l1.5-5A10 10 0 1 1 7 20.5zm3-3 2.3-.6a8 8 0 1 0-1.8-1.8z"/><path d="M8.6 7c-.4 0-1.7.9-1.4 2.7.5 3.1 4.4 7 7.8 7.1 1.1 0 2.5-1.5 2.1-2.1l-2.7-1.5-1.2 1.2a7 7 0 0 1-3.5-3.6l1.1-1.1L9.4 7Z" fill="currentColor" stroke="none"/>',
            gift: '<rect x="2" y="8" width="20" height="4" rx="1"/><path d="M4 12v9h16v-9M12 8v13M12 8C1 9 4-2 10 5zm0 0C23 9 20-2 14 5z"/>',
            phone: '<rect x="5.5" y="2" width="13" height="20" rx="2.5"/><path d="M12 6v8m-3-3 3 3 3-3m-4 7h2"/>',
            link: '<path d="m9 15 6-6m-5 1 5-5a4 4 0 1 1 5 6l-3 3M7 10l-3 3a4 4 0 0 0 6 6l4-4"/>',
            copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16V5q0-2 2-2h10"/>'
        };
        function icon(key) {
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
        }
        const overlay = document.createElement('dialog');
        overlay.id = 'pgx_final_overlay';
        overlay.lang = 'id';
        overlay.setAttribute('aria-labelledby', 'pgx_title');
        overlay.setAttribute('aria-modal', 'true');
        overlay.innerHTML = `
        <div id="pgx_final_container">
            <button type="button" id="pgx_final_close" aria-label="Tutup pemberitahuan">×</button>
            <div class="pgx-head">
                <svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">
                    <circle cx="24" cy="24" r="21" stroke="currentColor" stroke-width="2.4" fill="none"/>
                    <g transform="rotate(-14 24 24)">
                        <path d="M19 19c4 0 8-1 13-5v18c-5-4-9-5-13-5zM17.5 19v8H15a4 4 0 0 1 0-8zM16 28h4l1.5 7h-4z"/>
                        <path d="M34 19q3 4 0 8m2-11q5 7 0 14" fill="none" stroke="currentColor" stroke-width="1.5"/>
                    </g>
                </svg>
                <h2 id="pgx_title">Pemberitahuan Penting!</h2>
            </div>
            <div class="pgx-scroll">
                <div id="pgx_final_content">
                    <svg class="pgx-hat" viewBox="0 0 30 30" aria-hidden="true">
                        <path d="M3 16C14-4 29 2 26 25l-6-9Z" fill="#df120e"/><path d="M8 13Q17 2 21 7L15 15" fill="#f32c22"/>
                        <rect x="1" y="13" width="22" height="8" rx="4" fill="#ffe4be"/><circle cx="25" cy="25" r="4" fill="#fff3da"/>
                    </svg>
                    <span aria-hidden="true" class="pgx-spark pgx-left">✦</span><span aria-hidden="true" class="pgx-spark">✦</span>
                    <svg class="pgx-seal" viewBox="0 0 80 80" aria-hidden="true">
                        <defs><linearGradient id="pgx_gold" x1="0" y1="0" x2=".6" y2="1">
                          <stop stop-color="#aa5608"/><stop offset=".36" stop-color="#fff4af"/><stop offset=".62" stop-color="#ffbf43"/><stop offset=".8" stop-color="#bd640c"/><stop offset="1" stop-color="#ffde78"/>
                        </linearGradient></defs>
                        <circle cx="40" cy="40" r="39" fill="url(#pgx_gold)"/>
                        <circle cx="40" cy="40" r="36.7" fill="#440e06" stroke="#80390a"/>
                        <g fill="url(#pgx_gold)">
                            <circle cx="40" cy="40" r="33.7" stroke="url(#pgx_gold)" stroke-width="2" stroke-dasharray=".9 2.5" fill="none"/>
                            <path d="M25 19l9 5 6-10 6 10 9-5-4 12H29ZM29 33h22v2H29Z"/>
                            <path id="pgx_seven" d="M16 39h16l-1 4-8 15h-7l10-15h-7l-1 3h-4Z"/>
                            <use href="#pgx_seven" x="17"/><use href="#pgx_seven" x="34"/>
                            <path d="m40 60 2 3 8 1-8 1-2 3-2-3-8-1 8-1Z"/>
                        </g>
                    </svg>
                    <div class="pgx-kicker">OFFICIAL VIP ACCESS</div>
                    <div class="pgx-welcome">Selamat Datang di <b>NIKESLOT88</b></div>
                    <div class="pgx-lead"><span>TEMUKAN</span> <b>NIKESLOT88</b><br><span>DI tanyayuk.com</span></div>
                    <a class="pgx-hero" aria-label="Hubungi NIKESLOT88 melalui LINE"><img alt="Naga merah dan hadiah NIKESLOT88" width="660" height="440"></a>
                    <div class="pgx-search">Ketik di pencarian <b>NIKESLOT88</b></div>
                    <div class="pgx-rule"></div>
                    <div class="pgx-buttons"></div>
                    <p class="pgx-note">Hindari penipuan. Gunakan hanya tautan resmi <b>NIKESLOT88</b>.</p>
                    <span class="pgx-status" id="pgx_copy_tooltip" role="status"></span>
                    <span class="pgx-gem" aria-hidden="true"></span>
                </div>
            </div>
            <div class="pgx-foot"><span class="pgx-tree" aria-hidden="true">🎄</span><button type="button" id="pgx_ok">OK</button></div>
        </div>`;
        const find = selector => overlay.querySelector(selector);
        function validUrl(value) {
            try {
                const url = new URL(value);
                return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
            } catch (_) { return ''; }
        }
        function linkTo(element, url) {
            element.href = url;
            element.target = '_blank';
            element.rel = 'noopener noreferrer';
        }
        const hero = find('.pgx-hero');
        if (validUrl(CONFIG.links.line)) linkTo(hero, CONFIG.links.line);
        const banner = find('.pgx-hero img');
        const showDragon = () => { banner.src = dragon; };
        if (CONFIG.useOriginalImages) {
            const logo = new Image();
            logo.className = 'pgx-logo';
            logo.alt = 'NIKESLOT88';
            logo.onload = () => find('.pgx-seal')?.replaceWith(logo);
            logo.src = resolveUrl(CONFIG.logoUrl);
            banner.addEventListener('error', showDragon, {once:true});
            banner.alt = 'NIKESLOT88';
            banner.src = resolveUrl(CONFIG.bannerUrl);
        } else showDragon();

        buttons.forEach(([label, key, value]) => {
            const url = validUrl(value);
            const item = document.createElement(url ? 'a' : 'button');
            item.className = 'pgx-btn';
            item.append(document.createTextNode(label));
            item.insertAdjacentHTML('beforeend', icon(key));
            if (url) {
                linkTo(item, url);
            } else {
                item.type = 'button';
                item.disabled = true;
                item.title = 'Link ' + label + ' belum tersedia';
                item.setAttribute('aria-label', item.title);
            }
            find('.pgx-buttons').append(item);
        });


        function closePopup() {
            clearTimeout(timer);
            if (overlay.open && overlay.close) overlay.close();
            overlay.remove();
            style.remove();
            if (previous?.isConnected) previous.focus?.({preventScroll:true});
        }
        find('#pgx_final_close').addEventListener('click', closePopup);
        find('#pgx_ok').addEventListener('click', closePopup);
        overlay.addEventListener('click', e => { if (e.target === overlay) closePopup(); });
        overlay.addEventListener('cancel', e => { e.preventDefault(); closePopup(); });
        overlay.addEventListener('keydown', e => {
            if (e.key === 'Escape') { e.preventDefault(); closePopup(); }
            if (e.key !== 'Tab') return;
            const first = find('#pgx_final_close');
            const last = find('#pgx_ok');
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });

        document.head.appendChild(style);
        document.body.appendChild(overlay);
        if (overlay.showModal) overlay.showModal();
        else {
            overlay.setAttribute('open','');
            overlay.setAttribute('role','dialog');
            find('#pgx_final_close').focus();
        }
        if (!CONFIG.debugMode) {
            try {
                if (CONFIG.frequency === 'once-per-session') sessionStorage.setItem('pgx_popup_shown','true');
                if (CONFIG.frequency === 'once-per-day') localStorage.setItem('pgx_popup_last_shown',String(Date.now()));
            } catch (_) { /* Browser memblokir penyimpanan. */ }
        }
    }

    if (!shouldRun()) return;
    setTimeout(() => {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startPopup, {once:true});
        } else startPopup();
    }, CONFIG.delayShow);

    // Ilustrasi tertanam. Tidak perlu mengunggah file gambar terpisah.
    const dragon = 'LINK_GAMBAR_ANDA';
})();
