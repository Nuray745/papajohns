const modalBg = document.getElementById('modal-bg')
const pizza = document.getElementById('pizza')
const modal = document.getElementById('modal')
const bos = document.querySelector('#bos')
function showPizza(arg) {
    pizza.innerHTML = '';

    arg.map((item, index) => {
        pizza.innerHTML += `
            <div onclick="info(${index}, 'pizza'); infoMob(${index}, 'pizza')" class="w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div class="w-full">
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}    
showPizza(data.pizza)




const lunchList = document.getElementById('lunchlist')
function showLunch(arg) {
    lunchList.innerHTML = '';

    arg.map((item ,index)=> {
        lunchList.innerHTML += `
            <div  onclick="info(${index}, 'lunch'); infoMob(${index}, 'lunch')" class="w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between  h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}
showLunch(data.lunch)



const pizzaParty = document.getElementById('pizzapartylist')
function showParty(arg) {
    pizzaParty.innerHTML = '';

    arg.map((item,index)=> {
        pizzaParty.innerHTML += `
            <div  onclick="info(${index}, 'pizzaparty'); infoMob(${index}, 'pizzaparty')" class="w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between  h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}
showParty(data.pizzaparty)



const pasta = document.getElementById('pasta')
function showPasta(arg) {
    pasta.innerHTML = '';

    arg.map((item , index) => {
        pasta.innerHTML += `
            <div  onclick="info(${index}, 'pasta'); infoMob(${index}, 'pasta')" class="w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between  h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}
showPasta(data.pasta)



const papadiasList = document.getElementById('papadiaslist')
function showPapadias(arg) {
    papadiasList.innerHTML = '';

    arg.map((item, index)=> {
        papadiasList.innerHTML += `
            <div onclick="info(${index}, 'papadias'); infoMob(${index}, 'papadias')" class="w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between  h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}
showPapadias(data.papadias)



const salatList =  document.getElementById('salatlist')
function showSalat(arg) {
    salatList.innerHTML = '';

    arg.map((item,index) => {
        salatList.innerHTML += `
            <div  onclick="info(${index}, 'salat'); infoMob(${index}, 'salat')" class="w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between  h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}
showSalat(data.salat)



const desert = document.getElementById('desert')
function showDesert(arg) {
    desert.innerHTML = '';

    arg.map((item,index) => {
        desert.innerHTML += `
            <div  onclick="info(${index}, 'desert'); infoMob(${index}, 'desert')" class="w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between  h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}
showDesert(data.desert)


const drink = document.getElementById('drink')
function showDrink(arg) {
    drink.innerHTML = '';

    arg.map((item , index )=> {
        drink.innerHTML += `
            <div  onclick="info(${index}, 'drink'); infoMob(${index}, 'drink')" class=" w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between  h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}
showDrink(data.drink)




const sous = document.getElementById('sous')
function showSous(arg) {
    sous.innerHTML = '';

    arg.map((item,index) => {
        sous.innerHTML += `
            <div  onclick="info(${index}, 'souses'); infoMob(${index}, 'souses')" class=" w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between  h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}
showSous(data.souses)


const kamlist = document.getElementById('kamlist')
function showKam(arg) {
    kamlist.innerHTML = '';

    arg.map(item => {
        kamlist.innerHTML += `
            <div  class=" w-full h-85 bg-white mb-[20px] rounded-lg shadow-none relative group transition hover:shadow-[0_6px_10px_-2px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-visible">
                <div>
                    <img src="${item.img}" alt="${item.title}" class="w-full h-37 object-cover rounded-[10px]">
                    <div class="p-3 flex flex-col justify-between  h-[150px]"> 
                        <div>
                            <h2 class="text-sm font-bold">${item.title}</h2>
                            <p class="text-gray-600 text-[14px]">${item.composition}</p>
                        </div>
                        <p class="text-base font-semibold mt-1">${item.price} AZN</p>
                    </div>
                </div>
                <div class="mb-[50px] text-center">
                    <button class="w-auto mx-auto bg-[#CFEB0B] border-1 border-black text-black font-semibold pt-[5px] pb-[5px] pr-[30px] pl-[30px] text-sm rounded-[20px] opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
                        SƏBƏTƏ ƏLAVƏ ET
                    </button>
                </div>
            </div>`;
    });
}
showKam(data.kampaniyalar)

let counterValue = 1;
let unitPrice = 0;    
let currentItemId = ''; 
function info(index, type) {
    const item = data[type][index];

    let variationHTML = '';
    item.variations.forEach((variation) => {
        variationHTML += 
            `<div onclick="selectVariation(${variation.price}, '${item.id}')" class="border-1 border-gray-400 p-2 w-[300px]  rounded-xl mb-2 cursor-pointer hover:bg-gray-100">
                <p class="text-sm font-semibold">${variation.size}</p>
                <p class="text-xs text-gray-500">${variation.type} xəmir</p>
                <p class="text-sm font-bold">${variation.price} AZN</p>
            </div>`;
    });

    let kod = '';

    if (type === 'pizza') {
        kod = `
            <div class="overflow-y-auto max-h-[80vh] px-6 py-8 pb-[140px]" id="item-${item.id}">
              <div class="flex gap-6">
                  <div>
                      <img class="w-[300px] h-[170px] rounded-2xl mb-4" src="${item.img}" />
                      <p class="font-bold text-[28px] mb-2">${item.title}</p>
                      <p class="text-[#706f6d] pb-3 mb-4">${item.composition}</p>
                  </div>
                  <div>
                      <h3 class="font-extrabold text-lg mb-2">Ölçü Seç <span class="text-green-800">(Mutleq)</span></h3>
                      ${variationHTML}
                  </div>
              </div>
            </div>

            <div class="fixed bottom-0 left-0 w-full bg-white border-t border-gray-400 flex items-center justify-end gap-6 px-6 py-4 z-50 rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                <p class="text-green-800 font-extrabold text-xl">
                    <span id="totalPrice-${item.id}">${unitPrice} AZN</span>
                </p>
                <div class="flex items-center gap-2 text-green-800 font-extrabold">
                    <button onclick="updateCounter(-1, '${item.id}')"><i class="bi bi-dash-circle text-2xl"></i></button>
                    <span id="counter-${item.id}" class="text-lg">${counterValue}</span>
                    <button onclick="updateCounter(1, '${item.id}')"><i class="bi bi-plus-circle text-2xl"></i></button>
                </div>
               <button onclick="addToCart('${item.id}', '${item.title}', ${unitPrice || item.price}, ${counterValue}); toggleModal(${unitPrice}, '${item.id}')"
                    class="bg-[#CFEB0B] border border-black text-black px-6 py-3 rounded-2xl text-sm font-semibold">
                    SƏBƏTƏ ƏLAVƏ ET <i class="bi bi-arrow-right"></i>
                </button>

            </div>`;
    } else {
        kod = `
            <div class="relative w-full h-full mx-auto px-6 py-8" id="item-${item.id}">
                <img class="w-[500px] h-[350px] mx-auto rounded-xl mb-4" src="${item.img}" />
                <p class="font-bold text-xl mb-2 ml-[330px] ">${item.title}</p>
                <p class="text-[#706f6d] pb-3 mb-4 ml-[330px]">${item.composition}</p>
                <div class="mt-4 flex items-center justify-center gap-20">
                    <p class="font-extrabold text-[25px] text-green-800 m-0 leading-none">
                        <span id="totalPrice-${item.id}">${unitPrice}.00 AZN</span>
                    </p>
                    <div class="flex items-center gap-1 text-green-800 font-extrabold">
                        <button onclick="updateCounter(-1, '${item.id}')"><i class="bi bi-dash-circle text-xl"></i></button>
                        <span id="counter-${item.id}" class="mx-2 text-lg text-[20px]">${counterValue}</span>
                        <button onclick="updateCounter(1, '${item.id}')"><i class="bi bi-plus-circle text-xl"></i></button>
                    </div>
                   <button onclick="addToCart('${item.id}', '${item.title}', ${unitPrice || item.price}, ${counterValue}); toggleModal(${unitPrice}, '${item.id}')"
                        class="bg-[#CFEB0B] border-1 border-black text-black px-[25px] py-[15px] rounded-[20px]">
                        Səbətə əlavə et <i class="bi bi-arrow-right"></i>
                    </button>

                </div>
            </div>`;
    }
    

    modal.innerHTML = 
        `<button onclick="toggleModal(${Number(item.price)}, '${item.id}')" class="absolute top-4 right-4 text-black text-2xl font-bold z-10">&times;</button>
        ${kod}`;

    modal.classList.remove('hidden');
    modalBg.classList.remove('hidden');
    flag = true;

    setUnitPrice(Number(item.price), item.id);
    counterValue = 1;
    document.getElementById(`counter-${item.id}`).innerText = counterValue;
    currentItemId = item.id;
}

function setUnitPrice(price, itemId) {
    unitPrice = price;
    counterValue = 1;
    updateTotalPrice(itemId);
}

function selectVariation(price, id) {
    counterValue = 1;
    document.getElementById(`counter-${id}`).innerText = counterValue;
    unitPrice = price;
    updateTotalPrice(id);
}

function updateCounter(amount, itemId) {
    counterValue = Math.max(1, counterValue + amount);
    document.getElementById(`counter-${itemId}`).innerText = counterValue;
    updateTotalPrice(itemId);
}

function updateTotalPrice(itemId) {
    const totalPrice = counterValue * unitPrice;
    document.getElementById(`totalPrice-${itemId}`).innerText = `${totalPrice} AZN`;
} 
 


function toggle() {
    const menu = document.getElementById("hamburger");
    const openIcon = document.getElementById("menu-open");
    const closeIcon = document.getElementById("menu-close");

    menu.classList.toggle("active");
    openIcon.classList.toggle("hidden");
    closeIcon.classList.toggle("hidden");
}



let cartCount = 0;  
let cartTotal = 0;

function addToCart(id, title) {
    let bos = document.getElementById('bos');
    if (bos) {
        bos.remove();
    }

    let say = parseInt(document.getElementById(`counter-${id}`).innerText);
    let qiymetMetni = document.getElementById(`totalPrice-${id}`).innerText;
    let qiymet = parseFloat(qiymetMetni.replace(' AZN', ''));

    let mehsullar = document.getElementById('mehsullar');
    let mehsul = document.getElementById(`cart-item-${id}`);

    let bottomCartCount = document.getElementById('cartCount');
    let bottomCartTotal = document.getElementById('cartTotal');

    if (mehsul) {
        let sayElem = mehsul.querySelector('.cart-count');
        let qiymetElem = mehsul.querySelector('.cart-price');
        sayElem.innerText = parseInt(sayElem.innerText) + say;
        qiymetElem.innerText = (parseFloat(qiymetElem.innerText) + qiymet).toFixed(2);
        yekunuGoster();
        return;
    }

    let yeni = `
        <div id="cart-item-${id}" class="flex justify-between items-center w-full border-b py-2 text-black">
            <div>
                <p class="font-semibold">${title}</p>
                <p class="text-sm text-gray-500"><span class="cart-count">${say}</span> ədəd</p>
            </div>
            <div class="flex items-center gap-4">
                <p class="font-bold cart-price">${qiymet.toFixed(2)}</p>
                <button onclick="Sil('${id}')" class="text-black text-xl">
                    <i class="bi bi-x-lg"></i>
                </button>
            </div>
        </div>
    `;

    mehsullar.innerHTML += yeni;

    let currentCartCount = parseInt(bottomCartCount.innerText);
    bottomCartCount.innerText = currentCartCount + say;

    let currentCartTotal = parseFloat(bottomCartTotal.innerText.replace(' AZN', ''));
    bottomCartTotal.innerText = (currentCartTotal + qiymet).toFixed(2) + ' AZN';

    mehsullar.classList.remove('overflow-y-hidden');
    mehsullar.classList.add('overflow-y-auto');

    yekunuGoster();
    showBottomCart();
}


function Sil(id) {
    let mehsul = document.getElementById(`cart-item-${id}`);
    if (mehsul) {
        let sayElem = mehsul.querySelector('.cart-count');
        let qiymetElem = mehsul.querySelector('.cart-price');
        let say = parseInt(sayElem.innerText);
        let qiymet = parseFloat(qiymetElem.innerText);

        mehsul.remove();

        cartCount -= say;
        cartTotal -= qiymet;

        updateBottomCart();  
    }

    let mehsullar = document.getElementById('mehsullar');
    let qalanlar = document.querySelectorAll('[id^="cart-item-"]');

    if (qalanlar.length === 0) {
        mehsullar.innerHTML = `
            <div id="bos" class="flex flex-col justify-center items-center">
                <i class="bi bi-cart text-[70px]"></i>
                <div class="text-center">Səbətiniz boşdur</div>
            </div>
        `;
        mehsullar.classList.remove('overflow-y-auto');
        mehsullar.classList.add('overflow-y-hidden');
    }

    yekunuGoster();
}

function updateBottomCart() {
    document.getElementById('cartCount').innerText = cartCount;
    document.getElementById('cartTotal').innerText = `${cartTotal.toFixed(2)} AZN`;
}

function yekunuGoster() {
    let items = document.querySelectorAll('[id^="cart-item-"]');
    let yekun = 0;

    items.forEach(item => {
        let qiymetElem = item.querySelector('.cart-price');
        yekun += parseFloat(qiymetElem.innerText);
    });

    let div = document.getElementById('yekun');

    if (items.length === 0) {
        div.classList.add('hidden');
        div.innerText = '';
        return;
    }

    div.classList.remove('hidden');
    div.innerText = `Yekun qiymət: ${yekun.toFixed(2)} AZN`;
}





function toggleModal(price, itemId){
    console.log(price, itemId);
    
    setUnitPrice(price, itemId)
    modal.classList.toggle('hidden')
    modalBg.classList.toggle('hidden')
    flag = false
} 
   

function infoMob(index, type) {
    const item = data[type][index];
    let unitPrice = item.price;
    let counterValue = 1;

    let variationHTML = '';
    item.variations.forEach((variation) => {
        variationHTML += 
            `<div onclick="selectVariation(${variation.price}, '${item.id}')" class="border-1 border-gray-400 p-2 w-[300px] rounded-xl mb-2 cursor-pointer hover:bg-gray-100">
                <p class="text-sm font-semibold">${variation.size}</p>
                <p class="text-xs text-gray-500">${variation.type} xəmir</p>
                <p class="text-sm font-bold">${variation.price} AZN</p>
            </div>`;
    });

    let kod = ''
    kod = `
        <div class="overflow-y-auto max-h-[80vh] px-6 py-8 pb-[140px]" id="item-${item.id}">
            <div>
                <div>
                    <img class="w-[400px] h-[230px] rounded-2xl mb-4" src="${item.img}" />
                    <p class="font-bold text-[28px] text-black mb-2">${item.title}</p>
                    <p class="text-[#706f6d] pb-3 mb-4">${item.composition}</p>
                </div>
                <div>
                    ${variationHTML}
                </div>
            </div>
        </div>
        <div class="fixed bottom-0 left-0 w-full bg-white border-t border-gray-400 flex items-center justify-end gap-6 px-6 py-4 z-50 rounded-t-2xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            <p class="text-green-800 font-extrabold text-xl">
                <span id="totalPrice-${item.id}">${unitPrice} AZN</span>
            </p>
            <div class="flex items-center gap-2 text-green-800 font-extrabold">
                <button onclick="updateCounter(-1, '${item.id}')"><i class="bi bi-dash-circle text-2xl"></i></button>
                <span id="counter-${item.id}" class="text-lg">${counterValue}</span>
                <button onclick="updateCounter(1, '${item.id}')"><i class="bi bi-plus-circle text-2xl"></i></button>
            </div>
            <button onclick="addToCart('${item.id}', '${item.title}', ${unitPrice}, ${counterValue}); toggleModal(${unitPrice}, '${item.id}'); closeMob();"
                class="bg-[#CFEB0B] border border-black text-black px-6 py-3 rounded-2xl text-sm font-semibold">
                SƏBƏTƏ ƏLAVƏ ET <i class="bi bi-arrow-right"></i>
            </button>
        </div>
    `;

    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.innerHTML = `
        <button onclick="closeMob();" class="close-btn">X</button>
        ${kod}
    `;
}

function toggleMob() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.remove('hidden'); 
}

function closeMob() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.add('hidden'); 
}

function showBottomCart() {
    const bottomCart = document.getElementById('bottomCart');
    bottomCart.classList.remove('hidden');
}

function toggleMobBasket() {
    const sendEl = document.getElementById('sendEl');
    sendEl.classList.toggle('hidden');
}

function closeMobBasket() {
    const sendEl = document.getElementById('sendEl');
    sendEl.classList.add('hidden');
}






