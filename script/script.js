var start=new Date();
function getRandomColor(){
    var letters = '0123456789ABCDEF';
    var Color='#';
    for(var i=0  ; i<6 ; i++){
        Color += letters[Math.floor(Math.random()*16)];
    } 
    return Color;
}
function makeShapeAppear(){
    var width=(Math.random()*200) + 50;
   var  top=Math.random()*300;
   var  left=Math.random()*700;
   document.getElementById("shape").style.width=width + "px";
   document.getElementById("shape").style.height=width + "px";
   document.getElementById("shape").style.top=top + "px";
   document.getElementById("shape").style.left=left + "px";
   document.getElementById("shape").style.display = "block";
   document.getElementById("shape").style.backgroundColor=getRandomColor();
   if(Math.random()<0.5){
    document.getElementById("shape").style.borderRadius="50%";
    }           
 else{
    document.getElementById("shape").style.borderRadius="0%";
    }
   start = new Date();
}
//makeShapeAppear();
function appearAfterDelay(){
    setTimeout(makeShapeAppear, Math.random()*3000);
}
    appearAfterDelay()
    document.getElementById("shape").onclick=function(){
        document.getElementById("shape").style.display="none";  
        var end = new Date();
        var time = (end-start)/1000;
        document.getElementById("time").innerHTML=time+"s" ;
        appearAfterDelay(); 
    }