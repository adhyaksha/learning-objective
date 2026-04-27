//! soal nomer 1
function gaganjil(a) {
    if (a % 2 !== 0) {
        return "ganjil";
    } else {
        return "genap";
    }
}
console.log(gaganjil(7)) //? maka output yg di hasilkan adalah ganjil


//! soal nomer 2
let userName = "akhsa"
let password = "12345"
function login() {
    if (userName === "akhsa" && password === "12345") {
        return "login berjaya"
    }else {
        return "login tidak berjaya"
    }
}
console.log(login()) //? maka hasil yg di hasilkan "login berjaya"


//! soal nomer 3
let userbio = "userbio"
let semua = userbio|| "Belum ada bio"
console.log(semua)
//? maka hasil yg di hasilkan adalah "userbio" 


//! soal nomer 4
let total = (true && 10 > 5) || (false && 5 < 2)
console.log(total) //? simple karena nilai && itu dua dua nya harus benar, dan OR itu ngambil nilai true pertama, makanya dia ngambil yg nilai truenya


//! soal nomer 5
let z;
let data = null;
console.log(z) //? hasil nya adalah undifined karena tidak meimiliki nilai
console.log(data) //? hasil nya null karena memang sengaja di kosongkan, makanya di isikan dengan null
let tipeData = z == data
let tipeData2 = z === data
console.log(tipeData) //? karena secara garis besar kedua nya ini adalah sama yaitu tidak ada nilai, makanya hasil nya true.
console.log(tipeData2) //? karena === itu mengecek nilai dan juga tipe data nya, walaupun sama sama gak ada nilai tetap false karena tipe data berbeda.