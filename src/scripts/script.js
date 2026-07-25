const input = document.getElementById("input");
const output = document.getElementById("output");

function reset() {
    input.value = "";
    output.textContent = "";
}

function calcular() {
    let count = 0;

    for(let i = 0; i < input.value.length; i++){
        if(input.value[i] != 0 && input.value[i] != 1){
            count++;
            console.log(`O caractere ${input.value[i]} foi inserido.\n`)
            console.log(`Incrementando o contador em ${count}`);
        }
    }
    
    if (count != 0){
        alert("Por favor, insira apenas zeros e uns (0, 1)!");
        reset();
    }

    

    output.textContent = input.value;
}