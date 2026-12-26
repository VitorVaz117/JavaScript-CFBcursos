const objetos = document.getElementById("objetos")

//Objeto literal computador
const computador = {
    cpu: "19",
    ram: "64gb",
    hd: "2tb",
    info: function () {
        console.log(`CPU:${this.cpu}`)
        console.log(`RAM:${this.ram}`)
        console.log(`HD:${this.hd}`)
    }
}

//Array de obj. literais
const computadores = [
    {
        cpu: "i9",
        ram: "64gb",
        hd: "2tb"
    },
    {
        cpu: "i7",
        ram: "64gb",
        hd: "2tb"
    },
    {
        cpu: "i5",
        ram: "16gb",
        hd: "1tb"
    },
]

computadores.forEach((c) => {
    const div = document.createElement("div")
    div.innerHTML = c.cpu + "<br/>" + c.ram + "<br/>" + c.hd
    div.setAttribute("class", "computador")
    objetos.appendChild(div)
})