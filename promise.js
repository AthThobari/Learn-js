// function testAsyncrhonus() {
//     return new Promise((resolve) => {
//     console.log("Pesan kopi")
//     setTimeout(() => {
//     console.log("pesanan sedang dibuat")
//     return resolve("kopi siap disajikan")
//     }, 2000)
//     })
//     }
 
// const prosesPesanan = async () => {
//     const response = await testAsyncrhonus()
//     console.log(response)
//     console.log("customer menghabiskan kopi")
// }

// prosesPesanan()

const ambilUser = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')
  const data = await response.json();
  console.log(data)
  return data;
}

console.log(typeof ambilUser())

function ambilUser2() {
   return fetch('https://jsonplaceholder.typicode.com/users')
   .then(respponse => {return respponse.json()})
   .then(data => console.log(data))
}

ambilUser2()

// const ambilUser2 = async () => {
//     return fetch('https://jsonplaceholder.typicode.com/users').then(response => {
//         return response.json()
//     }).then(todos => console.log(todos))}

//     ambilUser2()

// async function ambilUser3() {
//     const response = await fetch('https://jsonplaceholder.typicode.com/users')
//     const data = await response.json();
//     console.log(data)
// }

// ambilUser3()

