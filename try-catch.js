function pembagian(a, b) {
    try{
    if ((a == 0) || (b == 0)) {
    throw new Error("Tidak bisa dibagi dengan nilai kosong")
    }

    let pembagian = a / b
    console.log(pembagian)
}catch(error) {
    console.log(error)
}
}

pembagian(1, 0)
