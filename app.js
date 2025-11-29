let row = document.querySelector(".row");

async function GetDatas() {
  try {
    let result = await axios.get("https://northwind.vercel.app/api/categories");
    let categories = result.data;
    ShowDatas(categories)
  } catch (err) {
    console.log(err.message);
  }
}


function ShowDatas(categories){
   categories.forEach(cat => {
      row.innerHTML += `
        <div class="col-md-4 mb-4">
         <div class="card h-100" style="width: 18rem;">
            <div class="card">
                <div class="card-body">
                <p class="card-text">${cat.id}</p>
                    <h5 class="card-title">${cat.name}</h5>
                    <p class="card-text">${cat.description}</p>
                    <a href="detail.html?id=${cat.id}" class="btn btn-primary">Detail</a>
                    <a href="#" data-id=${cat.id} class="btn btn-danger">Delete</a>
                </div>
            </div>
        </div>
      `;


      let deleteBtns=document.querySelectorAll(".btn-danger")
      deleteBtns.forEach(deleteBtn =>
      deleteBtn.addEventListener("click", async () =>{
      let id= deleteBtn.getAttribute("data-id")
       DeleteData(id,deleteBtn)
       }))
    });
}

async function DeleteData(id,deleteBtn) {
   await axios.delete(`https://northwind.vercel.app/api/categories/${id}`)
      deleteBtn.closest(".col").remove()
      console.log("delete success")
  
}


let form=document.querySelector("form")
let categorie_description=document.querySelector("#categorie_description")
let categorie_name=document.querySelector("#categorie_name")


form.addEventListener("submit",async () => {
  let newCategorie={
    description:categorie_description.value,
    name:categorie_name.value
  }
 await axios.post("https://northwind.vercel.app/api/categories",newCategorie)
 Reset()
 GetDatas()
 console.log("posted succees")

})

function Reset(){
   categorie_description.value=""
 categorie_name.value=""
}
GetDatas();