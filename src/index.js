/**
 * VoidNav - Reusable Premium Navbar
 * License: CC BY-NC 4.0
 * Author: frqme
 */

class VoidNav extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['logo', 'color', 'links', 'label'];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const logo = this.getAttribute('logo') || 'icon.png';
        const color = this.getAttribute('color') || '#a855f7';
        const label = this.getAttribute('label') || 'VoidNav';
        const linksData = this.getAttribute('links') || '[]';
        let links = [];
        
        try {
            links = JSON.parse(linksData);
        } catch (e) {
            console.error('VoidNav: Invalid JSON in links attribute', e);
        }

        const linksHtml = links.map(link => `
            <a href="${link.url}" class="nav-link">${link.text}</a>
        `).join('');

        this.shadowRoot.innerHTML = `
        <style>
            :host {
                --nav-primary: ${color};
                --nav-bg: rgba(10, 0, 20, 0.9);
                --nav-text: #ffffff;
                --nav-width: min(1600px, calc(100% - 2rem));
                display: block;
            }

            .nav-hover-zone {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 60px;
                z-index: 9999;
                pointer-events: none;
            }

            .nav-hover-zone::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 40px;
                pointer-events: auto;
            }

            nav {
                position: fixed;
                top: -120px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 10000;
                background: var(--nav-bg);
                backdrop-filter: blur(40px) saturate(180%);
                border: 1px solid rgba(168, 85, 247, 0.2);
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
                width: 72px;
                height: 72px;
                border-radius: 50%;
                overflow: hidden;
                display: flex;
                justify-content: center;
                align-items: center;
                transition: 
                    top 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
                    width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s,
                    border-radius 0.4s ease 0.6s,
                    height 0.3s ease 0.6s;
                pointer-events: none;
            }

            .nav-hover-zone:hover nav, 
            nav:hover {
                top: 1.5rem;
                width: var(--nav-width);
                height: 72px;
                border-radius: 20px;
                pointer-events: auto;
            }

            .nav-hover-zone:not(:hover) nav {
                top: -120px;
                transition: top 1.0s cubic-bezier(0.4, 0, 0.2, 1);
            }

            .nav-container {
                max-width: 1600px;
                margin: 0 auto;
                padding: 0 2rem;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                width: 100%;
                position: relative;
                opacity: 0;
                transition: opacity 0.3s ease 0.8s;
            }

            .nav-hover-zone:hover .nav-container,
            nav:hover .nav-container {
                opacity: 1;
            }

            .collapsed-logo {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 44px;
                height: 44px;
                z-index: 10;
                transition: opacity 0.3s ease 0.4s;
                pointer-events: none;
                border-radius: 50%;
            }

            .nav-hover-zone:hover .collapsed-logo,
            nav:hover .collapsed-logo {
                opacity: 0;
            }

            .logo-section {
                display: flex;
                align-items: center;
                gap: 0.75rem;
                cursor: pointer;
                min-width: 150px;
                flex-shrink: 0;
            }

            .logo-img {
                height: 44px;
                width: 44px;
                object-fit: cover;
                border-radius: 50%;
            }

            .logo-text {
                font-size: 1.3rem;
                font-weight: 700;
                color: var(--nav-primary);
                font-family: sans-serif;
            }

            .nav-center {
                display: flex;
                gap: 0.5rem;
                flex: 1;
                justify-content: center;
            }

            .nav-link {
                padding: 0.6rem 1.2rem;
                color: rgba(255, 255, 255, 0.5);
                text-decoration: none;
                border-radius: 10px;
                transition: all 0.2s ease;
                font-size: 0.9rem;
                font-weight: 500;
                font-family: sans-serif;
            }

            .nav-link:hover {
                color: rgba(255, 255, 255, 0.9);
                background: rgba(168, 85, 247, 0.08);
            }
        </style>
        <div class="nav-hover-zone">
            <nav>
                <img src="${logo}" alt="Logo" class="collapsed-logo">
                <div class="nav-container">
                    <div class="logo-section">
                        <img src="${logo}" alt="Logo" class="logo-img">
                        <div class="logo-text">${label}</div>
                    </div>
                    <div class="nav-center">
                        ${linksHtml}
                    </div>
                    <div class="nav-right">
                        <slot name="right"></slot>
                    </div>
                </div>
            </nav>
        </div>
        `;
    }
}

customElements.define('void-nav', VoidNav);
