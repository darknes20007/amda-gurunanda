/**
 * Configuración principal de AMDA — Tiras Blanqueadoras GuruNanda.
 * Edita este bloque para ajustar precios, conectar tu webhook de automatización o tu Meta Pixel ID.
 */
const AMDA_CONFIG = {
  storeName: 'AMDA',
  productName: 'Tiras Blanqueadoras GuruNanda (14 Tiras / 7 Tratamientos)',
  whatsappNumber: '584123534275',
  metaPixelId: '1886103602572856',
  // Pega aquí la URL Web App de tu Google Apps Script (ver automation/google-apps-script.gs)
  // para guardar cada pedido en Google Sheets y recibir un correo al instante antes de llamar.
  orderWebhookUrl: 'https://script.google.com/macros/s/AKfycbw55eBjaibVthUFPwYe9puCmsH02iWxbi54Rkeym9aNH_uKMy0_r8mWryR0q7o3SCQ04g/exec',
  offers: {
    pack1: {
      id: 'pack1',
      qty: 1,
      title: '1 Caja — 7 Tratamientos (Prueba)',
      subtitle: '14 tiras (10 Professional + 4 Express) + guía de tonos',
      price: 31,
      compareAt: 39,
      badge: '',
      savings: 8,
      default: false
    },
    pack2: {
      id: 'pack2',
      qty: 2,
      title: '2 Cajas — 14 Tratamientos (Rutina Completa)',
      subtitle: 'Ahorra $11 · Solo $25.50 por caja',
      price: 51,
      compareAt: 62,
      badge: 'MÁS VENDIDO',
      savings: 11,
      default: true
    },
    pack3: {
      id: 'pack3',
      qty: 3,
      title: '3 Cajas — 21 Tratamientos (Pack Ahorro)',
      subtitle: 'Ahorra $25 · Solo $22.67 por caja',
      price: 68,
      compareAt: 93,
      badge: 'MEJOR PRECIO',
      savings: 25,
      default: false
    }
  },
  orderBump: {
    enabled: true,
    id: 'bump-extra-box',
    qty: 1,
    title: 'Agregar 1 Caja Extra de GuruNanda',
    subtitle: 'Oferta exclusiva de este pedido (precio normal $31).',
    price: 22,
    image: 'assets/guru-3.jpg'
  }
};

const VENEZUELA_LOCATIONS = {
  Amazonas: ['Puerto Ayacucho', 'San Fernando de Atabapo', 'Maroa', 'Otra ciudad...'],
  Anzoátegui: [
    'Barcelona',
    'Puerto La Cruz',
    'Lechería',
    'Guanta',
    'El Tigre',
    'Anaco',
    'Cantaura',
    'Otra ciudad...'
  ],
  Apure: ['San Fernando de Apure', 'Guasdualito', 'Achaguas', 'Biruaca', 'Otra ciudad...'],
  Aragua: [
    'Maracay',
    'Turmero',
    'Cagua',
    'La Victoria',
    'El Limón',
    'Villa de Cura',
    'Palo Negro',
    'Otra ciudad...'
  ],
  Barinas: ['Barinas', 'Socopó', 'Barinitas', 'Santa Bárbara', 'Sabaneta', 'Otra ciudad...'],
  Bolívar: [
    'Puerto Ordaz',
    'San Félix',
    'Ciudad Bolívar',
    'Upata',
    'Caicara del Orinoco',
    'Santa Elena de Uairén',
    'Otra ciudad...'
  ],
  Carabobo: [
    'Valencia',
    'Naguanagua',
    'San Diego',
    'Puerto Cabello',
    'Guacara',
    'Tocuyito',
    'Los Guayos',
    'Otra ciudad...'
  ],
  Cojedes: ['San Carlos', 'Tinaquillo', 'Tinaco', 'Otra ciudad...'],
  'Delta Amacuro': ['Tucupita', 'Casacoima', 'Pedernales', 'Otra ciudad...'],
  'Distrito Capital (Caracas)': [
    'Libertador (Centro / Oeste)',
    'El Valle / Coche',
    'Catia / Sucre',
    'El Paraíso / Montalbán',
    'La Candelaria / San Bernardino',
    'Otra ciudad...'
  ],
  Falcón: ['Coro', 'Punto Fijo', 'Tucacas', 'Dabajuro', 'Chichiriviche', 'Otra ciudad...'],
  Guárico: [
    'San Juan de los Morros',
    'Calabozo',
    'Valle de la Pascua',
    'Zaraza',
    'Altagracia de Orituco',
    'Otra ciudad...'
  ],
  'La Guaira (Vargas)': [
    'La Guaira',
    'Maiquetía',
    'Catia La Mar',
    'Macuto',
    'Caraballeda',
    'Naiguatá',
    'Otra ciudad...'
  ],
  Lara: ['Barquisimeto', 'Cabudare', 'Carora', 'El Tocuyo', 'Quíbor', 'Otra ciudad...'],
  Mérida: ['Mérida', 'El Vigía', 'Ejido', 'Tovar', 'Mucuchíes', 'Otra ciudad...'],
  Miranda: [
    'Chacao',
    'Baruta',
    'El Hatillo',
    'Sucre (Petare / Los Dos Caminos)',
    'Los Teques',
    'Guarenas',
    'Guatire',
    'San Antonio de los Altos',
    'Charallave',
    'Ocumare del Tuy',
    'Higuerote',
    'Otra ciudad...'
  ],
  Monagas: ['Maturín', 'Punta de Mata', 'Caripito', 'Temblador', 'Otra ciudad...'],
  'Nueva Esparta': [
    'Porlamar',
    'Pampatar',
    'La Asunción',
    'Juan Griego',
    'San Juan Bautista',
    'Otra ciudad...'
  ],
  Portuguesa: ['Acarigua', 'Araure', 'Guanare', 'Turén', 'Otra ciudad...'],
  Sucre: ['Cumaná', 'Carúpano', 'Güiria', 'Cumanacoa', 'Otra ciudad...'],
  Táchira: [
    'San Cristóbal',
    'Táriba',
    'Rubio',
    'San Antonio del Táchira',
    'La Fría',
    'La Grita',
    'Otra ciudad...'
  ],
  Trujillo: ['Valera', 'Trujillo', 'Boconó', 'Sabana de Mendoza', 'Otra ciudad...'],
  Yaracuy: ['San Felipe', 'Yaritagua', 'Chivacoa', 'Nirgua', 'Otra ciudad...'],
  Zulia: [
    'Maracaibo',
    'San Francisco',
    'Cabimas',
    'Ciudad Ojeda',
    'Machiques',
    'Santa Bárbara del Zulia',
    'Otra ciudad...'
  ]
};

const DOMICILIO_COD_STATES = new Set([
  'Aragua',
  'Carabobo',
  'Distrito Capital (Caracas)',
  'La Guaira (Vargas)',
  'Lara',
  'Miranda',
  'Yaracuy',
  'Zulia'
]);

let selectedOfferId =
  Object.values(AMDA_CONFIG.offers).find((offer) => offer.default)?.id || 'pack2';
let orderBumpSelected = false;
let checkoutInitiated = false;

/**
 * Formatea precios USD mostrando decimales solo si existen.
 */
function formatUsd(amount) {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

/**
 * Inicializa Meta Pixel de forma segura si metaPixelId está configurado.
 */
function initMetaPixel() {
  const pixelId = (AMDA_CONFIG.metaPixelId || '').trim();
  if (!pixelId) return;

  if (!window.fbq) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  }

  window.fbq('init', pixelId);
  trackPixelEvent('PageView');
  trackPixelEvent('ViewContent', {
    content_name: AMDA_CONFIG.productName,
    content_type: 'product',
    value: AMDA_CONFIG.offers[selectedOfferId].price,
    currency: 'USD'
  });
}

/**
 * Envía un evento al Píxel de Meta sin interrumpir el flujo de compra.
 */
function trackPixelEvent(eventName, params = {}) {
  try {
    if (typeof window.fbq === 'function' && (AMDA_CONFIG.metaPixelId || '').trim()) {
      window.fbq('track', eventName, params);
    }
  } catch (err) {
    // Silencioso si el visitante usa bloqueador de anuncios.
  }
}

/**
 * Envía el pedido al webhook de Google Apps Script (Google Sheets + alerta por correo)
 * de forma no bloqueante, garantizando que el pedido no se pierda aunque el cliente no pulse Enviar en WhatsApp.
 */
function sendOrderToWebhook(orderData) {
  const webhookUrl = (AMDA_CONFIG.orderWebhookUrl || '').trim();
  if (!webhookUrl) return;

  const payload = {
    fecha: new Date().toISOString(),
    tienda: AMDA_CONFIG.storeName,
    producto: AMDA_CONFIG.productName,
    pack: orderData.bumpActive
      ? `${orderData.offer.title} + 1 Caja Extra`
      : orderData.offer.title,
    cantidad: orderData.totalQty,
    totalUsd: orderData.totalPrice,
    metodoPago: orderData.metodoPago,
    nombre: orderData.nombre,
    cedula: orderData.cedula,
    telefono: orderData.telefono,
    estado: orderData.estado,
    ciudad: orderData.ciudad,
    agencia: orderData.modalidad,
    sucursal: orderData.direccion
  };

  try {
    fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(() => {});
  } catch (err) {
    // Silencioso: no bloquear nunca la apertura de WhatsApp.
  }
}

/**
 * Calcula los totales reales del pedido (pack + order bump opcional).
 */
function getOrderTotals() {
  const offer = AMDA_CONFIG.offers[selectedOfferId];
  const bump = AMDA_CONFIG.orderBump;
  const bumpActive = Boolean(bump?.enabled && orderBumpSelected);
  const totalQty = offer.qty + (bumpActive ? bump.qty : 0);
  const totalPrice = offer.price + (bumpActive ? bump.price : 0);

  return {
    offer,
    bump,
    bumpActive,
    totalQty,
    totalPrice
  };
}

/**
 * Sincroniza tarjetas de oferta, caja de pack seleccionado, order bump y botones de pago.
 */
function updatePricingUI() {
  const { offer, bumpActive, totalPrice } = getOrderTotals();

  const cards = Array.from(document.querySelectorAll('.bundle-card'));
  cards.forEach((card) => {
    const isSelected = card.dataset.offerId === selectedOfferId;
    card.classList.toggle('is-selected', isSelected);
    const radio = card.querySelector('input[type="radio"]');
    if (radio) radio.checked = isSelected;
  });

  const bumpCard = document.querySelector('.order-bump-card');
  const bumpCheck = document.getElementById('order-bump-check');
  if (bumpCard) bumpCard.classList.toggle('is-selected', bumpActive);
  if (bumpCheck) bumpCheck.checked = bumpActive;

  const packLabel = document.getElementById('selected-pack-label');
  const packPrice = document.getElementById('selected-pack-price');
  const submitBtnPrice = document.getElementById('submit-btn-price');
  const stickyPrice = document.getElementById('sticky-cta-price');

  if (packLabel) {
    packLabel.textContent = bumpActive ? `${offer.title} + 1 Caja Extra` : offer.title;
  }
  if (packPrice) {
    packPrice.textContent = `${formatUsd(totalPrice)} USD`;
  }
  if (submitBtnPrice) {
    submitBtnPrice.textContent = `${formatUsd(totalPrice)} USD`;
  }
  if (stickyPrice) {
    stickyPrice.textContent = `Desde ${formatUsd(AMDA_CONFIG.offers.pack1.price)} · 2x ${formatUsd(AMDA_CONFIG.offers.pack2.price)}`;
  }
}

/**
 * Rellena el selector de los 24 estados y actualiza ciudades dinámicamente.
 */
function initLocationSelectors() {
  const stateSelect = document.getElementById('estado');
  const citySelect = document.getElementById('ciudad');
  const otherCityGroup = document.getElementById('ciudad-otra-group');
  const otherCityInput = document.getElementById('ciudad-otra');
  const modalitySelect = document.getElementById('modalidad');
  const addressLabel = document.getElementById('direccion-label');
  const addressInput = document.getElementById('direccion');
  if (!stateSelect || !citySelect) return;

  const updateAddressPrompt = () => {
    if (!modalitySelect || !addressLabel || !addressInput) return;
    const isDomicilio = modalitySelect.value.toLowerCase().includes('domicilio');
    if (isDomicilio) {
      addressLabel.textContent = 'Dirección exacta y punto de referencia *';
      addressInput.placeholder =
        'Ej: Av. Francisco de Miranda, Edif. Parque Cristal, frente al Metro...';
    } else {
      addressLabel.textContent = 'Sucursal Tealca de retiro *';
      addressInput.placeholder =
        'Ej: Agencia Tealca El Viñedo, Tealca Centro o Tealca Maiquetía';
    }
  };

  const syncDeliveryModalities = (selectedState) => {
    if (!modalitySelect) return;
    const supportsDomicilio = DOMICILIO_COD_STATES.has(selectedState);
    const previousValue = modalitySelect.value;

    modalitySelect.innerHTML = '';
    if (supportsDomicilio) {
      const optDomicilio = document.createElement('option');
      optDomicilio.value = 'Entrega a domicilio (Pídelo y Punto — 24h)';
      optDomicilio.textContent = 'Entrega a domicilio (Pídelo y Punto — 24h)';
      modalitySelect.appendChild(optDomicilio);
    }

    const optTealca = document.createElement('option');
    optTealca.value = 'Retiro en agencia Tealca';
    optTealca.textContent = 'Retiro en agencia Tealca (todo el país)';
    modalitySelect.appendChild(optTealca);

    const hasPrev = Array.from(modalitySelect.options).some((o) => o.value === previousValue);
    if (hasPrev) {
      modalitySelect.value = previousValue;
    }
    updateAddressPrompt();
  };

  Object.keys(VENEZUELA_LOCATIONS).forEach((stateName) => {
    const option = document.createElement('option');
    option.value = stateName;
    option.textContent = stateName;
    stateSelect.appendChild(option);
  });

  const toggleOtherCity = () => {
    const isOther = citySelect.value === 'Otra ciudad...';
    if (otherCityGroup) {
      otherCityGroup.hidden = !isOther;
    }
    if (!isOther && otherCityInput) {
      otherCityInput.value = '';
      setFieldError('ciudad-otra', '');
    }
  };

  stateSelect.addEventListener('change', () => {
    const selectedState = stateSelect.value;
    const cities = VENEZUELA_LOCATIONS[selectedState] || [];

    citySelect.innerHTML = '<option value="">-- Elige tu Ciudad --</option>';
    cities.forEach((cityName) => {
      const option = document.createElement('option');
      option.value = cityName;
      option.textContent = cityName;
      citySelect.appendChild(option);
    });

    citySelect.disabled = cities.length === 0;
    setFieldError('ciudad', '');
    toggleOtherCity();
    syncDeliveryModalities(selectedState);
  });

  if (modalitySelect) {
    modalitySelect.addEventListener('change', updateAddressPrompt);
    updateAddressPrompt();
  }

  citySelect.addEventListener('change', () => {
    setFieldError('ciudad', '');
    toggleOtherCity();
  });
}

/**
 * Controla la galería interactiva de fotos reales GuruNanda en el Hero.
 */
function initGallery() {
  const mainImage = document.getElementById('gallery-main-image');
  const thumbs = Array.from(document.querySelectorAll('.gallery-thumb'));
  if (!mainImage || thumbs.length === 0) return;

  const swapImage = (thumb) => {
    const nextSrc = thumb.dataset.src;
    const nextAlt = thumb.dataset.alt || mainImage.alt;
    if (!nextSrc) return;

    mainImage.src = nextSrc;
    mainImage.alt = nextAlt;

    thumbs.forEach((item) => {
      const active = item === thumb;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => swapImage(thumb));
  });
}

/**
 * Inicializa el selector de packs y el Order Bump opcional.
 */
function initBundleSelector() {
  const cards = Array.from(document.querySelectorAll('.bundle-card'));
  const bumpCheck = document.getElementById('order-bump-check');

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      if (card.dataset.offerId && AMDA_CONFIG.offers[card.dataset.offerId]) {
        selectedOfferId = card.dataset.offerId;
        updatePricingUI();
      }
    });
    const radio = card.querySelector('input[type="radio"]');
    if (radio) {
      radio.addEventListener('change', () => {
        if (radio.checked && card.dataset.offerId && AMDA_CONFIG.offers[card.dataset.offerId]) {
          selectedOfferId = card.dataset.offerId;
          updatePricingUI();
        }
      });
    }
  });

  if (bumpCheck) {
    bumpCheck.addEventListener('change', () => {
      orderBumpSelected = bumpCheck.checked;
      updatePricingUI();
    });
  }

  updatePricingUI();
}

/**
 * Inicializa el selector de método de pago al retirar en agencia.
 */
function initPaymentSelector() {
  const options = Array.from(document.querySelectorAll('.payment-option'));
  if (options.length === 0) return;

  const syncPaymentStyles = () => {
    options.forEach((option) => {
      const radio = option.querySelector('input[type="radio"]');
      option.classList.toggle('is-selected', Boolean(radio?.checked));
    });
  };

  options.forEach((option) => {
    const radio = option.querySelector('input[type="radio"]');
    if (radio) {
      radio.addEventListener('change', syncPaymentStyles);
    }
  });

  syncPaymentStyles();
}

/**
 * Muestra u oculta el mensaje de error debajo de un campo.
 */
function setFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(`error-${fieldId}`);
  if (input) {
    input.classList.toggle('has-error', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
  if (errorEl) {
    errorEl.textContent = message || '';
  }
}

/**
 * Valida todos los datos requeridos por Dropanas y las agencias nacionales antes de confirmar.
 */
function validateOrderForm(form) {
  const nombre = (form.nombre.value || '').trim();
  const telefono = (form.telefono.value || '').trim();
  const cedula = (form.cedula.value || '').trim();
  const estado = (form.estado.value || '').trim();
  const ciudadRaw = (form.ciudad.value || '').trim();
  const ciudadOtra = (form['ciudad-otra']?.value || '').trim();
  const modalidad = (form.modalidad.value || '').trim();
  const direccion = (form.direccion.value || '').trim();
  const metodoPago =
    form.querySelector('input[name="metodoPago"]:checked')?.value || 'Pago Móvil (BCV)';

  let firstInvalid = null;
  const markError = (id, msg) => {
    setFieldError(id, msg);
    if (msg && !firstInvalid) {
      firstInvalid = document.getElementById(id);
    }
  };

  markError('nombre', nombre.length >= 3 ? '' : 'Ingresa tu nombre y apellido.');

  const phoneDigits = telefono.replace(/\D/g, '');
  const isValidPhone = phoneDigits.length >= 10 && phoneDigits.length <= 15;
  markError(
    'telefono',
    isValidPhone ? '' : 'Ingresa un WhatsApp válido (ej. 0412-1234567 o +58 412...).'
  );

  const cedulaDigits = cedula.replace(/\D/g, '');
  const isValidCedula =
    /^[VEJPGvejpg]?-?\d[\d.]{5,11}$/.test(cedula) ||
    (cedulaDigits.length >= 6 && cedulaDigits.length <= 10);
  markError(
    'cedula',
    isValidCedula ? '' : 'Ingresa tu cédula (requisito para la guía, ej. V-18.500.234).'
  );

  markError('estado', estado ? '' : 'Selecciona tu estado.');
  markError('ciudad', ciudadRaw ? '' : 'Elige tu ciudad.');

  const isOtherCity = ciudadRaw === 'Otra ciudad...';
  if (isOtherCity) {
    markError('ciudad-otra', ciudadOtra.length >= 2 ? '' : 'Escribe el nombre de tu ciudad.');
  } else {
    setFieldError('ciudad-otra', '');
  }

  markError('modalidad', modalidad ? '' : 'Selecciona tu modalidad de entrega (Tealca o domicilio).');
  markError(
    'direccion',
    direccion.length >= 6
      ? ''
      : 'Indica la sucursal Tealca o la dirección exacta con punto de referencia.'
  );

  if (firstInvalid) {
    firstInvalid.focus();
    return null;
  }

  const ciudad = isOtherCity ? ciudadOtra : ciudadRaw;
  const totals = getOrderTotals();

  return {
    nombre,
    telefono,
    cedula,
    estado,
    ciudad,
    modalidad,
    direccion,
    metodoPago,
    ...totals
  };
}

/**
 * Construye el enlace a WhatsApp con los datos en el orden exacto para cargar la guía en Dropanas.
 */
function buildWhatsAppUrl(orderData) {
  const { offer, bump, bumpActive, totalQty, totalPrice } = orderData;
  const lines = [
    `Hola *${AMDA_CONFIG.storeName}*, quiero confirmar mi pedido *Pago Contra Entrega* 👇`,
    '',
    `🛍️ *Producto:* ${AMDA_CONFIG.productName}`,
    `📦 *Pack seleccionado:* ${offer.title}`,
    ...(bumpActive ? [`➕ *Extra agregado:* ${bump.title} (+${formatUsd(bump.price)} USD)`] : []),
    `🔢 *Cantidad total:* ${totalQty} ${totalQty === 1 ? 'caja' : 'cajas'}`,
    `💵 *Total a pagar al retirar:* ${formatUsd(totalPrice)} USD (Envío gratis)`,
    `💳 *Método de pago al retirar:* ${orderData.metodoPago}`,
    '',
    '📋 *Datos para guía de envío:*',
    `• *Nombre:* ${orderData.nombre}`,
    `• *Cédula:* ${orderData.cedula}`,
    `• *WhatsApp / Teléfono:* ${orderData.telefono}`,
    `• *Estado:* ${orderData.estado}`,
    `• *Ciudad:* ${orderData.ciudad}`,
    `• *Modalidad / Agencia:* ${orderData.modalidad}`,
    `• *Sucursal / Referencia:* ${orderData.direccion}`,
    '',
    'Quedo atento/a a la llamada o mensaje para confirmar mi despacho. ✅'
  ];

  const encodedMessage = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${AMDA_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}

/**
 * Maneja envío del formulario: dispara automatización webhook, Píxel Meta y abre WhatsApp.
 */
function initOrderForm() {
  const form = document.getElementById('cod-order-form');
  const confirmBox = document.getElementById('order-confirmation');
  const fallbackLink = document.getElementById('wa-fallback-link');
  const confirmSummary = document.getElementById('confirm-summary-text');

  if (!form) return;

  const fireInitiateCheckoutOnce = () => {
    if (checkoutInitiated) return;
    checkoutInitiated = true;
    const { totalQty, totalPrice } = getOrderTotals();
    trackPixelEvent('InitiateCheckout', {
      content_name: AMDA_CONFIG.productName,
      num_items: totalQty,
      value: totalPrice,
      currency: 'USD'
    });
  };

  ['nombre', 'telefono', 'cedula', 'estado', 'ciudad', 'ciudad-otra', 'modalidad', 'direccion'].forEach(
    (id) => {
      const field = document.getElementById(id);
      if (!field) return;
      field.addEventListener('focus', fireInitiateCheckoutOnce, { once: true });
      field.addEventListener('input', () => setFieldError(id, ''));
      field.addEventListener('change', () => setFieldError(id, ''));
    }
  );

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const orderData = validateOrderForm(form);
    if (!orderData) return;

    const waUrl = buildWhatsAppUrl(orderData);

    // 1. Guarda el pedido en Google Sheets + envía alerta por correo si el webhook está configurado.
    sendOrderToWebhook(orderData);

    // 2. Dispara eventos de conversión en Meta Pixel.
    trackPixelEvent('Lead', {
      content_name: AMDA_CONFIG.productName,
      value: orderData.totalPrice,
      currency: 'USD'
    });
    trackPixelEvent('Purchase', {
      content_name: AMDA_CONFIG.productName,
      content_type: 'product',
      num_items: orderData.totalQty,
      value: orderData.totalPrice,
      currency: 'USD'
    });

    // 3. Muestra confirmación + enlace de respaldo y abre WhatsApp.
    if (fallbackLink) {
      fallbackLink.href = waUrl;
    }
    if (confirmSummary) {
      const qtyLabel = orderData.totalQty === 1 ? '1 caja' : `${orderData.totalQty} cajas`;
      const packText = orderData.bumpActive
        ? `${orderData.offer.title} + 1 Caja Extra`
        : orderData.offer.title;
      confirmSummary.textContent = `${packText} (${qtyLabel} · ${formatUsd(orderData.totalPrice)} USD · ${orderData.metodoPago}) para ${orderData.nombre} (CI: ${orderData.cedula}) — ${orderData.modalidad}, ${orderData.ciudad}, ${orderData.estado}.`;
    }
    if (confirmBox) {
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    window.open(waUrl, '_blank', 'noopener');
  });
}

/**
 * Inicializa el acordeón accesible de Preguntas Frecuentes.
 */
function initFaq() {
  const buttons = Array.from(document.querySelectorAll('.faq-question'));
  if (buttons.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      buttons.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherId = otherBtn.getAttribute('aria-controls');
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) panel.hidden = expanded;
    });
  });
}

/**
 * Muestra la barra fija móvil al salir del Hero y la oculta cuando el formulario es visible.
 */
function initStickyCta() {
  const stickyBar = document.getElementById('sticky-cta');
  const hero = document.getElementById('hero');
  const orderSection = document.getElementById('pedir');
  if (!stickyBar || !hero || !orderSection || !('IntersectionObserver' in window)) return;

  let heroOutOfView = false;
  let formInView = false;

  const updateVisibility = () => {
    const shouldShow = heroOutOfView && !formInView;
    stickyBar.classList.toggle('is-visible', shouldShow);
    stickyBar.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
  };

  const heroObserver = new IntersectionObserver(
    (entries) => {
      heroOutOfView = !entries[0].isIntersecting;
      updateVisibility();
    },
    { threshold: 0.1 }
  );

  const formObserver = new IntersectionObserver(
    (entries) => {
      formInView = entries[0].isIntersecting;
      updateVisibility();
    },
    { threshold: 0.08 }
  );

  heroObserver.observe(hero);
  formObserver.observe(orderSection);
}

document.addEventListener('DOMContentLoaded', () => {
  initLocationSelectors();
  initGallery();
  initBundleSelector();
  initPaymentSelector();
  initOrderForm();
  initFaq();
  initStickyCta();
  initMetaPixel();
});
