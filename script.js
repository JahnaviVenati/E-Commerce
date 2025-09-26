let slideIndex=0;
const slides=document.querySelectorAll('.slide');
const dots=document.querySelectorAll('.dot');
function showSlide(n){
  slides.forEach(s=>s.classList.remove('active'));
  dots.forEach(d=>d.classList.remove('active'));
  slides[n].classList.add('active');
  dots[n].classList.add('active');
  slideIndex=n;
}
function nextSlide(){slideIndex=(slideIndex+1)%slides.length;showSlide(slideIndex);}
function prevSlide(){slideIndex=(slideIndex-1+slides.length)%slides.length;showSlide(slideIndex);}
document.getElementById('next').onclick=nextSlide;
document.getElementById('prev').onclick=prevSlide;
dots.forEach(d=>d.onclick=()=>showSlide(parseInt(d.getAttribute('data-index'))));
setInterval(nextSlide,7000);

// Products (3 rows x 4 columns)
const products=[
  {name:'Leather Jacket',price:'$120',desc:'Stylish and durable leather jacket.',img:'jacket.jpg'},
  {name:'Sneakers',price:'$80',desc:'Comfortable sneakers.',img:'sneakers.jpg'},
  {name:'Handbag',price:'$95',desc:'Elegant handbag.',img:'handbag.jpg'},
  {name:'Smartwatch',price:'$150',desc:'Track fitness.',img:'touchwatch.jpg'},
  {name:'Sunglasses',price:'$45',desc:'UV protected sunglasses.',img:'glasses.jpg'},
  {name:'Headphones',price:'$60',desc:'Noise-cancelling headphones.',img:'headphone.jpeg'},
  {name:'Backpack',price:'$70',desc:'Durable backpack.',img:'bag.jpg'},
  {name:'Casual Shirt',price:'$40',desc:'Comfortable cotton shirt.',img:'shirt.jpg'},
  {name:'Formal Shoes',price:'$100',desc:'Classic leather shoes.',img:'shoe.jpg'},
  {name:'Wrist Watch',price:'$90',desc:'Elegant wrist watch.',img:'wristwatch.jpeg'},
  {name:'Perfume',price:'$55',desc:'Long-lasting fragrance.',img:'perfume.webp'},
  {name:'Wallet',price:'$30',desc:'Compact leather wallet.',img:'wallet.webp'}
];
const grid=document.getElementById('productGrid');
products.forEach(p=>{
  const div=document.createElement('div');
  div.className='product';
  div.innerHTML=`<img src="${p.img}" alt="${p.name}"><h4>${p.name}</h4><p>${p.price}</p><p class="desc">${p.desc}</p>`;
  div.onclick=()=>openModal(p);
  grid.appendChild(div);
});

// Modal
const modal=document.getElementById('modal');
const closeModal=document.getElementById('closeModal');
function openModal(p){
  document.getElementById('modalImg').src=p.img;
  document.getElementById('modalTitle').textContent=p.name;
  document.getElementById('modalPrice').textContent=p.price;
  document.getElementById('modalDesc').textContent=p.desc;
  modal.style.display='flex';
}
closeModal.onclick=()=>modal.style.display='none';
window.onclick=e=>{if(e.target===modal) modal.style.display='none';}

// Feedback (8 items, 2 rows x 4 columns)
const feedbacks=[
  {img:'np.jpg',name:'Sarah J.',stars:5,text:'Amazing quality and timely service!',product:'Leather Jacket'},
  {img:'np.jpg',name:'Mark T.',stars:4,text:'Great collection and smooth shopping experience!',product:'Sneakers'},
  {img:'np.jpg',name:'Linda P.',stars:5,text:'I love the fast shipping and packaging.',product:'Handbag'},
  {img:'np.jpg',name:'Ahmed R.',stars:4,text:'Best prices compared to other sites.',product:'Smartwatch'},
  {img:'np.jpg',name:'Jessica K.',stars:5,text:'Customer support is super helpful!',product:'Sunglasses'},
  {img:'np.jpg',name:'David L.',stars:4,text:'Highly recommend this store for quality products.',product:'Headphones'},
  {img:'np.jpg',name:'Ananya B.',stars:5,text:'Shopping here feels effortless and safe.',product:'Backpack'},
  {img:'np.jpg',name:'Carlos M.',stars:4,text:'Will definitely shop again!',product:'Casual Shirt'}
];
const feedbackGrid=document.getElementById('feedbackGrid');
feedbacks.forEach(f=>{
  const div=document.createElement('div');
  div.className='feedback-card';
  let stars='';
  for(let i=0;i<f.stars;i++){stars+='★';}
  div.innerHTML=`<img src="${f.img}" alt="${f.name}"><div class="feedback-info"><h4>${f.name}</h4><div class="stars">${stars}</div><p><strong>Product:</strong> ${f.product}</p><p>${f.text}</p></div>`;
  feedbackGrid.appendChild(div);
});

// Contact Form
const contactForm=document.getElementById('contactForm');
const formMsg=document.getElementById('formMsg');
contactForm.addEventListener('submit',function(e){
  e.preventDefault();
  const name=this.querySelector('input[type="text"]').value.trim();
  const email=this.querySelector('input[type="email"]').value.trim();
  const message=this.querySelector('textarea').value.trim();
  if(!name||!email||!message){showFormMessage('Please fill in all fields.','error');return;}
  showFormMessage('Thank you! Your message has been sent.','success');
  this.reset();
});
function showFormMessage(text,type){
  formMsg.textContent=text;
  formMsg.style.background=(type==='success')?'#155724':'#721c24';
  formMsg.style.color='#fff';
  clearTimeout(formMsg._hidetimer);
  formMsg._hidetimer=setTimeout(()=>{formMsg.textContent='';formMsg.style.background='';},4000);
}