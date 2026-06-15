function changeText(){

const text=[
"🌷 오늘도 좋은 하루",
"🎀 후회없을 하루 보내기",
"🩷 행복 충전 완료",
"🌸 긍정 에너지 +100"
];

const random=
Math.floor(
Math.random()*text.length
);

document
.getElementById("message")
.innerHTML=
text[random];

}