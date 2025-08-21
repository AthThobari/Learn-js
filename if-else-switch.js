const nilai = 90

if (nilai >= 90) {
    console.log("Anda mendapat nilai A")
}else if  (nilai >= 80){
    console.log("Anda mendapat nilai B")
}else if  (nilai >= 75){
    console.log("Anda mendapat nilai C")
}else if  (nilai >= 50){
    console.log("Anda mendapat nilai D dan tidak lulus")
}else {
    console.log("Anda tidak lulus dan dikeluarkan")
}

switch (nilai > 0) {
    case nilai >= 90:
    console.log("Anda mendapat nilai A")
    break;
    case nilai >= 80:
    console.log("Anda mendapat nilai B")
    break;
    case (nilai >= 75):
    console.log("Anda mendapat nilai C")
    break;
    case(nilai >= 50):
    console.log("Anda mendapat nilai D dan tidak lulus")
    break;
    default:
    console.log("Anda tidak lulus dan dikeluarkan")
}