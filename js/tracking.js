/* ============================================================
   MSX MINDS — TRACKING, ATRIBUIÇÃO E BASE DE LEADS
   ------------------------------------------------------------
   Como ativar:
   1. Preencha os IDs abaixo (ou defina window.MSX_TRACKING_CONFIG
      antes de carregar este arquivo).
   2. GA4:     "G-6YMTXY5KGK" (já configurado)
      Meta:    "123456789012345"  (Pixel)
      Ads:     "AW-XXXXXXXXX"     (Google Ads)
      Pin:     "2614395978765"   (Pinterest Tag)
   3. O webhook é opcional: envie leads para n8n, Make ou Google
      Sheets (Apps Script) para centralizar os contatos.
   Enquanto os IDs estiverem vazios, nenhum script externo é
   carregado — o site funciona normalmente e os eventos ficam
   disponíveis no dataLayer e no painel local.
   ------------------------------------------------------------
   Todos os provedores (GA4, Meta Pixel, Google Ads e Pinterest
   Tag) são carregados SOMENTE após o consentimento do visitante,
   conforme a Política de Privacidade e a LGPD.
   ============================================================ */

(function () {
    'use strict';

    var CONFIG_PADRAO = {
        ga4: 'G-6YMTXY5KGK',     // ID de medição do Google Analytics 4
        metaPixel: '',           // Ex.: '123456789012345'
        googleAds: '',           // Ex.: 'AW-XXXXXXXXX'
        googleAdsLeadLabel: '',  // Ex.: 'AbC-D_efG'
        pinterest: '2614395978765', // Pinterest Tag ID
        whatsapp: '5543996680049',
        leadWebhook: '',         // Ex.: 'https://script.google.com/.../exec'
        debug: false
    };

    var cfg = Object.assign({}, CONFIG_PADRAO, window.MSX_TRACKING_CONFIG || {});

    /* ---------------- CONSENTIMENTO (LGPD) ---------------- */
    var CONSENT_KEY = 'msx_consent_v1';
    var consentimento = window.MSX_CONSENT || null;

    if (consentimento !== 'granted' && consentimento !== 'denied') {
        try {
            consentimento = localStorage.getItem(CONSENT_KEY);
        } catch (e) {
            consentimento = null;
        }
    }
    if (consentimento !== 'granted' && consentimento !== 'denied') {
        consentimento = null;
    }
    window.MSX_CONSENT = consentimento;
    window.MSX_ANALYTICS_CONFIGURED = Boolean(
        cfg.ga4 || cfg.metaPixel || cfg.googleAds || cfg.googleAdsLeadLabel || cfg.pinterest
    );

    function hasConsent() {
        return consentimento === 'granted';
    }

    var KEYS = {
        leads: 'msx_leads_v1',
        utm: 'msx_utm_v1',
        firstTouch: 'msx_first_touch_v1',
        session: 'msx_session_v1'
    };

    var STATUS = ['novo', 'qualificado', 'diagnostico', 'proposta', 'negociacao', 'fechado', 'posvenda', 'perdido'];

    /* ---------------- UTILIDADES ---------------- */
    function safeParse(value, fallback) {
        try {
            var parsed = JSON.parse(value);
            return parsed === null || parsed === undefined ? fallback : parsed;
        } catch (e) {
            return fallback;
        }
    }

    function storageGet(store, key, fallback) {
        try {
            return safeParse(store.getItem(key), fallback);
        } catch (e) {
            return fallback;
        }
    }

    function storageSet(store, key, value) {
        try {
            store.setItem(key, JSON.stringify(value));
        } catch (e) {
            /* modo privado / storage cheio */
        }
    }

    function uuid() {
        return 'MSX-' + Date.now().toString(36).toUpperCase() + '-' +
            Math.random().toString(36).slice(2, 6).toUpperCase();
    }

    function pageName() {
        var path = window.location.pathname.split('/').pop();
        return path || 'index.html';
    }

    function onlyDigits(value) {
        return String(value || '').replace(/\D/g, '');
    }

    function classifyReferrer(ref) {
        if (!ref) return 'direto';
        var r = ref.toLowerCase();
        if (r.indexOf('google') > -1) return 'google';
        if (r.indexOf('instagram') > -1) return 'instagram';
        if (r.indexOf('facebook') > -1 || r.indexOf('fb.') > -1) return 'facebook';
        if (r.indexOf('linkedin') > -1) return 'linkedin';
        if (r.indexOf('tiktok') > -1) return 'tiktok';
        if (r.indexOf('youtube') > -1) return 'youtube';
        if (r.indexOf('bing') > -1) return 'bing';
        return 'referral';
    }

    /* ---------------- ATRIBUIÇÃO (UTM / CLICK IDs) ---------------- */
    var params = new URLSearchParams(window.location.search);

    function pickParam(name) {
        var value = params.get(name);
        return value ? value.trim() : '';
    }

    var utmAtual = {
        source: pickParam('utm_source') || classifyReferrer(document.referrer),
        medium: pickParam('utm_medium') || (document.referrer ? 'referral' : 'organic'),
        campaign: pickParam('utm_campaign'),
        term: pickParam('utm_term'),
        content: pickParam('utm_content'),
        gclid: pickParam('gclid'),
        fbclid: pickParam('fbclid'),
        landing_page: pageName(),
        referrer: document.referrer || '',
        captured_at: new Date().toISOString()
    };

    // Mantém a atribuição durante a navegação entre páginas
    var utmSalvo = storageGet(sessionStorage, KEYS.utm, null);
    if (!utmSalvo || utmAtual.gclid || utmAtual.fbclid || params.get('utm_source')) {
        storageSet(sessionStorage, KEYS.utm, utmAtual);
    } else {
        utmAtual = utmSalvo;
    }

    if (!storageGet(localStorage, KEYS.firstTouch, null)) {
        storageSet(localStorage, KEYS.firstTouch, utmAtual);
    }

    var sessao = storageGet(sessionStorage, KEYS.session, null);
    if (!sessao) {
        sessao = {
            id: 'SES-' + Date.now().toString(36).toUpperCase(),
            started_at: new Date().toISOString(),
            landing_page: utmAtual.landing_page
        };
        storageSet(sessionStorage, KEYS.session, sessao);
    }

    /* ---------------- DATA LAYER + GA4 / ADS / META ---------------- */
    window.dataLayer = window.dataLayer || [];

    function gtag() {
        window.dataLayer.push(arguments);
    }

    var ga4Carregado = false;
    var adsCarregado = false;
    var metaCarregado = false;
    var pinterestCarregado = false;

    function carregarGa4() {
        if (!cfg.ga4 || ga4Carregado || !hasConsent()) return;
        ga4Carregado = true;

        var gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4);
        document.head.appendChild(gaScript);

        window.gtag = window.gtag || gtag;
        gtag('js', new Date());
        /* O page_view é enviado manualmente por event('page_view'),
           evitando a duplicidade causada por send_page_view: true. */
        gtag('config', cfg.ga4, { send_page_view: false });
    }

    function carregarGoogleAds() {
        if (!cfg.googleAds || adsCarregado || !hasConsent()) return;
        adsCarregado = true;

        if (!window.gtag) {
            var adsScript = document.createElement('script');
            adsScript.async = true;
            adsScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.googleAds);
            document.head.appendChild(adsScript);
            window.gtag = window.gtag || gtag;
            gtag('js', new Date());
        }
        gtag('config', cfg.googleAds);
    }

    function carregarMetaPixel() {
        if (!cfg.metaPixel || metaCarregado || !hasConsent()) return;
        metaCarregado = true;

        /* eslint-disable */
        !function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0;
            t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
        }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        /* eslint-enable */
        window.fbq('init', cfg.metaPixel);
        window.fbq('track', 'PageView');
    }

    /* ---------------- PINTEREST TAG ----------------
       Código base oficial do Pinterest Tag.
       Documentação: https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
       - `pintrk('load', TAG_ID)` registra a conta de anúncios.
       - `pintrk('page')` dispara a visualização da página.
       O `external_id` e o `em` (e-mail com hash SHA-256) são enviados
       na função `pinterestSetUser()` para a correspondência avançada. */

    /* Pixel de fallback: garante o registro mesmo quando o
       core.js é bloqueado por extensões de navegador.
       O parâmetro `pd[em]` recebe o e-mail com hash SHA-256
       (nunca em claro), conforme a documentação do Enhanced Match. */
    function pinterestPixel(url) {
        try {
            if (!document.body) return;
            var pixel = document.createElement('img');
            pixel.height = 1;
            pixel.width = 1;
            pixel.style.display = 'none';
            pixel.alt = '';
            pixel.src = url;
            document.body.appendChild(pixel);
        } catch (e) { /* silencioso */ }
    }

    function carregarPinterest() {
        if (!cfg.pinterest || pinterestCarregado || !hasConsent()) return;
        pinterestCarregado = true;

        /* eslint-disable */
        !function (e) {
            if (!window.pintrk) {
                window.pintrk = function () {
                    window.pintrk.queue.push(Array.prototype.slice.call(arguments));
                };
                var n = window.pintrk;
                n.queue = [], n.version = '3.0';
                var t = document.createElement('script');
                t.async = !0, t.src = e;
                var r = document.getElementsByTagName('script')[0];
                r.parentNode.insertBefore(t, r);
            }
        }('https://s.pinimg.com/ct/core.js');
        /* eslint-enable */

        window.pintrk('load', cfg.pinterest);
        window.pintrk('page');

        /* Código base em pixel (equivalente ao <noscript> oficial):
           https://ct.pinterest.com/v3/?tid=ID&noscript=1 */
        pinterestPixel('https://ct.pinterest.com/v3/?tid=' + encodeURIComponent(cfg.pinterest) +
            '&noscript=1');
    }

    /* Correspondência avançada (Enhanced Match).
       O e-mail é normalizado (minúsculas, sem espaços) e hasheado
       com SHA-256 no próprio navegador — o valor em claro nunca é
       enviado ao Pinterest. */
    function sha256Hex(value) {
        if (!value) return Promise.resolve('');
        if (!window.crypto || !window.crypto.subtle || !window.TextEncoder) {
            return Promise.resolve('');
        }
        return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
            .then(function (buffer) {
                return Array.prototype.map.call(new Uint8Array(buffer), function (b) {
                    return ('00' + b.toString(16)).slice(-2);
                }).join('');
            })
            .catch(function () { return ''; });
    }

    function normalizarEmail(email) {
        return String(email || '').trim().toLowerCase().replace(/\s+/g, '');
    }

    function pinterestSetUser(email, externalId) {
        if (!cfg.pinterest || !window.pintrk) return Promise.resolve(false);

        var emailNormalizado = normalizarEmail(email);
        if (!emailNormalizado && !externalId) return Promise.resolve(false);

        /* Ambos os valores são hasheados com SHA-256 no navegador:
           o `em` (e-mail) e o `external_id` (código de atendimento).
           Assim o mesmo identificador é enviado tanto pelo caminho
           JavaScript quanto pelo pixel de fallback. */
        return Promise.all([
            sha256Hex(emailNormalizado),
            sha256Hex(String(externalId || ''))
        ]).then(function (hashes) {
            var params = {};
            if (hashes[0]) params.em = hashes[0];
            if (hashes[1]) params.external_id = hashes[1];

            try {
                window.pintrk('set', params);
            } catch (e) { /* silencioso */ }
            return true;
        });
    }

    function carregarAnalytics() {
        if (!hasConsent()) return;
        carregarGa4();
        carregarGoogleAds();
        carregarMetaPixel();
        carregarPinterest();
    }

    function setConsent(granted) {
        consentimento = granted ? 'granted' : 'denied';
        window.MSX_CONSENT = consentimento;
        try {
            localStorage.setItem(CONSENT_KEY, consentimento);
        } catch (e) { /* modo privado */ }

        if (granted) {
            carregarAnalytics();
            if (pinterestCarregado && window.pintrk) {
                /* Reativa a coleta do Pinterest Tag após uma revogação. */
                try { window.pintrk('setconsent', true); } catch (e) { /* silencioso */ }
            }
            enviarPageView();
        } else if (pinterestCarregado && window.pintrk) {
            /* Revogação: o Pinterest Tag interrompe os eventos e limpa
               o armazenamento local (first-party cookies/localStorage). */
            try { window.pintrk('setconsent', false); } catch (e) { /* silencioso */ }
        }

        event('consent_updated', { consent: consentimento });
    }

    carregarAnalytics();

    /* ---------------- EVENTOS ---------------- */

    /* Mapeamento dos eventos internos para os tipos padrão do
       Pinterest Tag (PageVisit, Lead, Contact, WatchVideo...).
       Referência: developers.pinterest.com/docs/track-conversions/pinterest-tag */
    var PINTEREST_EVENT_MAP = {
        page_view: 'pagevisit',
        generate_lead: 'lead',
        whatsapp_click: 'contact',
        phone_click: 'contact',
        email_click: 'contact',
        watch_video: 'watchvideo',
        view_offer: 'viewcategory',
        /* Evento próprio: para ser reportado, precisa ser mapeado para
           um evento padrão em Pinterest Ads Manager → Conversions. */
        share_click: 'share'
    };

    function pinterestEventData(name, payload) {
        var data = {};
        if (name === 'generate_lead') {
            data.lead_type = payload.offer || payload.segment || 'Diagnóstico';
            if (payload.lead_id) data.event_id = payload.lead_id;
        } else if (name === 'watch_video') {
            data.video_title = payload.video_title || 'Podcast MSX Minds';
        }
        return data;
    }

    /* Callback oficial do Pinterest Tag: informa se o evento foi
       construído corretamente e devolve o erro encontrado. */
    function pinterestCallback(didInit, error) {
        if (!didInit && cfg.debug && window.console) {
            console.warn('[MSX Track] Pinterest:', error);
        }
    }

    function enviarPinterest(name, payload, identity) {
        if (!cfg.pinterest || !pinterestCarregado || !window.pintrk) return;

        var tipo = PINTEREST_EVENT_MAP[name];
        if (!tipo) return;

        var enviar = function () {
            try {
                window.pintrk('track', tipo, pinterestEventData(name, payload), pinterestCallback);
            } catch (e) { /* silencioso */ }
        };

        /* A correspondência avançada exige que o `set` seja enviado
           ANTES do evento, para que o e-mail hasheado seja anexado. */
        if (identity && (identity.email || identity.externalId)) {
            pinterestSetUser(identity.email, identity.externalId).then(function (ok) {
                enviar();
                if (ok && tipo === 'lead') {
                    pinterestPixelLead(identity, payload);
                }
            });
            return;
        }

        enviar();
    }

    /* Pixel de fallback para o evento de conversão, com o e-mail
       hasheado em `pd[em]` (nunca em claro) e os dados do evento
       em `ed[...]`, conforme o formato oficial da documentação. */
    function pinterestPixelLead(identity, payload) {
        try {
            var url = 'https://ct.pinterest.com/v3/?tid=' + encodeURIComponent(cfg.pinterest) +
                '&event=lead&noscript=1';

            var dados = pinterestEventData('generate_lead', payload || {});
            if (dados.lead_type) {
                url += '&ed[lead_type]=' + encodeURIComponent(dados.lead_type);
            }
            if (dados.event_id) {
                url += '&ed[event_id]=' + encodeURIComponent(dados.event_id);
            }

            Promise.all([
                sha256Hex(normalizarEmail(identity.email)),
                sha256Hex(String(identity.externalId || ''))
            ]).then(function (hashes) {
                if (hashes[0]) url += '&pd[em]=' + encodeURIComponent(hashes[0]);
                if (hashes[1]) url += '&pd[external_id]=' + encodeURIComponent(hashes[1]);
                pinterestPixel(url);
            });
        } catch (e) { /* silencioso */ }
    }

    function event(name, data, options) {
        if (!hasConsent()) {
            if (cfg.debug && window.console) {
                console.info('[MSX Track] evento ignorado sem consentimento:', name);
            }
            return;
        }

        var payload = Object.assign({
            event: name,
            page: pageName(),
            page_title: document.title,
            session_id: sessao.id,
            utm_source: utmAtual.source,
            utm_medium: utmAtual.medium,
            utm_campaign: utmAtual.campaign
        }, data || {});

        window.dataLayer.push(payload);

        if (window.gtag) {
            window.gtag('event', name, payload);
        }

        if (window.fbq) {
            if (name === 'generate_lead') window.fbq('track', 'Lead', payload);
            else if (name === 'whatsapp_click') window.fbq('track', 'Contact', payload);
            else if (name === 'form_start') window.fbq('trackCustom', 'FormStart', payload);
            else if (name === 'view_offer') window.fbq('trackCustom', 'ViewOffer', payload);
            else if (name !== 'page_view') window.fbq('trackCustom', name, payload);
        }

        /* A identidade (e-mail) é usada apenas pelo Pinterest e nunca
           entra no dataLayer, no GA4 ou no Meta Pixel. */
        enviarPinterest(name, payload, options && options.pinterest);

        if (cfg.debug && window.console) {
            console.info('[MSX Track]', name, payload);
        }
    }

    var pageViewEnviado = false;

    function enviarPageView() {
        if (pageViewEnviado || !hasConsent()) return;
        pageViewEnviado = true;
        event('page_view', {
            page_type: (document.body && document.body.getAttribute('data-page-type')) || 'site',
            offer: (document.body && document.body.getAttribute('data-offer')) || ''
        });
    }

    function whatsappLink(message) {
        return 'https://wa.me/' + onlyDigits(cfg.whatsapp) +
            (message ? '?text=' + encodeURIComponent(message) : '');
    }

    /* ---------------- BASE LOCAL DE LEADS ---------------- */
    function getLeads() {
        var leads = storageGet(localStorage, KEYS.leads, []);
        return Array.isArray(leads) ? leads : [];
    }

    function saveLeads(leads) {
        storageSet(localStorage, KEYS.leads, leads.slice(0, 500));
        window.dispatchEvent(new CustomEvent('msx:leads-updated', { detail: leads }));
        return leads;
    }

    function addLead(input) {
        var leads = getLeads();
        var lead = Object.assign({
            id: uuid(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            status: 'novo',
            name: '',
            phone: '',
            email: '',
            city: '',
            segment: '',
            offer: '',
            challenge: '',
            has_system: '',
            notes: '',
            estimated_value: 0
        }, input || {});

        lead.attribution = {
            source: utmAtual.source,
            medium: utmAtual.medium,
            campaign: utmAtual.campaign,
            term: utmAtual.term,
            content: utmAtual.content,
            gclid: utmAtual.gclid,
            fbclid: utmAtual.fbclid,
            landing_page: utmAtual.landing_page,
            referrer: utmAtual.referrer
        };
        lead.page = pageName();
        lead.session_id = sessao.id;

        leads.unshift(lead);
        saveLeads(leads);

        if (cfg.leadWebhook) {
            try {
                /* text/plain é um Content-Type permitido em requisições
                   simples (sem preflight). No Apps Script, leia o corpo com
                   JSON.parse(e.postData.contents). */
                fetch(cfg.leadWebhook, {
                    method: 'POST',
                    mode: 'no-cors',
                    keepalive: true,
                    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
                    body: JSON.stringify(lead)
                }).catch(function () { /* silencioso */ });
            } catch (e) { /* silencioso */ }
        }

        return lead;
    }

    function updateLead(id, patch) {
        var leads = getLeads();
        var index = leads.findIndex(function (lead) { return lead.id === id; });
        if (index === -1) return null;
        leads[index] = Object.assign({}, leads[index], patch, { updated_at: new Date().toISOString() });
        saveLeads(leads);
        return leads[index];
    }

    function removeLead(id) {
        return saveLeads(getLeads().filter(function (lead) { return lead.id !== id; }));
    }

    function clearLeads() {
        return saveLeads([]);
    }

    /* ---------------- CLIQUES EM WHATSAPP ---------------- */
    document.addEventListener('click', function (e) {
        var link = e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
        if (!link) return;
        event('whatsapp_click', {
            cta_text: (link.textContent || '').trim().slice(0, 80),
            cta_location: link.getAttribute('data-cta') || link.className || 'link',
            link_url: link.getAttribute('href'),
            offer: link.getAttribute('data-offer') || ''
        });
    }, true);

    /* ---------------- CLIQUES EM TELEFONE / E-MAIL ---------------- */
    document.addEventListener('click', function (e) {
        var link = e.target.closest ? e.target.closest('a[href^="tel:"], a[href^="mailto:"]') : null;
        if (!link) return;

        var href = link.getAttribute('href') || '';
        var type = href.indexOf('tel:') === 0 ? 'phone_click' : 'email_click';
        event(type, {
            cta_text: (link.textContent || '').trim().slice(0, 80),
            cta_location: link.getAttribute('data-cta') || link.className || 'link',
            link_url: href,
            offer: link.getAttribute('data-offer') || ''
        });
    }, true);

    /* ---------------- CLIQUES EM CTA INTERNO ---------------- */
    document.addEventListener('click', function (e) {
        var el = e.target.closest ? e.target.closest('[data-cta]') : null;
        if (!el || el.tagName === 'A' && (el.getAttribute('href') || '').indexOf('wa.me') > -1) return;
        event('cta_click', {
            cta_text: (el.textContent || '').trim().slice(0, 80),
            cta_location: el.getAttribute('data-cta') || 'cta',
            target: el.getAttribute('href') || ''
        });
    }, true);

    /* ---------------- INÍCIO DE FORMULÁRIO ---------------- */
    var formStarted = false;
    document.addEventListener('focusin', function (e) {
        if (formStarted) return;
        var form = e.target.closest ? e.target.closest('form.lp-form, form[data-msx-form]') : null;
        if (!form) return;
        formStarted = true;
        event('form_start', {
            form_id: form.id || 'form',
            offer: form.getAttribute('data-offer') || ''
        });
    });

    /* ---------------- PROFUNDIDADE DE LEITURA ---------------- */
    var depths = { 50: false, 90: false };
    function checkDepth() {
        var doc = document.documentElement;
        var total = doc.scrollHeight - window.innerHeight;
        if (total <= 0) return;
        var pct = (window.scrollY / total) * 100;
        [50, 90].forEach(function (mark) {
            if (!depths[mark] && pct >= mark) {
                depths[mark] = true;
                event('scroll_depth', { percent: mark });
            }
        });
    }
    window.addEventListener('scroll', checkDepth, { passive: true });

    /* ---------------- API PÚBLICA ---------------- */
    window.MSXTrack = {
        config: cfg,
        event: event,
        whatsappLink: whatsappLink,
        utm: utmAtual,
        session: sessao,
        status: STATUS,
        getLeads: getLeads,
        addLead: addLead,
        updateLead: updateLead,
        removeLead: removeLead,
        clearLeads: clearLeads,
        saveLeads: saveLeads,
        setConsent: setConsent,
        hasConsent: hasConsent,
        /* Pinterest: correspondência avançada + eventos avulsos */
        pinterest: {
            loaded: function () { return pinterestCarregado; },
            setUser: pinterestSetUser,
            track: function (tipo, data) {
                if (!cfg.pinterest || !pinterestCarregado || !window.pintrk) return;
                try {
                    window.pintrk('track', tipo, data || {});
                } catch (e) { /* silencioso */ }
            }
        }
    };

    enviarPageView();

    document.dispatchEvent(new CustomEvent('msx:tracking-ready', {
        detail: {
            configured: window.MSX_ANALYTICS_CONFIGURED,
            consent: consentimento
        }
    }));
})();
