const dialog=document.querySelector('#image-dialog');
let lastTrigger;
if(dialog){
 document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{
  lastTrigger=button;const img=dialog.querySelector('img');img.src=button.dataset.image;img.alt=button.dataset.caption;dialog.querySelector('p').textContent=button.dataset.caption;dialog.showModal();
 }));
 dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{lastTrigger?.focus()});
}
