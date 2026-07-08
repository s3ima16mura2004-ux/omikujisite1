function omikuji(){
    let okj = Math.random();
    document.querySelector("#randomNumber").innerHTML = okj;
    if (okj >= 0.99) {
        document.querySelector("#image").src = "omikuji_daikichi.png";
    } else if (okj >=0.95) {
        document.querySelector("#image").src = "omikuji_kichi.png";
    } else if (okj >=0.85) {
        document.querySelector("#image").src = "omikuji_chuukichi.png";
    } else if (okj >=0.7) {
        document.querySelector("#image").src = "omikuji_syoukichi.png";
    } else if (okj >=0.6) {
        document.querySelector("#image").src = "omikuji_suekichi.png";
    } else if (okj >=0.1) {
        document.querySelector("#image").src = "omikuji_kyou.png";
    } else {
        document.querySelector("#image").src = "omikuji_daikyou.png";
    }
}