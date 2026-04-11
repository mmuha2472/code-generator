
const joke = document.getElementById("joke");
const jokeBtn = document.getElementById("jokeBtn");

jokeBtn.addEventListener("click", generateJoke);
// generateJoke();

let urj = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,explicit";

async function generateJoke() {
  try {
    const res = await fetch(urj);
    const data = await res.json();
    console.log(data);

    let jokeText = "";
    if (data.joke === undefined) {
      jokeText = `${data.setup} <br> ${data.delivery}`;
    } else {
      jokeText = data.joke;
    }

    joke.innerHTML = jokeText;

  } catch (error) {
    console.log(error);
  }
}