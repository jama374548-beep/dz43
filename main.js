const chatWindow = document.getElementById("chat-window");
const errorToast = document.getElementById("error-toast");
const messageInput = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");
const status = document.getElementById("status");

// Проверка сообщения
const processMessage = (text) => {
    const cleanText = text.trim();

    if (cleanText.length === 0) {
        throw new Error("Введите сообщение!");
    }

    const spamRegex = /купи|спам|реклама/i;

    if (spamRegex.test(cleanText)) {
        throw new Error("Сообщение содержит запрещенные слова!");
    }

    return cleanText;
};

// Время
const getTimeSendMessage = () => {
    const now = new Date();

    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");

    return `${hours}:${minutes}`;
};

// Вывод сообщения
const renderMessage = (message, isBot = false) => {

    const div = document.createElement("div");

    div.className = isBot ? "bot-message" : "my-message";

    div.innerHTML = `
        <span>${message}</span>
        <b>${getTimeSendMessage()}</b>
    `;

    chatWindow.appendChild(div);

    chatWindow.scrollTop = chatWindow.scrollHeight;
};

// Ошибка
const showMessage = (message) => {

    errorToast.textContent = message;
    errorToast.style.display = "block";

    setTimeout(() => {
        errorToast.style.display = "none";
    }, 1500);
};

// Имитация отправки
const simulateSendToServer = (text) => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            try {

                const processedText = processMessage(text);

                resolve({
                    text: processedText
                });

            } catch (error) {

                reject(error);

            }

        }, 500);

    });

};

// Отправка сообщения
sendButton.addEventListener("click", () => {

    const text = messageInput.value;

    sendButton.disabled = true;

    simulateSendToServer(text)

        .then((response) => {

            renderMessage(response.text);

            messageInput.value = "";

            // Статус
            status.textContent = "печатает...";

            setTimeout(() => {

                status.textContent = "В сети";

                renderMessage("Hello, I'm Rayan Gosling 😎", true);

            }, 1500);

        })

        .catch((error) => {

            showMessage(error.message);

        })

        .finally(() => {

            sendButton.disabled = false;

        });

});

// Enter
messageInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        sendButton.click();

    }

});