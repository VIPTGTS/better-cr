// Paste into the DevTools console on crunchyroll.com.
// For each hashed CSS-module class used in public/css/*.css, compares the elements
// matched by the exact class against a hash-free prefix selector.
// Results accumulate per page in localStorage; the combined JSON is copied to the clipboard.
// Run on several pages (home, browse, series, watch, search, account) with menus/hover cards open where possible.
// Reset with: localStorage.removeItem('croptixSelectorCheck')
;(() => {
    const tokens = [
        'app-layout__header--ywueY', 'broadcast-message--sbAcy', 'browse-card--esJdT', 'browse-card-hover__content--aD-bn',
        'browse-card-hover__poster-wrapper--Yf-IK', 'browse-card__body--yGjzX', 'browse-menu--71A2V', 'browse-menu-item__link--JmxT8',
        'browse-submenu-item__link--SSQp9', 'button--is-type-one-weak--KLvCX', 'button--is-type-two-weak--VH7er', 'button--xqVd0',
        'container--cq5XE', 'container--has-no-gutters--WqnNJ', 'container--is-contained--MuvQK', 'content-image--is-sized--SOai1',
        'content-image__figure-wrapper--TRCnl', 'dropdown-content--5b5F7', 'dropdown-content__children--HW28H', 'dropdown-text-option---72eL',
        'dropdown-text-option--is-disabled--xhPA1', 'dropdown-trigger--is-open--DP-0Q', 'extended-option--Wk-jL', 'hero-carousel__content-wrapper--njtFs',
        'hero-carousel__page-loader--iHKEw', 'hero-carousel__page-pill--NDpl-', 'hero-container__grid--pZ6Z-', 'hero-container__sizer--DxOfT',
        'page-wrapper--has-padding-top--h1N8H', 'play-media-icon--CpSht', 'play-media-icon--is-scalable--ZPGW9', 'playable-card--GnRbX',
        'playable-card-hover--preaw', 'playable-card-hover__description--4Lpe4', 'playable-card-hover__secondary-title-link--Exdsq',
        'playable-card-more-options--uBSQV', 'playable-thumbnail--HKMt2', 'playable-thumbnail--is-sized--ttnK8', 'playable-thumbnail-icon__play-overlay--vzI7I',
        'playable-thumbnail__duration--p-Ldq', 'progress-bar--4cDQR', 'select-content__option--gq8Uo', 'series-container__grid--IlHFH',
        'series-container__sizer--42xPb', 'text--is-regular--M4487', 'user-menu--ZzPZG', 'user-menu-account-item--is-interactive--XiPoy',
        'user-menu-nav-item---CLa2', 'user-menu-section--is-sticky--h7FI8'
    ]

    const page = location.pathname.replace(/^\/[a-z]{2}(-[a-z]{2})?(?=\/)/, '').replace(/\/[A-Z0-9]{9,}.*/, '/:id') || '/'
    const rows = {}

    for (const token of tokens) {
        const base = token.slice(0, -7) // strip "--" + 5-char hash
        const exact = new Set(document.querySelectorAll('.' + CSS.escape(token)))
        const prefixSel = `[class^="${base}--"], [class*=" ${base}--"]`
        const prefix = new Set(document.querySelectorAll(prefixSel))
        const currentHash = new Set()
        for (const el of prefix) for (const c of el.classList) if (c.startsWith(base + '--') && c.length === token.length) currentHash.add(c)
        const extra = [...prefix].filter((el) => !exact.has(el)).length
        const missing = [...exact].filter((el) => !prefix.has(el)).length
        rows[token] = {
            exact: exact.size,
            prefix: prefix.size,
            extra,
            missing,
            seenClasses: [...currentHash].filter((c) => c !== token).join(' ') || ''
        }
    }

    console.table(rows)
    const store = JSON.parse(localStorage.getItem('croptixSelectorCheck') || '{}')
    store[page] = rows
    localStorage.setItem('croptixSelectorCheck', JSON.stringify(store))
    const out = JSON.stringify(store)
    try {
        copy(out)
        console.log(`[selector-check] saved "${page}". Pages so far: ${Object.keys(store).join(', ')}. Combined JSON copied to clipboard.`)
    } catch {
        console.log(out)
    }
})()
