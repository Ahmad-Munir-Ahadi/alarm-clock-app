let $ = document;
const selctMenu = document.querySelectorAll('select' );
const timeBox = document.querySelector('.time');
const setBtn = document.querySelector('button');
const content = document.querySelector('.content');
let alarmtime , alarmstate = 'noset';
const Ring = new Audio('./files/Alarm.mp3');
for(let i = 23 ; i >= 0 ; i -- ){
    i = i < 10 ? '0' + i : i;
    let option  = `<option value = "${i}"> ${i}<option/>`;
    selctMenu[0].firstElementChild.insertAdjacentHTML('afterend' , option);

}
for(let i = 59 ; i >= 0 ; i -- ){
    i = i < 10 ? '0' + i : i;
    let option  = `<option value = "${i}"> ${i}<option/>`;
    selctMenu[1].firstElementChild.insertAdjacentHTML('afterend' , option);
}

setInterval(()=>{
    let date = new Date();
    let h = date.getHours();
    let m = date.getMinutes();
    let s = date.getSeconds();

    h = h < 10 ? '0' + h : h;
    m = m < 10 ? '0' + m : m;
    s = s < 10 ? '0' + s : s;

    timeBox.innerHTML = `${h} : ${m} : ${s}`;
    if(alarmtime == `${h} : ${m}`){
        Ring.play();
        Ring.loop = true;
    }
}, 1000);

setBtn.addEventListener('click' , ()=>{
    alarmtime = `${selctMenu[0].value} : ${selctMenu[1].value}`;
    if(alarmtime.includes('Hour') || alarmtime.includes('Minute')){
        return alert('زمان هشدار درست نمیباشد.')
    }
    checkState(alarmstate);
})
function checkState (state){
    if(state == 'noset'){
    content.classList.add('disable');
    setBtn.innerText = 'Clear Alarm';
    alarmstate = 'set'
    }
    else{
        content.classList.remove('disable');
        alarmtime = '';
        Ring.pause();
        alarmstate = 'noset';
        setBtn.innerText = 'Set Alarm';
    }
}