let id = Number(window.location.search.slice(4));
let container = document.querySelector(".container");

async function GetDatas() {
    try {
        let result = await axios.get(`https://northwind.vercel.app/api/categories/${id}`);
        let cat = result.data;

        container.innerHTML = `
            <div class="card-header">
                ${cat.description}
            </div>
            <div class="card-body">
                <h5 class="card-title">${cat.name}</h5>
                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                <a href="index.html" class="btn btn-primary">Back</a>
            </div>
        `
        ;
    } catch (err) {
        console.log(err.message);
    }
}

GetDatas();
