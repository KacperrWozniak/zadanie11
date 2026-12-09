

function SUMA() {
    let a = Number(document.getElementById("sumaA").value);
    let b = Number(document.getElementById("sumaB").value);

    document.getElementById("wynikSuma").innerHTML =
        "Suma wynosi: " + (a + b);
}



function PODSTAWY() {
    let a = Number(document.getElementById("podA").value);
    let b = Number(document.getElementById("podB").value);

    let roznica = a - b;
    let iloczyn = a * b;
    let iloraz;

    if (b == 0) {
        iloraz = "Nie można dzielić przez zero";
    } else {
        iloraz = a / b;
    }

    document.getElementById("wynikPodstawy").innerHTML =
        "Różnica: " + roznica +
        "<br>Iloczyn: " + iloczyn +
        "<br>Iloraz: " + iloraz;
}



function KALKULATOR() {
    let a = Number(document.getElementById("kalA").value);
    let b = Number(document.getElementById("kalB").value);
    let dzialanie = document.getElementById("dzialanie").value;

    let wynik;

    if (dzialanie == "+") {
        wynik = a + b;
    } else if (dzialanie == "-") {
        wynik = a - b;
    } else if (dzialanie == "*") {
        wynik = a * b;
    } else if (dzialanie == "/") {
        if (b == 0) {
            wynik = "Nie można dzielić przez zero";
        } else {
            wynik = a / b;
        }
    }

    document.getElementById("wynik").innerHTML = wynik;
}



function MAKS() {
    let a = Number(document.getElementById("maksA").value);
    let b = Number(document.getElementById("maksB").value);
    let c = Number(document.getElementById("maksC").value);

    let najwieksza = Math.max(a, b, c);

    document.getElementById("wynikMaks").innerHTML =
        "Największa liczba to: " + najwieksza;
}


function WZROST() {
    let wzrost = Number(document.getElementById("wzrost").value);
    let wynik;

    if (wzrost < 150) {
        wynik = "Niski";
    } else if (wzrost > 180) {
        wynik = "Wysoki";
    } else {
        wynik = "Średni";
    }

    document.getElementById("wynikWzrost").innerHTML = wynik;
}



function BMI() {
    let wzrost = Number(document.getElementById("bmiWzrost").value);
    let waga = Number(document.getElementById("bmiWaga").value);

    if (wzrost <= 0 || waga <= 0) {
        document.getElementById("wynikBMI").innerHTML =
            "Podaj prawidłowe dane!";
        return;
    }

    let bmi = waga / ((wzrost / 100) * (wzrost / 100));
    let komentarz;

    if (bmi < 18.5) {
        komentarz = "Za mało!";
    } else if (bmi > 25) {
        komentarz = "Za dużo!";
    } else {
        komentarz = "OK!";
    }

    document.getElementById("wynikBMI").innerHTML =
        "BMI: " + bmi.toFixed(2) + " - " + komentarz;
}


function STARSZY() {
    let data1 = document.getElementById("data1").value;
    let data2 = document.getElementById("data2").value;

    if (data1 == "" || data2 == "") {
        alert("Podaj obie daty urodzenia!");
        return;
    }

    if (data1 < data2) {
        alert("Pierwsza osoba jest starsza.");
    } else if (data1 > data2) {
        alert("Druga osoba jest starsza.");
    } else {
        alert("Obie osoby są w tym samym wieku.");
    }
}




// 8. PRZESTEPNY
function PRZESTEPNY(rok) {
    if (rok % 400 == 0 || (rok % 4 == 0 && rok % 100 != 0)) {
        console.log("Rok " + rok + " jest przestępny.");
    } else {
        console.log("Rok " + rok + " nie jest przestępny.");
    }
}


// 9. SIŁA HASŁA
document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("haslo").addEventListener("input", function() {

        let haslo = this.value;
        let wynik = document.getElementById("wynikHaslo");

        if (
            haslo.length <= 4 ||
            !/[0-9]/.test(haslo) ||
            !/[A-Z]/.test(haslo) ||
            !/[a-z]/.test(haslo) ||
            !/[^A-Za-z0-9]/.test(haslo)
        ) {
            wynik.innerHTML = "Hasło słabe";
        } else if (haslo.length < 8) {
            wynik.innerHTML = "Hasło średnie";
        } else {
            wynik.innerHTML = "Hasło mocne";
        }

    });


    // 10. TROJKAT
    document.getElementById("przyciskTrojkat").addEventListener("click", TROJKAT);

    function TROJKAT() {
        let a = Number(document.getElementById("bokA").value);
        let b = Number(document.getElementById("bokB").value);
        let c = Number(document.getElementById("bokC").value);

        if (
            a > 0 && b > 0 && c > 0 &&
            a + b > c &&
            a + c > b &&
            b + c > a
        ) {
            console.log("Można utworzyć trójkąt.");
        } else {
            console.log("Nie można utworzyć trójkąta.");
        }
    }


    // 11. SZYFR
    function SZYFR(tekst) {
        return tekst.replace(/[a-z]/gi, function(litera) {

            let kod = litera.charCodeAt(0);
            let poczatek = kod >= 97 ? 97 : 65;

            return String.fromCharCode(
                (kod - poczatek + 2) % 26 + poczatek
            );
        });
    }

    document.getElementById("tekst").addEventListener("input", function() {

        let tekst = this.value;

        document.getElementById("zaszyfrowany").innerText = SZYFR(tekst);

    });

});
