
const canvas=document.getElementById('board');
const ctx=canvas.getContext('2d');

function drawBoard(){
  const s=80;
  for(let y=0;y<8;y++){
    for(let x=0;x<8;x++){
      ctx.fillStyle=(x+y)%2?'#654321':'#f0d9b5';
      ctx.fillRect(x*s,y*s,s,s);
    }
  }
}
drawBoard();
