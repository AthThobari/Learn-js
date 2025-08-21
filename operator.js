//operator Arithmetic Operators Example
let tambah = 1 + 1
console.log("contoh tambah:", tambah)

let kuran = 1 - 1
console.log("contoh kurang:", kuran)

let bagi = 1 / 2
console.log("contoh bagi:", bagi)

let kali = 1 * 1
console.log("contoh kali:", kali)

let pangkat = 2 ** 2
console.log("Contoh pangkat:", pangkat)

let sisaBagi = 2 % 2
console.log("contoh sisa bagi / modulus:", sisaBagi)


//JavaScript Assignment Operators
let nilai = 1

nilai *= 3
console.log(nilai)

// operator pembanding
let angka = 1
if ((angka != 1) || (angka > 2)) {
    console.log('Nilainya lebih besar')
}else {
    console.log('Nilainya lebih kecil atau sama')
}

let banding = ((angka != 1) || (angka > 2)) ?  'Nilainya lebih besar' : 'Nilainya lebih kecil atau sama'
console.log("contoh perbandingan:", banding)

//JavaScript logical Operators

// or
let or = true || false || false //true
console.log("contoh or", or)
or = false || false //false
console.log("contoh or", or)

//and
let and = ((true && true) && true) //true
console.log("contoh and", and)
and = true && false //false
console.log("contoh and", and)

let kebalikan = true
console.log(!kebalikan)