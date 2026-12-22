/* ============================== SHOP ==============================
   Google Play Billing through @capgo/native-purchases (Android app only).

   SHOP_LIVE is the one switch. While it is false (closed testing):
   every case is free and no buy buttons appear anywhere.
   At launch: create the products below in Play Console, set SHOP_LIVE=true, rebuild.

   Products (Play Console > Monetise > In-app products):
     case_cinema  one-off, unlocks Case 5 "The Last Showing"
     case_camp    one-off, unlocks Case 6 "Last Night at Sunnysands"
     case_ground  one-off, unlocks Case 7 "The Final Whistle"
     case_ferry   one-off, unlocks Case 8 "The Night Ferry"
     checks_3     consumable, three more map checks on the case in play
   Buttons only appear once Google Play returns a price, so a product
   that has not been set up simply never shows. */
const SHOP_LIVE=false;
const SHOP={ids:["case_cinema","case_camp","case_ground","case_ferry","checks_3"],consumable:{checks_3:1},price:{},owned:{},busy:false};
const OWNKEY="coldcase.owned";
try{Object.assign(SHOP.owned,JSON.parse(localStorage.getItem(OWNKEY)||"{}"))}catch(e){}
const IAP=()=>window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.NativePurchases;
const shopOn=()=>SHOP_LIVE&&!!IAP();
function shopSave(){try{localStorage.setItem(OWNKEY,JSON.stringify(SHOP.owned))}catch(e){}}

/* Locked = the shop is live, the case is sold, and it is not owned yet.
   On the website (no Google Play) a sold case is locked too, with a note. */
function shopLocked(c){return SHOP_LIVE&&!!c.paid&&!SHOP.owned[c.paid]}
function shopPrice(id){return SHOP.price[id]||""}

async function shopInit(){
  if(!shopOn())return;
  const N=IAP();
  try{
    const {isBillingSupported}=await N.isBillingSupported();if(!isBillingSupported)return;
    const {products}=await N.getProducts({productIdentifiers:SHOP.ids,productType:"inapp"});
    (products||[]).forEach(p=>{SHOP.price[p.identifier]=p.priceString});
    await shopRestore(true);
  }catch(e){}
  if(typeof render==="function")render();
}

/* Reads what this Google account owns. Unlocks survive a reinstall this way. */
async function shopRestore(quiet){
  if(!shopOn()){if(!quiet)toast("Purchases work in the Android app from Google Play.");return}
  try{
    const {purchases}=await IAP().getPurchases({productType:"inapp"});
    let n=0;(purchases||[]).forEach(t=>{
      if(t.purchaseState&&t.purchaseState!=="1")return;  // pending card payments etc.
      if(!SHOP.consumable[t.productIdentifier]&&!SHOP.owned[t.productIdentifier]){SHOP.owned[t.productIdentifier]=1;n++}
    });
    shopSave();
    if(!quiet){toast(n?"Purchases restored.":"Nothing new to restore.",n?"ok":"");render()}
  }catch(e){if(!quiet)toast("Could not reach Google Play. Try again with a signal.")}
}

/* Opens Google Play's own payment sheet. The game never sees card details. */
async function shopBuy(id,onGrant){
  if(SHOP.busy)return;
  if(!shopOn()||!SHOP.price[id]){toast("The shop is not available right now.");return}
  SHOP.busy=true;
  try{
    const t=await IAP().purchaseProduct({productIdentifier:id,productType:"inapp",isConsumable:!!SHOP.consumable[id]});
    if(t&&t.purchaseState&&t.purchaseState!=="1"){toast("Payment pending. It unlocks when Google confirms it.")}
    else{
      if(!SHOP.consumable[id]){SHOP.owned[id]=1;shopSave()}
      if(onGrant)onGrant();
      sfx("link");toast("Thank you. Unlocked.","ok");
    }
  }catch(e){
    const m=String(e&&(e.message||e.code)||"");
    if(!/cancel/i.test(m))toast("Purchase did not go through. You have not been charged.");
  }
  SHOP.busy=false;render();
}

document.addEventListener("DOMContentLoaded",()=>setTimeout(shopInit,300));
