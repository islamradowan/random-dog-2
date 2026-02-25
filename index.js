function preloadimage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = url;
    img.alt = "Random Dog Image";
    img.addEventListener("load", () => resolve(img));
    img.addEventListener("error", (err) => reject(err));
  });
}

try {
  const response = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await response.json();
  const result = await preloadimage(data.message);
  document.getElementById("dog-container").appendChild(result);
} catch (e) {
  console.error(e);
} finally {
  console.log("Operation Successful");
}

const button = document.getElementById("button");
button.addEventListener("click", (e) => {
  e.preventDefault();
  window.location.reload();
});
