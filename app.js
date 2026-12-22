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
  stockApiUrl:
    typeof window !== 'undefined' && window.location.hostname.endsWith('pages.dev')
      ? '/api/stock'
      : 'https://amda-gurunanda.pages.dev/api/stock',
  lowStockThreshold: 20,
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

let selectedOfferId =
  Object.values(AMDA_CONFIG.offers).find((offer) => offer.default)?.id || 'pack2';
let orderBumpSelected = false;
let checkoutInitiated = false;
let liveStockCount = null;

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
    agencia: orderData.oficinaLabel
      ? `${orderData.modalidad} — ${orderData.oficinaLabel} (ID ${orderData.oficinaId})`
      : orderData.modalidad,
    oficinaId: orderData.oficinaId || '',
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

function normalizeLookup(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Rellena el selector de los 24 estados, ciudades y taquillas oficiales Tealca (DroPanas).
 */
function initLocationSelectors() {
  const stateSelect = document.getElementById('estado');
  const citySelect = document.getElementById('ciudad');
  const otherCityGroup = document.getElementById('ciudad-otra-group');
  const otherCityInput = document.getElementById('ciudad-otra');
  const modalitySelect = document.getElementById('modalidad');
  const officePreview = document.getElementById('office-preview');
  const addressLabel = document.getElementById('direccion-label');
  const addressInput = document.getElementById('direccion');
  if (!stateSelect || !citySelect) return;

  const formatOfficeLabel = (office) => `[${office.ciudad}] [${office.codigo}] ${office.nombre}`;

  const updateAddressPrompt = () => {
    if (!modalitySelect || !addressLabel || !addressInput) return;
    const selectedOption = modalitySelect.options[modalitySelect.selectedIndex];
    const value = modalitySelect.value || '';

    if (value.startsWith('TEALCA:') && selectedOption) {
      const dir = selectedOption.dataset.direccion || '';
      const horario = selectedOption.dataset.horario || '';
      if (officePreview) {
        officePreview.innerHTML = '';
        const line1 = document.createElement('div');
        const lbl1 = document.createElement('strong');
        lbl1.textContent = '📍 Dirección: ';
        line1.appendChild(lbl1);
        line1.appendChild(document.createTextNode(dir || 'Consultar sucursal'));
        officePreview.appendChild(line1);
        if (horario) {
          const line2 = document.createElement('div');
          const lbl2 = document.createElement('strong');
          lbl2.textContent = '🕒 Horario: ';
          line2.appendChild(lbl2);
          line2.appendChild(document.createTextNode(horario));
          officePreview.appendChild(line2);
        }
        officePreview.hidden = false;
      }
      addressLabel.textContent = 'Referencia o nota adicional (Opcional)';
      addressInput.placeholder = 'Opcional: puedes dejar una nota o referencia adicional';
      addressInput.required = false;
      setFieldError('direccion', '');
    } else if (value === '__OTRA_TEALCA__') {
      if (officePreview) {
        officePreview.hidden = true;
        officePreview.innerHTML = '';
      }
      addressLabel.textContent = 'Indica la agencia Tealca o referencia más cercana *';
      addressInput.placeholder = 'Ej: Agencia Tealca más cercana a tu ciudad o zona';
      addressInput.required = true;
    } else {
      if (officePreview) {
        officePreview.hidden = true;
        officePreview.innerHTML = '';
      }
      addressLabel.textContent = 'Referencia o nota adicional (Opcional)';
      addressInput.placeholder = 'Opcional: puedes dejar una nota o referencia adicional';
      addressInput.required = false;
    }
  };

  const appendOfficeGroup = (label, offices) => {
    if (!modalitySelect || offices.length === 0) return;
    const group = document.createElement('optgroup');
    group.label = label;
    offices.forEach((office) => {
      const opt = document.createElement('option');
      opt.value = `TEALCA:${office.id}`;
      opt.textContent = formatOfficeLabel(office);
      opt.dataset.officeId = String(office.id);
      opt.dataset.label = formatOfficeLabel(office);
      opt.dataset.direccion = office.direccion || '';
      opt.dataset.horario = office.horario || '';
      group.appendChild(opt);
    });
    modalitySelect.appendChild(group);
  };

  const syncDeliveryModalities = (selectedState, selectedCity = '') => {
    if (!modalitySelect) return;
    const previousValue = modalitySelect.value;
    modalitySelect.innerHTML = '';

    if (!selectedState) {
      const optWait = document.createElement('option');
      optWait.value = '';
      optWait.textContent = '-- Primero elige tu Estado --';
      modalitySelect.appendChild(optWait);
      modalitySelect.disabled = true;
      updateAddressPrompt();
      return;
    }

    const catalog = window.TEALCA_OFFICES_BY_STATE || {};
    const stateOffices = Array.isArray(catalog[selectedState]) ? catalog[selectedState] : [];

    modalitySelect.disabled = false;
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = '-- Elige tu taquilla Tealca --';
    modalitySelect.appendChild(placeholder);

    if (stateOffices.length > 0) {
      const cityKey =
        selectedCity && selectedCity !== 'Otra ciudad...' ? normalizeLookup(selectedCity) : '';
      if (cityKey) {
        const matchingCity = stateOffices.filter((o) => {
          const officeCity = normalizeLookup(o.ciudad);
          return officeCity === cityKey || officeCity.includes(cityKey) || cityKey.includes(officeCity);
        });
        const otherOffices = stateOffices.filter((o) => !matchingCity.includes(o));
        if (matchingCity.length > 0) {
          appendOfficeGroup(`Sedes Tealca en ${selectedCity}`, matchingCity);
          appendOfficeGroup(`Otras sedes en ${selectedState}`, otherOffices);
        } else {
          appendOfficeGroup(`Sedes en ${selectedState}`, stateOffices);
        }
      } else {
        appendOfficeGroup(`Sedes en ${selectedState}`, stateOffices);
      }
    } else {
      const optCoord = document.createElement('option');
      optCoord.value = '__OTRA_TEALCA__';
      optCoord.textContent = 'Retiro en agencia Tealca (coordinar sucursal más cercana)';
      modalitySelect.appendChild(optCoord);
    }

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
    setFieldError('modalidad', '');
    toggleOtherCity();
    syncDeliveryModalities(selectedState, '');
  });

  if (modalitySelect) {
    modalitySelect.addEventListener('change', () => {
      setFieldError('modalidad', '');
      updateAddressPrompt();
    });
    syncDeliveryModalities('', '');
  }

  citySelect.addEventListener('change', () => {
    setFieldError('ciudad', '');
    toggleOtherCity();
    syncDeliveryModalities(stateSelect.value, citySelect.value);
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
        setFieldError('stock', '');
        updatePricingUI();
      }
    });
    const radio = card.querySelector('input[type="radio"]');
    if (radio) {
      radio.addEventListener('change', () => {
        if (radio.checked && card.dataset.offerId && AMDA_CONFIG.offers[card.dataset.offerId]) {
          selectedOfferId = card.dataset.offerId;
          setFieldError('stock', '');
          updatePricingUI();
        }
      });
    }
  });

  if (bumpCheck) {
    bumpCheck.addEventListener('change', () => {
      orderBumpSelected = bumpCheck.checked;
      setFieldError('stock', '');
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
  const rawModalidad = (form.modalidad.value || '').trim();
  const selectedOption = form.modalidad.options[form.modalidad.selectedIndex];
  const isTealcaOffice = rawModalidad.startsWith('TEALCA:');
  const rawDireccion = (form.direccion.value || '').trim();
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

  markError('modalidad', rawModalidad ? '' : 'Selecciona tu taquilla Tealca de retiro.');
  if (isTealcaOffice) {
    setFieldError('direccion', '');
  } else {
    markError(
      'direccion',
      rawDireccion.length >= 6
        ? ''
        : 'Indica la agencia Tealca o referencia más cercana.'
    );
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return null;
  }

  const ciudad = isOtherCity ? ciudadOtra : ciudadRaw;
  const totals = getOrderTotals();

  let modalidad = 'Retiro en agencia Tealca';
  let oficinaId = '';
  let oficinaLabel = '';
  let direccion = rawDireccion;

  if (isTealcaOffice && selectedOption) {
    modalidad = 'Retiro en agencia Tealca';
    oficinaId = selectedOption.dataset.officeId || rawModalidad.replace('TEALCA:', '');
    oficinaLabel = selectedOption.dataset.label || selectedOption.textContent || '';
    const officeDir = selectedOption.dataset.direccion || '';
    direccion = rawDireccion
      ? `${oficinaLabel} · ${rawDireccion}`
      : `${oficinaLabel}${officeDir ? ` — ${officeDir}` : ''}`;
  } else {
    modalidad = 'Retiro en agencia Tealca (coordinar sucursal)';
  }

  return {
    nombre,
    telefono,
    cedula,
    estado,
    ciudad,
    modalidad,
    oficinaId,
    oficinaLabel,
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
    `• *Taquilla / Modalidad:* ${orderData.oficinaLabel ? `${orderData.modalidad} — ${orderData.oficinaLabel} [ID ${orderData.oficinaId}]` : orderData.modalidad}`,
    `• *Dirección / Referencia:* ${orderData.direccion}`,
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
      field.addEventListener('input', () => {
        setFieldError(id, '');
        if (id === 'nombre' && field.value.trim().length >= 3) {
          fireInitiateCheckoutOnce();
        } else if (id === 'telefono' && field.value.replace(/\D/g, '').length >= 7) {
          fireInitiateCheckoutOnce();
        } else if (id === 'cedula' && field.value.replace(/\D/g, '').length >= 6) {
          fireInitiateCheckoutOnce();
        }
      });
      field.addEventListener('change', () => {
        setFieldError(id, '');
        if ((id === 'estado' || id === 'modalidad') && field.value.trim().length > 0) {
          fireInitiateCheckoutOnce();
        }
      });
    }
  );

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const orderData = validateOrderForm(form);
    if (!orderData) return;

    setFieldError('stock', '');
    if (liveStockCount !== null && liveStockCount <= 0) {
      return;
    }
    if (liveStockCount !== null && orderData.totalQty > liveStockCount) {
      const boxWord = liveStockCount === 1 ? 'caja disponible' : 'cajas disponibles';
      setFieldError(
        'stock',
        `Solo quedan ${liveStockCount} ${boxWord} en este momento. Ajusta tu pack para continuar.`
      );
      return;
    }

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

/**
 * Aplica el modo inteligente de inventario DroPanas en el Hero, formulario y botón de compra.
 */
function applySmartStockState(stock) {
  const count = Math.max(0, Math.floor(Number(stock)));
  if (!Number.isFinite(count)) return;
  liveStockCount = count;

  const threshold = Number(AMDA_CONFIG.lowStockThreshold || 20);
  const heroPill = document.getElementById('hero-stock-pill');
  const heroText = document.getElementById('hero-stock-text');
  const orderBanner = document.getElementById('order-stock-banner');
  const orderText = document.getElementById('order-stock-text');
  const soldOutPanel = document.getElementById('sold-out-panel');
  const bundleList = document.querySelector('.bundle-list');
  const selectedPackBox = document.querySelector('.selected-pack-box');
  const form = document.getElementById('cod-order-form');
  const submitBtn = document.getElementById('btn-confirm-order');
  const soldOutWaBtn = document.getElementById('sold-out-wa-btn');
  const restockHref =
    soldOutWaBtn?.getAttribute('href') ||
    `https://wa.me/${AMDA_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      'Hola AMDA, vi que las tiras GuruNanda están agotadas. Avísame por favor cuando vuelva el stock.'
    )}`;

  const setVariant = (el, variant) => {
    if (!el) return;
    el.classList.remove('is-normal', 'is-low', 'is-out');
    el.classList.add(variant);
    el.hidden = false;
  };

  if (count >= threshold) {
    setVariant(heroPill, 'is-normal');
    if (heroText) heroText.textContent = `En stock · ${count} disponibles`;
    setVariant(orderBanner, 'is-normal');
    if (orderText) {
      orderText.textContent = `Disponible ahora · ${count} cajas en bodega Caracas · Despacho inmediato`;
    }
    return;
  }

  if (count > 0) {
    const unitWord = count === 1 ? 'caja' : 'cajas';
    setVariant(heroPill, 'is-low');
    if (heroText) heroText.textContent = `¡Últimas ${count} ${unitWord} disponibles!`;
    setVariant(orderBanner, 'is-low');
    if (orderText) {
      orderText.textContent = `¡Quedan solo ${count} ${unitWord} en bodega Caracas! Pide hoy antes de que se agote.`;
    }
    return;
  }

  // Stock en 0: bloquea el checkout y redirige a aviso por WhatsApp
  setVariant(heroPill, 'is-out');
  if (heroText) heroText.textContent = 'Agotado temporalmente';
  setVariant(orderBanner, 'is-out');
  if (orderText) orderText.textContent = 'Agotado temporalmente en bodega Caracas';

  if (soldOutPanel) soldOutPanel.hidden = false;
  if (bundleList) bundleList.hidden = true;
  if (selectedPackBox) selectedPackBox.hidden = true;
  if (form) form.hidden = true;
  if (submitBtn) submitBtn.disabled = true;

  const heroCta = document.querySelector('.hero .btn-primary');
  if (heroCta) {
    heroCta.textContent = 'Avísame por WhatsApp cuando vuelva el stock';
    heroCta.setAttribute('href', restockHref);
    heroCta.setAttribute('target', '_blank');
    heroCta.setAttribute('rel', 'noopener');
  }

  const headerCta = document.querySelector('.header-cta');
  if (headerCta) {
    headerCta.textContent = 'Avísame por WhatsApp';
    headerCta.setAttribute('href', restockHref);
    headerCta.setAttribute('target', '_blank');
    headerCta.setAttribute('rel', 'noopener');
  }

  const stickyBtn = document.getElementById('sticky-cta-btn');
  if (stickyBtn) {
    stickyBtn.textContent = 'Avísame';
    stickyBtn.setAttribute('href', restockHref);
    stickyBtn.setAttribute('target', '_blank');
    stickyBtn.setAttribute('rel', 'noopener');
  }

  const stickyPrice = document.getElementById('sticky-cta-price');
  if (stickyPrice) {
    stickyPrice.textContent = 'Agotado temporalmente';
  }
}

/**
 * Consulta el endpoint seguro /api/stock (Cloudflare Pages Function).
 * Falla de forma silenciosa para no bloquear nunca el formulario si la API no responde.
 */
async function initLiveStock() {
  const endpoint = (AMDA_CONFIG.stockApiUrl || '').trim();
  if (!endpoint) return;

  try {
    const res = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) return;
    const data = await res.json();
    if (data?.ok === true && typeof data.stock === 'number' && Number.isFinite(data.stock)) {
      applySmartStockState(data.stock);
    }
  } catch {
    // Silencioso: el checkout normal sigue funcionando si no hay conexión o aún no se configura el secreto.
  }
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
  initLiveStock();
});
