
async function getTodousByUserId(userId, sort, search, limit, page) {


    const response = await fetch("https://jsonplaceholder.typicode.com/todos")
    const data = await response.json();

    if (!data && !data.length) {
        return { message: 'data not found' }
    }

    if (userId) {
        let filteredData = data.filter(elem => {

            return elem.userId === userId

        })

        if (limit) {

            filteredData = limitFunction(limit, page, data)
            filteredData

        }

        if (search) {
            filteredData = filter(filteredData, search)

        }
        if (sort?.item && sort?.dir) {
            return functionsort(filteredData, sort)
        }
        else {
            return filteredData
        }
    } else {
        return data
    }



}


async function getPostsByUserId(userId, sort, search, limit, page) {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts")
    const data = await response.json();

    if (!data && !data.length) {
        return { message: 'data not found' }
    }


    if (userId) {
        let filteredData = data.filter(elem => {

            return elem.userId === userId

        })

        if (limit) {

            filteredData = limitFunction(limit, page, data)
            filteredData

        }

        if (search) {
            filteredData = filter(filteredData, search)
        }



        if (sort?.item && sort?.dir) {
            return functionsort(filteredData, sort)
        }
        else {
            return filteredData
        }



    } else {
        return data
    }
}

async function getAlbumsByUserId(userId, sort, search, limit, page) {
    const response = await fetch("https://jsonplaceholder.typicode.com/albums")
    const data = await response.json();

    if (!data && !data.length) {
        return { message: 'data not found' }
    }

    if (userId) {
        let filteredData = data.filter(elem => {

            return elem.userId === userId

        })

        if (limit) {

            filteredData = limitFunction(limit, page, data)
            filteredData

        }



        if (search) {
            filteredData = filter(filteredData, search)
            filteredData
        }
        if (sort?.item && sort?.dir) {
            return functionsort(filteredData, sort)
        }
        else {
            return filteredData
        }


    } else {
        return data
    }

}

async function getCommentsByPostId(postId, sort, search, limit, page) {
    const response = await fetch("https://jsonplaceholder.typicode.com/comments")
    const data = await response.json();

    if (!data && !data.length) {
        return { message: 'data not found' }
    }

    if (postId) {
        let filteredData = data.filter(elem => {

            return elem.postId === postId

        })

        if (limit) {

            filteredData = limitFunction(limit, page, data)
            filteredData

        }

        if (search) {
            filteredData = filter(filteredData, search)
            filteredData
        }
        if (sort?.item && sort?.dir) {
            return functionsort(filteredData, sort)
        }
        else {
            return filteredData
        }
    } else {
        return data
    }
}

async function getPhotosByAlbumsId(albumId, sort, search, limit, page) {
    const response = await fetch("https://jsonplaceholder.typicode.com/photos")
    const data = await response.json();


    if (!data && !data.length) {
        return { message: 'data not found' }
    }

    if (albumId) {
        let filteredData = data.filter(elem => {

            return elem.albumId === albumId

        })

        if (limit) {

            filteredData = limitFunction(limit, page, data)
            filteredData

        }

        if (search) {
            filteredData = filter(filteredData, search)
            filteredData
        }
        if (sort?.item && sort?.dir) {
            return functionsort(filteredData, sort)
        }
        else {
            return filteredData
        }
    } else {
        return data
    }
}

(async function () {

    const photos = await getPhotosByAlbumsId(7, { item: 'title', dir: 'asc' }, 'a', 30, 7)
    console.log(photos)

    const comments = await getCommentsByPostId(7, { item: 'body', dir: 'desc' }, 'a', 30, 3)
    console.log(comments)

    const albums = await getAlbumsByUserId(7, { item: 'title', dir: 'asc' }, 'a', 30, 4)
    console.log(albums)

    const posts = await getPostsByUserId(7, { item: 'body', dir: 'desc' }, 'consequatur', 30, 1)
    console.log(posts)

    const todos = await getTodousByUserId(7, { item: 'title', dir: 'desc' }, 'a', 30, 2)
    console.log(todos)
})();

function filter(filteredData, search) {
    filteredData = filteredData.filter(elem => {
        let isCompare = false

        Object.keys(elem).forEach(key => {

            if (!isNaN(+elem[key])) {


                if (elem[key] === search) {
                    isCompare = true

                }
            } else {

                if (elem[key].includes(search)) {
                    isCompare = true

                }
            }


        });


        return isCompare






    })
    return filteredData
}

function functionsort(filteredData, sort) {
    return filteredData.sort((a, b) => {
        if (sort.dir === "asc") {
            if (!isNaN(a[sort.item])) {
                return a[sort.item] - b[sort.item]
            }
            else {

                return a[sort.item].localeCompare(b[sort.item])
            }
        }
        else if (sort.dir === "desc") {
            if (!isNaN(a[sort.item])) {
                return b[sort.item] - a[sort.item]
            }
            else {
                return b[sort.item].localeCompare(a[sort.item])
            }
        }
    })


}

function limitFunction(limit, page, data) {
    let start = ((page - 1) * limit)
    let end = (start + limit)
    return data.slice(start, end)
}