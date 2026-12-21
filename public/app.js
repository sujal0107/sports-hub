const $ = selector => document.querySelector(selector);
const paths = {
  search:'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0ZM15 15l6 6',
  bag:'M4 7h16l1 14H3Z M9 9V6a3 3 0 0 1 6 0v3',
  pin:'M19 10q0 5-7 12Q5 15 5 10a7 7 0 0 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  down:'M12 3v17m-7-7 7 7 7-7',
  close:'M5 5l14 14M5 19 19 5',
  chat:'M21 12a9 9 0 0 1-13 8l-5 1 1-5A9 9 0 1 1 21 12Z M8 8q0 7 8 8M8 8l2 2m4 4 2 2',
  plus:'M4 12h16M12 4v16', minus:'M4 12h16'
};
const icon = key => `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));

const whatsapp = text => 'https://api.whatsapp.com/send?phone=919150702233&text='+encodeURIComponent(text);
const requestPrice = 'Please share price and availability.';
const sizes = products.map(()=> 'M');
const order = i => whatsapp(`Hi SPORTS HUB I want to order ${products[i].name} Size ${sizes[i]}. ${requestPrice}`);
const grid = $('#grid'), input = $('input'), drawer = $('dialog');
let category = 'All';
const bag = [];

function card(product,i) {
  return `<article data-index="${i}">
    <div class="tile"><b>${product.sport}</b>${jersey(product,'kit'+i)}<small>DEMO VISUAL · YOUR PHOTO ON LAUNCH</small></div>
    <h2>${product.name}</h2>
    <div class="price">ASK PRICE ON WHATSAPP</div>
    <div class="sizes" role="group" aria-label="Size for ${product.name}">
      ${['S','M','L','XL','XXL'].map(s=>`<button aria-pressed="${sizes[i]===s}">${s}</button>`).join('')}
    </div>
    <a class="cta" href="${order(i)}" target="_blank" rel="noopener">${icon('chat')}Order on WhatsApp</a>
    <button class="add">${icon('plus')} Add to Bag</button>
  </article>`;
}

function render() {
  const query = input.value.toLowerCase().trim();
  const matches = (name,sport) => (category==='All'||category===sport) && (name+' '+sport).toLowerCase().includes(query);
  const cards = [];
  products.forEach((p,i)=>{ if(matches(p.name,p.sport)) cards.push(card(p,i)); });
  $('#total').textContent = cards.length+' KIT'+(cards.length===1?'':'S');
  if(matches('Cricket & Custom Team Kits','Cricket')) cards.push(`
    <aside><h2>Cricket &amp; Custom Team Kits</h2>
    <a class="cta" target="_blank" rel="noopener" href="${whatsapp('Hi SPORTS HUB I want to enquire about cricket or custom team kits. '+requestPrice)}">${icon('chat')}Enquire on WhatsApp</a></aside>`);
  grid.innerHTML = cards.join('') || '<p>No kits found. Try another search or category.</p>';
}

for (const label of ['All','Football','F1','Cricket','Basketball']) {
  const tab = document.createElement('button');
  tab.textContent = label;
  tab.setAttribute('aria-pressed',label===category);
  tab.onclick = ()=>{
    $('#tabs [aria-pressed=true]').setAttribute('aria-pressed',false);
    category = label;
    tab.setAttribute('aria-pressed',true);
    tab.scrollIntoView({block:'nearest',inline:'nearest'});
    render();
    grid.scrollIntoView();
  };
  $('#tabs').append(tab);
}
$('#toggle').onclick = ()=>{
  const search = $('#search');
  search.hidden = !search.hidden;
  $('#toggle').setAttribute('aria-expanded',!search.hidden);
  document.body.classList.toggle('searching',!search.hidden);
  if(search.hidden) {
    input.value = '';
    render();
    $('#toggle').focus();
  } else input.focus();
};
input.oninput = ()=>{render(); grid.scrollIntoView()};
input.onkeydown = e=>{if(e.key==='Escape') $('#toggle').click()};

grid.onclick = e=>{
  const button = e.target.closest('button');
  if(!button) return;
  const article = button.closest('article');
  const i = Number(article.dataset.index);
  if(button.closest('.sizes')) {
    article.querySelector('[aria-pressed=true]').setAttribute('aria-pressed',false);
    sizes[i] = button.textContent;
    button.setAttribute('aria-pressed',true);
    article.querySelector('a').href = order(i);
    return;
  }
  const size = sizes[i];
  const line = bag.find(item=>item.i===i && item.size===size);
  if(line) line.qty++;
  else bag.push({i,size,qty:1});
  renderBag();
  drawer.showModal();
};

function renderBag(){
  $('#count').textContent = bag.reduce((n,item)=>n+item.qty,0);
  $('#items').innerHTML = bag.map(({i,size,qty},j)=>`
    <section class="line" data-line="${j}">
      ${jersey(products[i],'line'+j)}
      <div><h2>${products[i].name}</h2>Size ${size}
        <div class="row">
          <button aria-label="Decrease quantity" data-step="-1" ${qty===1?'disabled':''}>${icon('minus')}</button>
          ${qty}
          <button aria-label="Increase quantity" data-step="1">${icon('plus')}</button>
          <button class="remove">Remove</button>
        </div>
      </div>
    </section>`).join('') || '<p>Your bag is empty.</p>';
  $('#checkout').hidden = !bag.length;
  const lines = bag.map(({i,size,qty})=>`${qty} × ${products[i].name} — Size ${size}`);
  $('#checkout a').href = whatsapp(['Hi SPORTS HUB I want to order',...lines,'',requestPrice].join('\n'));
}
$('#items').onclick = e=>{
  const button = e.target.closest('button');
  if(!button) return;
  const j = Number(button.closest('section').dataset.line);
  if(button.dataset.step) bag[j].qty += Number(button.dataset.step);
  else bag.splice(j,1);
  renderBag();
  const next = $(`[data-line="${j}"] [data-step="${button.dataset.step}"]:enabled`);
  (next || $('#closeBag')).focus({preventScroll:true});
};
$('#openBag').onclick = ()=>drawer.showModal();
$('#closeBag').onclick = ()=>drawer.close();
drawer.onclick = e=>{if(e.clientX<drawer.getBoundingClientRect().left) drawer.close()};
render();
renderBag();
