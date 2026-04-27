// let umur = 10
// let punyaMember = false
// let uangKas = 20000

// function hargaTiket(umur, punyaMember, uangKas) {
//     let harga = 50000
//     if (umur < 12 ) {
//         harga = harga * 50 / 100
//         console.log("anda mendapatkan diskon anak-anak")
//     }else if (punyaMember === true) {
//         harga = harga - 5000
//         console.log("anda mendapatkan diskon sebagai member")
//     }else if (uangKas >= harga){
//         console.log("anda dapat membeli tiket")

//     }else if (uangKas < harga) {
//         console.log("uang anda tidak cukup silahkan pulang")
//     }
// }

// hargaTiket(umur, punyaMember, uangKas)




// let umur = 10
// let punyaMember = true
// let uangKas = 20000

// let harga = 50000
// if (umur < 12) {
//     harga = harga *50 / 100
//     console.log("dapat dis");
    
// } else if (punyaMember === true) {
//     harga = harga - 5000
//     console.log("dapat kon");
    
// } else if (uangKas >= harga) {
//     console.log(`yg anda perlu bayar adslah `)
// }


let data = {
    umur : 10,
    punyaMember : false,
    uangKas : 50000
}

if (data.uangKas >= 50000) {
    console.log("beli tiket");
    if (data.umur < 12 && data.punyaMember === true) {
        console.log(`anda di potong plus pengurangan 5000 menjadi ${50000 *50 / 100 - 5000}`)
}else if (data.umur < 12) {
    console.log(`anda di potong diskon 50% ${50000 * 50 / 100}`);
}else if (data.punyaMember === true) {
    console.log(`anda di potong pengurangan 5000 menjadi ${50000 - 5000}`);
}else{
    console.log("gak dapat diskon");
}
}else {
    console.log("uang anda tidak cukup silahkan pulang");
}



