let box1=document.querySelector('#box1');
let btn=document.querySelector('button');
let h1=document.querySelector('h1')

btn.addEventListener('click',function(){
    let a =Math.floor(Math.random()*256);
    let b =Math.floor(Math.random()*256);
    let c =Math.floor(Math.random()*256);

    box1.style.backgroundColor=`rgb(${a},${b},${c})`;
    h1.innerHTML=`The color is rgb(${a},${b},${c})`;
    h1.style.color=`rgb(${a},${b},${c})`;
    btn.style.backgroundColor=`rgb(${a},${b},${c})`;
});

