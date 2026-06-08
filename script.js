const correctPassword = "06.06.2026";

function checkPassword() {

    const input =
        document.getElementById("password-input").value;

    const error =
        document.getElementById("error-text");

    if(input === correctPassword){

        document.getElementById(
            "password-screen"
        ).style.display = "none";

        document.getElementById(
            "main-site"
        ).style.display = "block";

        startLoveCounter();

    } else {

        error.innerText =
            "Yanlis sifre ❤️";

    }
}

function startLoveCounter(){

    const startDate =
        new Date("2026-06-06T00:00:00");

    function updateCounter(){

        const now = new Date();

        const difference =
            now - startDate;

        const days =
            Math.floor(
                difference /
                (1000 * 60 * 60 * 24)
            );

        const hours =
            Math.floor(
                (difference %
                (1000 * 60 * 60 * 24))
                /
                (1000 * 60 * 60)
            );

        const minutes =
            Math.floor(
                (difference %
                (1000 * 60 * 60))
                /
                (1000 * 60)
            );

        const seconds =
            Math.floor(
                (difference %
                (1000 * 60))
                /
                1000
            );

        document.getElementById(
            "love-counter"
        ).innerHTML =
        `
        ${days} gun
        ${hours} saat
        ${minutes} dakika
        ${seconds} saniye
        `;
    }

    updateCounter();

    setInterval(updateCounter,1000);
}

function showLove(){

    alert(
        " ❤️ Seni Seviyorum ❤️"
    );

}