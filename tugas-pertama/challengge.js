const  id = 12345
const tempat = "tasikmalaya"

let data = {
    nama : "akhsa",
    umur : 30,
    skill : ["king MBG"],
    islulus : true
}
console.log(`ini data yg lama ${JSON.stringify(data)}`)

const update = {... data, skill : [...data.skill, "king ML"], id, tempat}
console.log(`ini data yg baru ${JSON.stringify(update)}`)
