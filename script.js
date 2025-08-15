    let secretNumber = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;

    function checkGuess() {
      const guess = Number(document.getElementById("guess").value);
      const message = document.getElementById("message");
      attempts++;

      if (!guess || guess < 1 || guess > 100) {
        message.textContent = "⛔ Por favor, insira um número válido entre 1 e 100.";
        return;
      }

      if (guess === secretNumber) {
        message.textContent = `🎉 Parabéns! Você acertou o número ${secretNumber} em ${attempts} tentativas!`;
        document.body.style.backgroundColor = "#007f5f";
      } else if (guess < secretNumber) {
        message.textContent = "🔺 Muito baixo! Tente um número maior.";
      } else {
        message.textContent = "🔻 Muito alto! Tente um número menor.";
      }
    }

    function resetGame() {
      secretNumber = Math.floor(Math.random() * 100) + 1;
      attempts = 0;
      document.getElementById("guess").value = "";
      document.getElementById("message").textContent = "";
      document.body.style.backgroundColor = "#222";
    }