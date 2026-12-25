// HTML
const selectDays = document.querySelector("#selectDays")
const link = document.querySelector("#link")
const copyBtn = document.querySelector("#copy")
const openBtn = document.querySelector("#open")

let programOne = document.querySelector("#program1")
let programTwo = document.querySelector("#program2")
let programThree = document.querySelector("#program3")

function selectDay(){
    if (selectDays.value === "شنبه"){
        programOne.textContent = "کار و فناوری"
        programTwo.textContent = "عربی"
        programThree.textContent = "هنر"
    }
    else if (selectDays.value === "یک شنبه"){
        programOne.textContent = "فارسی"
        programTwo.textContent = "معارف"
        programThree.textContent = "ریاضی"
    }
    else if (selectDays.value === "دو شنبه"){
        programOne.textContent = "املا و انشا"
        programTwo.textContent = "مطالعات(ظهر) علوم(صبح)" 
        programThree.textContent = "علوم"
    }
    else if (selectDays.value === "سه شنبه"){
        programOne.textContent = "قرآن"
        programTwo.textContent = "ریاضی"
        programThree.textContent = "تفکر"
    }
    else if (selectDays.value === "چهارشنبه"){
        programOne.textContent = "ورزش"
        programTwo.textContent = "مطالعات"
        programThree.textContent = "زبان"
    }
    else {
        alert("لطفا یک روز معتبر را وارد کنید!")
    }
}

selectDays.addEventListener("change", selectDay)

// Copy or open the link
openBtn.addEventListener("click", function() {
    window.open(link.textContent)
})
copyBtn.addEventListener("click", async function() {
    try {
        await navigator.clipboard.writeText(link.textContent)
        alert("Copy successful! ✅")
    }
    catch (error){
        alert("Copy failed! ❌")
    }
})