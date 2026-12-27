const roomData={
 studio:['工作室','練習速寫、接受委託、創作與查看社群的主要場所。'],
 bedroom:['臥室','休息、整理心情與開始下一段生活。'],
 living:['客廳','日常放鬆以及與家人、朋友相處的空間。'],
 kitchen:['廚房','工作之外，也要記得照顧自己的生活。'],
 entry:['玄關','包裹、訪客與外出事件的起點。'],
 balcony:['陽台','離開工作的壓力，觀察天氣與植物。']
};
const dialog=document.querySelector('#room-dialog');
document.querySelectorAll('.room-card').forEach(card=>card.addEventListener('click',()=>{
 const key=card.dataset.room,[name,desc]=roomData[key];
 document.querySelector('#room-preview').src='assets/'+key+'.webp';
 document.querySelector('#room-preview').alt=name+'場景美術';
 document.querySelector('#room-title').textContent=name;
 document.querySelector('#room-description').textContent=desc;
 dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
