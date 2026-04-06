
    // Credenciais para teste
    const USUARIO = 'usuario@email.com';
    const SENHA   = '123456';
    const URL     = '../pagPrincipal/principal.html'; 

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') login();
    });

    function login() {
      var email = document.getElementById('email');
      var senha = document.getElementById('senha');
      var erroEmail = document.getElementById('erroEmail');
      var erroSenha = document.getElementById('erroSenha');

      // Limpa erros anteriores
      email.classList.remove('erro');
      senha.classList.remove('erro');
      erroEmail.classList.remove('show');
      erroSenha.classList.remove('show');

      // Verifica e-mail
      if (!email.value.includes('@') || !email.value.includes('.')) {
        email.classList.add('erro');
        erroEmail.classList.add('show');
        return;
      }

      // Verifica credenciais
      if (email.value !== USUARIO || senha.value !== SENHA) {
        senha.classList.add('erro');
        erroSenha.classList.add('show');
        return;
      }

      // Sucesso
      document.getElementById('formLogin').style.display = 'none';
      document.getElementById('sucesso').style.display = 'block';

      setTimeout(function() {
        window.location.href = URL;
      }, 2000);
    }