 
                      /* ---- commandes  ---- */
 /* ---- Catalogue data ---- */
  const catalog = {
    'vêtements': [
      { icon: '🧥', name: 'Cardigan Bohème',   desc: 'Cardigan long au crochet, style bohème chic',       price: '85 000 FCFA' },
      { icon: '👚', name: "Top Filet d'Été",   desc: 'Top léger en point filet, personnalisable',           price: '45 000 FCFA' },
      { icon: '🧣', name: 'Poncho Élégant',    desc: 'Poncho en laine douce, chaud et élégant',             price: '60 000 FCFA' },
    ],
    'accessoires': [
      { icon: '👜', name: 'Sac Tote Bohème',        desc: 'Grand sac en coton naturel, robuste et stylé',  price: '35 000 FCFA' },
      { icon: '🎩', name: 'Bonnet Tendance',         desc: 'Bonnet en laine mérinos, disponible en 8 coloris', price: '18 000 FCFA' },
      { icon: '💼', name: 'Mini Sac Bandoulière',    desc: 'Petit sac élégant pour vos sorties',            price: '28 000 FCFA' },
    ],
    'personnalisée': [
      { icon: '🎨', name: 'Création Sur Mesure',  desc: 'Votre vision, notre savoir-faire. Modèle, couleur, taille au choix', price: 'Sur devis' },
      { icon: '💝', name: 'Cadeau Personnalisé',  desc: 'Pièce unique avec message brodé ou couleur spéciale',                price: 'Sur devis' },
    ],
  };

  /* ---- State ---- */
  const state = { category: '', model: '', price: '' };

  /* ---- Step navigation ---- */
  function nextStep(step) {
    if (step === 2 && !state.category) { alert('Veuillez sélectionner une catégorie.'); return; }
    if (step === 3 && !state.model)    { alert('Veuillez choisir un modèle.'); return; }
    if (step === 4) {
      const prenom = document.getElementById('prenom').value.trim();
      const tel    = document.getElementById('tel').value.trim();
      if (!prenom || !tel) { alert('Veuillez renseigner votre prénom et votre numéro de téléphone.'); return; }
      fillSummary(prenom, tel);
    }

    /* hide all panels */
    document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
    /* show target panel */
    document.getElementById('panel' + step).classList.add('active');

    /* update step indicators */
    document.querySelectorAll('.step').forEach((s, i) => {
      s.classList.remove('active', 'done');
      if (i + 1 === step)      s.classList.add('active');
      else if (i + 1 < step)  s.classList.add('done');
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---- Category selection ---- */
  function selectCategory(el, cat) {
    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    state.category = cat;

    /* Build product options for step 2 */
    const items = catalog[cat] || [];
    document.getElementById('productOptions').innerHTML = items.map(p => `
      <div class="product-option" onclick="selectProduct(this, '${p.name}', '${p.price}')">
        <div class="opt-icon">${p.icon}</div>
        <div class="opt-info">
          <h4>${p.name}</h4>
          <p>${p.desc}</p>
        </div>
        <div class="opt-price">${p.price}</div>
        <div class="radio-dot"></div>
      </div>
    `).join('');

    /* Reset model selection */
    state.model = '';
    state.price = '';
  }

  /* ---- Product selection ---- */
  function selectProduct(el, name, price) {
    document.querySelectorAll('.product-option').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
    state.model = name;
    state.price = price;
  }

  /* ---- Color toggle ---- */
  function toggleColor(el) {
    el.classList.toggle('selected');
  }

  /* ---- Size selection ---- */
  function selectSize(el) {
    document.querySelectorAll('.size-btn').forEach(s => s.classList.remove('selected'));
    el.classList.add('selected');
  }

  /* ---- Fill summary ---- */
  function fillSummary(prenom, tel) {
    const nom    = document.getElementById('nom').value.trim();
    const email  = document.getElementById('email').value.trim();
    const size   = document.querySelector('.size-btn.selected');

    document.getElementById('sum-cat').textContent     = state.category.charAt(0).toUpperCase() + state.category.slice(1);
    document.getElementById('sum-model').textContent   = state.model;
    document.getElementById('sum-client').textContent  = prenom + (nom ? ' ' + nom : '');
    document.getElementById('sum-contact').textContent = tel + (email ? ' | ' + email : '');
    document.getElementById('sum-size').textContent    = size ? size.textContent : 'M';
    document.getElementById('sum-price').textContent   = state.price || 'Sur devis';
  }

  /* ---- Submit ---- */
  function submitOrder() {
    /* Hide all panels and steps bar */
    document.querySelectorAll('.form-panel').forEach(p => { p.style.display = 'none'; });
    document.getElementById('stepsBar').style.display = 'none';
    document.getElementById('successScreen').classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

