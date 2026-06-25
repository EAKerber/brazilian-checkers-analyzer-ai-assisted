
const EMPTY=0,W=1,WK=2,B=-1,BK=-2;
const canvas=document.getElementById('board');
const ctx=canvas.getContext('2d');
const SIZE=80;
let selected=null;
let history=[];

function initialBoard(){
 let b=Array.from({length:8},()=>Array(8).fill(0));
 for(let y=0;y<3;y++)for(let x=0;x<8;x++)if((x+y)%2)b[y][x]=B;
 for(let y=5;y<8;y++)for(let x=0;x<8;x++)if((x+y)%2)b[y][x]=W;
 return {board:b,turn:'white'};
}

let state=initialBoard();

function clone(s){return JSON.parse(JSON.stringify(s));}

function inside(x,y){return x>=0&&x<8&&y>=0&&y<8;}

function getMovesForPiece(board,x,y){
 const p=board[y][x];
 if(!p) return [];
 const dirs=[];
 if(p===W) dirs.push([-1,-1],[1,-1]);
 if(p===B) dirs.push([-1,1],[1,1]);
 if(Math.abs(p)===2) dirs.push([-1,-1],[1,-1],[-1,1],[1,1]);

 let caps=[];
 let moves=[];
 for(const[dX,dY] of dirs){
   const nx=x+dX, ny=y+dY;
   const cx=x+dX*2, cy=y+dY*2;
   if(inside(nx,ny)&&board[ny][nx]===EMPTY) moves.push({from:[x,y],to:[nx,ny]});
   if(inside(cx,cy)&&board[cy][cx]===EMPTY){
      const t=board[ny][nx];
      if(t && Math.sign(t)!==Math.sign(p))
        caps.push({from:[x,y],to:[cx,cy],capture:[nx,ny]});
   }
 }
 return {moves,caps};
}

function getLegalMoves(st){
 const captures=[]; const moves=[];
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){
   const p=st.board[y][x];
   if(!p) continue;
   if(st.turn==='white' && p<0) continue;
   if(st.turn==='black' && p>0) continue;
   const r=getMovesForPiece(st.board,x,y);
   captures.push(...r.caps);
   moves.push(...r.moves);
 }
 return captures.length?captures:moves;
}

function applyMove(m){
 history.push(clone(state));
 const b=state.board;
 let p=b[m.from[1]][m.from[0]];
 b[m.from[1]][m.from[0]]=0;
 b[m.to[1]][m.to[0]]=p;
 if(m.capture){
   b[m.capture[1]][m.capture[0]]=0;
   const more=getMovesForPiece(b,m.to[0],m.to[1]).caps;
   if(more.length){
      draw();
      return; // base para múltiplas capturas
   }
 }
 if(p===W && m.to[1]===0) b[m.to[1]][m.to[0]]=WK;
 if(p===B && m.to[1]===7) b[m.to[1]][m.to[0]]=BK;
 state.turn=state.turn==='white'?'black':'white';
 updateHistory();
 draw();
}

function draw(){
 ctx.clearRect(0,0,640,640);
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){
   ctx.fillStyle=(x+y)%2?'#6b4423':'#e8d3b0';
   ctx.fillRect(x*SIZE,y*SIZE,SIZE,SIZE);
   const p=state.board[y][x];
   if(p){
     ctx.beginPath();
     ctx.arc(x*SIZE+40,y*SIZE+40,28,0,Math.PI*2);
     ctx.fillStyle=p>0?'white':'black';
     ctx.fill();
     ctx.stroke();
     if(Math.abs(p)===2){
       ctx.fillStyle=p>0?'black':'white';
       ctx.fillText('D',x*SIZE+35,y*SIZE+45);
     }
   }
 }
 document.getElementById('status').textContent='Turno: '+state.turn;
}

canvas.onclick=e=>{
 const x=Math.floor(e.offsetX/SIZE);
 const y=Math.floor(e.offsetY/SIZE);
 if(!selected){ selected=[x,y]; return; }
 const legal=getLegalMoves(state);
 const move=legal.find(m=>m.from[0]===selected[0]&&m.from[1]===selected[1]&&m.to[0]===x&&m.to[1]===y);
 selected=null;
 if(move) applyMove(move);
};

function updateHistory(){
 document.getElementById('history').innerHTML='Jogadas armazenadas: '+history.length;
}

document.getElementById('undo').onclick=()=>{
 if(history.length){ state=history.pop(); draw(); updateHistory(); }
};
document.getElementById('newGame').onclick=()=>{
 state=initialBoard(); history=[]; draw(); updateHistory();
};

draw();
