//Nav bar
let service = document.querySelector(".serv")
let submenu = document.querySelector(".submenu")
let service1 = document.querySelectorAll(".ser1")

    let visible = false

service.addEventListener("click", () => {

        if (visible) {
            visible = false
            submenu.style.display = "none"
        }
        else {
            submenu.style.display = "block"
            visible = true
        }

})

service1.forEach((event)=>{
    event.addEventListener("click",show)
})

function show(){
    submenu.style.display = "none"
    visible = false
}


