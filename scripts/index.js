let bagItems;
onLoad();

function onLoad() {
  let bagItemsStr = localStorage.getItem('bagItems');
  bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
  displayItemsOnHomePage();
  displayBagIcon();
}

function addToBag(itemId) {
  bagItems.push(itemId);
  localStorage.setItem('bagItems', JSON.stringify(bagItems));
  displayBagIcon();
}

function displayBagIcon() {
  let bagItemCountElement = document.querySelector('.bag-item-count');
  if (bagItems.length > 0) {
    console.log('I am here');
    bagItemCountElement.style.visibility = 'visible';
    bagItemCountElement.innerText = bagItems.length;
  } else {
    bagItemCountElement.style.visibility = 'hidden';
  }
}

function displayItemsOnHomePage() {
  let itemsContainerElement = document.querySelector('.items-container');
  if (!itemsContainerElement) {
    return;
  }
  let innerHtml = '';
  items.forEach(item => {
    innerHtml += `
    <div class="item-container">
      <img class="item-image" src="${item.image}" alt="item image">
      <div class="rating">
          ${item.rating.stars} ⭐ | ${item.rating.count}
      </div>
      <div class="company-name">${item.company}</div>
      <div class="item-name">${item.item_name}</div>
      <div class="price">
          <span class="current-price">Rs ${item.current_price}</span>
          <span class="original-price">Rs ${item.original_price}</span>
          <span class="discount">(${item.discount_percentage}% OFF)</span>
      </div>
      <button class="btn-add-bag" onclick="addToBag(${item.id})">Add to Bag</button>
    </div>`
  });
  itemsContainerElement.innerHTML = innerHtml;
}

// const navbar =document.querySelector('.header');
// const links=document.querySelectorAll('a')
// const mybutton=document.querySelector('.sun');
// const footer=document.querySelector('.footer_container');
// const h3=document.querySelectorAll('h3');
// let clutter=0;
// mybutton.addEventListener('click',function(){
//   if(clutter==0){
//     navbar.style.backgroundColor='#090a0e'
//     document.body.style.backgroundColor='#090a0e'
//     h3.forEach(function(element){
//       element.style.color='white'
//     })
//     mybutton.innerHTML='🌙'
//     footer.style.backgroundColor='#090a0e'
//     navbar.style.color='white'
//     links.forEach(function(value){
//       value.style.color='white'
//       value.style.textDecoration='none'
//     });
//     clutter=1;
//   }
//   else{
//     navbar.style.backgroundColor='white'
//     document.body.style.backgroundColor='white'
//     footer.style.backgroundColor='white'
//     mybutton.innerHTML='🌤'
//     h3.forEach(function(element){
//       element.style.color='#090a0e'
//     })
//     navbar.style.color='#090a0e'
//     links.forEach(function(value){
//       value.style.color=''
//     });
//     clutter=0;
//   }

// })


// To save the theme selection using local storage, you can modify the code as follows:


const navbar = document.querySelector('.header');
const links = document.querySelectorAll('a');
const mybutton = document.querySelector('.sun');
const footer = document.querySelector('.footer_container');
const h3 = document.querySelectorAll('h3');
const anotherHeader =document.getElementById('header');
const itemscontainer= document.querySelector('.items-container');
const itemcontainer=document.querySelectorAll('.item-container');
// Check if theme is already saved in local storage
let theme = localStorage.getItem('theme');

if (theme === 'dark') {
  // Apply dark theme
  navbar.style.backgroundColor = '#090a0e';
  navbar.style.backgroundColor = '#090a0e';
  itemcontainer.forEach(function(element){
    element.style.border='1px solid white'
    element.style.padding='10px'
  })
  document.body.style.backgroundColor = '#090a0e';
  h3.forEach((element) => {
    element.style.color = 'white';
  });
  mybutton.innerHTML = '🌙';
  footer.style.backgroundColor = '#090a0e';
  navbar.style.color = 'white';
  itemscontainer.style.color='white'
  links.forEach((value) => {
    value.style.color = 'white';
    value.style.textDecoration = 'none';
  });
} else {
  // Apply light theme (default)
  navbar.style.backgroundColor = 'white';
  document.body.style.backgroundColor = 'white';
  footer.style.backgroundColor = 'white';
  mybutton.innerHTML = '🌤';
  h3.forEach((element) => {
    element.style.color = '#090a0e';
  });
  navbar.style.color = '#090a0e';
  links.forEach((value) => {
    value.style.color = 'black';
  });
}

// Add event listener to toggle theme
mybutton.addEventListener('click', function () {
  if (theme === 'dark') {
    // Switch to light theme
    navbar.style.backgroundColor = 'white';
    document.body.style.backgroundColor = 'white';
    footer.style.backgroundColor = 'white';
    mybutton.innerHTML = '🌤';
    h3.forEach((element) => {
      element.style.color = '#090a0e';
    });
    navbar.style.color = '#090a0e';
    links.forEach((value) => {
      value.style.color = 'black';
    });
    theme = 'light';
    localStorage.setItem('theme', theme);
  } else {
    // Switch to dark theme
    navbar.style.backgroundColor = '#090a0e';
    document.body.style.backgroundColor = '#090a0e';
    h3.forEach((element) => {
      element.style.color = 'white';
    });
    mybutton.innerHTML = '🌙';
    footer.style.backgroundColor = '#090a0e';
    navbar.style.color = 'white';
    links.forEach((value) => {
      value.style.color = 'white';
      value.style.textDecoration = 'none';
    });
    theme = 'dark';
    localStorage.setItem('theme', theme);
  }
});


// This code checks if a theme is already saved in local storage and applies it accordingly. When the theme is toggled, the new theme is saved in local storage using localStorage.setItem('theme', theme).