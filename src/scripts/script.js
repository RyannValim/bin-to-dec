const input = document.getElementById("input");
const output = document.getElementById("output");

function reset(){
    input.value = "";
    output.textContent = "";
    console.clear()
}

function calcular(){
    let str_length = input.value.length
    console.log(`Tamanho da string: ${str_length}`);

    // Lógica inicial para deixar só 1 e 0
    let flag = 0;

    for(let i = 0; i < str_length; i++){
        if (input.value[i] != 1 && input.value[i] != 0){
            alert("Insira apenas uns e zeros! (0 e 1)");
            reset();
            flag = 1;
            break;
        }
    }

    // Lógica para o padding
    if(flag == 0){
        let tam_total = 8;

        let padding_zeros = tam_total - str_length;
        console.log(`Padding: ${padding_zeros}`)

        let padding_array = [];
        for(let i = 0; i < padding_zeros; i++){
            padding_array.push(0);
        }
        console.log(padding_array);

        let array = padding_array;

        // push dos zeros primeiro
        for(let i = 0; i < padding_zeros.length; i++){
            array.push(padding_array[i]);
        }

        for(let i = 0; i < str_length; i++){
            array.push(input.value[i]);
        }

        console.log(array);

        // cálculo
        let n = [128, 64, 32, 16, 8, 4, 2, 1];
        let result = 0;

        for(let i = 0; i < 8; i++){
            if(array[i] == '1'){
                result += n[i];
            }
        }

        output.textContent = result;
    }
}

/*  2^7   2^6   2^5   2^4  2^3   2^2  2^1  2^0
    128    64    32    16    8    4    2    1
     1      1     1     1    1    1    1    1
    128    64    32    16    8    4    2    1
    
    255
*/