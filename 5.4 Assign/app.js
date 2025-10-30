let themeColor = 
document.getElementById('theme-color')

themeColor.addEventListener('change',
    (e) => {
        console.log(e.target.value)
        document.documentElement.style.setProperty('--theme-color', e.target.value)
    })

const entres = ["Steak", "Chicken", "Fish", "Lobster", "Baby Back Ribs"]; 
    for (entre of entres) {
    console.log(entre); 
    if (entre === "Lobster") {
    console.log("Great choice!"); 
    break;
    } 
}
