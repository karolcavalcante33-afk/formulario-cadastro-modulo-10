$(document).ready(function () {

    // Slick carousel
    $('#carousel-imagens').slick({
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        dots: true
    });

    // Máscaras
    $('#telefone').mask('(00) 00000-0000', {
        placeholder: '(DDD) 12345-6789'
    });

    $('#cpf').mask('000.000.000-00', {
        placeholder: '123.456.789-00'
    });

    $('#cep').mask('00000-000', {
        placeholder: '01234-567'
    });

    // Validação do formulário
    $('#form-compra').validate({
        rules: {
            nome: {
                required: true
            },
            email: {
                required: true,
                email: true
            },
            telefone: {
                required: true
            },
            endereco: {
                required: true
            },
            cep: {
                required: true
            },
            cpf: {
                required: true
            }
        },
        submitHandler: function (form) {
            alert('Sua requisição foi enviada para análise, parabéns pela aquisição!');
            console.log(form);
        },
        invalidHandler: function (evento, validator) {
            let camposIncorretos = validator.numberOfInvalids();
            if (camposIncorretos) {
                alert('Por favor, preencha corretamente todos os campos para prosseguir com a compra.');
            }
        }
    });

});
