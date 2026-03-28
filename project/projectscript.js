// class JsonPlaceholderService {

//     async fetchData(url) {
//         const response = await fetch(url)
//         const data = await response.json()

//         if (!data || !data.length) {
//             return { message: "data not found" }
//         }

//         return data
//     }

//     filter(data, search) {
//         return data.filter(elem => {
//             let isCompare = false

//             Object.keys(elem).forEach(key => {

//                 if (typeof elem[key] === "string") {
//                     if (elem[key].includes(search)) {
//                         isCompare = true
//                     }
//                 }

//                 if (typeof elem[key] === "number") {
//                     if (elem[key] === Number(search)) {
//                         isCompare = true
//                     }
//                 }

//             })

//             return isCompare
//         })
//     }

//     sort(data, sort) {
//         return data.sort((a, b) => {

//             if (sort.dir === "asc") {
//                 if (!isNaN(a[sort.item])) {
//                     return a[sort.item] - b[sort.item]
//                 }
//                 else{
//                     return a[sort.item].localeCompare(b[sort.item])
//                 }


//             }

//             if (sort.dir === "desc") {
//                 if (!isNaN(a[sort.item])) {
//                     return b[sort.item] - a[sort.item]
//                 }
//                 else{

//                     return b[sort.item].localeCompare(a[sort.item])
//                 }


//             }

//         })
//     }

//     paginate(data, limit, page) {
//         const start = (page - 1) * limit
//         const end = start + limit
//         return data.slice(start, end)
//     }

//     processData(data, idKey, idValue, sort, search, limit, page) {

//         let filteredData = data

//         if (idValue) {
//             filteredData = filteredData.filter(elem => elem[idKey] === idValue)
//         }

//         if (search) {
//             filteredData = this.filter(filteredData, search)
//         }

//         if (sort?.item && sort?.dir) {
//             filteredData = this.sort(filteredData, sort)
//         }

//         if (limit) {
//             filteredData = this.paginate(filteredData, limit, page)
//         }

//         return filteredData
//     }

//     async getTodosByUserId(userId, sort, search, limit, page) {
//         const data = await this.fetchData("https://jsonplaceholder.typicode.com/todos")
//         return this.processData(data, "userId", userId, sort, search, limit, page)
//     }

//     async getPostsByUserId(userId, sort, search, limit, page) {
//         const data = await this.fetchData("https://jsonplaceholder.typicode.com/posts")
//         return this.processData(data, "userId", userId, sort, search, limit, page)
//     }

//     async getAlbumsByUserId(userId, sort, search, limit, page) {
//         const data = await this.fetchData("https://jsonplaceholder.typicode.com/albums")
//         return this.processData(data, "userId", userId, sort, search, limit, page)
//     }

//     async getCommentsByPostId(postId, sort, search, limit, page) {
//         const data = await this.fetchData("https://jsonplaceholder.typicode.com/comments")
//         return this.processData(data, "postId", postId, sort, search, limit, page)
//     }

//     async getPhotosByAlbumsId(albumId, sort, search, limit, page) {
//         const data = await this.fetchData("https://jsonplaceholder.typicode.com/photos")
//         return this.processData(data, "albumId", albumId, sort, search, limit, page)
//     }

// }
// (async () => {

//     const api = new JsonPlaceholderService()

//     const photos = await api.getPhotosByAlbumsId(7, { item: 'title', dir: 'asc' }, 'a', 30, 2)
//     console.log(photos)

//     const posts = await api.getPostsByUserId(7, { item: 'body', dir: 'desc' }, 'a', 10, 1)
//     console.log(posts)

//     const album = await api.getAlbumsByUserId(7, { item: 'title', dir: 'desc' }, 'a', 6, 1)
//     console.log(album)

//     const toudos = await api.getTodosByUserId(7, { item: 'title', dir: 'desc' }, 'a', 12, 1)
//     console.log(toudos)

//     const comments = await api.getCommentsByPostId(7, { item: 'body', dir: 'desc' }, 'a', 22, 1)
//     console.log(comments)

// })();

class JsonPlaceholderService {

    async fetchData(url) {
        const response = await fetch(url)
        const data = await response.json()
        if (!data || !data.length) return []
        return data
    }

    filter(data, search) {
        return data.filter(elem => {
            let isCompare = false
            Object.keys(elem).forEach(key => {
                if (typeof elem[key] === "string" && elem[key].includes(search)) isCompare = true
                if (typeof elem[key] === "number" && elem[key] === Number(search)) isCompare = true
            })
            return isCompare
        })
    }

    sort(data, sort) {
        return data.sort((a, b) => {
            if (sort.dir === "asc") return isNaN(a[sort.item]) ? a[sort.item].localeCompare(b[sort.item]) : a[sort.item] - b[sort.item]
            if (sort.dir === "desc") return isNaN(a[sort.item]) ? b[sort.item].localeCompare(a[sort.item]) : b[sort.item] - a[sort.item]
        })
    }

    paginate(data, limit, page) {
        const start = (page - 1) * limit
        return data.slice(start, start + limit)
    }

    processData(data, idKey, idValue, sort, search, limit, page) {
        let filteredData = data
        if (idValue) filteredData = filteredData.filter(elem => elem[idKey] === idValue)
        if (search) filteredData = this.filter(filteredData, search)
        if (sort?.item && sort?.dir) filteredData = this.sort(filteredData, sort)
        if (limit) filteredData = this.paginate(filteredData, limit, page)
        return filteredData
    }

    async getPostsByUserId(userId, sort, search, limit, page) {
        const data = await this.fetchData("https://jsonplaceholder.typicode.com/posts")
        return this.processData(data, "userId", userId, sort, search, limit, page)
    }
    async getAlbumsByUserId(userId, sort, search, limit, page) {
        const data = await this.fetchData("https://jsonplaceholder.typicode.com/albums")
        console.log(this.processData(data, "userId", userId, sort, search, limit, page))
        return this.processData(data, "userId", userId, sort, search, limit, page)
    }
}

const postsContainer = document.getElementById("posts")
function renderPosts(posts) {
    postsContainer.innerHTML = ""
    posts.forEach(post => {
        const div = document.createElement("div")
        div.className = "card"
        div.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`
        postsContainer.appendChild(div)
    })
}

const albumsContainer = document.getElementById("albums")
console.log(albumsContainer)
function renderAlbums(albums) {
    albumsContainer.innerHTML = ""
    albums.forEach(albums => {
        const div = document.createElement("div")
        div.className = "albums"
        div.innerHTML = `<img src="${albums.title}">`
        albumsContainer.appendChild(div)
    })
}

const api = new JsonPlaceholderService()

document.addEventListener("DOMContentLoaded", async () => {
    const posts = await api.getPostsByUserId(
        7,
        { item: "title", dir: "asc" },
        "a",
        10,
        1
    )
    renderPosts(posts)
})
document.addEventListener("DOMContentLoaded", async () => {
    const albums = await api.getAlbumsByUserId(
        7,
        { item: "title", dir: "asc" },
        "a",
        10,
        1
    )
    renderAlbums(albums)
})
