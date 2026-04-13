const searchInput = document.getElementById("searchInput")

const items = document.querySelectorAll(".category li")

const noResult = document.createElement("p")

noResult.innerText = "No items found ❌"

noResult.style.display = "none"

document.querySelector(".container").appendChild(noResult)

searchInput.addEventListener("keyup",function(){

    const searchValue = searchInput.value.toLowerCase()

    let found = false

    items.forEach(function(item){

        const text = item.textContent.toLowerCase()
    
        if(text.includes(searchValue)){
            item.style.display = "block"
            found = true
        }else{
            item.style.display = "none"
        }
    })

    if(!found){
        noResult.style.display="block"
    }
    else{
        noResult.style.display = "none"
    }
})