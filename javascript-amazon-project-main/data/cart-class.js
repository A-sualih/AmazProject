class Cart{ // class is object generator
    cartItems=undefined;
    localStorageKey=undefined;
    constructor(localStorageKey){
        this.localStorageKey=localStorageKey;
      
        this.#loadFromStorage();
        // cart.addTocart('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
        // console.log(cart);
      
    }
    #loadFromStorage(){
        this.cartItems=JSON.parse(localStorage.getItem(this.localStorageKey));
        if(!this.cartItems){
          this.cartItems=[
            {
             productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
             quantity:2,  
             deliveryOptionId:'1',
            },{
                productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
                quantity:1,
                deliveryOptionId:'2',
            }
        ];
        }
      }
      saveToStorage(){
        localStorage.setItem( this.localStorageKey,JSON.stringify(this.cartItems));
      }
      addTocart(productId){ //addtocart:function(prodictId)
        let matchingItem;
        this.cartItems.forEach((cartItem)=>{
       if(productId===cartItem.productId){ // first productId is on button and the second productId on cart
       matchingItem=cartItem;
       }
        });
        if(matchingItem){
         matchingItem.quantity+=1;
        }
         else{
         this.cartItems.push({
           productId:productId,
           quantity:1,
           deliveryOptionId:'1'
          });
        }
         this.saveToStorage();
      }
      removeFromCart(productId){
        const newCart=[];
        this.cartItems.forEach((cartItem)=>{
        if(cartItem.productId!==productId){ // the second productId is the delte button 
          newCart.push(cartItem);
        }
        });
        this.cartItems=newCart;
       this.saveToStorage();
        }
        updateDeliveryOption(productId,deliveryOptionId){
            let matchingItem;
            this.cartItems.forEach((cartItem)=>{
           if(productId===cartItem.productId){ // first productId is on button and the second productId on cart
           matchingItem=cartItem; 
           }
            });
            matchingItem.deliveryOptionId=deliveryOptionId;
          this.saveToStorage();
          }
};
const cart=new Cart('cart-oop');
const businessCart=new Cart('cart-business');
console.log(cart)
console.log(businessCart)
console.log(businessCart instanceof Cart)

