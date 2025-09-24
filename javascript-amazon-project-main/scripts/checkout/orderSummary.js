import { cart,removeFromCart,updateDeliveryOption } from "../../data/cart.js";
import { products,getproduct} from "../../data/products.js";
import { formatCurrency } from "../utilis/money.js";
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
import { deliveryOptions,getDeliveryOption } from "../../data/deliveryOption.js";
import { renderPaymentSummary } from "./paymentSummary.js";

// hello();
//  const today=dayjs(); // todays date
// const deliveryDate= today.add(7,'days') // add 7 days on todays date
//  console.log(deliveryDate);
//   console.log(deliveryDate.format('dddd,MMMM D')) // d the name of the week of day M the whoele month of 
 export function renderOrderSummary(){

let cartSummaryHtml='';
cart.forEach((carItem)=>{
    const productId=carItem.productId;
    const machingProduct=getproduct(productId);
    const deliveryOptionId=carItem.deliveryOptionId;
const deliveryOption=getDeliveryOption(deliveryOptionId);
const today=dayjs();
const deliveryDate=today.add(deliveryOption.deliveryDays,'days');
const dateString=deliveryDate.format('dddd, MMMM D');

    // console.log(machingProduct);

    cartSummaryHtml+=  `
      <div class="cart-item-container js-cart-item-container js-cart-item-container-${machingProduct.id}">
            <div class="delivery-date">
              Delivery date: ${dateString}
            </div>
            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${machingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${machingProduct.name}
                </div>
                <div class="product-price">
              ${formatCurrency(machingProduct. priceCents)}
                </div>
                <div class="product-quantity js-product-quantity-${machingProduct.id}">
                  <span>
                    Quantity: <span class="quantity-label">${carItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${machingProduct.id}" data-product-id="${machingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
               ${deliveryOptionHTML(machingProduct,carItem)}
              </div>
            </div>
          </div>
    `;
    
});
function deliveryOptionHTML(machingProduct,carItem){
  let html='';
deliveryOptions.forEach((deliveryOption)=>{
  const today=dayjs();
  const deliveryDate=today.add(deliveryOption.deliveryDays,'days');
  const dateString=deliveryDate.format('dddd, MMMM D');
  const priceString=deliveryOption.priceCents===0
  ? 'FREE'
  : `$${formatCurrency(deliveryOption.priceCents)}-`;
  const isChecked=deliveryOption.id===carItem.deliveryOptionId;
  html+=
  `
      <div class="delivery-option js-delivery-option" data-product-id="${machingProduct.id}"
       data-delivery-option-id="${deliveryOption.id}">
                    <input type="radio"
                    ${isChecked? 'checked':''}
                      class="delivery-option-input"
                      name="delivery-option-${machingProduct.id}">
                    <div>
                      <div class="delivery-option-date">
                      ${dateString}
                      </div>
                      <div class="delivery-option-price">
                    ${priceString} shipping
                      </div>
                    </div>
                  </div>
    `
});
return html;
}
document.querySelector('.js-order-summary').innerHTML=cartSummaryHtml;
document.querySelectorAll('.js-delete-link').forEach((link)=>{
link.addEventListener('click',()=>{
  const productId=link.dataset.productId;
  // console.log(productId)
  removeFromCart(productId);
  // console.log(cart)
  const container= document.querySelector(`.js-cart-item-container-${productId}`);
  console.log(container);
  container.remove();
  renderPaymentSummary();
})
})
document.querySelectorAll('.js-delivery-option').forEach((element)=>{
  element.addEventListener('click',()=>{
    // const {productId,deliveryOptionId}=element.dataset;
    const productId=element.dataset.productId;
    const deliveryOptionId=element.dataset.deliveryOptionId
updateDeliveryOption(productId,deliveryOptionId);
renderOrderSummary();
renderPaymentSummary();
  });
})
}