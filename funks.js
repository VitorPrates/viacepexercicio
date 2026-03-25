//let cep = "06170470"

let cep_input = document.getElementById("cep_number")
let btn_consultar = document.getElementById("btnConsultar")
let resultado_cep = document.getElementById("resultado_cep")

btn_consultar.addEventListener("click", () => {
    // alert(cep_input.value)
    consultarCEP(cep_input.value)
})
async function consultarCEP(cep)
{
    const url = await (await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json()
    console.log(url)
    resultado_cep.innerHTML = `
        <li><strong>CEP:</strong>${url.cep}</li>
        <li><strong>Logradouro:</strong>${url.logradouro} </li>
        <li><strong>Complemento:</strong>${url.complemento} </li>
        <li><strong>Unidade:</strong>${url.unidade} </li>
        <li><strong>Bairro:</strong>${url.bairro} </li>
        <li><strong>Localidade:</strong>${url.localidade} </li>
        <li><strong>UF:</strong>${url.uf}</li>
        <li><strong>Estado:</strong>${url.estado}</li>
        <li><strong>Região:</strong>${url.regiao} </li>
        <li><strong>IBGE:</strong>${url.ibge} </li>
        <li><strong>GIA:</strong>${url.gia} </li>
        <li><strong>DDD:</strong>${url.ddd} </li>
        <li><strong>SIAFI:</strong>${url.siafi} </li>
    `
}
// consultarCEP(cep)