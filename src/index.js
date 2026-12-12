window.onload = () => {
    document.getElementById("button").onclick = () => {

        async function fetchYandexData(token) {
            const response = await fetch("https://login.yandex.ru/info", {
                headers: { Authorization: "OAuth " + token }
            });
            return await response.json();
        }

        function authorize(data) {
            document.getElementById("logs").textContent =
                "Вы вошли как: " + (data.real_name || data.login);
        }

        window.YaAuthSuggest.init(
            {
                client_id: "31edfb605bc84621b15e6875810acaa8",
                response_type: "token",
                redirect_uri: "https://ryabininanv.github.io/oauth-master-class/src/token.html",
            },
            "https://ryabininanv.github.io",
            {
                view: "button",
                parentId: "buttonContainer",
                buttonSize: "m",
                buttonView: "main",
                buttonTheme: "light",
                buttonBorderRadius: "0",
                buttonIcon: "ya",
            }
        )
            .then(({ handler }) => handler())
            .then(async (data) => {
                const result = await fetchYandexData(data.access_token);
                authorize(result);
                console.log("Сообщение с токеном", data);
            })
            .catch((error) => console.log("Что-то пошло не так: ", error));
    };
};
