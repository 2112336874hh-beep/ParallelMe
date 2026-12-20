// Procedural postcard illustrations, rendered locally.
function landscape(i){
 let seed=320+i
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const many=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const [top,bottom,sun,far,mid,near]=[
 ['#569cac','#ffe4b5','#fff5cb','#83a6a5','#397586','#163f52'],
 ['#e98160','#ffe8ad','#fff4be','#dc9266','#a55845','#542f37'],
 ['#353e78','#eca4ae','#fff2dc','#91749b','#515080','#202946']][i]
 const id='sky'+i
 const p=(d,c)=>'<path fill="'+c+'" d="'+d+'"/>'
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const tree=(x,y,h,c)=>p('M'+x+' '+y+'l'+h*.23+' 0 -'+h*.23+' -'+h+' -'+h*.23+' '+h,c)
 const house=(x,y,w)=>rect(x,y,w,w*.7,'#f5ce93')+p('M'+(x-3)+' '+y+'l'+w*.58+' -'+w*.5+' '+w*.58+' '+w*.5,near)+rect(x+4,y+4,w*.2,w*.3,mid)
 const city=many(22,j=>{
  let x=j*24,h=15+rand()*65
  return rect(x,204-h,22,h,mid)+many(6,k=>rect(x+4+k%2*8,209-h+Math.floor(k/2)*8,4,3,k%3?far:sun))
 })
 let scene=[
 city+p('M320 202L356 144L400 164L453 132L500 138V220H320',mid)+rect(380,86,5,84,near)+rect(374,94,17,10,near)+rect(382,51,1,45,near)+rect(381,72,3,20,near)+rect(0,200,500,80,far)+many(48,()=>rect(rand()*500,201+rand()*60,rand()*45,1,sun))+rect(0,215,500,5,near)+many(8,j=>rect(25+j*65,215,5,32,near)),
 p('M0 152Q110 136 243 198T500 144V280H0',mid)+p('M0 239Q246 207 500 142V280H0','#d88b44')+many(12,j=>tree(260+j*21,194-j*3,24+rand()*50,mid))+house(302,165,49)+house(365,158,32)+p('M344 196Q196 222 340 270H445Q220 222 344 196',sun)+many(80,()=>dot(rand()*500,211+rand()*55,rand()*2,sun)),
 p('M0 182L122 94L208 173L282 109L371 186L500 129V270H0',mid)+many(35,j=>tree(j*15,220,rand()*62+21,mid))+rect(280,153,116,62,near)+rect(314,126,48,78,near)+dot(338,126,24,near)+rect(337,88,2,23,near)+p('M337 88l21 6 -21 5',sun)+many(9,j=>rect(287+j*12,170,5,18,sun))+dot(338,128,9,sun)+many(20,j=>tree(j*26,248,rand()*54+28,near))
 ][i]
 return '<svg viewBox="0 0 500 270" aria-hidden="true"><defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+top+'"/><stop offset="1" stop-color="'+bottom+'"/></linearGradient></defs>'+
 rect(0,0,500,270,'url(#'+id+')')+dot(302-i*42,86,39,sun)+
 (i===2?many(65,()=>dot(rand()*500,rand()*145,rand()*1.6,sun))+p('M374 37l-73 32 44 -22',sun):many(8,()=>rect(rand()*460,45+rand()*87,rand()*70+10,1.6,sun))+many(3,j=>'<path transform="translate('+(132+j*25)+' '+(66+Math.sin(j*3.8)*15)+')" d="M0 0q7 -2 11 5q4 -7 11 -5" fill="none" stroke="'+near+'" stroke-width="2"/>'))+
 p('M0 130L61 116L141 162L215 128L264 151L342 115L402 151L500 108V270H0',far)+scene+
 p('M0 225Q99 203 225 243T500 214V270H0',near)+many(42,()=>tree(rand()*109,240,rand()*60,near))+
 '<g fill="'+near+'"><circle cx="143" cy="181" r="7"/><path d="M132 216L135 194Q144 181 151 194L155 216H150V234H146L143 215L140 234H135L136 216Z"/></g></svg>'
}

