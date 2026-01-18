let title = document.querySelector('.xo')
let turn = 'X';
let sqer=[];


function end(num1, num2, num3) {

  

    title.innerHTML = `${sqer[num1]} winner`;

    document.getElementById('sqr' + num1).style.background = '#03C988';
    document.getElementById('sqr' + num2).style.background = '#03C988';
    document.getElementById('sqr' + num3).style.background = '#03C988';

    let dots = setInterval(function () {
        title.innerHTML += '.';
    }, 1000);

    setTimeout(function () {
        clearInterval(dots);
        location.reload();
    }, 4000);
}

function draw1(){
title.innerHTML = "draw";
for(i=1 ; i<10 ; i++){

    document.getElementById('sqr' + i).style.background = '#e02828ff';
}



     let dots = setInterval(function () {
        title.innerHTML += '.';
    }, 1000);

    setTimeout(function () {
        clearInterval(dots);
        location.reload();
    }, 4000);
}

function win(){

for (let i = 1 ; i<10; i++){
    sqer[i]=document.getElementById('sqr'+i).innerHTML;

}
if (sqer[1]== sqer[2]&& sqer[2]==sqer[3] &&sqer[3]!=''){
end(1,2,3);
}
if (sqer[4]== sqer[5]&& sqer[5]==sqer[6] &&sqer[6]!=''){
  end(4,5,6);  
}
if (sqer[7]== sqer[8]&& sqer[8]==sqer[9] &&sqer[9]!=''){
    end(7,8,9);
}
if (sqer[1]== sqer[4]&& sqer[4]==sqer[7] &&sqer[7]!=''){
  end(1,4,7);  
}
if (sqer[2]== sqer[5]&& sqer[5]==sqer[8] &&sqer[8]!=''){
    end(2,5,8);
}
if (sqer[3]== sqer[6]&& sqer[6]==sqer[9] &&sqer[9]!=''){
    end(3,6,9);
}
if (sqer[1]== sqer[5]&& sqer[5]==sqer[9] &&sqer[9]!=''){
   end(1,5,9); 
}
if (sqer[3]== sqer[5]&& sqer[5]==sqer[7] &&sqer[7]!=''){
    end(3,5,7);
}

 if(sqer[1]!=''&&sqer[2]!=''&&sqer[3]!=''&&sqer[4]!=''&&sqer[5]!=''
    &&sqer[6]!=''&&sqer[7]!=''&&sqer[8]!=''&&sqer[9]!=''
 )
{
 draw1();
}
}


function game(id) {
    let element = document.getElementById(id);

    if (turn === 'X' && element.innerHTML === '') {
        element.innerHTML = 'X';
        turn = 'O';
        title.innerHTML= 'O';
    } else if (turn === 'O' && element.innerHTML === '') {
        element.innerHTML = 'O';
        turn = 'X';
         title.innerHTML= 'X';
    }
    win();
}