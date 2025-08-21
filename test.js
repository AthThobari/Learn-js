// const ambilUser = () => {
//     return fetch('https://jsonplaceholder.typicode.com/users/1').then(response => {
//         return response.json()
//     }).then(user => console.log(user))}

// (async () => {
//     const user = ambilUser()
//     console.log(user)
// })();

// const ambilUser = async () => {
//     const response = await fetch('https://jsonplaceholder.typicode.com/users')
//     const data = await response.json()
//     console.log(data.Data%20)
// }

async function ambilUser2() {

 }

 let janji = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Data berhasil dimuat!");
    }, 2000);
});

janji
    .then(hasil => console.log(hasil))
    .catch(error => console.log(error));

// ambilUser()

const ambilUser = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await response.json();
  console.log(data[1])
  return data[1];
}

 const test = async () => {
  const user = await ambilUser();
  console.log("Nama:", user.name);
  console.log("Email:", user.email);
};

test()

async function buatPostBaru(title, body, userId) {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: title,
                body: body,
                userId: userId
            })
        });
        
        if (!response.ok) {
            throw new Error(`Failed to create post: ${response.status}`);
        }
        
        const newPost = await response.json();
        console.log('Post baru berhasil dibuat:', newPost);
        return newPost;
        
    } catch (error) {
        console.error('Error membuat post:', error.message);
        return null;
    }
}

// Menggunakan function
buatPostBaru('Judul Baru', 'Isi konten post', 1);

buatPostBaru()