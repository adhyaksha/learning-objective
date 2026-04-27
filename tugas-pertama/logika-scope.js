//! latihan no1
function varLet() {
    if (true) {
        var a = 10;
    }
    console.log(a)
}

varLet() //?hasil yg keluar adalah 10


//! latihan no2
const keranjangBelanja = { barang : "G-shock", harga : 1000}
const keranjang = {...keranjangBelanja, jumlah : 1}
console.log(keranjang); //? hasil nya adalh { barang: 'G-shock', harga: 1000, jumlah: 1 }

//! latihan no3
a = 10
b = "hallo"
let login = true 
let siswa = {
    nama : "akhsa",
    umur : 20,
    kelas : "11 RPL 2"

}


console.log(typeof a, typeof b, typeof login, typeof siswa) //? hasil yg keluar adalah (number string boolean object)


//! laihan soal nomer 3
parseFloat("100.50")
console.log(parseFloat("100.50") + 50) //? hasil yg keluar adalah 150.5


//! latihan soal nomor 5
let nol1 = 0 == false
let nol2 = 0 === false
console.log(nol1) //? karena kalau == yg ttadi nya 'false' di ubah oleh defaul menjadi angka 0, makanya hasilnya true
console.log(nol2) //? karena === dia ittu mengecek ipe data nya juga apakah sama apa beda, karena false adalah boolean makanya hasil nya false

