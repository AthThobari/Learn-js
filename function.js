function sapa(nama) {
    return "Halo " + nama + ", Bagaimana kabarmu?"
}

console.log(typeof sapa("Mulyono"))

const sapa2 = (n) => {
    console.log("Arrow function")
    console.log("Hello world!")
    console.log("Hallo", n)
}

// sapa("Ahmad")
sapa2('Ardi')

// console.log(sapa("Ahmad"))

// function tambah(a, b) {
// return a + b
// }

// console.log(tambah(1,3))

// function rumusLuasPersegi(sisi) {
//     return sisi * sisi
// }

// let panjangSisi1 = 3


// console.log("Panjang luas persegi adalah: " + rumusLuasPersegi(panjangSisi1))
// console.log("Panjang luas persegi adalah: " + rumusLuasPersegi(8))
