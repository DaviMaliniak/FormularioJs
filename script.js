function mascara_cep()
        { var cep_formatado = document.getElementById("cep").value
            if (cep_formatado[2]!=".")
            {
                if (cep_formatado[2]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
                }
            }
        
            if (cep_formatado[6]!="-")
            {
                if(cep_formatado[6]!=undefined)
                {
                    document.getElementById("cep").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
                }
            }

        }       
        function mascara_telefone ()
        {
           
         var tel = document.getElementById("telefone").value
            console.log(tel)
          tel=tel.slice(0,14) 
            console.log(tel)
          document.getElementById("telefone").value=tel
     tel=document.getElementById("telefone").value.slice(0,10)
            console.log(tel)
           
            
            var tel_formatado = document.getElementById("telefone").value
            if (tel_formatado[0]!="(")
            {
                if(tel_formatado[0]!=undefined)
                {
                    document.getElementById("telefone").value="("+tel_formatado[0];
                }
            }

            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }

            if (tel_formatado[9]!="-")
            {
                if(tel_formatado[9]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
                }
            }
        }
        function mascara_cpf()
        {
           
            let cpf = document.getElementById("cpf").value
            cpf = cpf.slice(0,14)
            document.getElementById("cpf").value = cpf
            if (cpf[3]!="."){
                if(cpf[3] != undefined){
                    document.getElementById("cpf").value = cpf.slice(0,3)+"."+cpf[3]
                }
            }
           if (cpf[7]!="."){
                if(cpf[7] != undefined){
                    document.getElementById("cpf").value = cpf.slice(0,7)+"."+cpf[7]
                }
            }
            if (cpf[11]!="-"){
                if(cpf[11] != undefined){
                    document.getElementById("cpf").value = cpf.slice(0,11)+"-"+cpf[11]
                }
            }
           
        }
        function mascara_cnpj()
        {
           
            let cnpj = document.getElementById("cnpj").value
            cnpj = cnpj.slice(0,18)
            document.getElementById("cnpj").value = cnpj
            if (cnpj[2]!="."){
                if(cnpj[2] != undefined){
                    document.getElementById("cnpj").value = cnpj.slice(0,2)+"."+cnpj[2]
                }
            }
           if (cnpj[6]!="."){
                if(cnpj[6] != undefined){
                    document.getElementById("cnpj").value = cnpj.slice(0,6)+"."+cnpj[6]
                }
            }
            if (cnpj[10]!="/"){
                if(cnpj[10] != undefined){
                    document.getElementById("cnpj").value = cnpj.slice(0,10)+"/"+cnpj[10]
                }
            }
            if (cnpj[15]!="-"){
                if(cnpj[15] != undefined){
                    document.getElementById("cnpj").value = cnpj.slice(0,15)+"-"+cnpj[15]
                }
            }
           
        }
        function mascara_codigo()
        {
           
            let codigo = document.getElementById("codigo").value
            codigo = codigo.slice(0,20)
            document.getElementById("codigo").value = codigo
            if (codigo[2]!="_"){
                if(codigo[2] != undefined){
                    document.getElementById("codigo").value = codigo.slice(0,2)+"_"+codigo[2]
                }
            }
           if (codigo[5]!="/"){
                if(codigo[5] != undefined){
                    document.getElementById("codigo").value = codigo.slice(0,5)+"/"+codigo[5]
                }
            }
            if (codigo[6]!="/"){
                if(codigo[6] != undefined){
                    document.getElementById("codigo").value = codigo.slice(0,6)+"/"+codigo[6]
                }
            }
            if (codigo[10]!="-"){
                if(codigo[10] != undefined){
                    document.getElementById("codigo").value = codigo.slice(0,10)+"-"+codigo[10]
                }
            }
            if (codigo[14]!="."){
                if(codigo[14] != undefined){
                    document.getElementById("codigo").value = codigo.slice(0,14)+"."+codigo[14]
                }
            }
            if (codigo[15]!="9"){
                if(codigo[15] != undefined){
                    document.getElementById("codigo").value = codigo.slice(0,15)+"9"+codigo[15]
                }
            }
            if (codigo[16]!="."){
                if(codigo[16] != undefined){
                    document.getElementById("codigo").value = codigo.slice(0,16)+"."+codigo[16]
                }
            }
           
        }
    var modal = document.getElementById("modal");
    var botao = document.getElementById("botao");
    var input = document.getElementsByClassName("fechar")[0];
    var form = document.getElementById("grid")

    botao.onclick = function() {
      modal.style.display = "block";
    }


    input.onclick = function() {
    modal.style.display = "none";
    }
    form.addEventListener("submit", function(e){
    e.preventDefault();
    modal.style.display = "block";
    form.reset();
 })





    